/**
 * Génère les PNG (maps vue plongeée anime, items, portraits) dans public/assets/
 * Exécuter : npm run generate:assets
 */
import sharp from 'sharp'
import { mkdir } from 'fs/promises'
import { join, dirname } from 'path'
import { fileURLToPath } from 'url'
import { TOP_DOWN_MAPS } from './map-svgs.mjs'

const root = join(dirname(fileURLToPath(import.meta.url)), '..', 'public', 'assets')

async function ensureDirs() {
  await mkdir(join(root, 'maps', 'thumbs'), { recursive: true })
  await mkdir(join(root, 'items'), { recursive: true })
  await mkdir(join(root, 'portraits'), { recursive: true })
}

async function renderSvg(svg, outPath, w, h) {
  await sharp(Buffer.from(svg)).resize(w, h).png({ quality: 92 }).toFile(outPath)
}

function itemSvg(label, bg, draw) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="128" height="128" viewBox="0 0 128 128">
    <defs>
      <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="${bg[0]}"/>
        <stop offset="100%" stop-color="${bg[1]}"/>
      </linearGradient>
    </defs>
    <rect width="128" height="128" rx="16" fill="url(#bg)"/>
    <rect x="8" y="8" width="112" height="112" rx="12" fill="none" stroke="#a855f7" stroke-width="2" opacity="0.35"/>
  ${draw}
    <text x="64" y="118" text-anchor="middle" fill="#e9e0ff" font-size="9" font-family="sans-serif" opacity="0.7">${label}</text>
  </svg>`
}

const ITEMS = {
  sword: { label: 'Épée', bg: ['#312e81', '#1e1b4b'], draw: '<path d="M64 20 L68 88 L64 95 L60 88 Z" fill="#cbd5e1"/><rect x="48" y="88" width="32" height="8" rx="2" fill="#fbbf24"/>' },
  potion: { label: 'Potion', bg: ['#064e3b', '#022c22'], draw: '<rect x="52" y="45" width="24" height="50" rx="8" fill="#22d3ee" opacity="0.8"/><rect x="56" y="35" width="16" height="12" rx="4" fill="#94a3b8"/>' },
  ring: { label: 'Anneau', bg: ['#4a044e', '#1e1b4b'], draw: '<circle cx="64" cy="58" r="28" fill="none" stroke="#fbbf24" stroke-width="8"/><circle cx="64" cy="42" r="6" fill="#fde68a"/>' },
  crystal: { label: 'Cristal', bg: ['#0c4a6e', '#1e1b4b'], draw: '<polygon points="64,22 88,70 64,105 40,70" fill="#67e8f9" opacity="0.9"/>' },
  shield: { label: 'Bouclier', bg: ['#1e3a5f', '#0f172a'], draw: '<path d="M64 25 Q95 40 95 65 Q95 95 64 108 Q33 95 33 65 Q33 40 64 25Z" fill="#64748b" stroke="#38bdf8" stroke-width="2"/>' },
  scroll: { label: 'Parchemin', bg: ['#44403c', '#1c1917'], draw: '<rect x="40" y="30" width="48" height="70" rx="4" fill="#fde68a"/><line x1="48" y1="48" x2="80" y2="48" stroke="#78716c" stroke-width="2"/>' },
  dagger: { label: 'Dague', bg: ['#1e1b4b', '#312e81'], draw: '<path d="M70 25 L58 90 L64 98 L70 90Z" fill="#94a3b8"/>' },
  elixir: { label: 'Élixir', bg: ['#4c0519', '#1e1b4b'], draw: '<circle cx="64" cy="60" r="30" fill="#ec4899" opacity="0.5"/><circle cx="64" cy="60" r="18" fill="#fbbf24" opacity="0.8"/>' },
}

function portraitSvg(name, colors) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="256" height="256" viewBox="0 0 256 256">
    <defs>
      <linearGradient id="p" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="${colors[0]}"/>
        <stop offset="100%" stop-color="${colors[1]}"/>
      </linearGradient>
    </defs>
    <rect width="256" height="256" fill="url(#p)"/>
    <ellipse cx="128" cy="200" rx="90" ry="70" fill="#000" opacity="0.2"/>
    <circle cx="128" cy="105" r="55" fill="#1e1b4b" opacity="0.35"/>
    <ellipse cx="128" cy="230" rx="70" ry="35" fill="${colors[2]}" opacity="0.4"/>
    <text x="128" y="240" text-anchor="middle" fill="#fff" font-size="14" font-weight="bold" font-family="sans-serif">${name}</text>
  </svg>`
}

async function main() {
  await ensureDirs()
  console.log('Génération des maps (vue plongeée anime VTT)…')
  for (const [id, buildSvg] of Object.entries(TOP_DOWN_MAPS)) {
    const svg = buildSvg()
    const mapPath = join(root, 'maps', `${id}.png`)
    await renderSvg(svg, mapPath, 1600, 900)
    await renderSvg(svg, join(root, 'maps', 'thumbs', `${id}.png`), 320, 180)
    console.log('  ✓', id)
  }

  console.log('Génération des items...')
  for (const [id, cfg] of Object.entries(ITEMS)) {
    const svg = itemSvg(cfg.label, cfg.bg, cfg.draw)
    await renderSvg(svg, join(root, 'items', `${id}.png`), 128, 128)
    console.log('  ✓', id)
  }

  console.log('Génération des portraits...')
  const portraits = {
    aria: ['#7c3aed', '#22d3ee', '#a855f7'],
    kain: ['#0ea5e9', '#6366f1', '#38bdf8'],
    yuki: ['#db2777', '#a855f7', '#ec4899'],
    theron: ['#f59e0b', '#fef08a', '#fbbf24'],
  }
  for (const [id, colors] of Object.entries(portraits)) {
    const svg = portraitSvg(id.toUpperCase(), colors)
    await renderSvg(svg, join(root, 'portraits', `${id}.png`), 256, 256)
    console.log('  ✓', id)
  }

  console.log('Terminé — assets dans public/assets/')
}

main().catch((e) => {
  console.error(e)
  process.exit(1)
})
