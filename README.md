# 🌐 Portafolio Interactivo Web 3D — Nicolás Granada

Aplicación web interactiva en 3D desarrollada como proyecto final para la asignatura **Diseño de Experiencias Web 3D (2026-2)**. El proyecto integra renderizado en tiempo real, modelado 3D optimizado, físicas, navegación interactiva y shaders personalizados con **GLSL** y **TSL (Three Shading Language)** sobre **WebGL / WebGPU**.

🔗 **Demo en vivo (Vercel):** [https://mi-portafolio-3-d.vercel.app/](https://mi-portafolio-3-d.vercel.app/)  
💻 **Repositorio:** [https://github.com/nicolasgranada/MiPortafolio-3D](https://github.com/nicolasgranada/MiPortafolio-3D)

---

## 🛠️ Stack Tecnológico

* **Motor 3D & Renderizado:** Three.js (WebGLRenderer / WebGPURenderer)
* **Frontend & UI:** [React / Vite / Vanilla JS — *ajustar según tu stack*] + HTML5 / CSS3
* **Shaders & Materiales:** GLSL (`ShaderMaterial`) y TSL (`MeshStandardNodeMaterial` / nodos procedurales)
* **Físicas:** [Cannon-es / Rapier — *ajustar según la librería usada*]
* **Modelado y Texturizado 3D:** Blender (Modelado Low-Poly, UV Mapping, Baking PBR, exportación `.glb` / `.gltf`)
* **Despliegue:** Vercel

---

## 🗺️ Arquitectura y Evolución por Sprints (Bitácora 2026-2)

El desarrollo se dividió en **4 Sprints** siguiendo la metodología ágil y los contenidos de la bitácora del curso:

### 🔹 Sprint 1: Fundamentos, Escena, Materiales e Iluminación (Semanas 1 – 4)
* **Arquitectura Base:** Configuración de `Scene`, cámara perspectiva (`PerspectiveCamera`), controles de órbita (`OrbitControls`) y ciclo de renderizado (`requestAnimationFrame`).
* **Geometrías y Materiales:** Construcción de primitivas base, implementación de **Matcaps** y materiales **PBR** (*Physically Based Rendering* con mapas de Albedo, Roughness, Metalness y Normal).
* **Iluminación y Puesta en Escena:** Configuración de luces ambientales, direccionales y puntuales con proyección de sombras en tiempo real (`PCFSoftShadowMap`) y uso de *Helpers* durante la etapa de depuración.

### 🔹 Sprint 2: Interactividad, Multimedia 3D, Físicas y Navegación (Semanas 5 – 8)
* **Eventos y Animaciones:** Detección de interacciones mediante *Raycasting* (eventos de mouse/hover/clic), controles de teclado y transiciones fluidas de cámara.
* **Contenido Integrado:** Renderizado de texto 3D (`TextGeometry`), elementos HTML proyectados en el espacio 3D (`CSS3DRenderer` / `Html`) y recursos multimedia integrados en la escena.
* **Motor de Físicas y Navegación:** Implementación de colisiones, gravedad y cuerpos rígidos interactivos, junto con mecánicas de navegación guiada por las distintas secciones del portafolio (Sobre mí, Proyectos, Habilidades, Contacto).

### 🔹 Sprint 3: Modelado 3D en Blender, Optimización y Baking (Semanas 9 – 12)
* **Creación de Assets en Blender:** Diseño y modelado 3D de los elementos principales de la escena (ej. escritorio/entorno interactivo, avatares o estaciones de proyectos).
* **Topología, UV Wrapping y Baking:** Limpieza de malla, despliegue de mapas UV y horneado (*baking*) de iluminación y texturas PBR para reducir el costo computacional en navegador.
* **Optimización Web:** Exportación en formato `.glb` aplicando compresión (Draco/Meshopt) para garantizar tiempos de carga rápidos en Vercel.

### 🔹 Sprint 4: Shaders Personalizados con GLSL y WebGPU / TSL (Semanas 13 – 15)
* **Shaders en GLSL:** Desarrollo de `Vertex` y `Fragment Shaders` personalizados para efectos visuales dinámicos (ondas, hologramas, distorsiones o transiciones basadas en `uTime` y coordenadas UV).
* **WebGPU & TSL (Three Shading Language):** Migración/integración de materiales basados en nodos mediante **TSL**, aprovechando el pipeline moderno de renderizado para generar efectos procedurales independientes de la API gráfica.

---

## 🚀 Instalación y Ejecución Local

1. **Clonar el repositorio:**
   git clone [https://github.com/nicolasgranada/MiPortafolio-3D.git](https://github.com/nicolasgranada/MiPortafolio-3D.git)
   cd MiPortafolio-3D

2.- **Instalar dependencias** 
    npm install

3.- **Ejecutar el entorno de desarrollo**
    npm run dev
