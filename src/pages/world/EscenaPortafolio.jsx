import { useEffect } from "react"
import { Physics } from "@react-three/rapier"
import Ambience from "../../components/Ambience"
import Controls from "../../components/Controls"
import FallingBlocks from "../../components/models-3d/FallingBlocks"
import Floor from "../../components/models-3d/Floor"
import Library from "../../components/models-3d/Library"
import Player from "../../components/models-3d/Player"
import ProjectObject from "../../components/models-3d/ProjectObject"
import RoomDecor from "../../components/models-3d/RoomDecor"
import Title3D from "../../components/models-3d/Title3D"
import ZonaComedor from "../../components/models-3d/ZonaComedor"
import BlenderModel from "../../components/models-3d/BlenderModel"
import Window from "../../components/models-3d/Window"
import { blenderModels, projects } from "../../data/portfolio"

export default function EscenaPortafolio({ visible, navigable, onReady, onProjectSelect }) {
    useEffect(() => {
        onReady()
    }, [onReady])

    return (
        <>
            <Ambience active={visible} />
            <group visible={visible}>
                {navigable && <Controls />}
                <Physics gravity={[0, -9.81, 0]}>
                    <Floor />
                    <Library position={[-5.4, 0, -2.75]} />
                    <Window position={[5.6, 3.4, -3.08]} />
                    <RoomDecor />
                    <ZonaComedor plantPosition={[2.35, 0, 4]} />
                    <Player />
                    <FallingBlocks />
                    {blenderModels.map((model) => <BlenderModel key={model.url} {...model} />)}
                </Physics>
                <Title3D />
                {projects.map((project) => (
                    <ProjectObject key={project.id} project={project} onSelect={onProjectSelect} />
                ))}
            </group>
        </>
    )
}
