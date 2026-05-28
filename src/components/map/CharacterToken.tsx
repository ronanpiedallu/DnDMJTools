import { Group, Circle, Text, Ring, Image as KonvaImage } from 'react-konva'
import useImage from 'use-image'
import type Konva from 'konva'
import type { Character } from '../../data/characters'

interface CharacterTokenProps {
  character: Character
  isSelected: boolean
  draggable: boolean
  onSelect: () => void
  onDragStart: () => void
  onDragEnd: (x: number, y: number) => void
}

function TokenPortrait({ url, radius }: { url: string; radius: number }) {
  const [image] = useImage(url, 'anonymous')
  if (!image) return null
  const size = radius * 2
  return (
    <KonvaImage
      image={image}
      x={-radius}
      y={-radius}
      width={size}
      height={size}
      cornerRadius={radius}
      listening={false}
    />
  )
}

export function CharacterToken({
  character,
  isSelected,
  draggable,
  onSelect,
  onDragStart,
  onDragEnd,
}: CharacterTokenProps) {
  const radius = 28
  const hitRadius = radius + 14

  const handleDragStart = (e: Konva.KonvaEventObject<DragEvent>) => {
    e.cancelBubble = true
    onDragStart()
  }

  const handleDragEnd = (e: Konva.KonvaEventObject<DragEvent>) => {
    e.cancelBubble = true
    const node = e.target
    onDragEnd(node.x(), node.y())
  }

  return (
    <Group
      x={character.x}
      y={character.y}
      draggable={draggable}
      onMouseDown={(e) => {
        e.cancelBubble = true
      }}
      onTouchStart={(e) => {
        e.cancelBubble = true
      }}
      onClick={(e) => {
        e.cancelBubble = true
        onSelect()
      }}
      onTap={(e) => {
        e.cancelBubble = true
        onSelect()
      }}
      onDragStart={draggable ? handleDragStart : undefined}
      onDragEnd={draggable ? handleDragEnd : undefined}
    >
      {/* Zone de hit invisible — indispensable pour capter le drag */}
      <Circle
        radius={hitRadius}
        fill="rgba(0,0,0,0.01)"
        listening
        perfectDrawEnabled={false}
      />

      <Circle
        radius={radius + 12}
        fill={character.color}
        opacity={isSelected ? 0.35 : 0.2}
        shadowColor={character.color}
        shadowBlur={isSelected ? 28 : 16}
        listening={false}
      />

      {isSelected && (
        <Ring
          innerRadius={radius + 4}
          outerRadius={radius + 10}
          stroke="#22d3ee"
          strokeWidth={2}
          opacity={0.9}
          listening={false}
        />
      )}

      <Circle
        radius={radius}
        fill={character.color}
        stroke="#ffffff"
        strokeWidth={2}
        shadowColor={character.color}
        shadowBlur={12}
        listening={false}
      />

      <TokenPortrait url={character.portraitUrl} radius={radius - 2} />

      <Text
        text={character.name}
        fontSize={11}
        fill="#e9e0ff"
        width={120}
        offsetX={60}
        y={radius + 8}
        align="center"
        shadowColor="#000000"
        shadowBlur={4}
        listening={false}
      />
    </Group>
  )
}
