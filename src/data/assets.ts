import type { MapId } from './maps'

const base = '/assets'

export const mapImage = (id: MapId) => `${base}/maps/${id}.png`
export const mapThumb = (id: MapId) => `${base}/maps/thumbs/${id}.png`
export const itemImage = (slug: string) => `${base}/items/${slug}.png`
export const portraitImage = (slug: string) => `${base}/portraits/${slug}.png`

/** Slug portrait depuis l'id personnage (char-aria → aria) */
export const portraitSlugFromCharacterId = (characterId: string) =>
  characterId.replace(/^char-/, '')
