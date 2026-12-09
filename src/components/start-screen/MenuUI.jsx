import { profile } from "../../data/portfolio"

export default function MenuUI({ visible, onStart, onOpenModal }) {
    return (
        <main className={`start-screen ${visible ? "is-visible" : "is-exiting"}`} aria-hidden={!visible} inert={!visible}>
            <header className="start-topbar">
                <a className="start-brand" href="#inicio" aria-label={`${profile.name}, inicio`}>
                    <span className="brand-mark">NG</span>
                    <span>{profile.name}</span>
                </a>
                <span className="start-edition">PORTAFOLIO INTERACTIVO <i /></span>
            </header>

            <section className="start-content" id="inicio">
                <p className="start-kicker">DISEÑO · TECNOLOGÍA · 3D</p>
                <h1>{profile.name}</h1>
                <p className="start-role">{profile.title}</p>
                <p className="start-description">
                    Explora mis proyectos y habilidades en una experiencia digital interactiva.
                </p>
                <div className="start-actions">
                    <button className="start-primary" type="button" onClick={onStart}>
                        Iniciar <span aria-hidden="true">↗</span>
                    </button>
                    <button className="start-secondary" type="button" onClick={() => onOpenModal("instructions")}>
                        Instrucciones
                    </button>
                    <button className="start-secondary" type="button" onClick={() => onOpenModal("credits")}>
                        Créditos
                    </button>
                </div>
            </section>

            <footer className="start-footer">
                <span>Una experiencia hecha para explorar</span>
                <span className="start-footer-hint">WASD / FLECHAS · ARRASTRA PARA MIRAR</span>
            </footer>
        </main>
    )
}
