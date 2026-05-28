import { motion } from 'framer-motion'
import { Plus, Trash2 } from 'lucide-react'
import { portraitImage } from '../../data/assets'
import type { Character, CharacterStats } from '../../data/characters'
import type { MapId } from '../../data/maps'
import { MAPS, MAP_WORLD } from '../../data/maps'
import { newId, useGameStore } from '../../store/useGameStore'
import { GmButton, GmField, GmInput, GmSelect, GmTextarea, linesToList, listToLines } from './GmField'

const STAT_KEYS: (keyof CharacterStats)[] = [
  'str',
  'dex',
  'con',
  'int',
  'wis',
  'cha',
]

const STAT_LABELS: Record<keyof CharacterStats, string> = {
  str: 'FOR',
  dex: 'DEX',
  con: 'CON',
  int: 'INT',
  wis: 'SAG',
  cha: 'CHA',
}

function CharacterForm({ character }: { character: Character }) {
  const updateCharacter = useGameStore((s) => s.updateCharacter)
  const updateCharacterStats = useGameStore((s) => s.updateCharacterStats)
  const setCharacterSkills = useGameStore((s) => s.setCharacterSkills)
  const setCharacterEquipment = useGameStore((s) => s.setCharacterEquipment)
  const removeCharacter = useGameStore((s) => s.removeCharacter)
  const resetCharacter = useGameStore((s) => s.resetCharacter)
  const moveCharacterToMap = useGameStore((s) => s.moveCharacterToMap)
  const activeMapId = useGameStore((s) => s.activeMapId)

  return (
    <motion.div
      layout
      className="glass-panel space-y-3 rounded-xl p-4"
    >
      <div className="flex items-start gap-3">
        <img
          src={character.portraitUrl}
          alt={character.name}
          className="h-16 w-16 rounded-xl border border-purple-400/50 object-cover"
        />
        <div className="flex-1">
          <GmField label="Nom">
            <GmInput
              value={character.name}
              onChange={(e) => updateCharacter(character.id, { name: e.target.value })}
            />
          </GmField>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-2 md:grid-cols-3">
        <GmField label="Classe">
          <GmInput
            value={character.class}
            onChange={(e) => updateCharacter(character.id, { class: e.target.value })}
          />
        </GmField>
        <GmField label="Niveau">
          <GmInput
            type="number"
            min={1}
            max={30}
            value={character.level}
            onChange={(e) =>
              updateCharacter(character.id, { level: Number(e.target.value) || 1 })
            }
          />
        </GmField>
        <GmField label="Carte">
          <GmSelect
            value={character.mapId}
            onChange={(e) =>
              updateCharacter(character.id, { mapId: e.target.value as MapId })
            }
          >
            {MAPS.map((m) => (
              <option key={m.id} value={m.id}>
                {m.name}
              </option>
            ))}
          </GmSelect>
        </GmField>
        <GmField label="Position X">
          <GmInput
            type="number"
            min={0}
            max={MAP_WORLD.width}
            value={Math.round(character.x)}
            onChange={(e) =>
              updateCharacter(character.id, { x: Number(e.target.value) || 0 })
            }
          />
        </GmField>
        <GmField label="Position Y">
          <GmInput
            type="number"
            min={0}
            max={MAP_WORLD.height}
            value={Math.round(character.y)}
            onChange={(e) =>
              updateCharacter(character.id, { y: Number(e.target.value) || 0 })
            }
          />
        </GmField>
        <GmField label="Or (PO)">
          <GmInput
            type="number"
            min={0}
            value={character.gold ?? 0}
            onChange={(e) =>
              updateCharacter(character.id, { gold: Number(e.target.value) || 0 })
            }
          />
        </GmField>
        <GmField label="PV actuels">
          <GmInput
            type="number"
            min={0}
            value={character.hp}
            onChange={(e) =>
              updateCharacter(character.id, { hp: Number(e.target.value) || 0 })
            }
          />
        </GmField>
        <GmField label="PV max">
          <GmInput
            type="number"
            min={1}
            value={character.maxHp}
            onChange={(e) =>
              updateCharacter(character.id, { maxHp: Number(e.target.value) || 1 })
            }
          />
        </GmField>
        <GmField label="Mana actuel">
          <GmInput
            type="number"
            min={0}
            value={character.mana}
            onChange={(e) =>
              updateCharacter(character.id, { mana: Number(e.target.value) || 0 })
            }
          />
        </GmField>
        <GmField label="Mana max">
          <GmInput
            type="number"
            min={0}
            value={character.maxMana}
            onChange={(e) =>
              updateCharacter(character.id, { maxMana: Number(e.target.value) || 0 })
            }
          />
        </GmField>
        <GmField label="Couleur token">
          <GmInput
            type="color"
            value={character.color}
            onChange={(e) => updateCharacter(character.id, { color: e.target.value })}
            className="h-9 cursor-pointer p-1"
          />
        </GmField>
      </div>

      <div>
        <p className="mb-2 text-[10px] font-semibold uppercase text-purple-400">
          Statistiques
        </p>
        <div className="grid grid-cols-3 gap-2 sm:grid-cols-6">
          {STAT_KEYS.map((key) => (
            <GmField key={key} label={STAT_LABELS[key]}>
              <GmInput
                type="number"
                min={1}
                max={30}
                value={character.stats[key]}
                onChange={(e) =>
                  updateCharacterStats(character.id, {
                    [key]: Number(e.target.value) || 1,
                  })
                }
              />
            </GmField>
          ))}
        </div>
      </div>

      <div className="flex flex-wrap gap-2">
        <GmButton
          variant="primary"
          onClick={() =>
            moveCharacterToMap(
              character.id,
              activeMapId,
              MAP_WORLD.width / 2,
              MAP_WORLD.height / 2,
            )
          }
        >
          Placer sur la carte active (centre)
        </GmButton>
        <GmButton
          variant="ghost"
          onClick={() =>
            moveCharacterToMap(character.id, character.mapId, character.x, character.y)
          }
        >
          Appliquer carte + position ci-dessus
        </GmButton>
      </div>

      <GmField label="Compétences (une par ligne)">
        <GmTextarea
          rows={4}
          value={listToLines(character.skills)}
          onChange={(e) =>
            setCharacterSkills(character.id, linesToList(e.target.value))
          }
        />
      </GmField>

      <GmField label="Équipement (une ligne par objet)">
        <GmTextarea
          rows={3}
          value={listToLines(character.equipment)}
          onChange={(e) =>
            setCharacterEquipment(character.id, linesToList(e.target.value))
          }
        />
      </GmField>

      <div className="flex flex-wrap justify-end gap-2 border-t border-purple-500/20 pt-2">
        <GmButton
          variant="ghost"
          onClick={() => {
            if (
              confirm(
                `Réinitialiser la fiche de ${character.name} ? (stats, PV, inventaire de départ)`,
              )
            ) {
              resetCharacter(character.id)
            }
          }}
        >
          Réinitialiser la fiche
        </GmButton>
        <GmButton
          variant="danger"
          onClick={() => {
            if (confirm(`Supprimer ${character.name} ?`)) {
              removeCharacter(character.id)
            }
          }}
        >
          <span className="flex items-center gap-1">
            <Trash2 className="h-3 w-3" /> Supprimer
          </span>
        </GmButton>
      </div>
    </motion.div>
  )
}

export function CharacterGmEditor() {
  const characters = useGameStore((s) => s.characters)
  const selectedCharacterId = useGameStore((s) => s.selectedCharacterId)
  const selectCharacter = useGameStore((s) => s.selectCharacter)
  const addCharacter = useGameStore((s) => s.addCharacter)
  const resetAllCharacters = useGameStore((s) => s.resetAllCharacters)

  const selected =
    characters.find((c) => c.id === selectedCharacterId) ?? characters[0]

  const handleAdd = () => {
    const id = newId('char')
    const newbie: Character = {
      id,
      name: 'Nouveau Héros',
      class: 'Aventurier',
      level: 1,
      hp: 10,
      maxHp: 10,
      mana: 10,
      maxMana: 10,
      stats: { str: 10, dex: 10, con: 10, int: 10, wis: 10, cha: 10 },
      equipment: [],
      skills: [],
      color: '#a855f7',
      portraitUrl: portraitImage('aria'),
      mapId: 'village',
      x: 400,
      y: 400,
    }
    addCharacter(newbie)
    selectCharacter(id)
  }

  return (
    <div className="space-y-3">
      <GmButton
        variant="ghost"
        onClick={() => {
          if (
            confirm(
              'Réinitialiser TOUTES les fiches personnages et leurs inventaires de départ ?',
            )
          ) {
            resetAllCharacters()
          }
        }}
      >
        Réinitialiser tous les personnages
      </GmButton>
      <div className="flex flex-wrap items-center gap-2">
        {characters.map((c) => (
          <button
            key={c.id}
            type="button"
            onClick={() => selectCharacter(c.id)}
            className={`rounded-lg border px-2 py-1 text-xs transition-colors ${
              selected?.id === c.id
                ? 'border-cyan-400 bg-cyan-500/20 text-cyan-100'
                : 'border-purple-500/30 text-purple-300 hover:border-purple-400'
            }`}
          >
            {c.name}
          </button>
        ))}
        <GmButton variant="ghost" onClick={handleAdd}>
          <span className="flex items-center gap-1">
            <Plus className="h-3 w-3" /> Ajouter
          </span>
        </GmButton>
      </div>

      {selected ? (
        <CharacterForm key={selected.id} character={selected} />
      ) : (
        <p className="text-sm text-purple-400">Aucun personnage — ajoutez-en un.</p>
      )}
    </div>
  )
}
