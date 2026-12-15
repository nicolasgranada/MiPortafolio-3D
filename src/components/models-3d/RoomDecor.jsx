import { CuboidCollider, RigidBody } from "@react-three/rapier"
import BlenderModel from "./BlenderModel"

const HIDDEN_PLANT_NODES = ["Plane"]
const PLANT_MATERIAL_COLORS = {
    Ceramic: "#b76c50",
    Dirt: "#38271d",
    Stalk: "#347d48",
    Leaf: "#4f9b58",
}

const Plant = ({ position }) => (
    <RigidBody type="fixed" colliders={false} position={position}>
        <CuboidCollider args={[0.66, 0.72, 0.66]} position={[0, 0.72, 0]} />
        <BlenderModel
            url="/models/planta.glb"
            position={[0, 0.08, 0]}
            scale={0.20}
            hideNodes={HIDDEN_PLANT_NODES}
            materialColors={PLANT_MATERIAL_COLORS}
        />
    </RigidBody>
)

const DeskPlanter = () => (
    <group position={[2.5, 2.01, -1.68]}>
        <mesh castShadow receiveShadow>
            <cylinderGeometry args={[0.2, 0.15, 0.32, 20, 1, true]} />
            <meshStandardMaterial color="#c66b4b" roughness={0.7} />
        </mesh>
        <mesh position={[0, 0.15, 0]} castShadow>
            <torusGeometry args={[0.19, 0.02, 8, 24]} />
            <meshStandardMaterial color="#e08a63" roughness={0.62} />
        </mesh>
        <mesh position={[0, 0.145, 0]}>
            <cylinderGeometry args={[0.16, 0.16, 0.012, 20]} />
            <meshStandardMaterial color="#3f241c" roughness={0.9} />
        </mesh>
    </group>
)

const SideTable = () => (
    <RigidBody
        type="fixed"
        position={[7.4, 0, 1.1]}
        colliders={false}
    >
        <CuboidCollider args={[0.7, 0.06, 0.7]} position={[0, 1.44, 0]} />
        {[-0.52, 0.52].flatMap((x) => [-0.52, 0.52].map((z) => (
            <CuboidCollider key={`table-leg-collider-${x}-${z}`} args={[0.04, 0.7, 0.04]} position={[x, 0.7, z]} />
        )))}
        <CuboidCollider args={[0.2, 0.25, 0.2]} position={[0, 1.78, 0]} />
        <mesh position={[0, 1.44, 0]} castShadow receiveShadow>
            <cylinderGeometry args={[0.72, 0.72, 0.08, 32]} />
            <meshPhysicalMaterial color="#b7e7ed" transparent opacity={0.42} roughness={0.12} metalness={0.08} />
        </mesh>
        {[-0.52, 0.52].flatMap((x) => [-0.52, 0.52].map((z) => (
            <mesh key={`table-leg-${x}-${z}`} position={[x, 0.7, z]} castShadow>
                <cylinderGeometry args={[0.035, 0.045, 1.4, 12]} />
                <meshStandardMaterial color="#aebbc4" metalness={0.78} roughness={0.24} />
            </mesh>
        )))}
        <mesh position={[0, 1.72, 0]} scale={[0.18, 0.2, 0.18]} castShadow>
            <sphereGeometry args={[1, 16, 12]} />
            <meshPhysicalMaterial color="#c7f5f2" transparent opacity={0.36} roughness={0.08} />
        </mesh>
        <mesh position={[0, 1.94, 0]} castShadow>
            <cylinderGeometry args={[0.095, 0.12, 0.2, 16]} />
            <meshPhysicalMaterial color="#c7f5f2" transparent opacity={0.36} roughness={0.08} />
        </mesh>
        <mesh position={[0, 2.04, 0]} rotation-x={Math.PI / 2}>
            <torusGeometry args={[0.095, 0.012, 8, 20]} />
            <meshStandardMaterial color="#d7f7f5" roughness={0.2} />
        </mesh>
        {[
            { x: -0.07, z: 0, color: "#f4a6b8" },
            { x: 0.04, z: 0.04, color: "#f6d365" },
            { x: 0.07, z: -0.05, color: "#b9a2e8" },
        ].map(({ x, z, color }) => (
            <group key={color}>
                <mesh position={[x * 0.45, 1.97, z * 0.45]} rotation-z={-x}>
                    <cylinderGeometry args={[0.008, 0.012, 0.48, 6]} />
                    <meshStandardMaterial color="#4b8b4d" />
                </mesh>
                <mesh position={[x, 2.22, z]} castShadow>
                    <sphereGeometry args={[0.065, 10, 8]} />
                    <meshStandardMaterial color={color} roughness={0.7} />
                </mesh>
            </group>
        ))}
    </RigidBody>
)

export default function RoomDecor() {
    return (
        <>
            <Plant position={[5.8, 0, 8.6]} />
            <Plant position={[-9.05, 0, 8.45]} />
            <DeskPlanter />
            <SideTable />
        </>
    )
}
