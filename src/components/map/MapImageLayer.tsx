import { Image } from 'react-konva'
import useImage from 'use-image'
import type { MapDefinition } from '../../data/maps'

interface MapImageLayerProps {
  map: MapDefinition
}

/** Carte PNG plein monde Konva */
export function MapImageLayer({ map }: MapImageLayerProps) {
  const [image, status] = useImage(map.imageUrl, 'anonymous')

  if (status === 'failed' || !image) {
    return null
  }

  return (
    <Image
      image={image}
      x={0}
      y={0}
      width={map.worldWidth}
      height={map.worldHeight}
      listening={false}
    />
  )
}
