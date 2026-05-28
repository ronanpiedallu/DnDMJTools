import { motion } from 'framer-motion'
import { CheckCircle, Plus, Trash2 } from 'lucide-react'
import type { Quest, QuestReward, QuestStatus } from '../../data/quests'
import { newId, useGameStore } from '../../store/useGameStore'
import { GmButton, GmField, GmInput, GmSelect, GmTextarea } from './GmField'

function RewardEditor({
  rewards,
  onChange,
}: {
  rewards: QuestReward[]
  onChange: (rewards: QuestReward[]) => void
}) {
  const itemLibrary = useGameStore((s) => s.itemLibrary)

  return (
    <div className="space-y-2">
      {rewards.map((r, i) => (
        <div key={i} className="flex flex-wrap items-end gap-2 rounded-lg border border-purple-500/20 bg-black/20 p-2">
          <GmField label="Type">
            <GmSelect
              value={r.type}
              onChange={(e) => {
                const next = [...rewards]
                const t = e.target.value as QuestReward['type']
                if (t === 'gold') next[i] = { type: 'gold', amount: 100 }
                if (t === 'xp') next[i] = { type: 'xp', amount: 50 }
                if (t === 'item') next[i] = { type: 'item', itemId: itemLibrary[0]?.id ?? 'item-crystal' }
                onChange(next)
              }}
            >
              <option value="gold">Or (PO)</option>
              <option value="xp">XP</option>
              <option value="item">Objet</option>
            </GmSelect>
          </GmField>
          {r.type === 'gold' && (
            <GmField label="Montant">
              <GmInput
                type="number"
                min={0}
                value={r.amount}
                onChange={(e) => {
                  const next = [...rewards]
                  next[i] = { type: 'gold', amount: Number(e.target.value) || 0 }
                  onChange(next)
                }}
              />
            </GmField>
          )}
          {r.type === 'xp' && (
            <GmField label="XP">
              <GmInput
                type="number"
                min={0}
                value={r.amount}
                onChange={(e) => {
                  const next = [...rewards]
                  next[i] = { type: 'xp', amount: Number(e.target.value) || 0 }
                  onChange(next)
                }}
              />
            </GmField>
          )}
          {r.type === 'item' && (
            <GmField label="Objet">
              <GmSelect
                value={r.itemId}
                onChange={(e) => {
                  const next = [...rewards]
                  next[i] = { type: 'item', itemId: e.target.value }
                  onChange(next)
                }}
              >
                {itemLibrary.map((item) => (
                  <option key={item.id} value={item.id}>
                    {item.name}
                  </option>
                ))}
              </GmSelect>
            </GmField>
          )}
          <GmButton
            variant="danger"
            onClick={() => onChange(rewards.filter((_, j) => j !== i))}
          >
            ×
          </GmButton>
        </div>
      ))}
      <GmButton
        variant="ghost"
        onClick={() => onChange([...rewards, { type: 'gold', amount: 50 }])}
      >
        + Récompense
      </GmButton>
    </div>
  )
}

function QuestForm({ quest }: { quest: Quest }) {
  const updateQuest = useGameStore((s) => s.updateQuest)
  const removeQuest = useGameStore((s) => s.removeQuest)
  const completeQuest = useGameStore((s) => s.completeQuest)
  const characters = useGameStore((s) => s.characters)

  return (
    <motion.article layout className="glass-panel space-y-2 rounded-xl p-4">
      <GmField label="Titre">
        <GmInput
          value={quest.title}
          onChange={(e) => updateQuest(quest.id, { title: e.target.value })}
        />
      </GmField>
      <GmField label="Description">
        <GmTextarea
          rows={3}
          value={quest.description}
          onChange={(e) => updateQuest(quest.id, { description: e.target.value })}
        />
      </GmField>
      <div className="grid grid-cols-2 gap-2">
        <GmField label="Statut">
          <GmSelect
            value={quest.status}
            onChange={(e) =>
              updateQuest(quest.id, { status: e.target.value as QuestStatus })
            }
          >
            <option value="active">Active</option>
            <option value="completed">Terminée</option>
            <option value="locked">Verrouillée</option>
          </GmSelect>
        </GmField>
        <GmField label="Récompense (affichage)">
          <GmInput
            value={quest.reward}
            onChange={(e) => updateQuest(quest.id, { reward: e.target.value })}
          />
        </GmField>
      </div>

      <GmField label="Bénéficiaire des récompenses">
        <GmSelect
          value={quest.rewardCharacterId ?? ''}
          onChange={(e) =>
            updateQuest(quest.id, {
              rewardCharacterId: e.target.value || null,
            })
          }
        >
          <option value="">Personnage sélectionné à la validation</option>
          {characters.map((c) => (
            <option key={c.id} value={c.id}>
              {c.name}
            </option>
          ))}
        </GmSelect>
      </GmField>

      <GmField label="Récompenses automatiques">
        <RewardEditor
          rewards={quest.rewards ?? []}
          onChange={(rewards) => updateQuest(quest.id, { rewards })}
        />
      </GmField>

      <div className="flex flex-wrap justify-between gap-2 border-t border-purple-500/20 pt-2">
        {quest.status !== 'completed' && (
          <GmButton
            variant="primary"
            onClick={() => {
              if (
                confirm(
                  `Valider « ${quest.title} » et donner les récompenses ?`,
                )
              ) {
                completeQuest(quest.id)
              }
            }}
          >
            <span className="flex items-center gap-1">
              <CheckCircle className="h-3.5 w-3.5" />
              Valider la quête
            </span>
          </GmButton>
        )}
        {quest.status === 'completed' && (
          <span className="text-xs text-green-400">Quête accomplie</span>
        )}
        <GmButton
          variant="danger"
          onClick={() => {
            if (confirm('Supprimer cette quête ?')) removeQuest(quest.id)
          }}
        >
          <span className="flex items-center gap-1">
            <Trash2 className="h-3 w-3" /> Supprimer
          </span>
        </GmButton>
      </div>
    </motion.article>
  )
}

export function QuestGmEditor() {
  const quests = useGameStore((s) => s.quests)
  const addQuest = useGameStore((s) => s.addQuest)

  return (
    <div className="space-y-3">
      <GmButton
        variant="primary"
        onClick={() =>
          addQuest({
            id: newId('quest'),
            title: 'Nouvelle quête',
            description: 'Description…',
            status: 'active',
            reward: '—',
            rewards: [{ type: 'gold', amount: 50 }],
            rewardCharacterId: null,
          })
        }
      >
        <span className="flex items-center gap-1">
          <Plus className="h-3 w-3" /> Nouvelle quête
        </span>
      </GmButton>
      <div className="grid gap-3 lg:grid-cols-2">
        {quests.map((q) => (
          <QuestForm key={q.id} quest={q} />
        ))}
      </div>
    </div>
  )
}
