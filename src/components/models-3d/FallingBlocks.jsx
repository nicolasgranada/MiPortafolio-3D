import { useMemo } from "react"
import { useGLTF } from "@react-three/drei"
import { RigidBody } from "@react-three/rapier"

// Objetos dinámicos: caen por gravedad y se detienen al colisionar con el suelo
export default function FallingBlocks({ pinkCubeRef, ballRef }) {
    const { scene } = useGLTF("/models/balon.glb")
    const ball = useMemo(() => {
        const model = scene.clone(true)
        model.traverse((object) => {
            if (object.isMesh) {
                object.castShadow = true
                object.receiveShadow = true
                const colorMaterial = (material) => {
                    const coloredMaterial = material.clone()
                    if (coloredMaterial.name === "BLACK") coloredMaterial.color.set("#111111")
                    if (coloredMaterial.name === "WHITE") coloredMaterial.color.set("#f5f5f5")
                    return coloredMaterial
                }
                object.material = Array.isArray(object.material)
                    ? object.material.map(colorMaterial)
                    : colorMaterial(object.material)
            }
        })
        return model
    }, [scene])

    return (
        <>
            <RigidBody ref={pinkCubeRef} position={[3.6, 5, 1.5]} restitution={0.3}>
                <mesh castShadow><boxGeometry args={[0.6, 0.6, 0.6]} /><meshStandardMaterial color="#f87171" roughness={0.4} metalness={0.3} /></mesh>
            </RigidBody>
            <RigidBody ref={ballRef} position={[4.1, 7, 1.2]} colliders="ball" restitution={0.6}>
                <primitive object={ball} scale={0.27} />
            </RigidBody>
        </>
    )
}
