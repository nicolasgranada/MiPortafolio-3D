import { useEffect, useMemo, useRef } from "react"
import { useFrame } from "@react-three/fiber"
import { Vector3 } from "three"
import { getHour, getSunDirection } from "./dayCycle"
import { createSkyMaterial } from "./skyMaterial"

// Esfera invertida que sigue a la cámara: cielo y paisaje con TSL, sincronizados con la hora.
export default function SkyShader({ radius = 70 }) {
    const mesh = useRef()
    const sunDir = useMemo(() => new Vector3(), [])
    const sky = useMemo(() => createSkyMaterial(), [])

    useEffect(() => () => sky.material.dispose(), [sky])

    useFrame((state) => {
        mesh.current.position.copy(state.camera.position)
        sky.setSun(getSunDirection(getHour(), sunDir))
    })

    return (
        <mesh ref={mesh} renderOrder={-1} frustumCulled={false}>
            <sphereGeometry args={[radius, 32, 24]} />
            <primitive object={sky.material} attach="material" />
        </mesh>
    )
}
