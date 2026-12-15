import { useMemo, useRef } from "react"
import { useFrame } from "@react-three/fiber"
import { useGLTF, useKeyboardControls } from "@react-three/drei"
import { CapsuleCollider, RigidBody, useRapier } from "@react-three/rapier"
import * as THREE from "three"
import { clone as cloneSkinned } from "three/addons/utils/SkeletonUtils.js"

const PLAYER_MODEL = "/models/player.glb"
const PLAYER_SCALE = 0.50
const PLAYER_SIDE_AXIS = new THREE.Vector3(1, 0, 0)
const PLAYER_FRONT_AXIS = new THREE.Vector3(0, 0, 1)
const ARM_DOWN_ANGLE = THREE.MathUtils.degToRad(60) // baja los brazos desde la pose en T (ajusta este valor si los quieres más pegados o separados)
const ARM_SWING = 0.5 // amplitud del vaivén de los brazos al caminar (rad)
const GRAB_DISTANCE = 5
const HOLD_DISTANCE = 1.05
const HOLD_HEIGHT = 1.15
const PLAYER_MATERIAL_COLORS = {
    robot: "#38bdf8",
    metal: "#94a3b8",
    "black ": "#334155",
    blackscreen: "#0f172a",
}

export default function Player({ bodyRef, interactableBodies = [], canInteract = false }) {
    const localBody = useRef()
    const body = bodyRef || localBody
    const visual = useRef()
    const jumpWasPressed = useRef(false)
    const interactWasPressed = useRef(false)
    const heldBody = useRef(null)
    const walkBlend = useRef(0)
    const airBlend = useRef(0)
    const poseRotation = useRef(new THREE.Quaternion())
    const armRotation = useRef(new THREE.Quaternion())
    const handMatrix = useMemo(() => new THREE.Matrix4(), [])
    const parentInverse = useMemo(() => new THREE.Matrix4(), [])
    const [, get] = useKeyboardControls()
    const { rapier } = useRapier()
    const cameraForward = useRef(new THREE.Vector3())
    const cameraRight = useRef(new THREE.Vector3())
    const movement = useRef(new THREE.Vector3())
    const facingDirection = useRef(new THREE.Vector3(0, 0, -1))
    const { scene } = useGLTF(PLAYER_MODEL)

    const rig = useMemo(() => {
        // Copia propia del modelo en pose base: el GLB cacheado por useGLTF no se toca, así que remontar el
        // componente (recarga en caliente, StrictMode) nunca parte de huesos que ya estaban girados.
        const model = cloneSkinned(scene)
        model.traverse((object) => { if (object.isSkinnedMesh) object.skeleton.pose() })
        const armature = model.getObjectByName("Armature")
        if (!armature) throw new Error("player.glb is missing its Armature node")
        const background = model.getObjectByName("Plane")
        if (background) background.visible = false

        model.traverse((object) => {
            if (object.isMesh) {
                object.castShadow = true
                object.receiveShadow = true
                const materials = Array.isArray(object.material) ? object.material : [object.material]
                materials.forEach((material) => {
                    const color = PLAYER_MATERIAL_COLORS[material?.name]
                    if (color && material.color) material.color.set(color)
                })
            }
        })

        const getBone = (name) => {
            const bone = armature.getObjectByName(name)
            if (!bone) throw new Error(`player.glb is missing the ${name} bone`)
            return bone
        }

        // Las manos (hand ik) cuelgan del pecho como objetivos IK, no del brazo: se guarda su posición
        // relativa al antebrazo en reposo para que acompañen al brazo y la malla no se estire.
        model.updateMatrixWorld(true)
        const linkHand = (forearmName, handName) => {
            const forearm = getBone(forearmName)
            const hand = getBone(handName)
            const relation = forearm.matrixWorld.clone().invert().multiply(hand.matrixWorld)
            return { forearm, hand, relation }
        }

        return {
            model,
            // El hueso "arm socket" tiene pesos sobre el pecho: no se toca. Se gira el brazo (upper arm) desde su
            // articulación; se guarda la orientación del hombro para expresar el giro en los ejes del pecho.
            armSockets: {
                leftArm: { rest: getBone("arm_socketL").quaternion.clone(), inverse: getBone("arm_socketL").quaternion.clone().invert() },
                rightArm: { rest: getBone("arm_socketR").quaternion.clone(), inverse: getBone("arm_socketR").quaternion.clone().invert() },
            },
            handLinks: [linkHand("lower_armL", "hand_ikL"), linkHand("lower_armR", "hand_ikR")],
            bones: {
                leftLeg: getBone("socketL"),
                rightLeg: getBone("socketR"),
                leftArm: getBone("upper_armL"),
                rightArm: getBone("upper_armR"),
            },
        }
    }, [scene])

    const restRotations = useMemo(() => Object.fromEntries(
        Object.entries(rig.bones).map(([name, bone]) => [name, bone.quaternion.clone()]),
    ), [rig])

    const SPEED = 4
    const JUMP_SPEED = 5.5

    useFrame((state, delta) => {
        if (!body.current) return
        const { forward, back, left, right, jump, interact } = get()
        const velocity = body.current.linvel()
        const position = body.current.translation()
        const horizontal = (right ? 1 : 0) - (left ? 1 : 0)
        const vertical = (forward ? 1 : 0) - (back ? 1 : 0)
        state.camera.getWorldDirection(cameraForward.current)
        cameraForward.current.y = 0
        cameraForward.current.normalize()
        cameraRight.current.crossVectors(cameraForward.current, state.camera.up).normalize()
        movement.current
            .set(0, 0, 0)
            .addScaledVector(cameraRight.current, horizontal)
            .addScaledVector(cameraForward.current, vertical)
        const isMoving = movement.current.lengthSq() > 0.001
        if (movement.current.lengthSq() > 1) movement.current.normalize()
        if (isMoving) facingDirection.current.copy(movement.current)

        const interactPressed = interact && !interactWasPressed.current
        interactWasPressed.current = interact
        if (interactPressed && (canInteract || heldBody.current)) {
            if (heldBody.current) {
                heldBody.current.setBodyType(rapier.RigidBodyType.Dynamic, true)
                heldBody.current.setLinvel(body.current.linvel(), true)
                heldBody.current = null
            } else {
                const playerPosition = body.current.translation()
                const nearestBody = interactableBodies
                    .map((ref) => ref.current)
                    .filter(Boolean)
                    .map((candidate) => {
                        const position = candidate.translation()
                        const dx = position.x - playerPosition.x
                        const dy = position.y - playerPosition.y
                        const dz = position.z - playerPosition.z
                        return { body: candidate, distanceSquared: dx * dx + dy * dy + dz * dz }
                    })
                    .filter(({ distanceSquared }) => distanceSquared <= GRAB_DISTANCE * GRAB_DISTANCE)
                    .sort((a, b) => a.distanceSquared - b.distanceSquared)[0]

                if (nearestBody) {
                    nearestBody.body.setBodyType(rapier.RigidBodyType.KinematicPositionBased, true)
                    heldBody.current = nearestBody.body
                }
            }
        }

        if (heldBody.current) {
            heldBody.current.setNextKinematicTranslation({
                x: position.x + facingDirection.current.x * HOLD_DISTANCE,
                y: position.y + HOLD_HEIGHT,
                z: position.z + facingDirection.current.z * HOLD_DISTANCE,
            })
        }

        const isGrounded = Math.abs(velocity.y) < 0.1 && position.y < 1.1
        const canJump = jump && !jumpWasPressed.current && isGrounded
        body.current.setLinvel({
            x: movement.current.x * SPEED,
            y: canJump ? JUMP_SPEED : velocity.y,
            z: movement.current.z * SPEED,
        }, true)
        jumpWasPressed.current = jump

        if (isMoving && visual.current) {
            const targetYaw = Math.atan2(movement.current.x, movement.current.z)
            const yawDifference = Math.atan2(
                Math.sin(targetYaw - visual.current.rotation.y),
                Math.cos(targetYaw - visual.current.rotation.y),
            )
            visual.current.rotation.y += yawDifference * Math.min(1, delta * 10)
        }

        const airborne = !isGrounded || canJump
        walkBlend.current = THREE.MathUtils.damp(walkBlend.current, isMoving && isGrounded ? 1 : 0, 10, delta)
        airBlend.current = THREE.MathUtils.damp(airBlend.current, airborne ? 1 : 0, 12, delta)
        const phase = state.clock.elapsedTime * 9
        const stride = Math.sin(phase) * walkBlend.current
        const jumpPose = airBlend.current

        // El GLB no incluye clips; se animan las articulaciones raíz de cada extremidad.
        const poseLeg = (name, swing) => {
            poseRotation.current.setFromAxisAngle(PLAYER_SIDE_AXIS, swing)
            rig.bones[name].quaternion.copy(restRotations[name]).premultiply(poseRotation.current)
        }

        poseLeg("leftLeg", stride * 0.55 - jumpPose * 0.25)
        poseLeg("rightLeg", -stride * 0.55 - jumpPose * 0.25)

        // Brazos: caen a los lados (ya no en T) y se balancean en contrafase con las piernas
        const poseArm = (name, down, swing) => {
            const { rest, inverse } = rig.armSockets[name]
            armRotation.current.setFromAxisAngle(PLAYER_FRONT_AXIS, down)
            poseRotation.current.setFromAxisAngle(PLAYER_SIDE_AXIS, swing).multiply(armRotation.current)
            // q' = S⁻¹ · R · S · q_reposo (R en ejes del pecho: bajar el brazo + balanceo adelante/atrás)
            rig.bones[name].quaternion.copy(restRotations[name]).premultiply(rest).premultiply(poseRotation.current).premultiply(inverse)
        }
        poseArm("leftArm", -ARM_DOWN_ANGLE, -stride * ARM_SWING)
        poseArm("rightArm", ARM_DOWN_ANGLE, stride * ARM_SWING)
        rig.handLinks.forEach(({ forearm, hand, relation }) => {
            forearm.updateWorldMatrix(true, false)
            parentInverse.copy(hand.parent.matrixWorld).invert()
            handMatrix.multiplyMatrices(parentInverse, forearm.matrixWorld).multiply(relation)
            handMatrix.decompose(hand.position, hand.quaternion, hand.scale)
        })
        if (visual.current) visual.current.position.y = Math.abs(Math.sin(phase * 2)) * 0.035 * walkBlend.current

        const controls = state.controls
        if (controls) {
            const dx = position.x - controls.target.x
            const dy = position.y + 0.6 - controls.target.y
            const dz = position.z - controls.target.z
            controls.target.set(position.x, position.y + 0.6, position.z)
            state.camera.position.set(
                state.camera.position.x + dx,
                state.camera.position.y + dy,
                state.camera.position.z + dz,
            )
        }
    })

    return (
        <RigidBody ref={body} position={[0, 1, 4]} colliders={false} enabledRotations={[false, false, false]}>
            <CapsuleCollider args={[0.36, 0.36]} position={[0, 0.72, 0]} />
            <primitive ref={visual} object={rig.model} scale={PLAYER_SCALE} />
        </RigidBody>
    )
}
