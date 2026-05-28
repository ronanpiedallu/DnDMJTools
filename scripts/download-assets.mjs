/**
 * Télécharge des images Unsplash (licence libre) pour maps et portraits.
 * npm run download:assets
 */
import sharp from 'sharp'
import { mkdir, writeFile } from 'fs/promises'
import { join, dirname } from 'path'
import { fileURLToPath } from 'url'

const root = join(dirname(fileURLToPath(import.meta.url)), '..', 'public', 'assets')

/** Images fantasy — Unsplash (usage libre) */
const ASSETS = {
  maps: {
    village: {
      url: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=1920&q=85',
      w: 1600,
      h: 900,
    },
    forest: {
      url: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=1920&q=85',
      w: 1600,
      h: 900,
    },
    ruins: {
      url: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=1920&q=85',
      w: 1600,
      h: 900,
    },
    volcano: {
      url: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1920&q=85',
      w: 1600,
      h: 900,
    },
  },
  portraits: {
    aria: {
      url: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=512&q=85',
      w: 256,
      h: 256,
    },
    kain: {
      url: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=512&q=85',
      w: 256,
      h: 256,
    },
    yuki: {
      url: 'https://images.unsplash.com/photo-1608889825103-eb5ed706fc64?w=512&q=85',
      w: 256,
      h: 256,
    },
    theron: {
      url: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=512&q=85',
      w: 256,
      h: 256,
    },
  },
}

async function download(url) {
  const res = await fetch(url, {
    headers: { 'User-Agent': 'isekai-vtt-asset-downloader/1.0' },
  })
  if (!res.ok) throw new Error(`HTTP ${res.status} pour ${url}`)
  return Buffer.from(await res.arrayBuffer())
}

async function saveImage(buffer, outPath, w, h) {
  await sharp(buffer)
    .resize(w, h, { fit: 'cover', position: 'center' })
    .png({ quality: 90 })
    .toFile(outPath)
}

async function main() {
  await mkdir(join(root, 'maps', 'thumbs'), { recursive: true })
  await mkdir(join(root, 'portraits'), { recursive: true })

  console.log('Téléchargement des cartes…')
  for (const [id, cfg] of Object.entries(ASSETS.maps)) {
    try {
      const buf = await download(cfg.url)
      const mapPath = join(root, 'maps', `${id}.png`)
      await saveImage(buf, mapPath, cfg.w, cfg.h)
      await saveImage(buf, join(root, 'maps', 'thumbs', `${id}.png`), 320, 180)
      console.log('  ✓', id)
    } catch (e) {
      console.warn('  ✗', id, e.message)
    }
  }

  console.log('Téléchargement des portraits…')
  for (const [id, cfg] of Object.entries(ASSETS.portraits)) {
    try {
      const buf = await download(cfg.url)
      await saveImage(buf, join(root, 'portraits', `${id}.png`), cfg.w, cfg.h)
      console.log('  ✓', id)
    } catch (e) {
      console.warn('  ✗', id, e.message)
    }
  }

  await writeFile(
    join(root, 'ATTRIBUTION.md'),
    `# Attribution images

Images téléchargées via [Unsplash](https://unsplash.com) (licence Unsplash).

- Maps : photos paysages / fantasy
- Portraits : photos personnages / cosplay / fantasy

Régénérer les assets procéduraux : \`npm run generate:assets\`
Retélécharger photos : \`npm run download:assets\`
`,
  )

  console.log('Terminé.')
}

main().catch((e) => {
  console.error(e)
  process.exit(1)
})
