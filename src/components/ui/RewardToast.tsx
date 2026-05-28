import { AnimatePresence, motion } from 'framer-motion'
import { Gift, X } from 'lucide-react'
import { useEffect } from 'react'
import { useGameStore } from '../../store/useGameStore'

export function RewardToast() {
  const notification = useGameStore((s) => s.rewardNotification)
  const clearRewardNotification = useGameStore((s) => s.clearRewardNotification)

  useEffect(() => {
    if (!notification) return
    const t = setTimeout(() => clearRewardNotification(), 6000)
    return () => clearTimeout(t)
  }, [notification, clearRewardNotification])

  return (
    <AnimatePresence>
      {notification && (
        <motion.div
          key={notification.id}
          initial={{ opacity: 0, y: -20, x: '-50%' }}
          animate={{ opacity: 1, y: 0, x: '-50%' }}
          exit={{ opacity: 0, y: -12, x: '-50%' }}
          className="pointer-events-auto fixed left-1/2 top-4 z-50 w-[min(92vw,380px)] rounded-xl border border-amber-400/50 bg-gradient-to-br from-purple-950/95 to-black/95 p-4 shadow-[0_0_40px_rgba(251,191,36,0.25)] backdrop-blur-lg"
        >
          <button
            type="button"
            onClick={clearRewardNotification}
            className="absolute right-2 top-2 rounded p-0.5 text-purple-400 hover:text-white"
            aria-label="Fermer"
          >
            <X className="h-4 w-4" />
          </button>
          <div className="flex items-start gap-3">
            <Gift className="h-6 w-6 shrink-0 text-amber-400" />
            <div>
              <p className="text-sm font-bold text-amber-100">Quête accomplie !</p>
              <p className="text-xs text-purple-200">{notification.questTitle}</p>
              <p className="mt-1 text-[10px] text-cyan-300">
                Récompenses → {notification.characterName}
              </p>
              <ul className="mt-2 space-y-0.5">
                {notification.lines.map((line, i) => (
                  <li
                    key={`${line.label}-${i}`}
                    className={`text-xs ${line.success ? 'text-green-300' : 'text-red-300'}`}
                  >
                    {line.success ? '✓' : '✗'} {line.label}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
