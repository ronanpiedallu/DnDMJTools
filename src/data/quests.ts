export type QuestStatus = 'active' | 'completed' | 'locked'

export type QuestReward =
  | { type: 'item'; itemId: string }
  | { type: 'gold'; amount: number }
  | { type: 'xp'; amount: number }

export interface Quest {
  id: string
  title: string
  description: string
  status: QuestStatus
  /** Texte affiché aux joueurs */
  reward: string
  /** Récompenses appliquées automatiquement à la validation MJ */
  rewards: QuestReward[]
  /** Personnage cible (null = personnage sélectionné lors de la validation) */
  rewardCharacterId: string | null
}

export const INITIAL_QUESTS: Quest[] = [
  {
    id: 'quest-1',
    title: "L'Éveil du Portail",
    description: "Découvrir l'origine du portail isekai au centre du village.",
    status: 'active',
    reward: '500 PO + Cristal Arcanique',
    rewards: [
      { type: 'gold', amount: 500 },
      { type: 'item', itemId: 'item-crystal' },
    ],
    rewardCharacterId: 'char-aria',
  },
  {
    id: 'quest-2',
    title: 'Murmures de la Forêt',
    description: "Affronter l'esprit ancestral des arbres luminescents.",
    status: 'active',
    reward: 'Potion de Mana + 200 PO',
    rewards: [
      { type: 'gold', amount: 200 },
      { type: 'item', itemId: 'item-potion' },
      { type: 'xp', amount: 150 },
    ],
    rewardCharacterId: 'char-yuki',
  },
  {
    id: 'quest-3',
    title: 'Secret du Titan',
    description: 'Explorer les ruines et récupérer le sceau runique.',
    status: 'locked',
    reward: 'Anneau du Portail',
    rewards: [{ type: 'item', itemId: 'item-ring' }],
    rewardCharacterId: 'char-theron',
  },
  {
    id: 'quest-4',
    title: 'Cœur du Volcan',
    description: 'Pénétrer la forteresse et vaincre le seigneur des cendres.',
    status: 'locked',
    reward: 'Élixir de Vie + 1000 PO',
    rewards: [
      { type: 'gold', amount: 1000 },
      { type: 'item', itemId: 'item-elixir' },
      { type: 'xp', amount: 500 },
    ],
    rewardCharacterId: 'char-kain',
  },
]
