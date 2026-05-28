import { motion } from 'framer-motion'
import { useGameStore } from '../../store/useGameStore'

export function SettingsPanel() {
  const stageScale = useGameStore((s) => s.stageScale)
  const setStageScale = useGameStore((s) => s.setStageScale)
  const setStagePosition = useGameStore((s) => s.setStagePosition)
  const resetCampaign = useGameStore((s) => s.resetCampaign)

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="flex h-full min-h-0 flex-col gap-4 overflow-y-auto p-3 scroll-thin md:p-4"
    >
      <header>
        <h1 className="text-glow text-xl font-bold text-purple-100">Paramètres</h1>
        <p className="text-sm text-purple-300/70">Configuration de la table virtuelle</p>
      </header>

      <section className="glass-panel rounded-xl p-4">
        <h2 className="mb-3 text-sm font-semibold text-cyan-200">Caméra carte</h2>
        <label className="mb-2 block text-xs text-purple-300">
          Zoom : {Math.round(stageScale * 100)}%
        </label>
        <input
          type="range"
          min={40}
          max={250}
          value={stageScale * 100}
          onChange={(e) => setStageScale(Number(e.target.value) / 100)}
          className="w-full accent-purple-500"
        />
        <motion.button
          type="button"
          onClick={() => {
            setStageScale(1)
            setStagePosition({ x: 0, y: 0 })
          }}
          className="mt-3 rounded-lg border border-purple-500/40 px-3 py-1.5 text-xs text-purple-200 hover:bg-purple-500/20"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          Réinitialiser la caméra
        </motion.button>
      </section>

      <section className="glass-panel rounded-xl p-4">
        <h2 className="mb-2 text-sm font-semibold text-cyan-200">Campagne</h2>
        <p className="mb-3 text-xs text-purple-300/80">
          Réinitialise personnages, quêtes, inventaires et bibliothèque (les assets PNG
          restent inchangés).
        </p>
        <motion.button
          type="button"
          onClick={() => {
            if (
              confirm(
                'Réinitialiser toute la campagne ? Les modifications MJ seront perdues.',
              )
            ) {
              resetCampaign()
              localStorage.removeItem('isekai-vtt-save')
              window.location.reload()
            }
          }}
          className="rounded-lg border border-red-400/50 bg-red-500/15 px-3 py-1.5 text-xs text-red-200"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          Réinitialiser la campagne
        </motion.button>
      </section>

      <section className="glass-panel rounded-xl p-4">
        <h2 className="mb-2 text-sm font-semibold text-cyan-200">Assets</h2>
        <p className="text-xs text-purple-300/80">
          Maps, items et portraits PNG dans{' '}
          <code className="text-cyan-300">public/assets/</code>. Régénérer avec{' '}
          <code className="text-cyan-300">npm run generate:assets</code>.
        </p>
      </section>
    </motion.div>
  )
}
