import { CuboidCollider, RigidBody } from "@react-three/rapier"
import * as THREE from "three"

const roundedRect = (width, depth, radius) => {
    const shape = new THREE.Shape()
    const x = width / 2
    const z = depth / 2
    shape.moveTo(-x + radius, -z)
    shape.lineTo(x - radius, -z)
    shape.quadraticCurveTo(x, -z, x, -z + radius)
    shape.lineTo(x, z - radius)
    shape.quadraticCurveTo(x, z, x - radius, z)
    shape.lineTo(-x + radius, z)
    shape.quadraticCurveTo(-x, z, -x, z - radius)
    shape.lineTo(-x, -z + radius)
    shape.quadraticCurveTo(-x, -z, -x + radius, -z)
    return shape
}

const tableTopGeometry = new THREE.ExtrudeGeometry(roundedRect(2.5, 1.45, 0.16), {
    depth: 0.14,
    bevelEnabled: true,
    bevelSegments: 2,
    bevelSize: 0.035,
    bevelThickness: 0.025,
    curveSegments: 3,
})
tableTopGeometry.rotateX(-Math.PI / 2)

const chairSeatGeometry = new THREE.ExtrudeGeometry(roundedRect(0.74, 0.66, 0.12), {
    depth: 0.11,
    bevelEnabled: true,
    bevelSegments: 2,
    bevelSize: 0.025,
    bevelThickness: 0.02,
    curveSegments: 3,
})
chairSeatGeometry.rotateX(-Math.PI / 2)

const tableLegGeometry = new THREE.CylinderGeometry(0.045, 0.065, 0.76, 8)
const chairLegGeometry = new THREE.BoxGeometry(0.065, 0.44, 0.065)
const chairBackPostGeometry = new THREE.BoxGeometry(0.065, 1.15, 0.065)
const chairSlatGeometry = new THREE.BoxGeometry(0.13, 0.46, 0.055)
const chairRailGeometry = new THREE.BoxGeometry(0.66, 0.06, 0.06)

const largePotGeometry = new THREE.LatheGeometry([
    new THREE.Vector2(0.26, 0),
    new THREE.Vector2(0.3, 0.05),
    new THREE.Vector2(0.39, 0.57),
    new THREE.Vector2(0.42, 0.67),
    new THREE.Vector2(0.37, 0.67),
    new THREE.Vector2(0.34, 0.58),
    new THREE.Vector2(0.27, 0.12),
    new THREE.Vector2(0, 0.12),
], 12)

const smallPotGeometry = new THREE.LatheGeometry([
    new THREE.Vector2(0.16, 0),
    new THREE.Vector2(0.19, 0.04),
    new THREE.Vector2(0.21, 0.26),
    new THREE.Vector2(0.18, 0.26),
    new THREE.Vector2(0.16, 0.08),
    new THREE.Vector2(0, 0.08),
], 10)

const soilGeometry = new THREE.CylinderGeometry(0.34, 0.34, 0.035, 12)
const smallSoilGeometry = new THREE.CylinderGeometry(0.17, 0.17, 0.025, 10)
const leafGeometry = (() => {
    const geometry = new THREE.BufferGeometry()
    const lengthSegments = 8
    const widthSegments = 4
    const vertices = []
    const indices = []

    for (let row = 0; row <= lengthSegments; row += 1) {
        const t = row / lengthSegments
        const width = Math.pow(Math.sin(Math.PI * t), 0.8) * 0.23

        for (let column = 0; column <= widthSegments; column += 1) {
            const across = (column / widthSegments) * 2 - 1
            vertices.push(
                0.18 * t * t + across * width,
                1.18 * t,
                0.08 * Math.sin(Math.PI * t) * (1 - across * across),
            )
        }
    }

    for (let row = 0; row < lengthSegments; row += 1) {
        for (let column = 0; column < widthSegments; column += 1) {
            const a = row * (widthSegments + 1) + column
            const b = a + widthSegments + 1
            indices.push(a, b, a + 1, b, b + 1, a + 1)
        }
    }

    geometry.setAttribute("position", new THREE.Float32BufferAttribute(vertices, 3))
    geometry.setIndex(indices)
    geometry.computeVertexNormals()
    return geometry
})()

const stemGeometry = new THREE.CylinderGeometry(0.009, 0.014, 1.18, 5)
const succulentLeafGeometry = new THREE.SphereGeometry(1, 8, 6)

const materials = {
    tableWood: new THREE.MeshStandardMaterial({ color: "#795033", roughness: 0.6 }),
    chairWood: new THREE.MeshStandardMaterial({ color: "#70472f", roughness: 0.6 }),
    seat: new THREE.MeshStandardMaterial({ color: "#e5d7c3", roughness: 0.82 }),
    planter: new THREE.MeshStandardMaterial({ color: "#b76c50", roughness: 0.76 }),
    smallPlanter: new THREE.MeshStandardMaterial({ color: "#c27a5d", roughness: 0.74 }),
    soil: new THREE.MeshStandardMaterial({ color: "#38271d", roughness: 0.96 }),
    stem: new THREE.MeshStandardMaterial({ color: "#4b8b4d", roughness: 0.78 }),
    succulent: new THREE.MeshStandardMaterial({ color: "#69a96b", roughness: 0.76 }),
    succulentLight: new THREE.MeshStandardMaterial({ color: "#91bd75", roughness: 0.76 }),
}

const leafMaterials = ["#347d48", "#438c4f", "#286b40"].map((color) => (
    new THREE.MeshStandardMaterial({ color, roughness: 0.78, side: THREE.DoubleSide })
))

const chairs = [
    { position: [-0.78, 0, 1.25], rotation: 0 },
    { position: [0.78, 0, 1.25], rotation: 0 },
    { position: [-0.78, 0, -1.25], rotation: Math.PI },
    { position: [0.78, 0, -1.25], rotation: Math.PI },
]

function DiningChair({ position, rotation }) {
    return (
        <RigidBody type="fixed" colliders={false} position={position} rotation={[0, rotation, 0]}>
            <CuboidCollider args={[0.38, 0.075, 0.34]} position={[0, 0.485, 0]} />
            {[-0.28, 0.28].map((x) => (
                <CuboidCollider key={`front-collider-${x}`} args={[0.045, 0.22, 0.045]} position={[x, 0.22, -0.24]} />
            ))}
            {[-0.28, 0.28].map((x) => (
                <CuboidCollider key={`back-collider-${x}`} args={[0.045, 0.575, 0.045]} position={[x, 0.575, 0.26]} />
            ))}
            <CuboidCollider args={[0.34, 0.25, 0.045]} position={[0, 0.91, 0.26]} />
            <group>
                <mesh geometry={chairSeatGeometry} material={materials.seat} position={[0, 0.43, 0]} castShadow receiveShadow />
                {[-0.28, 0.28].map((x) => (
                    <mesh
                        key={`front-${x}`}
                        geometry={chairLegGeometry}
                        material={materials.chairWood}
                        position={[x, 0.22, -0.24]}
                        castShadow
                    />
                ))}
                {[-0.28, 0.28].map((x) => (
                    <mesh
                        key={`back-${x}`}
                        geometry={chairBackPostGeometry}
                        material={materials.chairWood}
                        position={[x, 0.575, 0.26]}
                        castShadow
                    />
                ))}
                {[-0.21, 0, 0.21].map((x) => (
                    <mesh
                        key={`slat-${x}`}
                        geometry={chairSlatGeometry}
                        material={materials.chairWood}
                        position={[x, 0.91, 0.26]}
                        castShadow
                    />
                ))}
                {[0.67, 1.15].map((y) => (
                    <mesh
                        key={`rail-${y}`}
                        geometry={chairRailGeometry}
                        material={materials.chairWood}
                        position={[0, y, 0.26]}
                        castShadow
                    />
                ))}
            </group>
        </RigidBody>
    )
}

function LargePlant({ position }) {
    return (
        <RigidBody type="fixed" colliders={false} position={position}>
            <CuboidCollider args={[0.43, 0.34, 0.43]} position={[0, 0.34, 0]} />
            <CuboidCollider args={[0.52, 0.62, 0.52]} position={[0, 1.3, 0]} />
            <group>
                <mesh geometry={largePotGeometry} material={materials.planter} castShadow receiveShadow />
                <mesh geometry={soilGeometry} material={materials.soil} position={[0, 0.59, 0]} />
                {Array.from({ length: 9 }, (_, index) => {
                    const angle = index * 2.4
                    const tilt = 0.28 + (index % 4) * 0.12
                    return (
                        <group key={index} position={[0, 0.61, 0]} rotation={[tilt, angle, 0]} scale={0.82 + (index % 3) * 0.1}>
                            <mesh geometry={leafGeometry} material={leafMaterials[index % leafMaterials.length]} castShadow />
                            <mesh
                                geometry={stemGeometry}
                                material={materials.stem}
                                position={[0.025, 0.58, 0.025]}
                            />
                        </group>
                    )
                })}
            </group>
        </RigidBody>
    )
}

function TableSucculent() {
    return (
        <RigidBody type="fixed" colliders={false} position={[-0.82, 0.94, 0]}>
            <CuboidCollider args={[0.22, 0.25, 0.22]} position={[0, 0.28, 0]} />
            <group>
                <mesh geometry={smallPotGeometry} material={materials.smallPlanter} castShadow receiveShadow />
                <mesh geometry={smallSoilGeometry} material={materials.soil} position={[0, 0.25, 0]} />
                {Array.from({ length: 8 }, (_, index) => {
                    const angle = (index / 8) * Math.PI * 2
                    return (
                        <group
                            key={index}
                            position={[Math.cos(angle) * 0.08, 0.31, Math.sin(angle) * 0.08]}
                            rotation={[0, angle, -0.58]}
                        >
                            <mesh
                                geometry={succulentLeafGeometry}
                                material={index % 2 ? materials.succulent : materials.succulentLight}
                                scale={[0.1, 0.21, 0.08]}
                                castShadow
                            />
                        </group>
                    )
                })}
                <mesh geometry={succulentLeafGeometry} material={materials.succulent} position={[0, 0.43, 0]} scale={[0.1, 0.2, 0.1]} castShadow />
            </group>
        </RigidBody>
    )
}

function DiningTable() {
    return (
        <RigidBody type="fixed" colliders={false}>
            <CuboidCollider args={[1.25, 0.1, 0.73]} position={[0, 0.85, 0]} />
            {[-0.92, 0.92].flatMap((x) => [-0.48, 0.48].map((z) => (
                <CuboidCollider key={`table-collider-${x}-${z}`} args={[0.06, 0.39, 0.06]} position={[x, 0.39, z]} />
            )))}
            <group>
                <mesh geometry={tableTopGeometry} material={materials.tableWood} position={[0, 0.78, 0]} castShadow receiveShadow />
                {[-0.92, 0.92].flatMap((x) => [-0.48, 0.48].map((z) => (
                    <mesh
                        key={`table-leg-${x}-${z}`}
                        geometry={tableLegGeometry}
                        material={materials.tableWood}
                        position={[x, 0.39, z]}
                        rotation={[z * 0.08, 0, -x * 0.08]}
                        castShadow
                    />
                )))}
            </group>
        </RigidBody>
    )
}

export default function ZonaComedor({
    position = [-4.7, 0, 5],
    rotation = [0, 0, 0],
    scale = 1,
    plantPosition = [2.35, 0, -0.78],
}) {
    return (
        <group name="ZonaComedor" position={position} rotation={rotation} scale={scale} dispose={null}>
            <DiningTable />
            {chairs.map((chair, index) => <DiningChair key={index} {...chair} />)}
            <TableSucculent />
            <LargePlant position={plantPosition} />
        </group>
    )
}
