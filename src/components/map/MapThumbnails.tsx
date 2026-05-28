import { motion } from 'framer-motion'
import { MAPS } from '../../data/maps'
import { useGameStore } from '../../store/useGameStore'

export function MapThumbnails() {
  const activeMapId = useGameStore((s) => s.activeMapId)
  const setActiveMapId = useGameStore((s) => s.setActiveMapId)

  return (
    <div className="flex shrink-0 gap-2 overflow-x-auto pb-1 scroll-thin">
      {MAPS.map((map) => {
        const isActive = activeMapId === map.id
        return (
          <motion.button
            key={map.id}
            type="button"
            onClick={() => setActiveMapId(map.id)}
            className={`relative min-w-[100px] shrink-0 overflow-hidden rounded-xl border-2 p-0 transition-all md:min-w-[130px] ${
              isActive
                ? 'border-cyan-400 shadow-[0_0_20px_rgba(34,211,238,0.5)]'
                : 'border-purple-500/30 hover:border-purple-400/60'
            }`}
            whileHover={{ scale: 1.04, y: -2 }}
            whileTap={{ scale: 0.98 }}
          >
            <img
              src={map.thumbUrl}
              alt={map.name}
              className="h-14 w-full object-cover md:h-16"
              draggable={false}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
            <span className="absolute bottom-1 left-2 text-[10px] font-semibold text-white md:text-xs">
              {map.name}
            </span>
            {isActive && (
              <motion.div
                layoutId="map-active-ring"
                className="absolute inset-0 rounded-xl ring-2 ring-cyan-400/80"
              />
            )}
          </motion.button>
        )
      })}
    </div>
  )
}
