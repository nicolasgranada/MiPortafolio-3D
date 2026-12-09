import { useMemo, useRef } from "react"
import { useFrame } from "@react-three/fiber"
import { useGLTF, useKeyboardControls } from "@react-three/drei"
import { CapsuleCollider, RigidBody } from "@react-three/rapier"
import * as THREE from "three"

const PLAYER_MODEL = "/models/player.glb"
const PLAYER_SCALE = 0.50
const PLAYER_SIDE_AXIS = new THREE.Vector3(1, 0, 0)
const PLAYER_MATERIAL_COLORS = {
    robot: "#38bdf8",
    metal: "#94a3b8",
    "black ": "#334155",
    blackscreen: "#0f172a",
}

export default function Player() {
    const body = useRef()
    const visual = useRef()
    const jumpWasPressed = useRef(false)
    const walkBlend = useRef(0)
    const airBlend = useRef(0)
    const poseRotation = useRef(new THREE.Quaternion())
    const [, get] = useKeyboardControls()
    const cameraForward = useRef(new THREE.Vector3())
    const cameraRight = useRef(new THREE.Vector3())
    const movement = useRef(new THREE.Vector3())
    const { scene } = useGLTF(PLAYER_MODEL)

    const rig = useMemo(() => {
        const armature = scene.getObjectByName("Armature")
        if (!armature) throw new Error("player.glb is missing its Armature node")
        const background = scene.getObjectByName("Plane")
        if (background) background.visible = false

        scene.traverse((object) => {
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

        return {
            model: scene,
            bones: {
                leftLeg: getBone("socketL"),
                rightLeg: getBone("socketR"),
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
        const { forward, back, left, right, jump } = get()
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

        const velocity = body.current.linvel()
        const position = body.current.translation()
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
