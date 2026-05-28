import { itemImage } from './assets'
import type { DieType } from '../store/useGameStore'

export type ItemRarity = 'common' | 'uncommon' | 'rare' | 'epic' | 'legendary'

export interface InventoryItem {
  id: string
  name: string
  type: string
  rarity: ItemRarity
  imageSlug: string
  description: string
  /** Bonus ajouté aux jets de dés (si le joueur possède l'objet) */
  diceBonus?: number
  /** Limite le bonus à un type de dé (sinon tous les dés) */
  diceBonusDie?: DieType
}

export const RARITY_COLORS: Record<ItemRarity, string> = {
  common: '#94a3b8',
  uncommon: '#22c55e',
  rare: '#38bdf8',
  epic: '#a855f7',
  legendary: '#fbbf24',
}

export const RARITY_LABELS: Record<ItemRarity, string> = {
  common: 'Commun',
  uncommon: 'Peu commun',
  rare: 'Rare',
  epic: 'Épique',
  legendary: 'Légendaire',
}

export const getItemImageUrl = (item: InventoryItem) => itemImage(item.imageSlug)

export const INITIAL_ITEM_LIBRARY: InventoryItem[] = [
  {
    id: 'item-sword',
    name: "Lame d'Aether",
    type: 'Arme',
    rarity: 'epic',
    imageSlug: 'sword',
    description: 'Épée forgée dans les cristaux du vide.',
    diceBonus: 1,
    diceBonusDie: 20,
  },
  {
    id: 'item-potion',
    name: 'Potion de Mana',
    type: 'Consommable',
    rarity: 'uncommon',
    imageSlug: 'potion',
    description: 'Restaure 40 points de mana.',
  },
  {
    id: 'item-ring',
    name: 'Anneau du Portail',
    type: 'Accessoire',
    rarity: 'legendary',
    imageSlug: 'ring',
    description: 'Permet un court saut dimensionnel.',
    diceBonus: 1,
  },
  {
    id: 'item-crystal',
    name: 'Cristal Arcanique',
    type: 'Matériau',
    rarity: 'rare',
    imageSlug: 'crystal',
    description: 'Amplifie les sorts de zone.',
    diceBonus: 2,
    diceBonusDie: 20,
  },
  {
    id: 'item-shield',
    name: 'Bouclier Runique',
    type: 'Armure',
    rarity: 'rare',
    imageSlug: 'shield',
    description: '+2 CA contre les attaques magiques.',
    diceBonus: 1,
    diceBonusDie: 12,
  },
  {
    id: 'item-scroll',
    name: 'Parchemin de Feu',
    type: 'Sort',
    rarity: 'common',
    imageSlug: 'scroll',
    description: 'Lance Boule de Feu une fois.',
  },
  {
    id: 'item-dagger',
    name: 'Dague des Ombres',
    type: 'Arme',
    rarity: 'uncommon',
    imageSlug: 'dagger',
    description: 'Bonus en attaque furtive.',
    diceBonus: 2,
    diceBonusDie: 6,
  },
  {
    id: 'item-elixir',
    name: 'Élixir de Vie',
    type: 'Consommable',
    rarity: 'epic',
    imageSlug: 'elixir',
    description: 'Soigne 60 PV instantanément.',
  },
]
