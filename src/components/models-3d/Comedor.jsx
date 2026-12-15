import { useMemo } from "react"
import { useGLTF } from "@react-three/drei"
import { RigidBody } from "@react-three/rapier"
import * as THREE from "three"

const chairLegGeometry = new THREE.BoxGeometry(0.045, 0.43, 0.045)
const chairLegMaterial = new THREE.MeshStandardMaterial({ color: "#8b5e3c", roughness: 0.65 })
const tableLegGeometry = new THREE.BoxGeometry(0.065, 0.726, 0.065)
const missingLegPositions = [
    [0.025, 0.215, -0.215],
    [0.025, 0.215, 0.215],
]
const missingTableLegPositions = [
    [0.6055, 0.363, 0.3555],
    [-0.6055, 0.363, -0.3555],
    [0.6055, 0.363, -0.3555],
]

export default function Comedor({
    url,
    position,
    scale,
    materialColors = {},
    removeNodes = [],
    nodePositions = {},
}) {
    const { scene } = useGLTF(url)
    const model = useMemo(() => {
        const clone = scene.clone(true)
        const toRemove = []

        clone.traverse((object) => {
            const nodePosition = nodePositions[object.name]
            if (nodePosition) object.position.set(...nodePosition)
            if (removeNodes.includes(object.name) || removeNodes.includes(object.userData.name)) {
                toRemove.push(object)
            }
            if (object.isMesh) {
                object.castShadow = true
                object.receiveShadow = true
                const colorMaterial = (material) => {
                    const copy = material.clone()
                    const color = materialColors[copy.name]
                    if (color && copy.color) copy.color.set(color)
                    return copy
                }
                object.material = Array.isArray(object.material)
                    ? object.material.map(colorMaterial)
                    : colorMaterial(object.material)
            }
        })
        toRemove.forEach((object) => object.removeFromParent())

        for (const nodeName of Object.keys(nodePositions)) {
            const chair = clone.getObjectByName(nodeName)
            if (!chair) throw new Error(`comedor.glb is missing its ${nodeName} node`)
            for (const legPosition of missingLegPositions) {
                const leg = new THREE.Mesh(chairLegGeometry, chairLegMaterial)
                leg.position.set(...legPosition)
                leg.castShadow = true
                leg.receiveShadow = true
                chair.add(leg)
            }
        }

        const table = clone.getObjectByName("Empty_Table_Laneberg")
        const tableBase = clone.getObjectByName("Table_Laneberg_130190x80xH75")
        if (!table || !tableBase) throw new Error("comedor.glb is missing its table nodes")
        const tableMaterial = Array.isArray(tableBase.material) ? tableBase.material[0] : tableBase.material
        for (const legPosition of missingTableLegPositions) {
            const leg = new THREE.Mesh(tableLegGeometry, tableMaterial)
            leg.position.set(...legPosition)
            leg.castShadow = true
            leg.receiveShadow = true
            table.add(leg)
        }

        return clone
    }, [materialColors, nodePositions, removeNodes, scene])

    return (
        <RigidBody type="fixed" colliders="trimesh">
            <primitive object={model} position={position} scale={scale} />
        </RigidBody>
    )
}
