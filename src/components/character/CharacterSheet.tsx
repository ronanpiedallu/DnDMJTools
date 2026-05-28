import { motion } from 'framer-motion'
import type { ReactNode } from 'react'
import type { Character } from '../../data/characters'
import { getItemImageUrl, RARITY_COLORS } from '../../data/inventory'
import { selectItemById, useGameStore } from '../../store/useGameStore'

interface CharacterSheetProps {
  character: Character
  compact?: boolean
}

const STAT_LABELS: Record<keyof Character['stats'], string> = {
  str: 'FOR',
  dex: 'DEX',
  con: 'CON',
  int: 'INT',
  wis: 'SAG',
  cha: 'CHA',
}

export function CharacterSheet({ character, compact = false }: CharacterSheetProps) {
  const itemLibrary = useGameStore((s) => s.itemLibrary)
  const characterInventories = useGameStore((s) => s.characterInventories)
  const ownedIds = characterInventories[character.id] ?? []
  const ownedItems = ownedIds
    .map((id) => selectItemById(itemLibrary, id))
    .filter(Boolean)

  const hpPercent = (character.hp / character.maxHp) * 100
  const manaPercent = (character.mana / character.maxMana) * 100

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      className={`glass-panel overflow-hidden rounded-2xl ${compact ? 'p-3' : 'p-4'}`}
    >
      <div className="flex gap-3">
        <motion.img
          src={character.portraitUrl}
          alt={character.name}
          className="h-16 w-16 shrink-0 rounded-xl border-2 border-purple-400/50 object-cover shadow-[0_0_20px_rgba(168,85,247,0.4)] md:h-20 md:w-20"
          whileHover={{ scale: 1.05 }}
        />
        <div className="min-w-0 flex-1">
          <h3 className="truncate text-glow text-base font-bold text-purple-100">
            {character.name}
          </h3>
          <p className="text-xs text-cyan-300/90">{character.class}</p>
          <p className="text-[10px] text-purple-400">
            Niveau {character.level}
            {(character.gold ?? 0) > 0 && (
              <span className="ml-2 text-amber-300/90">{character.gold} PO</span>
            )}
          </p>
        </div>
      </div>

      <div className="mt-3 space-y-2">
        <ResourceBar label="PV" current={character.hp} max={character.maxHp} percent={hpPercent} color="#ef4444" />
        <ResourceBar label="Mana" current={character.mana} max={character.maxMana} percent={manaPercent} color="#38bdf8" />
      </div>

      <div className="mt-3 grid grid-cols-3 gap-1.5">
        {(Object.entries(character.stats) as [keyof Character['stats'], number][]).map(
          ([key, value]) => (
            <div
              key={key}
              className="rounded-lg border border-purple-500/20 bg-black/30 px-2 py-1.5 text-center"
            >
              <div className="text-[9px] text-purple-400">{STAT_LABELS[key]}</div>
              <div className="text-sm font-bold text-cyan-200">{value}</div>
            </div>
          ),
        )}
      </div>

      {!compact && (
        <>
          <Section title="Équipement">
            <ul className="space-y-1">
              {character.equipment.map((item) => (
                <li key={item} className="text-xs text-purple-100/90">
                  ◆ {item}
                </li>
              ))}
            </ul>
          </Section>
          <Section title="Compétences">
            <div className="flex flex-wrap gap-1.5">
              {character.skills.map((skill) => (
                <span
                  key={skill}
                  className="rounded-full border border-cyan-500/30 bg-cyan-500/10 px-2 py-0.5 text-[10px] text-cyan-200"
                >
                  {skill}
                </span>
              ))}
            </div>
          </Section>
        </>
      )}

      {ownedItems.length > 0 && (
        <Section title="Inventaire">
          <div className="flex flex-wrap gap-1.5">
            {ownedItems.map((item) =>
              item ? (
                <div
                  key={item.id}
                  className="flex items-center gap-1 rounded-lg border bg-black/30 px-1.5 py-1"
                  style={{ borderColor: `${RARITY_COLORS[item.rarity]}66` }}
                  title={item.description}
                >
                  <img
                    src={getItemImageUrl(item)}
                    alt=""
                    className="h-6 w-6 rounded object-cover"
                  />
                  <span className="max-w-[72px] truncate text-[9px] text-purple-100">
                    {item.name}
                  </span>
                </div>
              ) : null,
            )}
          </div>
        </Section>
      )}
    </motion.article>
  )
}

function ResourceBar({
  label,
  current,
  max,
  percent,
  color,
}: {
  label: string
  current: number
  max: number
  percent: number
  color: string
}) {
  return (
    <div>
      <div className="mb-0.5 flex justify-between text-[10px]">
        <span className="text-purple-300">{label}</span>
        <span className="text-purple-100">
          {current}/{max}
        </span>
      </div>
      <div className="h-2 overflow-hidden rounded-full bg-black/50">
        <motion.div
          className="h-full rounded-full"
          style={{ backgroundColor: color, boxShadow: `0 0 8px ${color}` }}
          initial={{ width: 0 }}
          animate={{ width: `${percent}%` }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
        />
      </div>
    </div>
  )
}

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="mt-3">
      <h4 className="mb-1.5 text-[10px] font-semibold uppercase tracking-wider text-purple-400">
        {title}
      </h4>
      {children}
    </div>
  )
}
