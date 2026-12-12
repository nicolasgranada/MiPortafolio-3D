import { useRef } from "react"
import { useFrame, useThree } from "@react-three/fiber"
import { Environment, useTexture } from "@react-three/drei"
import * as THREE from "three"
import SkyShader from "./shaders/SkyShader"
import { getHour, getSunDirection } from "./shaders/dayCycle"

const NIGHT_LIGHT = new THREE.Color("#8fa8ff")
const DAY_LIGHT = new THREE.Color("#fff4e0")
const DUSK_LIGHT = new THREE.Color("#ffb98a")
const NIGHT_FOG = new THREE.Color("#0a1226")
const DAY_FOG = new THREE.Color("#8db8d8")
const DUSK_FOG = new THREE.Color("#c98a6a")
const sun = new THREE.Vector3()

const Ambience = ({ active = true }) => {
    const supportsTSL = useThree((state) => state.gl.isWebGPURenderer)
    const skyTexture = useTexture("/skybox/DaySkyHDRI065A_2K_TONEMAPPED.jpg", (texture) => {
        texture.mapping = THREE.EquirectangularReflectionMapping
        texture.colorSpace = THREE.SRGBColorSpace
    })
    const fog = useRef()
    const hemisphere = useRef()
    const ambient = useRef()
    const sunLight = useRef()

    // Iluminación y niebla siguen la misma hora que el cielo
    useFrame(({ scene }) => {
        if (!sunLight.current) return
        const elevation = getSunDirection(getHour(), sun).y
        const day = THREE.MathUtils.smoothstep(elevation, -0.08, 0.25)
        const dusk = THREE.MathUtils.clamp(1 - Math.abs(elevation) * 3.5, 0, 1)

        sunLight.current.position.set(sun.x * 12, 4 + Math.max(elevation, 0) * 8, 6)
        sunLight.current.intensity = 0.35 + 2.25 * day
        sunLight.current.color.copy(NIGHT_LIGHT).lerp(DAY_LIGHT, day).lerp(DUSK_LIGHT, dusk * 0.8)
        hemisphere.current.intensity = 0.15 + 0.65 * day
        ambient.current.intensity = 0.15 + 0.35 * day
        fog.current.color.copy(NIGHT_FOG).lerp(DAY_FOG, day).lerp(DUSK_FOG, dusk * 0.7)
        scene.environmentIntensity = 0.15 + 1.05 * day
        scene.backgroundIntensity = 0.15 + 0.65 * day
    })

    return (
        <>
            {active && (
                <>
                    {supportsTSL && <SkyShader />}
                    <Environment map={skyTexture} background={!supportsTSL} backgroundIntensity={0.8} environmentIntensity={1.2} />
                    <fog ref={fog} attach="fog" args={["#8db8d8", 14, 32]} />
                    <hemisphereLight ref={hemisphere} args={["#dbeafe", "#3b352e", 0.8]} />
                    <ambientLight ref={ambient} intensity={0.5} />
                    <directionalLight
                        ref={sunLight}
                        position={[6, 10, 5]}
                        intensity={2.6}
                        castShadow
                        shadow-mapSize={[2048, 2048]}
                        shadow-camera-left={-10}
                        shadow-camera-right={10}
                        shadow-camera-top={10}
                        shadow-camera-bottom={-10}
                    />
                    <directionalLight position={[-6, 6, -4]} intensity={0.9} color="#d6e8ff" />
                    <pointLight position={[1.6, 2.2, -2]} intensity={6} color="#ffb454" distance={8} />
                    <pointLight position={[0, 4, 0]} intensity={8} color="#ffe4c4" distance={12} />
                </>
            )}
        </>
    )
}

export default Ambience
