import { useEffect, useRef } from "react"
import { useProgress } from "@react-three/drei"

export default function PantallaCarga({ visible, sceneReady, onComplete }) {
    const { active, errors, progress } = useProgress()
    const completed = useRef(false)
    const percentage = Math.round(progress)

    useEffect(() => {
        if (!visible) {
            completed.current = false
            return undefined
        }
        if (!sceneReady || active || progress < 100 || completed.current) return undefined

        const timer = window.setTimeout(() => {
            completed.current = true
            onComplete()
        }, 450)
        return () => window.clearTimeout(timer)
    }, [active, onComplete, progress, sceneReady, visible])

    if (!visible) return null

    return (
        <section className="loading-screen" role="status" aria-live="polite">
            <p className="start-kicker">PREPARANDO LA EXPERIENCIA</p>
            <h2>Un momento...</h2>
            <p className="loading-copy">{active ? "Cargando escenas y recursos 3D" : "Preparando el recorrido"}</p>
            <div className="loading-track" role="progressbar" aria-label="Carga del portafolio" aria-valuemin={0} aria-valuemax={100} aria-valuenow={percentage}>
                <span style={{ width: `${percentage}%` }} />
            </div>
            <p className="loading-percentage">{percentage}%</p>
            {errors.length > 0 && <p className="loading-error" role="alert">No se pudieron cargar algunos recursos.</p>}
        </section>
    )
}
