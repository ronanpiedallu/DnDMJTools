import type { Character } from '../data/characters'
import type { InventoryItem } from '../data/inventory'
import type { Quest, QuestReward } from '../data/quests'

export interface AppliedRewardLine {
  label: string
  success: boolean
}

export interface ApplyRewardsResult {
  lines: AppliedRewardLine[]
  characterName: string
  characterPatch: Partial<Character>
}

const ITEM_NAME_TO_ID: Record<string, string> = {
  cristal: 'item-crystal',
  'cristal arcanique': 'item-crystal',
  anneau: 'item-ring',
  'anneau du portail': 'item-ring',
  potion: 'item-potion',
  'potion de mana': 'item-potion',
  épée: 'item-sword',
  epee: 'item-sword',
  "lame d'aether": 'item-sword',
  éléixir: 'item-elixir',
  elixir: 'item-elixir',
  'élixir de vie': 'item-elixir',
}

export function migrateQuest(quest: Quest): Quest {
  if (quest.rewards?.length) {
    return {
      ...quest,
      rewardCharacterId: quest.rewardCharacterId ?? null,
    }
  }

  const rewards: QuestReward[] = []
  const lower = quest.reward.toLowerCase()

  const goldMatch = lower.match(/(\d+)\s*po/)
  if (goldMatch) {
    rewards.push({ type: 'gold', amount: Number(goldMatch[1]) })
  }

  for (const [key, itemId] of Object.entries(ITEM_NAME_TO_ID)) {
    if (lower.includes(key)) {
      rewards.push({ type: 'item', itemId })
    }
  }

  return {
    ...quest,
    rewards,
    rewardCharacterId: quest.rewardCharacterId ?? null,
  }
}

export function applyQuestRewards(
  rewards: QuestReward[],
  character: Character,
  itemLibrary: InventoryItem[],
  addItem: (characterId: string, itemId: string) => void,
): ApplyRewardsResult {
  const lines: AppliedRewardLine[] = []
  const characterPatch: Partial<Character> = {}

  for (const reward of rewards) {
    if (reward.type === 'gold') {
      characterPatch.gold = (character.gold ?? 0) + reward.amount
      lines.push({ label: `+${reward.amount} PO`, success: true })
    }

    if (reward.type === 'xp') {
      const nextXp = (character.xp ?? 0) + reward.amount
      let level = character.level
      let xp = nextXp
      while (xp >= level * 100) {
        xp -= level * 100
        level += 1
      }
      characterPatch.xp = xp
      characterPatch.level = level
      lines.push({
        label: `+${reward.amount} XP${level > character.level ? ` → niv. ${level}` : ''}`,
        success: true,
      })
    }

    if (reward.type === 'item') {
      const item = itemLibrary.find((i) => i.id === reward.itemId)
      if (!item) {
        lines.push({
          label: `Objet introuvable (${reward.itemId})`,
          success: false,
        })
        continue
      }
      addItem(character.id, reward.itemId)
      lines.push({ label: item.name, success: true })
    }
  }

  return {
    lines,
    characterName: character.name,
    characterPatch,
  }
}
