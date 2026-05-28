import { motion } from 'framer-motion'
import { Plus, Trash2 } from 'lucide-react'
import {
  getItemImageUrl,
  RARITY_LABELS,
  type InventoryItem,
  type ItemRarity,
} from '../../data/inventory'
import type { DieType } from '../../store/useGameStore'
import { newId, selectItemById, useGameStore } from '../../store/useGameStore'
import { GmButton, GmField, GmInput, GmSelect, GmTextarea } from './GmField'

const ITEM_SLUGS = ['sword', 'potion', 'ring', 'crystal', 'shield', 'scroll', 'dagger', 'elixir']

function LibraryItemForm({ item }: { item: InventoryItem }) {
  const updateItemInLibrary = useGameStore((s) => s.updateItemInLibrary)
  const removeItemFromLibrary = useGameStore((s) => s.removeItemFromLibrary)

  return (
    <div className="glass-panel flex gap-3 rounded-xl p-3">
      <img
        src={getItemImageUrl(item)}
        alt={item.name}
        className="h-14 w-14 shrink-0 rounded-lg border border-purple-500/30 object-cover"
      />
      <div className="min-w-0 flex-1 space-y-2">
        <GmField label="Nom">
          <GmInput
            value={item.name}
            onChange={(e) => updateItemInLibrary(item.id, { name: e.target.value })}
          />
        </GmField>
        <div className="grid grid-cols-2 gap-2">
          <GmField label="Type">
            <GmInput
              value={item.type}
              onChange={(e) => updateItemInLibrary(item.id, { type: e.target.value })}
            />
          </GmField>
          <GmField label="Rareté">
            <GmSelect
              value={item.rarity}
              onChange={(e) =>
                updateItemInLibrary(item.id, {
                  rarity: e.target.value as ItemRarity,
                })
              }
            >
              {(Object.keys(RARITY_LABELS) as ItemRarity[]).map((r) => (
                <option key={r} value={r}>
                  {RARITY_LABELS[r]}
                </option>
              ))}
            </GmSelect>
          </GmField>
          <GmField label="Image (slug)">
            <GmSelect
              value={item.imageSlug}
              onChange={(e) =>
                updateItemInLibrary(item.id, { imageSlug: e.target.value })
              }
            >
              {ITEM_SLUGS.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </GmSelect>
          </GmField>
        </div>
        <GmField label="Description">
          <GmTextarea
            rows={2}
            value={item.description}
            onChange={(e) =>
              updateItemInLibrary(item.id, { description: e.target.value })
            }
          />
        </GmField>
        <div className="grid grid-cols-2 gap-2">
          <GmField label="Bonus de dé">
            <GmInput
              type="number"
              min={0}
              value={item.diceBonus ?? ''}
              placeholder="0"
              onChange={(e) =>
                updateItemInLibrary(item.id, {
                  diceBonus: e.target.value ? Number(e.target.value) : undefined,
                })
              }
            />
          </GmField>
          <GmField label="Dé concerné">
            <GmSelect
              value={item.diceBonusDie ?? ''}
              onChange={(e) =>
                updateItemInLibrary(item.id, {
                  diceBonusDie: e.target.value
                    ? (Number(e.target.value) as DieType)
                    : undefined,
                })
              }
            >
              <option value="">Tous les dés</option>
              {[4, 6, 8, 10, 12, 20, 100].map((d) => (
                <option key={d} value={d}>
                  D{d}
                </option>
              ))}
            </GmSelect>
          </GmField>
        </div>
        <GmButton
          variant="danger"
          onClick={() => {
            if (confirm('Retirer de la bibliothèque ?')) removeItemFromLibrary(item.id)
          }}
        >
          <Trash2 className="h-3 w-3" />
        </GmButton>
      </div>
    </div>
  )
}

export function InventoryGmEditor() {
  const characters = useGameStore((s) => s.characters)
  const selectedCharacterId = useGameStore((s) => s.selectedCharacterId)
  const selectCharacter = useGameStore((s) => s.selectCharacter)
  const itemLibrary = useGameStore((s) => s.itemLibrary)
  const characterInventories = useGameStore((s) => s.characterInventories)
  const addItemToCharacter = useGameStore((s) => s.addItemToCharacter)
  const removeItemFromCharacter = useGameStore((s) => s.removeItemFromCharacter)
  const addItemToLibrary = useGameStore((s) => s.addItemToLibrary)

  const charId = selectedCharacterId ?? characters[0]?.id
  const ownedIds = charId ? (characterInventories[charId] ?? []) : []
  const ownedItems = ownedIds
    .map((id) => selectItemById(itemLibrary, id))
    .filter((i): i is InventoryItem => Boolean(i))
  const availableItems = itemLibrary.filter((i) => !ownedIds.includes(i.id))

  return (
    <div className="space-y-6">
      <section>
        <h3 className="mb-2 text-sm font-bold text-cyan-200">Bibliothèque globale</h3>
        <GmButton
          variant="primary"
          className="mb-3"
          onClick={() =>
            addItemToLibrary({
              id: newId('item'),
              name: 'Nouvel objet',
              type: 'Divers',
              rarity: 'common',
              imageSlug: 'crystal',
              description: '',
            })
          }
        >
          <span className="flex items-center gap-1">
            <Plus className="h-3 w-3" /> Objet bibliothèque
          </span>
        </GmButton>
        <div className="grid gap-3 xl:grid-cols-2">
          {itemLibrary.map((item) => (
            <LibraryItemForm key={item.id} item={item} />
          ))}
        </div>
      </section>

      <section>
        <h3 className="mb-2 text-sm font-bold text-cyan-200">
          Inventaire par personnage
        </h3>
        <div className="mb-3 flex flex-wrap gap-2">
          {characters.map((c) => (
            <button
              key={c.id}
              type="button"
              onClick={() => selectCharacter(c.id)}
              className={`rounded-lg border px-2 py-1 text-xs ${
                charId === c.id
                  ? 'border-cyan-400 bg-cyan-500/20 text-cyan-100'
                  : 'border-purple-500/30 text-purple-300'
              }`}
            >
              {c.name}
            </button>
          ))}
        </div>

        {charId && (
          <div className="grid gap-4 lg:grid-cols-2">
            <div className="glass-panel rounded-xl p-3">
              <p className="mb-2 text-[10px] uppercase text-purple-400">
                Possédé ({ownedItems.length})
              </p>
              <div className="grid grid-cols-4 gap-2">
                {ownedItems.map((item) => (
                  <motion.div
                    key={item.id}
                    layout
                    className="relative rounded-lg border border-cyan-500/40 bg-black/30 p-1"
                  >
                    <img
                      src={getItemImageUrl(item)}
                      alt={item.name}
                      className="aspect-square w-full rounded object-cover"
                    />
                    <button
                      type="button"
                      title="Retirer"
                      onClick={() => removeItemFromCharacter(charId, item.id)}
                      className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-red-600 text-[10px] text-white"
                    >
                      ×
                    </button>
                    <p className="mt-0.5 truncate text-[8px] text-purple-200">
                      {item.name}
                    </p>
                  </motion.div>
                ))}
              </div>
            </div>

            <div className="glass-panel rounded-xl p-3">
              <p className="mb-2 text-[10px] uppercase text-purple-400">
                Bibliothèque — cliquer pour ajouter
              </p>
              <div className="grid grid-cols-4 gap-2">
                {availableItems.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => addItemToCharacter(charId, item.id)}
                    className="rounded-lg border border-purple-500/30 bg-black/20 p-1 transition-colors hover:border-cyan-400/50 hover:bg-cyan-500/10"
                  >
                    <img
                      src={getItemImageUrl(item)}
                      alt={item.name}
                      className="aspect-square w-full rounded object-cover"
                    />
                    <p className="mt-0.5 truncate text-[8px] text-purple-300">
                      {item.name}
                    </p>
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}
      </section>
    </div>
  )
}
