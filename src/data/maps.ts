import { mapImage, mapThumb } from './assets'

export type MapId = 'village' | 'forest' | 'ruins' | 'volcano'

export interface MapDefinition {
  id: MapId
  name: string
  description: string
  imageUrl: string
  thumbUrl: string
  /** Taille monde Konva (px) */
  worldWidth: number
  worldHeight: number
  accent: string
}

export const MAP_WORLD = { width: 1600, height: 900 }

export const MAPS: MapDefinition[] = [
  {
    id: 'village',
    name: "Village d'Aethermoor",
    description: 'Cité médiévale baignée de lanternes magiques',
    imageUrl: mapImage('village'),
    thumbUrl: mapThumb('village'),
    worldWidth: MAP_WORLD.width,
    worldHeight: MAP_WORLD.height,
    accent: '#fbbf24',
  },
  {
    id: 'forest',
    name: 'Forêt des Murmures',
    description: 'Arbres luminescents et fées violettes',
    imageUrl: mapImage('forest'),
    thumbUrl: mapThumb('forest'),
    worldWidth: MAP_WORLD.width,
    worldHeight: MAP_WORLD.height,
    accent: '#a855f7',
  },
  {
    id: 'ruins',
    name: 'Ruines du Titan',
    description: 'Colonnes brisées sous une lune cyan',
    imageUrl: mapImage('ruins'),
    thumbUrl: mapThumb('ruins'),
    worldWidth: MAP_WORLD.width,
    worldHeight: MAP_WORLD.height,
    accent: '#22d3ee',
  },
  {
    id: 'volcano',
    name: 'Forteresse Volcanique',
    description: 'Lave incandescente et cendres ardentes',
    imageUrl: mapImage('volcano'),
    thumbUrl: mapThumb('volcano'),
    worldWidth: MAP_WORLD.width,
    worldHeight: MAP_WORLD.height,
    accent: '#f97316',
  },
]

export const getMapById = (id: MapId) => MAPS.find((m) => m.id === id) ?? MAPS[0]
