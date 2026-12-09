import { useEffect, useMemo, useRef } from "react"
import { useFrame, useThree } from "@react-three/fiber"
import * as THREE from "three"

const seededRandom = (seed) => {
    const value = Math.sin(seed * 12.9898) * 43758.5453
    return value - Math.floor(value)
}

export default function EscenaInicio() {
    const core = useRef()
    const ring = useRef()
    const cameraRef = useRef()
    const camera = useThree((state) => state.camera)
    const particles = useMemo(() => {
        const positions = new Float32Array(240)
        for (let i = 0; i < positions.length; i += 3) {
            positions[i] = (seededRandom(i + 1) - 0.5) * 22
            positions[i + 1] = (seededRandom(i + 2) - 0.5) * 12
            positions[i + 2] = -seededRandom(i + 3) * 14
        }
        return positions
    }, [])
    const cameraTarget = useRef(new THREE.Vector3())

    useEffect(() => {
        cameraRef.current = camera
        camera.position.set(0, 1.5, 18)
        camera.lookAt(0, 0, 0)
    }, [camera])

    useFrame((state, delta) => {
        if (core.current) {
            core.current.rotation.y += delta * 0.18
            core.current.rotation.x += delta * 0.08
        }
        if (ring.current) ring.current.rotation.z += delta * 0.12

        const activeCamera = cameraRef.current
        if (!activeCamera) return
        const pointer = state.pointer
        activeCamera.position.x = THREE.MathUtils.damp(activeCamera.position.x, pointer.x * 0.28, 1.8, delta)
        activeCamera.position.y = THREE.MathUtils.damp(activeCamera.position.y, 1.5 + pointer.y * 0.18, 1.8, delta)
        cameraTarget.current.set(pointer.x * 0.08, pointer.y * 0.05, 0)
        activeCamera.lookAt(cameraTarget.current)
    })

    return (
        <>
            <color attach="background" args={["#070a12"]} />
            <fog attach="fog" args={["#070a12", 12, 30]} />
            <ambientLight intensity={0.5} />
            <pointLight position={[4, 4, 6]} intensity={70} color="#67e8f9" distance={18} />
            <pointLight position={[-5, -1, 2]} intensity={55} color="#8b5cf6" distance={16} />
            <spotLight position={[0, 7, 4]} intensity={55} angle={0.45} penumbra={0.8} color="#ffffff" />

            <mesh ref={core}>
                <icosahedronGeometry args={[2.15, 2]} />
                <meshPhysicalMaterial
                    color="#a5f3fc"
                    metalness={0.58}
                    roughness={0.2}
                    clearcoat={0.9}
                    clearcoatRoughness={0.14}
                    emissive="#164e63"
                    emissiveIntensity={0.28}
                />
            </mesh>
            <mesh rotation={[0.8, 0.3, 0.2]}>
                <icosahedronGeometry args={[2.3, 1]} />
                <meshBasicMaterial color="#67e8f9" wireframe transparent opacity={0.16} />
            </mesh>
            <mesh ref={ring} rotation={[0.95, 0.2, 0]}>
                <torusGeometry args={[3.15, 0.018, 8, 160]} />
                <meshStandardMaterial color="#a78bfa" metalness={0.7} roughness={0.25} emissive="#5b21b6" emissiveIntensity={0.4} />
            </mesh>
            <mesh rotation={[0.35, -0.5, 0.85]}>
                <torusGeometry args={[3.5, 0.009, 6, 160]} />
                <meshBasicMaterial color="#5eead4" transparent opacity={0.48} />
            </mesh>

            <points>
                <bufferGeometry>
                    <bufferAttribute attach="attributes-position" args={[particles, 3]} />
                </bufferGeometry>
                <pointsMaterial color="#dbeafe" size={0.035} sizeAttenuation transparent opacity={0.65} depthWrite={false} />
            </points>
        </>
    )
}
