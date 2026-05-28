import { motion } from 'framer-motion'
import { Crown, MapPin, Move } from 'lucide-react'
import { MAP_WORLD } from '../../data/maps'
import { MAPS } from '../../data/maps'
import { useGameStore } from '../../store/useGameStore'

export function GmMapToolbar() {
  const isGmMapControl = useGameStore((s) => s.isGmMapControl)
  const setGmMapControl = useGameStore((s) => s.setGmMapControl)
  const characters = useGameStore((s) => s.characters)
  const activeMapId = useGameStore((s) => s.activeMapId)
  const selectedCharacterId = useGameStore((s) => s.selectedCharacterId)
  const selectCharacter = useGameStore((s) => s.selectCharacter)
  const moveCharacterToMap = useGameStore((s) => s.moveCharacterToMap)

  const onMap = characters.filter((c) => c.mapId === activeMapId)
  const offMap = characters.filter((c) => c.mapId !== activeMapId)
  const mapName = MAPS.find((m) => m.id === activeMapId)?.name ?? activeMapId

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      className="pointer-events-auto absolute bottom-3 left-3 right-3 z-10 max-w-xl rounded-xl border border-amber-400/40 bg-black/75 p-2 backdrop-blur-md md:left-4 md:right-auto"
    >
      <div className="mb-2 flex items-center justify-between gap-2">
        <div className="flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-wide text-amber-300">
          <Crown className="h-3.5 w-3.5" />
          Contrôle MJ — carte
        </div>
        <label className="flex cursor-pointer items-center gap-1.5 text-[10px] text-purple-200">
          <input
            type="checkbox"
            checked={isGmMapControl}
            onChange={(e) => setGmMapControl(e.target.checked)}
            className="accent-amber-400"
          />
          Déplacer les pions
        </label>
      </div>

      {isGmMapControl ? (
        <>
          <p className="mb-2 text-[10px] text-purple-300/90">
            <Move className="mr-1 inline h-3 w-3" />
            Glissez les pions sur <strong className="text-cyan-200">{mapName}</strong>
            . {onMap.length} sur cette carte.
          </p>
          <div className="flex flex-wrap gap-1">
            {characters.map((c) => (
              <button
                key={c.id}
                type="button"
                onClick={() => selectCharacter(c.id)}
                className={`rounded-md border px-2 py-0.5 text-[10px] transition-colors ${
                  selectedCharacterId === c.id
                    ? 'border-cyan-400 bg-cyan-500/25 text-cyan-100'
                    : 'border-purple-500/40 text-purple-200 hover:border-purple-400'
                }`}
              >
                {c.name}
                {c.mapId !== activeMapId ? ' · autre carte' : ''}
              </button>
            ))}
          </div>
          {offMap.length > 0 && (
            <div className="mt-2 border-t border-purple-500/20 pt-2">
              <p className="mb-1 text-[9px] text-purple-400">Hors de cette carte :</p>
              <div className="flex flex-wrap gap-1">
                {offMap.map((c) => (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => {
                      selectCharacter(c.id)
                      moveCharacterToMap(
                        c.id,
                        activeMapId,
                        MAP_WORLD.width / 2,
                        MAP_WORLD.height / 2,
                      )
                    }}
                    className="flex items-center gap-1 rounded-md border border-amber-500/40 bg-amber-500/10 px-2 py-0.5 text-[10px] text-amber-100 hover:bg-amber-500/20"
                  >
                    <MapPin className="h-3 w-3" />
                    {c.name} → ici
                  </button>
                ))}
              </div>
            </div>
          )}
        </>
      ) : (
        <p className="text-[10px] text-purple-400/80">
          Mode joueur : les pions ne peuvent pas être déplacés. Activez le contrôle MJ.
        </p>
      )}
    </motion.div>
  )
}
