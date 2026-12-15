import BlenderModel from "./BlenderModel"

const WINDOW_TRANSPARENT_MATERIALS = { glass: 0.18 }
const WINDOW_REMOVE_NODES = ["heater", "tubes", "windowsill"]

export default function Window(props) {
    return (
        <BlenderModel
            url="/models/ventana.glb"
            scale={[2, 2, 2]}
            transparentMaterials={WINDOW_TRANSPARENT_MATERIALS}
            removeNodes={WINDOW_REMOVE_NODES}
            {...props}
        />
    )
}
