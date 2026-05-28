import { portraitImage, portraitSlugFromCharacterId } from './assets'
import type { MapId } from './maps'

export interface CharacterStats {
  str: number
  dex: number
  con: number
  int: number
  wis: number
  cha: number
}

export interface Character {
  id: string
  name: string
  class: string
  level: number
  hp: number
  maxHp: number
  mana: number
  maxMana: number
  stats: CharacterStats
  equipment: string[]
  skills: string[]
  color: string
  portraitUrl: string
  mapId: MapId
  x: number
  y: number
  gold?: number
  xp?: number
}

export const getCharacterPortraitUrl = (character: Character) => character.portraitUrl

export const INITIAL_CHARACTERS: Character[] = [
  {
    id: 'char-aria',
    name: 'Aria Lumina',
    class: 'Mage Arcanique',
    level: 7,
    hp: 42,
    maxHp: 52,
    mana: 88,
    maxMana: 100,
    stats: { str: 8, dex: 14, con: 12, int: 18, wis: 15, cha: 13 },
    equipment: ['Bâton des Étoiles', 'Robe du Vide', 'Amulette Lunaire'],
    skills: ['Nova Arcanique', 'Bouclier Temporel', 'Téléportation'],
    color: '#a855f7',
    portraitUrl: portraitImage('aria'),
    mapId: 'village',
    x: 320,
    y: 280,
    gold: 120,
    xp: 0,
  },
  {
    id: 'char-kain',
    name: 'Kain Drakhar',
    class: 'Chevalier Isekai',
    level: 8,
    hp: 78,
    maxHp: 85,
    mana: 20,
    maxMana: 30,
    stats: { str: 18, dex: 12, con: 16, int: 10, wis: 11, cha: 14 },
    equipment: ['Lame du Dragon', 'Armure Aether', 'Bouclier Runique'],
    skills: ['Frappe Sismique', 'Rugissement', 'Parade Parfaite'],
    color: '#38bdf8',
    portraitUrl: portraitImage('kain'),
    mapId: 'village',
    x: 480,
    y: 340,
    gold: 80,
    xp: 0,
  },
  {
    id: 'char-yuki',
    name: 'Yuki Sakura',
    class: 'Assassin des Ombres',
    level: 6,
    hp: 38,
    maxHp: 44,
    mana: 35,
    maxMana: 50,
    stats: { str: 12, dex: 18, con: 11, int: 13, wis: 12, cha: 16 },
    equipment: ['Dagues Jumelles', 'Cape Fantôme', 'Bottes du Vent'],
    skills: ["Pas de l'Ombre", 'Poison Lunaire', 'Coup Critique'],
    color: '#ec4899',
    portraitUrl: portraitImage('yuki'),
    mapId: 'forest',
    x: 400,
    y: 300,
    gold: 50,
    xp: 0,
  },
  {
    id: 'char-theron',
    name: 'Theron Valcrest',
    class: 'Clerc du Sanctuaire',
    level: 7,
    hp: 55,
    maxHp: 60,
    mana: 72,
    maxMana: 80,
    stats: { str: 10, dex: 10, con: 14, int: 14, wis: 18, cha: 16 },
    equipment: ['Marteau Sacré', 'Armure de Lumière', 'Tome Divin'],
    skills: ['Soin Majeur', 'Lumière Aveuglante', 'Bénédiction'],
    color: '#fbbf24',
    portraitUrl: portraitImage('theron'),
    mapId: 'ruins',
    x: 360,
    y: 260,
    gold: 200,
    xp: 0,
  },
]

/** Inventaire initial par personnage (ids d'objets de la bibliothèque) */
export const INITIAL_CHARACTER_INVENTORIES: Record<string, string[]> = {
  'char-aria': ['item-crystal', 'item-potion', 'item-scroll'],
  'char-kain': ['item-sword', 'item-shield'],
  'char-yuki': ['item-dagger', 'item-ring'],
  'char-theron': ['item-elixir', 'item-scroll'],
}

export { portraitSlugFromCharacterId }
