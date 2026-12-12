import { useEffect, useMemo } from "react"
import * as THREE from "three"

function createDisplayTexture(draw) {
    const canvas = document.createElement("canvas")
    canvas.width = 1024
    canvas.height = 640
    const context = canvas.getContext("2d")
    draw(context, canvas.width, canvas.height)

    const texture = new THREE.CanvasTexture(canvas)
    texture.colorSpace = THREE.SRGBColorSpace
    return texture
}

function useDisplayTexture(draw) {
    const texture = useMemo(() => createDisplayTexture(draw), [draw])
    useEffect(() => () => texture.dispose(), [texture])
    return texture
}

function drawCode(context, width, height) {
    context.fillStyle = "#07120f"
    context.fillRect(0, 0, width, height)
    context.fillStyle = "#111d1a"
    context.fillRect(0, 0, width, 54)
    context.fillStyle = "#ff6b6b"
    context.beginPath()
    context.arc(24, 27, 8, 0, Math.PI * 2)
    context.fill()
    context.fillStyle = "#fbbf24"
    context.beginPath()
    context.arc(50, 27, 8, 0, Math.PI * 2)
    context.fill()
    context.fillStyle = "#34d399"
    context.beginPath()
    context.arc(76, 27, 8, 0, Math.PI * 2)
    context.fill()
    context.fillStyle = "#b8c8c0"
    context.font = "20px Consolas, monospace"
    context.fillText("portfolio.jsx  |  VS CODE", 105, 34)

    const lines = [
        ["import", " { Portfolio } ", "from ", "'./world'"],
        ["const", " scene = ", "new ", "Portfolio()"],
        ["", "scene.", "add", "(<Room lights=\"rgb\" />)"],
        ["", "scene.", "render", "({ shadows: true })"],
        ["", "if", " (scene.ready) {", ""],
        ["  return", " <Experience />", "", ""],
        ["}", "", "", ""],
        ["", "// built with React Three Fiber", "", ""],
    ]
    const colors = ["#c084fc", "#e5e7eb", "#60a5fa", "#a7f3d0"]
    context.font = "25px Consolas, monospace"
    lines.forEach((parts, index) => {
        const y = 110 + index * 58
        context.fillStyle = "#60736b"
        context.fillText(String(index + 1).padStart(2, "0"), 30, y)
        let x = 95
        parts.forEach((part, partIndex) => {
            context.fillStyle = colors[partIndex]
            context.fillText(part, x, y)
            x += context.measureText(part).width
        })
    })
    context.fillStyle = "#34d399"
    context.fillRect(95, 565, 14, 3)
}

function drawGameScreen(context, width, height) {
    context.save()

    const sky = context.createLinearGradient(0, 0, 0, height)
    sky.addColorStop(0, "#4c78d3")
    sky.addColorStop(0.28, "#b36ac2")
    sky.addColorStop(0.58, "#ff7c96")
    sky.addColorStop(0.82, "#ffb17a")
    sky.addColorStop(1, "#28345b")
    context.fillStyle = sky
    context.fillRect(0, 0, width, height)

    const horizonGlow = context.createRadialGradient(690, 300, 20, 690, 300, 330)
    horizonGlow.addColorStop(0, "#fff4ad")
    horizonGlow.addColorStop(0.18, "#ff9cb3")
    horizonGlow.addColorStop(0.55, "#ef63ab44")
    horizonGlow.addColorStop(1, "#ef63ab00")
    context.fillStyle = horizonGlow
    context.fillRect(350, 0, 674, 520)

    context.globalAlpha = 0.42
    context.fillStyle = "#ffd3de"
    for (let i = 0; i < 15; i++) {
        const y = 72 + i * 18
        context.fillRect(500 + (i % 4) * 26, y, 130 + (i % 3) * 58, 5)
    }
    context.globalAlpha = 1

    context.fillStyle = "#ffde8e"
    context.beginPath()
    context.arc(690, 285, 92, 0, Math.PI * 2)
    context.fill()

    const ocean = context.createLinearGradient(0, 315, 0, 640)
    ocean.addColorStop(0, "#55c8d1")
    ocean.addColorStop(0.55, "#267b9a")
    ocean.addColorStop(1, "#132a4d")
    context.fillStyle = ocean
    context.fillRect(0, 335, width, 305)

    context.strokeStyle = "#baf5ef"
    context.lineWidth = 4
    context.globalAlpha = 0.65
    for (let i = 0; i < 7; i++) {
        context.beginPath()
        context.moveTo(0, 355 + i * 38)
        context.bezierCurveTo(180, 340 + i * 39, 330, 372 + i * 34, 520, 355 + i * 38)
        context.stroke()
    }
    context.globalAlpha = 1

    context.fillStyle = "#d7a7b7"
    context.beginPath()
    context.moveTo(0, 390)
    context.lineTo(430, 350)
    context.lineTo(650, 640)
    context.lineTo(0, 640)
    context.closePath()
    context.fill()

    context.fillStyle = "#252242"
    const buildings = [
        [0, 270, 120, 250], [112, 222, 92, 298], [198, 310, 118, 210],
        [308, 245, 78, 275], [380, 300, 105, 220], [476, 260, 78, 260],
    ]
    buildings.forEach(([x, y, w, h], index) => {
        context.fillRect(x, y, w, h)
        for (let wx = x + 14; wx < x + w - 8; wx += 26) {
            for (let wy = y + 18; wy < y + h - 12; wy += 32) {
                context.fillStyle = (wx + wy + index) % 4 ? "#69ddd5" : "#ff9bbc"
                context.fillRect(wx, wy, 10, 14)
            }
        }
        context.fillStyle = "#252242"
    })

    context.fillStyle = "#17172d"
    context.beginPath()
    context.moveTo(420, 640)
    context.lineTo(586, 355)
    context.lineTo(780, 355)
    context.lineTo(1024, 640)
    context.closePath()
    context.fill()

    context.strokeStyle = "#ffdb9c"
    context.lineWidth = 7
    context.setLineDash([34, 24])
    context.beginPath()
    context.moveTo(670, 640)
    context.lineTo(685, 355)
    context.stroke()
    context.setLineDash([])

    context.strokeStyle = "#4ed8df"
    context.lineWidth = 3
    context.beginPath()
    context.moveTo(514, 640)
    context.lineTo(600, 355)
    context.stroke()
    context.beginPath()
    context.moveTo(925, 640)
    context.lineTo(764, 355)
    context.stroke()

    function drawPalm(x, y, scale) {
        context.save()
        context.translate(x, y)
        context.scale(scale, scale)
        context.strokeStyle = "#34243d"
        context.lineWidth = 12
        context.lineCap = "round"
        context.beginPath()
        context.moveTo(0, 120)
        context.quadraticCurveTo(-12, 54, 12, 0)
        context.stroke()
        context.fillStyle = "#1b4d52"
        for (let i = 0; i < 7; i++) {
            context.save()
            context.translate(12, 0)
            context.rotate(-2.7 + i * 0.9)
            context.beginPath()
            context.moveTo(0, 0)
            context.quadraticCurveTo(48, -18, 96, 5)
            context.quadraticCurveTo(45, 9, 0, 0)
            context.fill()
            context.restore()
        }
        context.restore()
    }

    drawPalm(28, 300, 0.92)
    drawPalm(145, 278, 0.72)
    drawPalm(905, 300, 0.72)
    drawPalm(968, 320, 0.95)

    context.fillStyle = "#111326"
    context.beginPath()
    context.moveTo(760, 500)
    context.quadraticCurveTo(800, 474, 856, 496)
    context.lineTo(920, 555)
    context.lineTo(660, 555)
    context.closePath()
    context.fill()
    context.fillStyle = "#35d8d1"
    context.beginPath()
    context.moveTo(802, 500)
    context.lineTo(847, 510)
    context.lineTo(866, 530)
    context.lineTo(795, 530)
    context.closePath()
    context.fill()
    context.fillStyle = "#ff4f97"
    context.fillRect(674, 536, 222, 11)
    context.fillStyle = "#090b18"
    context.beginPath()
    context.arc(715, 550, 27, 0, Math.PI * 2)
    context.arc(874, 550, 27, 0, Math.PI * 2)
    context.fill()
    context.fillStyle = "#d7e8ef"
    context.beginPath()
    context.arc(715, 550, 12, 0, Math.PI * 2)
    context.arc(874, 550, 12, 0, Math.PI * 2)
    context.fill()

    context.fillStyle = "#111426"
    context.beginPath()
    context.arc(528, 430, 20, 0, Math.PI * 2)
    context.fill()
    context.fillRect(514, 447, 28, 84)
    context.fillStyle = "#f0a0a5"
    context.fillRect(504, 508, 48, 11)
    context.fillStyle = "#191a35"
    context.beginPath()
    context.moveTo(514, 530)
    context.lineTo(530, 530)
    context.lineTo(518, 585)
    context.lineTo(500, 585)
    context.closePath()
    context.moveTo(535, 530)
    context.lineTo(551, 530)
    context.lineTo(566, 585)
    context.lineTo(548, 585)
    context.closePath()
    context.fill()

    context.fillStyle = "#07111fff"
    context.fillRect(0, 0, width, 86)
    context.globalAlpha = 0.22
    context.fillStyle = "#ff71b2"
    context.fillRect(0, 82, width, 4)
    context.globalAlpha = 1

    context.strokeStyle = "#fff"
    context.lineWidth = 2
    context.beginPath()
    context.moveTo(20, 45)
    context.lineTo(20, 86)
    context.moveTo(20, 45)
    context.lineTo(82, 45)
    context.stroke()

    context.fillStyle = "#f9fbff"
    context.font = "italic bold 74px Arial, sans-serif"
    context.shadowColor = "#ff3c9e"
    context.shadowBlur = 18
    context.fillText("VI", 34, 84)
    context.shadowBlur = 0
    context.fillStyle = "#67ede4"
    context.font = "bold 16px Arial, sans-serif"
    context.fillText("VICE DISTRICT", 116, 56)
    context.fillStyle = "#e9cce1"
    context.font = "15px Arial, sans-serif"
    context.fillText("FREE ROAM", 116, 76)

    context.fillStyle = "#07111fe6"
    context.beginPath()
    context.arc(900, 82, 54, 0, Math.PI * 2)
    context.fill()
    context.strokeStyle = "#67ede4"
    context.lineWidth = 4
    context.beginPath()
    context.arc(900, 82, 54, 0, Math.PI * 2)
    context.stroke()
    context.fillStyle = "#263d59"
    context.beginPath()
    context.moveTo(900, 45)
    context.lineTo(946, 106)
    context.lineTo(900, 87)
    context.lineTo(854, 106)
    context.closePath()
    context.fill()
    context.fillStyle = "#ff5da5"
    context.beginPath()
    context.moveTo(900, 82)
    context.lineTo(909, 54)
    context.lineTo(900, 61)
    context.lineTo(891, 54)
    context.closePath()
    context.fill()

    context.fillStyle = "#f5f7ff"
    context.font = "bold 20px Arial, sans-serif"
    context.fillText("21:48", 960, 34)
    context.fillStyle = "#67ede4"
    context.font = "15px Arial, sans-serif"
    context.fillText("$ 004,820", 934, 58)

    context.fillStyle = "#07111fcc"
    context.fillRect(38, 560, 280, 48)
    context.fillStyle = "#65f0d7"
    context.fillRect(52, 576, 112, 12)
    context.fillStyle = "#ff62a4"
    context.fillRect(52, 594, 78, 7)
    context.fillStyle = "#f7fbff"
    context.font = "bold 24px Arial, sans-serif"
    context.fillText("18", 187, 594)
    context.fillStyle = "#67ede4"
    context.font = "12px Arial, sans-serif"
    context.fillText("CHARGE  /  ARMOR", 52, 610)

    context.fillStyle = "#fff3c4"
    context.font = "italic bold 22px Arial, sans-serif"
    context.fillText("SUNSET RUN", 38, 116)
    context.fillStyle = "#ff79b3"
    context.font = "bold 14px Arial, sans-serif"
    context.fillText("NEW OBJECTIVE: REACH THE MARINA", 38, 140)

    for (let y = 0; y < height; y += 4) {
        context.fillStyle = y % 8 === 0 ? "#89dbe608" : "#00000012"
        context.fillRect(0, y, width, 2)
    }

    const vignette = context.createRadialGradient(width / 2, height / 2, 190, width / 2, height / 2, 600)
    vignette.addColorStop(0, "#00000000")
    vignette.addColorStop(0.72, "#09051a18")
    vignette.addColorStop(1, "#09051a88")
    context.fillStyle = vignette
    context.fillRect(0, 0, width, height)

    context.restore()
}

function CodeMonitor() {
    const texture = useDisplayTexture(drawCode)

    return (
        <group position={[0, 0, -1]} scale={2.4}>
            <mesh position={[-0.229, 1.033, -0.637]} renderOrder={2}>
                <planeGeometry args={[0.42, 0.245]} />
                <meshBasicMaterial map={texture} toneMapped={false} />
            </mesh>
        </group>
    )
}

function GameTelevision() {
    const texture = useDisplayTexture(drawGameScreen)

    return (
        <group position={[9.4, 0.9, 5]} rotation-y={-Math.PI / 2} scale={0.3}>
            <mesh position={[-0.0093, 2.9185, 0.01]} renderOrder={2}>
                <planeGeometry args={[9, 5]} />
                <meshBasicMaterial map={texture} toneMapped={false} />
            </mesh>
        </group>
    )
}

export default function RoomDisplays() {
    return (
        <>
            <CodeMonitor />
            <GameTelevision />
        </>
    )
}
