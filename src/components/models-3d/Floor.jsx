import { useTexture } from "@react-three/drei"
import { CuboidCollider, RigidBody } from "@react-three/rapier"
import * as THREE from "three"

const backWallGeometry = (() => {
    const shape = new THREE.Shape()
    shape.moveTo(0, 0)
    shape.lineTo(20, 0)
    shape.lineTo(20, 5)
    shape.lineTo(0, 5)
    shape.closePath()

    const windowOpening = new THREE.Path()
    windowOpening.moveTo(14.08, 1.78)
    windowOpening.lineTo(14.08, 4.72)
    windowOpening.lineTo(17.12, 4.72)
    windowOpening.lineTo(17.12, 1.78)
    windowOpening.closePath()
    shape.holes.push(windowOpening)

    return new THREE.ExtrudeGeometry(shape, { depth: 0.3, bevelEnabled: false })
})()

function WallEdgeLights({ enabled, color }) {
    const glow = enabled ? color : "#172033"
    const emissiveIntensity = enabled ? 2 : 0
    const lightIntensity = enabled ? 6.5 : 0

    return (
        <>
            <mesh position={[0, 4.78, -2.96]}>
                <boxGeometry args={[19.6, 0.1, 0.12]} />
                <meshStandardMaterial color="#172033" metalness={0.65} roughness={0.35} />
            </mesh>
            <mesh position={[0, 4.78, -2.88]}>
                <boxGeometry args={[19.3, 0.025, 0.025]} />
                <meshStandardMaterial
                    color={glow}
                    emissive={color}
                    emissiveIntensity={emissiveIntensity}
                    toneMapped={false}
                />
            </mesh>
            <mesh position={[-9.77, 4.78, 3.4]}>
                <boxGeometry args={[0.12, 0.1, 13]} />
                <meshStandardMaterial color="#172033" metalness={0.65} roughness={0.35} />
            </mesh>
            <mesh position={[-9.69, 4.78, 3.4]}>
                <boxGeometry args={[0.025, 0.025, 12.7]} />
                <meshStandardMaterial
                    color={glow}
                    emissive={color}
                    emissiveIntensity={emissiveIntensity}
                    toneMapped={false}
                />
            </mesh>
            <mesh position={[-9.77, 2.5, -2.96]}>
                <boxGeometry args={[0.1, 4.7, 0.12]} />
                <meshStandardMaterial color="#172033" metalness={0.65} roughness={0.35} />
            </mesh>
            <mesh position={[-9.69, 2.5, -2.88]}>
                <boxGeometry args={[0.025, 4.5, 0.025]} />
                <meshStandardMaterial
                    color={glow}
                    emissive={color}
                    emissiveIntensity={emissiveIntensity}
                    toneMapped={false}
                />
            </mesh>
            <pointLight position={[-6, 3.8, -2.6]} color={color} intensity={lightIntensity} distance={10} />
            <pointLight position={[0, 3.8, -2.6]} color={color} intensity={lightIntensity} distance={10} />
            <pointLight position={[7.4, 3.8, -2.9]} color={color} intensity={lightIntensity} distance={10} />
            <pointLight position={[-9.35, 3.8, 0]} color={color} intensity={lightIntensity} distance={8} />
            <pointLight position={[-9.35, 3.8, 7]} color={color} intensity={lightIntensity} distance={8} />
        </>
    )
}

// Suelo con textura de pino + colisión + paredes
export default function Floor({ lightsEnabled, lightColor, ...props }) {
    const texture = useTexture("ground-textures/coated_pine_diff_2k.jpg", (loadedTexture) => {
        loadedTexture.repeat.set(5, 5)
        loadedTexture.wrapS = THREE.RepeatWrapping
        loadedTexture.wrapT = THREE.RepeatWrapping
        loadedTexture.colorSpace = THREE.SRGBColorSpace
    })

    return (
        <group {...props} dispose={null}>
            <RigidBody type="fixed" colliders={false}>
                <CuboidCollider args={[10, 0.1, 6.6]} position={[0, -0.1, 3.4]} />
                <CuboidCollider args={[10, 3, 0.2]} position={[0, 3, -3.2]} />
                <CuboidCollider args={[0.2, 3, 10]} position={[-10, 3, 0]} />
                <CuboidCollider args={[0.2, 3, 10]} position={[10, 3, 0]} />
                <CuboidCollider args={[10, 3, 0.2]} position={[0, 3, 10]} />
            </RigidBody>
            <mesh position={[0, 0, 3.4]} receiveShadow={false} rotation-x={-Math.PI * 0.5}>
                <planeGeometry args={[20, 13.2]} />
                <meshStandardMaterial map={texture} />
            </mesh>
            <mesh position={[-10, 0, -3.35]} geometry={backWallGeometry} receiveShadow>
                <meshStandardMaterial color="#1e2a4a" roughness={0.8} metalness={0.1} />
            </mesh>
            <mesh position={[-10, 2.5, 3.4]} receiveShadow>
                <boxGeometry args={[0.3, 5, 13.2]} />
                <meshStandardMaterial color="#1e2a4a" roughness={0.8} metalness={0.1} />
            </mesh>
            <WallEdgeLights enabled={lightsEnabled} color={lightColor} />
        </group>
    )
}
