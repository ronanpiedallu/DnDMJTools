import { motion } from 'framer-motion'
import { CheckCircle, Lock, Pencil, Scroll } from 'lucide-react'
import { useGameStore } from '../../store/useGameStore'

const STATUS_STYLES = {
  active: 'border-cyan-400/50 bg-cyan-500/10 text-cyan-200',
  completed: 'border-green-400/50 bg-green-500/10 text-green-200',
  locked: 'border-purple-500/30 bg-black/30 text-purple-400/60',
}

export function QuestsPanel() {
  const quests = useGameStore((s) => s.quests)
  const characters = useGameStore((s) => s.characters)
  const completeQuest = useGameStore((s) => s.completeQuest)
  const setActiveSection = useGameStore((s) => s.setActiveSection)

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="flex h-full min-h-0 flex-col gap-3 overflow-y-auto p-3 scroll-thin md:p-4"
    >
      <header className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h1 className="text-glow text-xl font-bold text-purple-100">Quêtes</h1>
          <p className="text-sm text-purple-300/70">Journal de campagne isekai</p>
        </div>
        <motion.button
          type="button"
          onClick={() => setActiveSection('gm')}
          className="flex items-center gap-1 rounded-lg border border-amber-400/50 bg-amber-500/10 px-3 py-1.5 text-xs text-amber-200"
          whileHover={{ scale: 1.03 }}
        >
          <Pencil className="h-3 w-3" /> Modifier (MJ)
        </motion.button>
      </header>
      <div className="grid gap-3 md:grid-cols-2">
        {quests.map((quest, i) => {
          const beneficiary = characters.find(
            (c) => c.id === quest.rewardCharacterId,
          )
          return (
            <motion.article
              key={quest.id}
              initial={{ opacity: 0, x: -12 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.08 }}
              className={`glass-panel rounded-xl p-4 ${STATUS_STYLES[quest.status]}`}
            >
              <div className="mb-2 flex items-start justify-between gap-2">
                <div className="flex items-center gap-2">
                  {quest.status === 'locked' ? (
                    <Lock className="h-4 w-4 shrink-0" />
                  ) : (
                    <Scroll className="h-4 w-4 shrink-0 text-cyan-400" />
                  )}
                  <h3 className="font-bold text-purple-50">{quest.title}</h3>
                </div>
                <span className="rounded-full border border-current px-2 py-0.5 text-[9px] uppercase">
                  {quest.status}
                </span>
              </div>
              <p className="text-sm text-purple-200/80">{quest.description}</p>
              <p className="mt-2 text-xs text-amber-300/90">
                Récompense : {quest.reward}
              </p>
              {beneficiary && (
                <p className="mt-1 text-[10px] text-cyan-300/80">
                  Attribuée à : {beneficiary.name}
                </p>
              )}
              {quest.status !== 'completed' && (
                <motion.button
                  type="button"
                  onClick={() => {
                    if (
                      confirm(
                        `Valider « ${quest.title} » et distribuer les récompenses ?`,
                      )
                    ) {
                      completeQuest(quest.id)
                    }
                  }}
                  className="mt-3 flex w-full items-center justify-center gap-1.5 rounded-lg border border-green-400/50 bg-green-500/15 py-2 text-xs font-medium text-green-200 hover:bg-green-500/25"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <CheckCircle className="h-4 w-4" />
                  Valider (MJ)
                </motion.button>
              )}
            </motion.article>
          )
        })}
      </div>
    </motion.div>
  )
}
