import { useRef, useCallback } from 'react'
import { Group, Layer, Rect } from 'react-konva'
import type Konva from 'konva'
import { MAP_WORLD } from '../../data/maps'
import type { MapDefinition } from '../../data/maps'
import type { Character } from '../../data/characters'
import { MapImageLayer } from './MapImageLayer'
import { CharacterToken } from './CharacterToken'

interface MapWorldProps {
  map: MapDefinition
  tokens: Character[]
  stageScale: number
  stagePosition: { x: number; y: number }
  isGmMapControl: boolean
  selectedCharacterId: string | null
  onPanChange: (pos: { x: number; y: number }) => void
  onSelectCharacter: (id: string) => void
  onTokenMove: (id: string, x: number, y: number) => void
}

/**
 * Monde Konva : pan sur le fond, pions draggables au-dessus.
 * Le Stage n'est plus draggable (évite de voler les événements des pions).
 */
export function MapWorld({
  map,
  tokens,
  stageScale,
  stagePosition,
  isGmMapControl,
  selectedCharacterId,
  onPanChange,
  onSelectCharacter,
  onTokenMove,
}: MapWorldProps) {
  const worldRef = useRef<Konva.Group>(null)
  const isPanningRef = useRef(false)

  const setWorldDraggable = (value: boolean) => {
    const world = worldRef.current
    if (world) world.draggable(value)
  }

  const handleWorldDragEnd = (e: Konva.KonvaEventObject<DragEvent>) => {
    if (e.target !== worldRef.current) return
    onPanChange({ x: e.target.x(), y: e.target.y() })
    isPanningRef.current = false
  }

  const handleWorldDragStart = () => {
    isPanningRef.current = true
  }

  const handleTokenDragStart = useCallback(() => {
    setWorldDraggable(false)
  }, [])

  const handleTokenDragEnd = useCallback(
    (id: string, x: number, y: number) => {
      setWorldDraggable(true)
      onTokenMove(id, x, y)
    },
    [onTokenMove],
  )

  return (
    <Layer>
      <Group
        ref={worldRef}
        x={stagePosition.x}
        y={stagePosition.y}
        scaleX={stageScale}
        scaleY={stageScale}
        draggable
        onDragStart={handleWorldDragStart}
        onDragEnd={handleWorldDragEnd}
      >
        <MapImageLayer map={map} />

        {/* Zone de pan (sous les pions) — capture les clics sur la carte vide */}
        <Rect
          width={MAP_WORLD.width}
          height={MAP_WORLD.height}
          fill="rgba(0,0,0,0.001)"
          listening
        />

        {tokens.map((char) => (
          <CharacterToken
            key={char.id}
            character={char}
            isSelected={selectedCharacterId === char.id}
            draggable={isGmMapControl}
            onSelect={() => onSelectCharacter(char.id)}
            onDragStart={handleTokenDragStart}
            onDragEnd={(x, y) => handleTokenDragEnd(char.id, x, y)}
          />
        ))}
      </Group>
    </Layer>
  )
}
