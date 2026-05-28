import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import {
  INITIAL_CHARACTERS,
  INITIAL_CHARACTER_INVENTORIES,
  type Character,
  type CharacterStats,
} from '../data/characters'
import { INITIAL_ITEM_LIBRARY, type InventoryItem } from '../data/inventory'
import type { MapId } from '../data/maps'
import { MAP_WORLD } from '../data/maps'
import { INITIAL_QUESTS, type Quest } from '../data/quests'
import {
  applyQuestRewards,
  migrateQuest,
  type AppliedRewardLine,
} from '../utils/questRewards'
import { getCharacterDiceBonus } from '../utils/diceBonus'

export type NavSection =
  | 'campaign'
  | 'players'
  | 'maps'
  | 'inventory'
  | 'quests'
  | 'gm'
  | 'settings'

export type DieType = 4 | 6 | 8 | 10 | 12 | 20 | 100

interface DiceRollState {
  isRolling: boolean
  lastResult: number | null
  lastRawResult: number | null
  lastBonus: number
  lastDie: DieType | null
  history: {
    die: DieType
    result: number
    raw: number
    bonus: number
    at: number
  }[]
}

export interface RewardNotification {
  id: number
  questTitle: string
  characterName: string
  lines: AppliedRewardLine[]
}

interface GameState {
  activeSection: NavSection
  activeMapId: MapId
  characters: Character[]
  selectedCharacterId: string | null
  quests: Quest[]
  itemLibrary: InventoryItem[]
  characterInventories: Record<string, string[]>
  stageScale: number
  stagePosition: { x: number; y: number }
  dice: DiceRollState
  /** MJ peut déplacer les pions sur la carte */
  isGmMapControl: boolean
  rewardNotification: RewardNotification | null

  setActiveSection: (section: NavSection) => void
  setActiveMapId: (mapId: MapId) => void
  selectCharacter: (id: string | null) => void
  setGmMapControl: (enabled: boolean) => void
  updateCharacterPosition: (id: string, x: number, y: number) => void
  moveCharacterToMap: (
    id: string,
    mapId: MapId,
    x?: number,
    y?: number,
  ) => void
  setStageScale: (scale: number) => void
  setStagePosition: (pos: { x: number; y: number }) => void
  startDiceRoll: (die: DieType) => void
  finishDiceRoll: (rawResult: number) => void
  clearRewardNotification: () => void

  resetCharacter: (id: string) => void
  resetAllCharacters: () => void

  updateCharacter: (id: string, patch: Partial<Character>) => void
  updateCharacterStats: (id: string, stats: Partial<CharacterStats>) => void
  setCharacterSkills: (id: string, skills: string[]) => void
  setCharacterEquipment: (id: string, equipment: string[]) => void
  addCharacter: (character: Character) => void
  removeCharacter: (id: string) => void

  addQuest: (quest: Quest) => void
  updateQuest: (id: string, patch: Partial<Quest>) => void
  removeQuest: (id: string) => void
  completeQuest: (questId: string, recipientCharacterId?: string | null) => void

  addItemToLibrary: (item: InventoryItem) => void
  updateItemInLibrary: (id: string, patch: Partial<InventoryItem>) => void
  removeItemFromLibrary: (id: string) => void

  addItemToCharacter: (characterId: string, itemId: string) => void
  removeItemFromCharacter: (characterId: string, itemId: string) => void
  setCharacterInventory: (characterId: string, itemIds: string[]) => void

  resetCampaign: () => void
}

const migrateQuests = (quests: Quest[]) => quests.map(migrateQuest)

const createDefaultState = () => ({
  activeSection: 'campaign' as NavSection,
  activeMapId: 'village' as MapId,
  characters: INITIAL_CHARACTERS,
  selectedCharacterId: INITIAL_CHARACTERS[0]?.id ?? null,
  quests: migrateQuests(INITIAL_QUESTS),
  itemLibrary: INITIAL_ITEM_LIBRARY,
  characterInventories: { ...INITIAL_CHARACTER_INVENTORIES },
  stageScale: 1,
  stagePosition: { x: 0, y: 0 },
  isGmMapControl: true,
  rewardNotification: null as RewardNotification | null,
  dice: {
    isRolling: false,
    lastResult: null,
    lastRawResult: null,
    lastBonus: 0,
    lastDie: null,
    history: [] as DiceRollState['history'],
  },
})

export const useGameStore = create<GameState>()(
  persist(
    (set, get) => ({
      ...createDefaultState(),

      setActiveSection: (section) => set({ activeSection: section }),
      setActiveMapId: (mapId) => set({ activeMapId: mapId }),
      selectCharacter: (id) => set({ selectedCharacterId: id }),
      setGmMapControl: (enabled) => set({ isGmMapControl: enabled }),
      clearRewardNotification: () => set({ rewardNotification: null }),

      updateCharacterPosition: (id, x, y) => {
        if (!get().isGmMapControl) return
        set({
          characters: get().characters.map((c) =>
            c.id === id ? { ...c, x, y, mapId: get().activeMapId } : c,
          ),
        })
      },

      moveCharacterToMap: (id, mapId, x, y) => {
        set({
          characters: get().characters.map((c) =>
            c.id === id
              ? {
                  ...c,
                  mapId,
                  x: x ?? MAP_WORLD.width / 2,
                  y: y ?? MAP_WORLD.height / 2,
                }
              : c,
          ),
        })
      },

      setStageScale: (scale) =>
        set({ stageScale: Math.min(2.5, Math.max(0.4, scale)) }),
      setStagePosition: (pos) => set({ stagePosition: pos }),

      startDiceRoll: (die) =>
        set({
          dice: {
            ...get().dice,
            isRolling: true,
            lastDie: die,
            lastResult: null,
            lastRawResult: null,
            lastBonus: 0,
          },
        }),

      finishDiceRoll: (rawResult) => {
        const die = get().dice.lastDie
        if (!die) return
        const charId = get().selectedCharacterId
        let bonus = 0
        if (charId) {
          const itemIds = get().characterInventories[charId] ?? []
          bonus = getCharacterDiceBonus(itemIds, get().itemLibrary, die).total
        }
        const total = rawResult + bonus
        set({
          dice: {
            isRolling: false,
            lastResult: total,
            lastRawResult: rawResult,
            lastBonus: bonus,
            lastDie: die,
            history: [
              { die, result: total, raw: rawResult, bonus, at: Date.now() },
              ...get().dice.history.slice(0, 14),
            ],
          },
        })
      },

      resetCharacter: (id) => {
        const template = INITIAL_CHARACTERS.find((c) => c.id === id)
        if (!template) return
        set({
          characters: get().characters.map((c) =>
            c.id === id ? { ...template } : c,
          ),
          characterInventories: {
            ...get().characterInventories,
            [id]: [...(INITIAL_CHARACTER_INVENTORIES[id] ?? [])],
          },
        })
      },

      resetAllCharacters: () =>
        set({
          characters: INITIAL_CHARACTERS.map((c) => ({ ...c })),
          characterInventories: { ...INITIAL_CHARACTER_INVENTORIES },
        }),

      updateCharacter: (id, patch) =>
        set({
          characters: get().characters.map((c) =>
            c.id === id ? { ...c, ...patch } : c,
          ),
        }),

      updateCharacterStats: (id, stats) =>
        set({
          characters: get().characters.map((c) =>
            c.id === id ? { ...c, stats: { ...c.stats, ...stats } } : c,
          ),
        }),

      setCharacterSkills: (id, skills) =>
        set({
          characters: get().characters.map((c) =>
            c.id === id ? { ...c, skills } : c,
          ),
        }),

      setCharacterEquipment: (id, equipment) =>
        set({
          characters: get().characters.map((c) =>
            c.id === id ? { ...c, equipment } : c,
          ),
        }),

      addCharacter: (character) =>
        set({
          characters: [...get().characters, character],
          characterInventories: {
            ...get().characterInventories,
            [character.id]: [],
          },
        }),

      removeCharacter: (id) => {
        const { [id]: _, ...restInv } = get().characterInventories
        set({
          characters: get().characters.filter((c) => c.id !== id),
          characterInventories: restInv,
          selectedCharacterId:
            get().selectedCharacterId === id ? null : get().selectedCharacterId,
        })
      },

      addQuest: (quest) =>
        set({ quests: [...get().quests, migrateQuest(quest)] }),

      updateQuest: (id, patch) =>
        set({
          quests: get().quests.map((q) =>
            q.id === id ? migrateQuest({ ...q, ...patch }) : q,
          ),
        }),

      removeQuest: (id) =>
        set({ quests: get().quests.filter((q) => q.id !== id) }),

      completeQuest: (questId, recipientCharacterId) => {
        const quest = get().quests.find((q) => q.id === questId)
        if (!quest || quest.status === 'completed') return

        const charId =
          recipientCharacterId ??
          quest.rewardCharacterId ??
          get().selectedCharacterId ??
          get().characters[0]?.id

        const character = get().characters.find((c) => c.id === charId)
        if (!character) return

        const result = applyQuestRewards(
          quest.rewards ?? [],
          character,
          get().itemLibrary,
          (cid, itemId) => get().addItemToCharacter(cid, itemId),
        )

        if (Object.keys(result.characterPatch).length > 0) {
          get().updateCharacter(character.id, result.characterPatch)
        }

        set({
          quests: get().quests.map((q) =>
            q.id === questId ? { ...q, status: 'completed' as const } : q,
          ),
          rewardNotification: {
            id: Date.now(),
            questTitle: quest.title,
            characterName: result.characterName,
            lines: result.lines,
          },
        })
      },

      addItemToLibrary: (item) =>
        set({ itemLibrary: [...get().itemLibrary, item] }),

      updateItemInLibrary: (id, patch) =>
        set({
          itemLibrary: get().itemLibrary.map((i) =>
            i.id === id ? { ...i, ...patch } : i,
          ),
        }),

      removeItemFromLibrary: (id) => {
        const inventories = { ...get().characterInventories }
        for (const charId of Object.keys(inventories)) {
          inventories[charId] = inventories[charId].filter((iid) => iid !== id)
        }
        set({
          itemLibrary: get().itemLibrary.filter((i) => i.id !== id),
          characterInventories: inventories,
        })
      },

      addItemToCharacter: (characterId, itemId) => {
        const current = get().characterInventories[characterId] ?? []
        if (current.includes(itemId)) return
        set({
          characterInventories: {
            ...get().characterInventories,
            [characterId]: [...current, itemId],
          },
        })
      },

      removeItemFromCharacter: (characterId, itemId) => {
        const current = get().characterInventories[characterId] ?? []
        set({
          characterInventories: {
            ...get().characterInventories,
            [characterId]: current.filter((i) => i !== itemId),
          },
        })
      },

      setCharacterInventory: (characterId, itemIds) =>
        set({
          characterInventories: {
            ...get().characterInventories,
            [characterId]: itemIds,
          },
        }),

      resetCampaign: () => set(createDefaultState()),
    }),
    {
      name: 'isekai-vtt-save',
      version: 2,
      migrate: (persisted, version) => {
        const state = persisted as Record<string, unknown>
        if (version < 2 && Array.isArray(state.quests)) {
          state.quests = (state.quests as Quest[]).map(migrateQuest)
        }
        if (state.isGmMapControl === undefined) {
          state.isGmMapControl = true
        }
        return state
      },
      partialize: (state) => ({
        activeMapId: state.activeMapId,
        characters: state.characters,
        selectedCharacterId: state.selectedCharacterId,
        quests: state.quests,
        itemLibrary: state.itemLibrary,
        characterInventories: state.characterInventories,
        stageScale: state.stageScale,
        stagePosition: state.stagePosition,
        isGmMapControl: state.isGmMapControl,
      }),
    },
  ),
)

export const selectCharactersOnMap = (
  characters: Character[],
  mapId: MapId,
) => characters.filter((c) => c.mapId === mapId)

export const selectItemById = (library: InventoryItem[], id: string) =>
  library.find((i) => i.id === id)

export const newId = (prefix: string) =>
  `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`
