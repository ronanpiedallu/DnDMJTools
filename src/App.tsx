import { AnimatePresence, motion } from 'framer-motion'
import { ParticleBackground } from './components/effects/ParticleBackground'
import { Sidebar } from './components/layout/Sidebar'
import { MapCanvas } from './components/map/MapCanvas'
import { CharacterSheet } from './components/character/CharacterSheet'
import { PlayersPanel } from './components/character/PlayersPanel'
import { InventoryGrid } from './components/inventory/InventoryGrid'
import { DicePanel } from './components/dice/DicePanel'
import { QuestsPanel } from './components/quests/QuestsPanel'
import { SettingsPanel } from './components/settings/SettingsPanel'
import { GmPanel } from './components/gm/GmPanel'
import { RewardToast } from './components/ui/RewardToast'
import { useGameStore } from './store/useGameStore'

function App() {
  const activeSection = useGameStore((s) => s.activeSection)
  const characters = useGameStore((s) => s.characters)
  const selectedCharacterId = useGameStore((s) => s.selectedCharacterId)

  const selectedCharacter =
    characters.find((c) => c.id === selectedCharacterId) ?? characters[0]

  const showMap =
    activeSection === 'campaign' || activeSection === 'maps'
  const showSidePanels = showMap

  return (
    <div className="relative flex h-full w-full overflow-hidden bg-[#0a0612]">
      <RewardToast />
      <ParticleBackground />
      <Sidebar />

      <div className="relative z-10 flex min-w-0 flex-1 flex-col md:flex-row">
        <AnimatePresence mode="wait">
          <motion.main
            key={activeSection}
            initial={{ opacity: 0, x: 8 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -8 }}
            transition={{ duration: 0.25 }}
            className="flex min-h-0 min-w-0 flex-1 flex-col"
          >
            {activeSection === 'campaign' && <MapCanvas />}
            {activeSection === 'maps' && <MapCanvas />}
            {activeSection === 'players' && <PlayersPanel />}
            {activeSection === 'inventory' && <InventoryGrid />}
            {activeSection === 'quests' && <QuestsPanel />}
            {activeSection === 'gm' && <GmPanel />}
            {activeSection === 'settings' && <SettingsPanel />}
          </motion.main>
        </AnimatePresence>

        {showSidePanels && selectedCharacter && (
          <motion.aside
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex w-full shrink-0 flex-col gap-2 border-t border-purple-500/20 p-2 md:w-[260px] md:border-l md:border-t-0 lg:w-[280px]"
          >
            <CharacterSheet character={selectedCharacter} compact />
            <DicePanel />
          </motion.aside>
        )}
      </div>
    </div>
  )
}

export default App
