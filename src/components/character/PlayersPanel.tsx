import { motion } from 'framer-motion'
import { Pencil } from 'lucide-react'
import { useGameStore } from '../../store/useGameStore'
import { CharacterSheet } from './CharacterSheet'

export function PlayersPanel() {
  const characters = useGameStore((s) => s.characters)
  const selectedCharacterId = useGameStore((s) => s.selectedCharacterId)
  const selectCharacter = useGameStore((s) => s.selectCharacter)
  const setActiveSection = useGameStore((s) => s.setActiveSection)

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="flex h-full min-h-0 flex-col gap-3 overflow-y-auto p-3 scroll-thin md:p-4"
    >
      <header className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h1 className="text-glow text-xl font-bold text-purple-100">Joueurs</h1>
          <p className="text-sm text-purple-300/70">Fiches personnages — style isekai</p>
        </div>
        <motion.button
          type="button"
          onClick={() => setActiveSection('gm')}
          className="flex items-center gap-1 rounded-lg border border-amber-400/50 bg-amber-500/10 px-3 py-1.5 text-xs text-amber-200"
          whileHover={{ scale: 1.03 }}
        >
          <Pencil className="h-3 w-3" /> Éditer (MJ)
        </motion.button>
      </header>
      <div className="grid gap-3 md:grid-cols-2">
        {characters.map((char) => (
          <motion.button
            key={char.id}
            type="button"
            onClick={() => selectCharacter(char.id)}
            className={`text-left transition-all ${
              selectedCharacterId === char.id ? 'rounded-2xl ring-2 ring-cyan-400/60' : ''
            }`}
            whileHover={{ scale: 1.01 }}
          >
            <CharacterSheet character={char} />
          </motion.button>
        ))}
      </div>
    </motion.div>
  )
}
