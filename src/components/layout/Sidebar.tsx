import { motion } from 'framer-motion'
import {
  BookOpen,
  Crown,
  Map,
  Package,
  Scroll,
  Settings,
  Sparkles,
  Swords,
  Users,
} from 'lucide-react'
import { useGameStore, type NavSection } from '../../store/useGameStore'

const NAV_ITEMS: {
  id: NavSection
  label: string
  icon: typeof Map
}[] = [
  { id: 'campaign', label: 'Campagne', icon: Swords },
  { id: 'players', label: 'Joueurs', icon: Users },
  { id: 'maps', label: 'Cartes', icon: Map },
  { id: 'inventory', label: 'Inventaire', icon: Package },
  { id: 'quests', label: 'Quêtes', icon: Scroll },
  { id: 'gm', label: 'MJ', icon: Crown },
  { id: 'settings', label: 'Paramètres', icon: Settings },
]

export function Sidebar() {
  const activeSection = useGameStore((s) => s.activeSection)
  const setActiveSection = useGameStore((s) => s.setActiveSection)

  return (
    <motion.aside
      initial={{ x: -80, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      className="relative z-20 flex h-full w-[72px] shrink-0 flex-col items-center gap-2 border-r border-purple-500/30 bg-[#0a0612]/90 py-4 backdrop-blur-xl md:w-[88px]"
    >
      {/* Logo animé */}
      <motion.div
        className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl border border-purple-400/50 bg-gradient-to-br from-purple-600/40 to-cyan-500/20 shadow-[0_0_24px_rgba(168,85,247,0.5)]"
        animate={{
          boxShadow: [
            '0 0 20px rgba(168, 85, 247, 0.4)',
            '0 0 32px rgba(34, 211, 238, 0.6)',
            '0 0 20px rgba(168, 85, 247, 0.4)',
          ],
        }}
        transition={{ duration: 3, repeat: Infinity }}
        title="Isekai VTT"
      >
        <Sparkles className="h-6 w-6 text-purple-300" />
      </motion.div>

      <nav className="flex flex-1 flex-col gap-1">
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon
          const isActive = activeSection === item.id
          return (
            <motion.button
              key={item.id}
              type="button"
              onClick={() => setActiveSection(item.id)}
              className="group relative flex w-full flex-col items-center gap-0.5 rounded-lg px-1 py-2"
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.95 }}
              title={item.label}
            >
              {isActive && (
                <motion.div
                  layoutId="nav-glow"
                  className="absolute inset-0 rounded-lg border border-cyan-400/60 bg-purple-500/25 shadow-[0_0_16px_rgba(168,85,247,0.5)]"
                  transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                />
              )}
              <Icon
                className={`relative z-10 h-5 w-5 transition-colors ${
                  isActive
                    ? 'text-cyan-300'
                    : 'text-purple-300/70 group-hover:text-purple-200'
                }`}
              />
              <span
                className={`relative z-10 hidden text-[9px] font-medium md:block ${
                  isActive ? 'text-cyan-200' : 'text-purple-400/80'
                }`}
              >
                {item.label}
              </span>
            </motion.button>
          )
        })}
      </nav>

      <div className="mt-auto flex items-center gap-1 text-purple-500/50">
        <BookOpen className="h-3 w-3" />
        <span className="hidden text-[8px] md:inline">D&D 5e</span>
      </div>
    </motion.aside>
  )
}
