import { useEffect, useRef } from "react"
import { Physics } from "@react-three/rapier"
import Ambience from "../../components/Ambience"
import Controls from "../../components/Controls"
import Comedor from "../../components/models-3d/Comedor"
import FallingBlocks from "../../components/models-3d/FallingBlocks"
import Floor from "../../components/models-3d/Floor"
import GamingTable from "../../components/models-3d/GamingTable"
import Library from "../../components/models-3d/Library"
import Player from "../../components/models-3d/Player"
import ProjectObject from "../../components/models-3d/ProjectObject"
import RoomDecor from "../../components/models-3d/RoomDecor"
import RoomDisplays from "../../components/models-3d/RoomDisplays"
import Title3D from "../../components/models-3d/Title3D"
import BlenderModel from "../../components/models-3d/BlenderModel"
import Window from "../../components/models-3d/Window"
import { blenderModels, projects } from "../../data/portfolio"

export default function EscenaPortafolio({
    visible,
    navigable,
    onReady,
    onProjectSelect,
    lightsEnabled,
    lightColor,
}) {
    const playerBody = useRef(null)
    const pinkCubeBody = useRef(null)
    const ballBody = useRef(null)

    useEffect(() => {
        onReady()
    }, [onReady])

    return (
        <>
            <Ambience active={visible} />
            <group visible={visible}>
                {navigable && <Controls />}
                <Physics gravity={[0, -9.81, 0]}>
                    <Floor lightsEnabled={lightsEnabled} lightColor={lightColor} />
                    <Library position={[-5.4, 0, -2.75]} />
                    <Window position={[5.6, 3.4, -3.08]} />
                    <RoomDecor />
                    <Player
                        bodyRef={playerBody}
                        interactableBodies={[pinkCubeBody, ballBody]}
                        canInteract={navigable}
                    />
                    <FallingBlocks pinkCubeRef={pinkCubeBody} ballRef={ballBody} />
                    {blenderModels.map((model) => model.url === "/models/comedor.glb"
                        ? <Comedor key={model.url} {...model} />
                        : <BlenderModel key={model.url} {...model} />)}
                    <GamingTable />
                </Physics>
                <RoomDisplays />
                <Title3D />
                {projects.map((project) => (
                    <ProjectObject key={project.id} project={project} onSelect={onProjectSelect} />
                ))}
            </group>
        </>
    )
}
