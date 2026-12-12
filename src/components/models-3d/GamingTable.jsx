import { CuboidCollider, RigidBody } from "@react-three/rapier"

function Console() {
    return (
        <group position={[0.34, 0.61, -0.12]}>
            <mesh position={[0, 0.31, 0]} castShadow>
                <boxGeometry args={[0.2, 0.58, 0.14]} />
                <meshStandardMaterial color="#16181e" roughness={0.35} />
            </mesh>
            {[-0.13, 0.13].map((x) => (
                <mesh key={x} position={[x, 0.32, 0]} castShadow>
                    <capsuleGeometry args={[0.085, 0.46, 6, 12]} />
                    <meshStandardMaterial color="#f4f4f2" roughness={0.3} />
                </mesh>
            ))}
            <mesh position={[0, 0.025, 0]} castShadow>
                <cylinderGeometry args={[0.19, 0.19, 0.035, 24]} />
                <meshStandardMaterial color="#20232b" metalness={0.55} roughness={0.3} />
            </mesh>
            <mesh position={[0.04, 0.31, 0.076]}>
                <sphereGeometry args={[0.012, 8, 8]} />
                <meshBasicMaterial color="#5eead4" />
            </mesh>
        </group>
    )
}

function Controller() {
    return (
        <group position={[-0.28, 0.65, 0.18]} rotation-y={-0.18}>
            <mesh rotation-z={Math.PI / 2} castShadow>
                <capsuleGeometry args={[0.115, 0.35, 6, 12]} />
                <meshStandardMaterial color="#f8f8f6" roughness={0.28} />
            </mesh>
            <mesh position={[0, 0.105, 0.008]}>
                <boxGeometry args={[0.17, 0.018, 0.09]} />
                <meshStandardMaterial color="#252932" roughness={0.35} />
            </mesh>
            {[-0.11, 0.11].map((x) => (
                <mesh key={x} position={[x, 0.105, 0.045]}>
                    <cylinderGeometry args={[0.035, 0.035, 0.022, 16]} />
                    <meshStandardMaterial color="#30343d" roughness={0.4} />
                </mesh>
            ))}
            {[
                [-0.23, 0.09, "#37a9e8"],
                [-0.18, 0.14, "#ed6687"],
                [-0.13, 0.09, "#5acb79"],
                [-0.18, 0.04, "#f2c84b"],
            ].map(([x, y, color]) => (
                <mesh key={color} position={[x, y, 0.04]}>
                    <sphereGeometry args={[0.018, 10, 8]} />
                    <meshStandardMaterial color={color} roughness={0.35} />
                </mesh>
            ))}
            <mesh position={[0.23, 0.09, 0.04]}>
                <boxGeometry args={[0.065, 0.065, 0.018]} />
                <meshStandardMaterial color="#343842" roughness={0.4} />
            </mesh>
        </group>
    )
}

export default function GamingTable() {
    return (
        <group position={[7.65, 0, 5]}>
            <RigidBody type="fixed" colliders={false}>
                <CuboidCollider args={[0.73, 0.32, 0.48]} position={[0, 0.32, 0]} />
                <mesh position={[0, 0.56, 0]} castShadow receiveShadow>
                    <boxGeometry args={[1.46, 0.09, 0.96]} />
                    <meshStandardMaterial color="#70472f" roughness={0.55} />
                </mesh>
                {[-0.63, 0.63].flatMap((x) => [-0.38, 0.38].map((z) => (
                    <mesh key={`${x}-${z}`} position={[x, 0.27, z]} castShadow>
                        <boxGeometry args={[0.08, 0.54, 0.08]} />
                        <meshStandardMaterial color="#4b3022" roughness={0.65} />
                    </mesh>
                )))}
                <Console />
                <Controller />
            </RigidBody>
        </group>
    )
}
