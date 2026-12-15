# Portafolio Web 3D · Nicolás Granada

Portafolio interactivo en 3D: una oficina de desarrollador que se recorre desde el navegador. Allí presento quién soy, mis habilidades y mis proyectos, y cómo contactarme.

**Demo:** https://mi-portafolio-3-d.vercel.app/
**Autor:** Nicolás Granada · Ingeniería de Sistemas, Universidad del Valle (Cali, Colombia)
**Contacto:** [Correo](mailto:granada.nicolas@correounivalle.edu.co) · [LinkedIn](https://www.linkedin.com/in/nicofer10/) · [GitHub](https://github.com/nicolasgranada)

---

## ¿Qué encontrarás?

- **Pantalla de inicio** con menú, instrucciones, créditos, pantalla de carga con progreso y transición animada de cámara hacia la oficina.
- **Oficina 3D** con escritorio, monitor con código, televisor con un videojuego dibujado en tiempo real, biblioteca, ventana, sala de estar y comedor.
- **Cielo con paisaje que amanece y anochece** según la hora real de quien visita (con control manual de la hora).
- **Tres proyectos** como objetos flotantes con brillo animado: al hacer clic se abre un panel con imagen, descripción, tecnologías y enlace.
- **Paneles** de *Sobre mí*, *Habilidades*, *Contacto* y *Documentación*.
- **Avatar** con modelo propio de Blender: camina, salta, balancea los brazos y puede agarrar objetos.
- **Control de luces** (encender, apagar y cambiar el color) y selector de hora del día.

## Controles

| Acción | Cómo |
|---|---|
| Orbitar la cámara | Mantener clic y arrastrar |
| Zoom | Rueda del mouse |
| Mover al avatar | `W A S D` o flechas |
| Saltar | `Espacio` |
| Agarrar / soltar el balón o el cubo rosado | `E` |
| Ver un proyecto | Clic sobre el objeto flotante |
| Fijar la hora | Deslizador "Hora" (botón *Auto* = hora real) o `?hora=21` en la URL |

---

## Tecnologías y para qué se usan

| Tecnología | Uso en el proyecto |
|---|---|
| **React 19 + Vite** | Interfaz por componentes y servidor/compilador rápido |
| **Three.js** | Motor 3D: geometrías, materiales, luces, sombras, cámaras |
| **React Three Fiber** | Escribir la escena 3D de forma declarativa dentro de React |
| **@react-three/drei** | Ayudas: `OrbitControls`, `Text3D`, `Html`, `useTexture`, `useGLTF`, `KeyboardControls`, `Float` |
| **@react-three/rapier** | Física: gravedad, colisiones, avatar que no atraviesa muebles ni paredes |
| **WebGPU + TSL** | Renderizador moderno y shaders escritos con Three Shading Language |
| **Blender** | Modelado, UV, texturas PBR y exportación a `.glb` |
| **Docker** | Ejecutar el proyecto en cualquier equipo |
| **Git/GitHub, Taiga, Vercel** | Control de versiones, gestión de sprints y despliegue |
| **oxlint** | Análisis estático del código |

---

## Shaders (TSL)

Se escribieron en **TSL (Three Shading Language)**: se programa con funciones de JavaScript y Three.js los compila a **WGSL** (WebGPU) o a **GLSL** (WebGL), por lo que el mismo código funciona en ambos.

1. **Cielo y paisaje procedural** (`components/shaders/skyMaterial.js`, `SkyShader.jsx`): una esfera invertida que sigue a la cámara. Un único `uniform` (la dirección del sol, calculada con la hora) controla el degradado noche/día/atardecer, el sol y la luna con halo, las estrellas que titilan, las nubes que derivan y tres capas de montañas con nieve y perspectiva atmosférica.
2. **Brillo animado de los proyectos** (`components/shaders/projectGlowMaterial.js`): *vertex shader* que ondula la malla y *fragment shader* con efecto Fresnel, pulso y banda de escaneo; el hover se anima mediante un `uniform`.
3. **Ciclo día/noche** (`components/shaders/dayCycle.js`): la misma hora mueve el sol, la luz direccional, la niebla y los reflejos de la escena.

**WebGPU con respaldo:** se usa `WebGPURenderer` si el navegador lo soporta; si no, el mismo renderizador con backend WebGL (los shaders siguen funcionando). Como último recurso, `WebGLRenderer` clásico con materiales estándar. La insignia "Render" abajo a la derecha indica cuál está activo.

---

## Estructura del proyecto

```
├── public/
│   ├── models/            Modelos .glb hechos en Blender
│   ├── ground-textures/   Texturas del suelo
│   ├── matcaps/           Matcaps de objetos secundarios
│   ├── skybox/            HDRI para reflejos
│   ├── projects/          Imágenes de los proyectos
│   └── fonts/             Tipografías (incluye JSON para texto 3D)
├── src/
│   ├── pages/world/
│   │   ├── WorldPage.jsx        Canvas, renderizador, etapas (inicio → carga → transición → portafolio)
│   │   └── EscenaPortafolio.jsx Escena principal con física
│   ├── components/
│   │   ├── Ambience.jsx / Controls.jsx   Luces, sombras, niebla, cámara orbital
│   │   ├── models-3d/        Floor, Desk, Library, Window, Player, ProjectObject,
│   │   │                     BlenderModel, Comedor, RoomDecor, RoomDisplays, Title3D, FallingBlocks…
│   │   ├── shaders/          Cielo, ciclo día/noche y brillo de proyectos (TSL)
│   │   ├── start-screen/     Menú, modales, pantalla de carga, escena de inicio
│   │   └── ui/Overlay.jsx    HUD, paneles, control de hora y de luces
│   └── data/portfolio.js     Todo el contenido editable (perfil, habilidades, proyectos, modelos)
├── Dockerfile / docker-compose.yml
└── vite.config.js
```

Para cambiar el contenido (textos, proyectos, enlaces o modelos) basta con editar `src/data/portfolio.js`.

---

## Temas del curso aplicados

| Semana | Tema | Dónde se aplica |
|---|---|---|
| 1 | Fundamentos Web 3D, escena, cámara y renderizador | `WorldPage.jsx` (Canvas, cámara, renderizador) |
| 2 | Geometrías, materiales básicos, modelos 3D, controles de cámara | `ProjectObject`, `Controls` (OrbitControls), `BlenderModel` |
| 3 | Matcaps, texturas y PBR | Matcaps en objetos secundarios, textura del suelo, materiales con metalicidad y rugosidad |
| 4 | Iluminación, sombras y puesta en escena | `Ambience.jsx`, luces puntuales, `castShadow` / `receiveShadow` |
| 5 | Eventos de mouse, teclado y animaciones | Hover y clic en proyectos, `KeyboardControls`, animaciones con `damp` |
| 6 | HTML 3D, texto 2D/3D y multimedia | `Html` (etiquetas ancladas), `Text3D`, panel con imagen del proyecto |
| 7 | Físicas | Rapier: suelo, paredes, muebles, bloques que caen |
| 8 | Mecánicas de navegación | Avatar con colisiones, salto, cámara que lo sigue, agarrar objetos con `E` |
| 9–10 | Blender: modelado, PBR, importación y exportación | Modelos propios `.glb` (escritorio, televisor, comedor, dispensador, aire acondicionado, ventana, planta, balón, avatar) |
| 11–12 | UV, topología y baking | Modelos optimizados con sus UV y texturas |
| 13 | Shaders y GLSL | Shaders del cielo y del brillo de proyectos (TSL, que compila a GLSL/WGSL) |
| 14 | WebGPU y TSL | `WebGPURenderer` con respaldo a WebGL y materiales de nodos |

---

## Sprints

| Sprint | Periodo | Entregas principales |
|---|---|---|
| 1 | 6 oct – 3 nov | Base de la escena, cámara orbital, materiales PBR y matcaps, selección de proyectos por clic, navegación con teclado, colisión con el suelo |
| 2 | 3 – 17 nov | Modelos de Blender, panel multimedia, etiquetas HTML ancladas, iluminación y sombras |
| 3 | hasta 9 dic | Pantalla de inicio con menú y créditos, carga y transición de cámara, comedor, mejoras del avatar |
| 4 | 12 – 15 dic | Shaders TSL (cielo con paisaje, ciclo día/noche, brillo de proyectos), WebGPU con respaldo, pantallas dinámicas, control de luces y ajustes finales |

---

## Ejecutar el proyecto

Requisitos: Node.js 20 o superior.

```bash
git clone https://github.com/nicolasgranada/MiPortafolio-3D.git
cd MiPortafolio-3D
npm install
npm run dev        # http://localhost:5173
```

Otros comandos:

```bash
npm run build      # compilación de producción
npm run preview    # probar la compilación
npm run lint       # análisis con oxlint
```

Con Docker:

```bash
docker compose up --build
```

## Compatibilidad

Navegadores actuales (Chrome, Edge, Firefox, Safari). Con WebGPU se aprovecha el renderizador moderno; sin él, funciona con WebGL. Se recomienda aceleración por hardware activada.

## Créditos

<<<<<<< HEAD
Diseño, desarrollo y modelado 3D: **Nicolás Granada**. Proyecto desarrollado para el curso *Diseño de Experiencias Web 3D*, Universidad del Valle, 2026-2.
=======
Diseño, desarrollo y modelado 3D: **Nicolás Granada**. Proyecto desarrollado para el curso *Diseño de Experiencias Web 3D*, Universidad del Valle, 2026-2.
>>>>>>> f87decfcd307bf0fffbae3dd299bb0ad33bd3343
