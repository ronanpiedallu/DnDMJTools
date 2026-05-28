import { useCallback, useRef } from 'react'
import { Stage } from 'react-konva'
import type Konva from 'konva'
import { motion } from 'framer-motion'
import { getMapById } from '../../data/maps'
import { useContainerSize } from '../../hooks/useContainerSize'
import {
  selectCharactersOnMap,
  useGameStore,
} from '../../store/useGameStore'
import { MapThumbnails } from './MapThumbnails'
import { GmMapToolbar } from './GmMapToolbar'
import { MapWorld } from './MapWorld'

export function MapCanvas() {
  const { ref, width, height } = useContainerSize<HTMLDivElement>()
  const stageRef = useRef<Konva.Stage>(null)

  const activeMapId = useGameStore((s) => s.activeMapId)
  const characters = useGameStore((s) => s.characters)
  const selectedCharacterId = useGameStore((s) => s.selectedCharacterId)
  const isGmMapControl = useGameStore((s) => s.isGmMapControl)
  const stageScale = useGameStore((s) => s.stageScale)
  const stagePosition = useGameStore((s) => s.stagePosition)
  const setStageScale = useGameStore((s) => s.setStageScale)
  const setStagePosition = useGameStore((s) => s.setStagePosition)
  const selectCharacter = useGameStore((s) => s.selectCharacter)
  const updateCharacterPosition = useGameStore((s) => s.updateCharacterPosition)

  const map = getMapById(activeMapId)
  const tokensOnMap = selectCharactersOnMap(characters, activeMapId)

  const handleWheel = useCallback(
    (e: Konva.KonvaEventObject<WheelEvent>) => {
      e.evt.preventDefault()
      const stage = stageRef.current
      if (!stage) return

      const scaleBy = 1.08
      const oldScale = stageScale
      const pointer = stage.getPointerPosition()
      if (!pointer) return

      const mousePointTo = {
        x: (pointer.x - stagePosition.x) / oldScale,
        y: (pointer.y - stagePosition.y) / oldScale,
      }

      const direction = e.evt.deltaY > 0 ? -1 : 1
      const newScale = direction > 0 ? oldScale * scaleBy : oldScale / scaleBy

      setStageScale(newScale)
      setStagePosition({
        x: pointer.x - mousePointTo.x * newScale,
        y: pointer.y - mousePointTo.y * newScale,
      })
    },
    [stageScale, stagePosition, setStageScale, setStagePosition],
  )

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.98 }}
      animate={{ opacity: 1, scale: 1 }}
      className="relative flex min-h-0 flex-1 flex-col gap-2 p-2 md:p-3"
    >
      <div className="glass-panel-strong relative min-h-0 flex-1 overflow-hidden rounded-2xl">
        <div ref={ref} className="h-full w-full min-h-[280px]">
          <Stage
            ref={stageRef}
            width={width}
            height={height}
            onWheel={handleWheel}
            style={{ cursor: isGmMapControl ? 'default' : 'grab' }}
          >
            <MapWorld
              map={map}
              tokens={tokensOnMap}
              stageScale={stageScale}
              stagePosition={stagePosition}
              isGmMapControl={isGmMapControl}
              selectedCharacterId={selectedCharacterId}
              onPanChange={setStagePosition}
              onSelectCharacter={selectCharacter}
              onTokenMove={updateCharacterPosition}
            />
          </Stage>
        </div>

        <div className="pointer-events-none absolute left-4 top-4 rounded-lg border border-purple-400/40 bg-black/40 px-3 py-2 backdrop-blur-md">
          <h2 className="text-glow text-sm font-bold text-purple-100 md:text-base">
            {map.name}
          </h2>
          <p className="text-xs text-cyan-200/70">{map.description}</p>
        </div>

        <div className="pointer-events-none absolute right-4 top-4 rounded-lg bg-black/30 px-2 py-1 text-[10px] text-purple-300/80">
          {isGmMapControl
            ? 'MJ : glisser un pion · fond = déplacer la vue'
            : 'Molette : zoom · fond : déplacer la vue'}
        </div>

        <GmMapToolbar />
      </div>

      <MapThumbnails />
    </motion.div>
  )
}
