import { useEffect, useRef } from "react"
import { profile } from "../../data/portfolio"

const instructions = [
    { key: "Arrastrar", title: "Orbita la cámara", detail: "Mantén el clic izquierdo y arrastra para mirar alrededor." },
    { key: "Rueda", title: "Acércate o aléjate", detail: "Usa la rueda del ratón para controlar el zoom." },
    { key: "W A S D", title: "Recorre la escena", detail: "Muévete con WASD o con las flechas del teclado. Espacio permite saltar." },
    { key: "E", title: "Agarra y suelta objetos", detail: "Acércate al balón o al cubo rosado y pulsa E para agarrarlo; vuelve a pulsarla para soltarlo." },
    { key: "Clic", title: "Descubre proyectos", detail: "Selecciona los objetos y puntos interactivos para ver más información." },
]

export default function Modales({ activeModal, onClose }) {
    const dialog = useRef(null)

    useEffect(() => {
        if (!activeModal) return undefined
        dialog.current?.focus()
        const onKeyDown = (event) => {
            if (event.key === "Escape") onClose()
        }
        window.addEventListener("keydown", onKeyDown)
        return () => window.removeEventListener("keydown", onKeyDown)
    }, [activeModal, onClose])

    if (!activeModal) return null

    const isInstructions = activeModal === "instructions"
    const title = isInstructions ? "Cómo explorar" : "Créditos"

    return (
        <div
            className="start-modal-backdrop"
            onMouseDown={(event) => {
                if (event.target === event.currentTarget) onClose()
            }}
        >
            <section
                ref={dialog}
                className="start-modal"
                role="dialog"
                aria-modal="true"
                aria-labelledby="start-modal-title"
                tabIndex={-1}
            >
                <button className="start-modal-close" type="button" onClick={onClose} aria-label="Cerrar">
                    ×
                </button>
                <p className="start-kicker">{isInstructions ? "CONTROLES" : "INFORMACIÓN"}</p>
                <h2 id="start-modal-title">{title}</h2>
                {isInstructions ? (
                    <>
                        <div className="instruction-grid">
                            {instructions.map((item) => (
                                <article className="instruction-item" key={item.title}>
                                    <kbd>{item.key}</kbd>
                                    <div>
                                        <h3>{item.title}</h3>
                                        <p>{item.detail}</p>
                                    </div>
                                </article>
                            ))}
                        </div>
                        <p className="touch-tip">
                            En móvil: desliza para girar la cámara, pellizca para hacer zoom y toca los objetos para abrirlos.
                        </p>
                    </>
                ) : (
                    <div className="credits-content">
                        <p><strong>{profile.name}</strong> · {profile.title}</p>
                        <p>Experiencia creada con React, Three.js, React Three Fiber, Drei y Rapier; renderizado WebGPU con respaldo WebGL.</p>
                        <p>Modelos 3D propios y tipografía Fjalla One.</p>
                        <div className="credits-links">
                            <a href={profile.github} target="_blank" rel="noreferrer">GitHub</a>
                            <a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
                            <a href={`mailto:${profile.email}`}>Correo</a>
                        </div>
                    </div>
                )}
            </section>
        </div>
    )
}
