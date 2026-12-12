import { MathUtils, Vector3 } from "three"

// Hora del día que alimenta el cielo y la iluminación.
// Por defecto usa la hora real del visitante; se puede fijar con el control del HUD o con ?hora=21 en la URL.
const param = typeof window !== "undefined" ? parseFloat(new URLSearchParams(window.location.search).get("hora")) : NaN
const state = { override: Number.isFinite(param) ? MathUtils.clamp(param, 0, 24) : null }

export const getHourOverride = () => state.override
export const setHourOverride = (hour) => { state.override = hour }

export function getHour() {
    if (state.override !== null) return state.override
    const now = new Date()
    return now.getHours() + now.getMinutes() / 60 + now.getSeconds() / 3600
}

// Sale por el este (+x) a las 6, cenit a las 12, se pone por el oeste a las 18; recorre el cielo del fondo (-z).
export function getSunDirection(hour, target = new Vector3()) {
    const angle = ((hour - 6) / 24) * Math.PI * 2
    return target.set(Math.cos(angle), Math.sin(angle), -0.6).normalize()
}
