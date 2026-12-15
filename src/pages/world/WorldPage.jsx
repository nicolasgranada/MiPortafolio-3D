import { Suspense, useCallback, useMemo, useRef, useState } from "react"
import { Canvas, useFrame, useThree } from "@react-three/fiber"
import { KeyboardControls } from "@react-three/drei"
import * as THREE from "three"
import EscenaInicio from "../../components/start-screen/EscenaInicio"
import MenuUI from "../../components/start-screen/MenuUI"
import Modales from "../../components/start-screen/Modales"
import PantallaCarga from "../../components/start-screen/PantallaCarga"
import { Hud, Panels } from "../../components/ui/Overlay"
import EscenaPortafolio from "./EscenaPortafolio"

function CameraTransition({ onComplete }) {
    const { camera } = useThree()
    const startPosition = useRef(null)
    const elapsed = useRef(0)
    const completed = useRef(false)
    const destination = useMemo(() => new THREE.Vector3(0, 3.2, 12), [])

    useFrame((_, delta) => {
        if (!startPosition.current) startPosition.current = camera.position.clone()
        elapsed.current += delta
        const progress = Math.min(elapsed.current / 1.8, 1)
        const eased = progress * progress * (3 - 2 * progress)
        camera.position.lerpVectors(startPosition.current, destination, eased)
        camera.lookAt(0, THREE.MathUtils.lerp(0, 1.6, eased), THREE.MathUtils.lerp(0, 4, eased))

        if (progress === 1 && !completed.current) {
            completed.current = true
            onComplete()
        }
    })

    return null
}

const WorldPage = () => {
    const [engine, setEngine] = useState("detectando…")
    const [panel, setPanel] = useState(null)
    const [project, setProject] = useState(null)
    const [stage, setStage] = useState("start")
    const [sceneReady, setSceneReady] = useState(false)
    const [activeModal, setActiveModal] = useState(null)
    const [lightsEnabled, setLightsEnabled] = useState(true)
    const [lightColor, setLightColor] = useState("#5eead4")

    const map = useMemo(() => [
        { name: "forward", keys: ["ArrowUp", "KeyW"] },
        { name: "back", keys: ["ArrowDown", "KeyS"] },
        { name: "left", keys: ["ArrowLeft", "KeyA"] },
        { name: "right", keys: ["ArrowRight", "KeyD"] },
        { name: "jump", keys: ["Space"] },
        { name: "interact", keys: ["KeyE"] },
    ], [])

    // WebGPU si está disponible; si no, WebGPURenderer con backend WebGL (los shaders TSL siguen funcionando).
    // Último recurso: WebGLRenderer clásico (la escena usa materiales estándar sin shaders).
    const createRenderer = useCallback(async (props) => {
        const { WebGPURenderer } = await import("three/webgpu")
        try {
            const hasWebGPU = Boolean(navigator.gpu && (await navigator.gpu.requestAdapter()))
            const renderer = new WebGPURenderer({ ...props, forceWebGL: !hasWebGPU })
            await renderer.init()
            setEngine(hasWebGPU ? "WebGPU" : "WebGL (respaldo)")
            return renderer
        } catch (e) {
            console.warn("WebGPURenderer no disponible, usando WebGLRenderer", e)
        }
        setEngine("WebGL (clásico)")
        return new THREE.WebGLRenderer(props)
    }, [])

    const startPortfolio = useCallback(() => {
        setSceneReady(false)
        setActiveModal(null)
        setStage("loading")
    }, [])
    const onSceneReady = useCallback(() => setSceneReady(true), [])
    const onLoadingComplete = useCallback(() => setStage("transition"), [])
    const onTransitionComplete = useCallback(() => setStage("portfolio"), [])
    const onProjectSelect = useCallback((selectedProject) => {
        setPanel(null)
        setProject(selectedProject)
    }, [])
    const setPortfolioPanel = useCallback((nextPanel) => {
        setProject(null)
        setPanel(nextPanel)
    }, [])

    return (
        <>
            <KeyboardControls map={map}>
                <Canvas shadows camera={{ position: [0, 1.5, 18], fov: 50 }} gl={createRenderer} dpr={[1, 1.5]}>
                    {(stage === "start" || stage === "loading") && <EscenaInicio />}
                    {stage !== "start" && (
                        <Suspense fallback={null}>
                            <EscenaPortafolio
                                visible={stage === "transition" || stage === "portfolio"}
                                navigable={stage === "portfolio"}
                                onReady={onSceneReady}
                                onProjectSelect={onProjectSelect}
                                lightsEnabled={lightsEnabled}
                                lightColor={lightColor}
                            />
                        </Suspense>
                    )}
                    {stage === "transition" && <CameraTransition onComplete={onTransitionComplete} />}
                </Canvas>
            </KeyboardControls>
            <MenuUI visible={stage === "start"} onStart={startPortfolio} onOpenModal={setActiveModal} />
            <Modales activeModal={stage === "start" ? activeModal : null} onClose={() => setActiveModal(null)} />
            <PantallaCarga visible={stage === "loading"} sceneReady={sceneReady} onComplete={onLoadingComplete} />
            {stage === "transition" && <div className="transition-curtain" aria-hidden="true" />}
            {stage === "portfolio" && (
                <>
                    <Hud
                        panel={panel}
                        setPanel={setPortfolioPanel}
                        engine={engine}
                        lightsEnabled={lightsEnabled}
                        setLightsEnabled={setLightsEnabled}
                        lightColor={lightColor}
                        setLightColor={setLightColor}
                    />
                    <Panels panel={panel} setPanel={setPortfolioPanel} project={project} setProject={setProject} />
                </>
            )}
        </>
    )
}

export default WorldPage
