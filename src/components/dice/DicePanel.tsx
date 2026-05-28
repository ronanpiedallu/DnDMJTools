import { motion, AnimatePresence } from 'framer-motion'
import { useCallback, useMemo } from 'react'
import { useGameStore, type DieType } from '../../store/useGameStore'
import { getCharacterDiceBonus } from '../../utils/diceBonus'

const DICE: DieType[] = [4, 6, 8, 10, 12, 20, 100]

export function DicePanel() {
  const dice = useGameStore((s) => s.dice)
  const selectedCharacterId = useGameStore((s) => s.selectedCharacterId)
  const characterInventories = useGameStore((s) => s.characterInventories)
  const itemLibrary = useGameStore((s) => s.itemLibrary)
  const startDiceRoll = useGameStore((s) => s.startDiceRoll)
  const finishDiceRoll = useGameStore((s) => s.finishDiceRoll)

  const previewBonus = useMemo(() => {
    if (!selectedCharacterId) return null
    const itemIds = characterInventories[selectedCharacterId] ?? []
    return DICE.map((die) => ({
      die,
      ...getCharacterDiceBonus(itemIds, itemLibrary, die),
    })).filter((b) => b.total > 0)
  }, [selectedCharacterId, characterInventories, itemLibrary])

  const rollDie = useCallback(
    (die: DieType) => {
      if (dice.isRolling) return
      startDiceRoll(die)
      const duration = 800 + Math.random() * 400
      setTimeout(() => {
        const raw = Math.floor(Math.random() * die) + 1
        finishDiceRoll(raw)
      }, duration)
    },
    [dice.isRolling, startDiceRoll, finishDiceRoll],
  )

  return (
    <motion.aside
      initial={{ x: 40, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      className="glass-panel flex w-full shrink-0 flex-col gap-2 rounded-2xl p-3 md:w-[220px] lg:w-[240px]"
    >
      <h3 className="text-glow text-center text-sm font-bold text-purple-100">
        Dés du Destin
      </h3>

      {previewBonus && previewBonus.length > 0 && (
        <div className="rounded-lg border border-amber-500/30 bg-amber-500/10 px-2 py-1.5">
          <p className="text-[9px] font-semibold uppercase text-amber-300">
            Bonus inventaire
          </p>
          <ul className="mt-0.5 space-y-0.5 text-[9px] text-amber-100/90">
            {previewBonus.map((b) => (
              <li key={b.die}>
                D{b.die} : +{b.total}
                {b.sources.length > 0 && (
                  <span className="text-purple-300/70">
                    {' '}
                    ({b.sources.map((s) => s.itemName).join(', ')})
                  </span>
                )}
              </li>
            ))}
          </ul>
        </div>
      )}

      <div className="grid grid-cols-4 gap-1.5">
        {DICE.map((die) => (
          <motion.button
            key={die}
            type="button"
            onClick={() => rollDie(die)}
            disabled={dice.isRolling}
            className={`rounded-lg border border-purple-500/40 bg-purple-900/30 py-2 text-xs font-bold text-cyan-200 hover:border-cyan-400/60 hover:bg-purple-500/20 disabled:opacity-50 ${
              die === 100 ? 'col-span-2' : ''
            }`}
            whileHover={{ scale: 1.06 }}
            whileTap={{ scale: 0.92 }}
          >
            {die === 100 ? 'D100' : `D${die}`}
          </motion.button>
        ))}
      </div>

      <div className="relative flex min-h-[88px] flex-col items-center justify-center">
        <AnimatePresence mode="wait">
          {dice.isRolling && dice.lastDie ? (
            <motion.div
              key="rolling"
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{
                scale: [1, 1.2, 1],
                rotate: [0, 15, -15, 10, -10, 0],
                opacity: 1,
              }}
              exit={{ scale: 0, opacity: 0 }}
              transition={{ duration: 0.8, repeat: Infinity }}
              className="flex h-16 w-16 items-center justify-center rounded-xl border-2 border-cyan-400 bg-gradient-to-br from-purple-600 to-cyan-600 text-xl font-black text-white shadow-[0_0_30px_rgba(34,211,238,0.6)]"
            >
              ?
            </motion.div>
          ) : dice.lastResult !== null && dice.lastDie ? (
            <motion.div
              key="result"
              initial={{ scale: 0, rotate: -180 }}
              animate={{ scale: 1, rotate: 0 }}
              className="flex flex-col items-center"
            >
              <div
                className={`flex items-center justify-center rounded-xl border-2 border-purple-400 bg-gradient-to-br from-violet-700 to-indigo-900 font-black text-white shadow-[0_0_40px_rgba(168,85,247,0.8)] ${
                  dice.lastDie === 100 ? 'h-16 min-w-[4.5rem] px-2 text-xl' : 'h-16 w-16 text-2xl'
                }`}
              >
                {dice.lastResult}
              </div>
              <span className="mt-1 text-[10px] text-cyan-300">
                {dice.lastDie === 100 ? 'D100' : `D${dice.lastDie}`}
                {dice.lastBonus > 0 && dice.lastRawResult != null && (
                  <span className="text-amber-300">
                    {' '}
                    ({dice.lastRawResult}+{dice.lastBonus})
                  </span>
                )}
              </span>
            </motion.div>
          ) : (
            <motion.p
              key="idle"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center text-[10px] text-purple-400/80"
            >
              Choisissez un dé
            </motion.p>
          )}
        </AnimatePresence>
      </div>

      {dice.history.length > 0 && (
        <div className="border-t border-purple-500/20 pt-2">
          <p className="mb-1 text-[9px] uppercase text-purple-500">Historique</p>
          <ul className="max-h-20 space-y-0.5 overflow-y-auto scroll-thin text-[10px] text-purple-200/80">
            {dice.history.map((h) => (
              <li key={h.at}>
                {h.die === 100 ? 'D100' : `D${h.die}`} →{' '}
                <span className="font-bold text-cyan-300">{h.result}</span>
                {h.bonus > 0 && (
                  <span className="text-amber-300/80">
                    {' '}
                    ({h.raw}+{h.bonus})
                  </span>
                )}
              </li>
            ))}
          </ul>
        </div>
      )}
    </motion.aside>
  )
}
