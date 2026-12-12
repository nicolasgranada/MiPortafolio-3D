import { MeshStandardNodeMaterial } from "three/webgpu"
import { color, dot, float, normalLocal, normalView, positionLocal, positionViewDirection, pow, saturate, sin, time, uniform } from "three/tsl"

// Shader TSL para los objetos de proyecto:
//  - Vertex: onda que deforma la malla a lo largo de la normal (más fuerte con hover).
//  - Fragment: brillo Fresnel (borde), pulso en el tiempo y banda de "escaneo" que sube.
// Devuelve el material y `setHover(0..1)`, que se anima desde React.
export function createProjectGlowMaterial(hex) {
    const hover = uniform(0)
    const base = color(hex)

    const wave = sin(positionLocal.y.mul(7).add(time.mul(2.2))).mul(0.035).mul(hover.mul(1.5).add(0.4))

    const rim = pow(float(1).sub(saturate(dot(normalView, positionViewDirection))), 3)
    const pulse = sin(time.mul(2.5)).mul(0.5).add(0.5)
    const scan = pow(sin(positionLocal.y.mul(10).sub(time.mul(3))).mul(0.5).add(0.5), 8)

    const material = new MeshStandardNodeMaterial({ color: hex, metalness: 0.6, roughness: 0.25 })
    material.positionNode = positionLocal.add(normalLocal.mul(wave))
    material.emissiveNode = base.mul(rim.mul(2.2).add(pulse.mul(0.25)).add(scan.mul(0.45)).add(hover.mul(0.7)))

    return { material, setHover: (value) => { hover.value = value } }
}
