import type { DieType } from '../store/useGameStore'
import type { InventoryItem } from '../data/inventory'

/** Bonus de dé total pour un personnage (somme des objets en inventaire) */
export function getCharacterDiceBonus(
  itemIds: string[],
  library: InventoryItem[],
  die: DieType,
): { total: number; sources: { itemName: string; bonus: number }[] } {
  const sources: { itemName: string; bonus: number }[] = []
  let total = 0

  for (const id of itemIds) {
    const item = library.find((i) => i.id === id)
    if (!item?.diceBonus) continue
    if (item.diceBonusDie != null && item.diceBonusDie !== die) continue
    total += item.diceBonus
    sources.push({ itemName: item.name, bonus: item.diceBonus })
  }

  return { total, sources }
}
