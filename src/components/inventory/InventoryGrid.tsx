import { motion } from 'framer-motion'
import { useRef } from 'react'
import {
  getItemImageUrl,
  RARITY_COLORS,
  RARITY_LABELS,
  type InventoryItem,
  type ItemRarity,
} from '../../data/inventory'
import { newId, useGameStore } from '../../store/useGameStore'

export function InventoryGrid() {
  const itemLibrary = useGameStore((s) => s.itemLibrary)
  const addItemToLibrary = useGameStore((s) => s.addItemToLibrary)
  const setActiveSection = useGameStore((s) => s.setActiveSection)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleImport = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    const newItem: InventoryItem = {
      id: newId('item'),
      name: file.name.replace(/\.[^.]+$/, ''),
      type: 'Importé',
      rarity: 'rare' as ItemRarity,
      imageSlug: 'crystal',
      description: 'Objet importé — choisissez un slug image dans Outils MJ.',
    }
    addItemToLibrary(newItem)
    e.target.value = ''
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="flex h-full min-h-0 flex-col gap-3 overflow-y-auto p-3 scroll-thin md:p-4"
    >
      <header className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h1 className="text-glow text-xl font-bold text-purple-100">
            Bibliothèque d&apos;objets
          </h1>
          <p className="text-sm text-purple-300/70">
            {itemLibrary.length} objets · assignation via Outils MJ
          </p>
        </div>
        <div className="flex gap-2">
          <motion.button
            type="button"
            onClick={() => setActiveSection('gm')}
            className="rounded-lg border border-amber-400/50 bg-amber-500/10 px-3 py-1.5 text-xs text-amber-200"
            whileHover={{ scale: 1.03 }}
          >
            Outils MJ
          </motion.button>
          <motion.button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="rounded-lg border border-cyan-400/50 bg-cyan-500/10 px-3 py-1.5 text-xs font-medium text-cyan-200"
            whileHover={{ scale: 1.03 }}
          >
            Importer
          </motion.button>
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            className="hidden"
            onChange={handleImport}
          />
        </div>
      </header>

      <div className="grid grid-cols-4 gap-2 sm:grid-cols-5 md:grid-cols-6 lg:grid-cols-8">
        {itemLibrary.map((item, index) => (
          <InventorySlot key={item.id} item={item} index={index} />
        ))}
      </div>
    </motion.div>
  )
}

function InventorySlot({ item, index }: { item: InventoryItem; index: number }) {
  const color = RARITY_COLORS[item.rarity]

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: index * 0.03 }}
      whileHover={{
        scale: 1.08,
        boxShadow: `0 0 20px ${color}66`,
        y: -4,
      }}
      className="group relative aspect-square"
    >
      <div
        className="h-full w-full cursor-grab rounded-xl border-2 bg-black/40 p-1 active:cursor-grabbing"
        style={{ borderColor: `${color}88` }}
        title={`${item.name} — ${RARITY_LABELS[item.rarity]}\n${item.description}`}
        draggable
        onDragStart={(e) => {
          e.dataTransfer.setData('text/plain', item.id)
          e.dataTransfer.effectAllowed = 'move'
        }}
      >
        <div
          className="flex h-full w-full items-center justify-center overflow-hidden rounded-lg"
          style={{
            background: `linear-gradient(145deg, ${color}22, transparent)`,
          }}
        >
          <img
            src={getItemImageUrl(item)}
            alt={item.name}
            className="h-full w-full object-contain p-1"
            draggable={false}
          />
        </div>
        <div
          className="absolute -bottom-0.5 left-1/2 h-1 w-3/4 -translate-x-1/2 rounded-full opacity-0 blur-sm transition-opacity group-hover:opacity-100"
          style={{ backgroundColor: color }}
        />
        <span className="absolute bottom-0 left-0 right-0 truncate rounded-b-lg bg-black/70 px-0.5 text-center text-[8px] text-white opacity-0 group-hover:opacity-100">
          {item.name}
        </span>
      </div>
    </motion.div>
  )
}
