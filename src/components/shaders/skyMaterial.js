import * as THREE from "three"
import { MeshBasicNodeMaterial } from "three/webgpu"
import { abs, atan, color, dot, float, floor, fract, mix, normalize, positionLocal, pow, saturate, sin, smoothstep, time, uniform, vec3 } from "three/tsl"

// Cielo + paisaje procedural en TSL. Todo depende de un único uniform: la dirección del sol.
//  - Degradado noche / día / atardecer según la altura del sol.
//  - Sol y luna (discos + halo), estrellas titilantes de noche, nubes que derivan.
//  - Tres capas de montañas (con nieve en las lejanas) y colina frontal, con perspectiva atmosférica.
export function createSkyMaterial() {
    const sun = uniform(new THREE.Vector3(0, 1, -0.6).normalize())
    const dir = normalize(positionLocal)

    const elevation = sun.y
    const dayF = smoothstep(-0.08, 0.25, elevation)
    const nightF = float(1).sub(dayF)
    const duskF = saturate(float(1).sub(abs(elevation).mul(3.5)))
    const sunFlat = normalize(vec3(sun.x, 0, sun.z))
    const towardSun = saturate(dot(normalize(vec3(dir.x, 0.0001, dir.z)), sunFlat))

    // --- Cielo
    const horizon = mix(
        mix(color("#0b1430"), color("#a9d6f5"), dayF),
        color("#ff8a4c"),
        duskF.mul(float(0.35).add(pow(towardSun, 3).mul(0.65))),
    )
    const zenith = mix(mix(color("#040a1c"), color("#2a6fd6"), dayF), color("#46407a"), duskF.mul(0.7))
    let col = mix(horizon, zenith, pow(saturate(dir.y), 0.6))

    // --- Estrellas
    const cell = floor(dir.mul(260))
    const rnd = fract(sin(dot(cell, vec3(12.9898, 78.233, 37.719))).mul(43758.5453))
    const twinkle = sin(time.mul(2).add(rnd.mul(40))).mul(0.3).add(0.7)
    const stars = smoothstep(0.9975, 1, rnd).mul(twinkle).mul(nightF.mul(nightF)).mul(smoothstep(0, 0.15, dir.y))
    col = col.add(vec3(1, 1, 1).mul(stars))

    // --- Sol
    const sunDot = dot(dir, sun)
    const sunDisc = smoothstep(0.9993, 0.9998, sunDot)
    const sunGlow = pow(saturate(sunDot), 48).mul(0.55).add(pow(saturate(sunDot), 6).mul(0.15))
    const sunColor = mix(color("#fff3d0"), color("#ffb070"), duskF)
    col = col.add(sunColor.mul(sunDisc.mul(2).add(sunGlow)).mul(smoothstep(-0.05, 0.05, elevation)))

    // --- Luna
    const moonDot = dot(dir, sun.negate())
    const moonDisc = smoothstep(0.9996, 0.9999, moonDot).mul(1.6)
    const moonGlow = pow(saturate(moonDot), 64).mul(0.25)
    col = col.add(color("#dfe8ff").mul(moonDisc.add(moonGlow)).mul(nightF).mul(smoothstep(-0.05, 0.05, elevation.negate())))

    // --- Nubes
    const bands = sin(dir.x.mul(5).add(time.mul(0.04))).mul(sin(dir.z.mul(4).sub(time.mul(0.03)))).mul(sin(dir.y.mul(9).add(1.3))).mul(0.5).add(0.5)
    const cloudMask = smoothstep(0.55, 1, bands).mul(smoothstep(0.08, 0.4, dir.y)).mul(0.4)
    const cloudColor = mix(vec3(0.07, 0.09, 0.16), mix(vec3(1, 1, 1), vec3(1, 0.62, 0.45), duskF), dayF)
    col = mix(col, cloudColor, cloudMask)

    // --- Montañas (frecuencias enteras → el contorno cierra sin costura en 360°)
    const azimuth = atan(dir.x, dir.z)
    const ridge = (base, amp, fa, fb, fc, ph) =>
        float(base).add(
            sin(azimuth.mul(fa).add(ph)).mul(0.55)
                .add(sin(azimuth.mul(fb).add(ph * 2.3)).mul(0.3))
                .add(sin(azimuth.mul(fc).add(ph * 4.1)).mul(0.15))
                .mul(amp),
        )
    const below = (h) => float(1).sub(smoothstep(h.sub(0.004), h.add(0.004), dir.y))

    const light = float(0.08).add(dayF.mul(0.85))
    const tint = mix(vec3(1, 1, 1), vec3(1, 0.7, 0.6), duskF)

    const farH = ridge(0.1, 0.07, 2, 5, 11, 1.0)
    const snow = smoothstep(farH.sub(0.022), farH.sub(0.006), dir.y)
    const farBase = mix(horizon.mul(0.9), color("#4a5a80").mul(light), 0.5)
    const farColor = mix(farBase, vec3(0.95, 0.97, 1).mul(light).mul(tint), snow.mul(0.85))

    const midH = ridge(0.05, 0.045, 3, 7, 15, 2.5)
    const midColor = mix(color("#2f4a4a").mul(light).mul(tint), horizon, 0.2)

    const nearH = ridge(0.015, 0.025, 4, 9, 19, 4.0)
    const nearColor = color("#17301c").mul(light).mul(tint)

    col = mix(col, farColor, below(farH))
    col = mix(col, midColor, below(midH))
    col = mix(col, nearColor, below(nearH))

    const material = new MeshBasicNodeMaterial({ side: THREE.BackSide, depthWrite: false, fog: false })
    material.colorNode = col

    return { material, setSun: (vector) => sun.value.copy(vector) }
}
