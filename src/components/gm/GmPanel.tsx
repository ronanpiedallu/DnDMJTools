import { motion } from 'framer-motion'
import { Crown } from 'lucide-react'
import { useState } from 'react'
import { CharacterGmEditor } from './CharacterGmEditor'
import { InventoryGmEditor } from './InventoryGmEditor'
import { QuestGmEditor } from './QuestGmEditor'

type GmTab = 'characters' | 'quests' | 'inventory'

const TABS: { id: GmTab; label: string }[] = [
  { id: 'characters', label: 'Personnages' },
  { id: 'quests', label: 'Quêtes' },
  { id: 'inventory', label: 'Objets & inventaires' },
]

export function GmPanel() {
  const [tab, setTab] = useState<GmTab>('characters')

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="flex h-full min-h-0 flex-col gap-3 overflow-hidden p-3 md:p-4"
    >
      <header className="shrink-0">
        <div className="flex items-center gap-2">
          <Crown className="h-6 w-6 text-amber-400" />
          <div>
            <h1 className="text-glow text-xl font-bold text-purple-100">
              Outils Maître du Jeu
            </h1>
            <p className="text-sm text-purple-300/70">
              Édition complète — sauvegarde automatique locale
            </p>
          </div>
        </div>
        <nav className="mt-3 flex flex-wrap gap-2">
          {TABS.map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setTab(t.id)}
              className={`rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors ${
                tab === t.id
                  ? 'border-cyan-400 bg-cyan-500/20 text-cyan-100'
                  : 'border-purple-500/30 text-purple-300 hover:border-purple-400/50'
              }`}
            >
              {t.label}
            </button>
          ))}
        </nav>
      </header>

      <div className="min-h-0 flex-1 overflow-y-auto scroll-thin pb-4">
        {tab === 'characters' && <CharacterGmEditor />}
        {tab === 'quests' && <QuestGmEditor />}
        {tab === 'inventory' && <InventoryGmEditor />}
      </div>
    </motion.div>
  )
}
