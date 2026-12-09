import { Environment, useTexture } from "@react-three/drei"
import * as THREE from "three"

const Ambience = ({ active = true }) => {
    const skyTexture = useTexture("/skybox/DaySkyHDRI065A_2K_TONEMAPPED.jpg", (texture) => {
        texture.mapping = THREE.EquirectangularReflectionMapping
        texture.colorSpace = THREE.SRGBColorSpace
    })

    return (
        <>
            {active && (
                <>
                    <Environment map={skyTexture} background backgroundIntensity={0.8} environmentIntensity={1.2} />
                    <fog attach="fog" args={["#8db8d8", 14, 32]} />
                    <hemisphereLight args={["#dbeafe", "#3b352e", 0.8]} />
                    <ambientLight intensity={0.5} />
                    <directionalLight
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
