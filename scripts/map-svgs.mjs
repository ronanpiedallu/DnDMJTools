/**
 * Cartes VTT vue plongeée — style anime / jeu de rôle
 */

function tileGrid(w, h, color1, color2, size = 40) {
  let s = ''
  for (let y = 0; y < h; y += size) {
    for (let x = 0; x < w; x += size) {
      const c = ((x / size + y / size) % 2 === 0) ? color1 : color2
      s += `<rect x="${x}" y="${y}" width="${size}" height="${size}" fill="${c}"/>`
    }
  }
  return s
}

/** Maison vue du dessus (toit + murs) */
function building(x, y, w, h, roof, wall, accent) {
  const cx = x + w / 2
  const cy = y + h / 2
  return `
  <g>
    <rect x="${x + 4}" y="${y + 4}" width="${w}" height="${h}" rx="3" fill="#000" opacity="0.25"/>
    <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="3" fill="${wall}" stroke="${accent}" stroke-width="2"/>
    <rect x="${x + 6}" y="${y + 6}" width="${w - 12}" height="${h - 12}" rx="2" fill="${roof}" opacity="0.9"/>
    <rect x="${cx - 8}" y="${cy - 4}" width="16" height="10" rx="1" fill="#1e1b4b" opacity="0.5"/>
    <circle cx="${cx}" cy="${cy}" r="3" fill="${accent}" opacity="0.8"/>
  </g>`
}

function tree(x, y, r = 22, foliage = '#4ade80', trunk = '#78350f') {
  return `
  <circle cx="${x + 3}" cy="${y + 3}" r="${r}" fill="#000" opacity="0.2"/>
  <circle cx="${x}" cy="${y}" r="${r}" fill="${foliage}"/>
  <circle cx="${x - 6}" cy="${y - 4}" r="${r * 0.55}" fill="${foliage}" filter="url(#glow)"/>
  <rect x="${x - 4}" y="${y + r - 8}" width="8" height="12" fill="${trunk}"/>
  `
}

function pathD(points, width, color) {
  return `<path d="${points}" stroke="${color}" stroke-width="${width}" fill="none" stroke-linecap="round" stroke-linejoin="round" opacity="0.85"/>`
}

export const TOP_DOWN_MAPS = {
  village: () => `
  <svg xmlns="http://www.w3.org/2000/svg" width="1600" height="900" viewBox="0 0 1600 900">
    <defs>
      <filter id="glow"><feGaussianBlur stdDeviation="3" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
      <radialGradient id="vignette" cx="50%" cy="50%" r="70%">
        <stop offset="70%" stop-color="#000" stop-opacity="0"/>
        <stop offset="100%" stop-color="#1e1b4b" stop-opacity="0.5"/>
      </radialGradient>
    </defs>
    ${tileGrid(1600, 900, '#3d6b35', '#357030')}
    <!-- Chemins -->
    ${pathD('M 0 450 L 400 450 L 500 380 L 800 400 L 1100 420 L 1600 450', 28, '#a68a64')}
    ${pathD('M 800 0 L 800 400 L 750 550 L 800 900', 22, '#a68a64')}
    <!-- Place centrale -->
    <ellipse cx="800" cy="420" rx="90" ry="70" fill="#5b8fd4" opacity="0.7"/>
    <ellipse cx="800" cy="420" rx="70" ry="50" fill="#38bdf8" opacity="0.5"/>
    <circle cx="800" cy="420" r="12" fill="#fde68a" filter="url(#glow)"/>
    <!-- Murs du village -->
    <rect x="60" y="80" width="1480" height="12" rx="4" fill="#57534e"/>
    <rect x="60" y="808" width="1480" height="12" rx="4" fill="#57534e"/>
    <rect x="60" y="80" width="12" height="740" rx="4" fill="#57534e"/>
    <rect x="1528" y="80" width="12" height="740" rx="4" fill="#57534e"/>
    <!-- Bâtiments -->
    ${building(140, 140, 110, 90, '#7c2d12', '#d4a574', '#fbbf24')}
    ${building(300, 120, 130, 100, '#9f1239', '#e7c9a8', '#f472b6')}
    ${building(500, 160, 100, 85, '#1d4ed8', '#d4a574', '#38bdf8')}
    ${building(1050, 130, 120, 95, '#7c2d12', '#e7c9a8', '#fbbf24')}
    ${building(1280, 150, 110, 88, '#4c1d95', '#d4a574', '#a855f7')}
    ${building(180, 580, 95, 80, '#166534', '#d4a574', '#4ade80')}
    ${building(380, 620, 115, 92, '#7c2d12', '#e7c9a8', '#f97316')}
    ${building(620, 560, 140, 105, '#1e3a8a', '#d4a574', '#60a5fa')}
    ${building(900, 590, 100, 85, '#831843', '#e7c9a8', '#ec4899')}
    ${building(1150, 600, 125, 98, '#713f12', '#d4a574', '#fbbf24')}
    ${building(1350, 550, 105, 88, '#134e4a', '#d4a574', '#2dd4bf')}
    <!-- Forge / taverne (plus grands) -->
    ${building(720, 180, 160, 120, '#44403c', '#a8a29e', '#f97316')}
    ${building(260, 320, 150, 110, '#78350f', '#d4a574', '#fde047')}
  <!-- Arbres -->
    ${tree(100, 280)}${tree(200, 480)}${tree(450, 720)}
    ${tree(1480, 300)}${tree(1380, 480)}${tree(1200, 750)}
    ${tree(550, 380, 18)}${tree(980, 350, 20)}
    <!-- Props -->
    <rect x="680" y="350" width="24" height="16" rx="2" fill="#78716c"/>
    <rect x="950" y="480" width="20" height="20" rx="2" fill="#ca8a04"/>
    <circle cx="520" cy="400" r="8" fill="#fbbf24" filter="url(#glow)"/>
    <circle cx="1100" cy="380" r="6" fill="#fbbf24" filter="url(#glow)"/>
    <text x="800" y="50" text-anchor="middle" fill="#e9e0ff" font-size="22" font-weight="bold" opacity="0.35" font-family="sans-serif">AETHERMOOR</text>
    <rect width="1600" height="900" fill="url(#vignette)"/>
  </svg>`,

  forest: () => `
  <svg xmlns="http://www.w3.org/2000/svg" width="1600" height="900" viewBox="0 0 1600 900">
    <defs>
      <filter id="glow"><feGaussianBlur stdDeviation="4"/></filter>
      <radialGradient id="fog" cx="50%" cy="80%" r="60%">
        <stop offset="0%" stop-color="#a855f7" stop-opacity="0.15"/>
        <stop offset="100%" stop-color="#0f172a" stop-opacity="0"/>
      </radialGradient>
    </defs>
    ${tileGrid(1600, 900, '#14532d', '#166534', 36)}
    <rect width="1600" height="900" fill="url(#fog)"/>
    ${pathD('M 100 800 Q 400 600 800 500 T 1500 200', 18, '#4ade80')}
    ${pathD('M 200 100 L 350 300 L 500 250 L 700 400', 14, '#86efac')}
    ${Array.from({ length: 35 }, (_, i) => {
      const x = 40 + (i % 7) * 220 + (i % 3) * 15
      const y = 60 + Math.floor(i / 7) * 130 + (i % 4) * 20
      const hue = i % 3 === 0 ? '#7c3aed' : i % 3 === 1 ? '#4ade80' : '#22d3ee'
      return tree(x, y, 20 + (i % 5) * 4, hue, '#422006')
    }).join('')}
    <!-- Clairière -->
    <ellipse cx="800" cy="480" rx="200" ry="140" fill="#22c55e" opacity="0.35"/>
    <ellipse cx="800" cy="480" rx="120" ry="80" fill="#86efac" opacity="0.25"/>
    <!-- Autel magique -->
    <rect x="760" y="440" width="80" height="50" rx="4" fill="#64748b"/>
    <polygon points="800,400 840,440 760,440" fill="#a855f7" filter="url(#glow)"/>
    ${Array.from({ length: 12 }, (_, i) => `
      <circle cx="${720 + i * 14}" cy="${500 + (i % 2) * 8}" r="4" fill="#c084fc" filter="url(#glow)"/>
    `).join('')}
    <circle cx="800" cy="430" r="20" fill="#e879f9" opacity="0.6" filter="url(#glow)"/>
  </svg>`,

  ruins: () => `
  <svg xmlns="http://www.w3.org/2000/svg" width="1600" height="900" viewBox="0 0 1600 900">
    <defs>
      <filter id="glow"><feGaussianBlur stdDeviation="3"/></filter>
    </defs>
    ${tileGrid(1600, 900, '#475569', '#334155', 44)}
    <!-- Dalles -->
    ${Array.from({ length: 12 }, (_, i) => `
      <rect x="${100 + (i % 4) * 180}" y="${500 + Math.floor(i / 4) * 90}" width="120" height="60" rx="2" fill="#64748b" stroke="#94a3b8" stroke-width="1" opacity="0.7"/>
    `).join('')}
    <!-- Colonnes cassées (vue dessus = carrés + ombres) -->
    ${[250, 450, 650, 900, 1100, 1300].map((x, i) => `
      <rect x="${x}" y="${180 + (i % 3) * 40}" width="36" height="36" fill="#94a3b8" opacity="0.9"/>
      <rect x="${x + 8}" y="${168 + (i % 3) * 40}" width="20" height="50" fill="#cbd5e1" opacity="0.5"/>
    `).join('')}
    ${[300, 700, 1000].map((x) => `
      <rect x="${x}" y="320" width="50" height="50" fill="#64748b" transform="rotate(15 ${x + 25} 345)"/>
    `).join('')}
    <!-- Mur brisé -->
    <path d="M 100 600 L 400 580 L 600 620 L 900 590 L 1200 610 L 1500 580" stroke="#1e293b" stroke-width="16" fill="none" opacity="0.6"/>
    <circle cx="1200" cy="200" r="60" fill="#22d3ee" opacity="0.25" filter="url(#glow)"/>
    <circle cx="1200" cy="200" r="35" fill="#67e8f9" opacity="0.4"/>
    <!-- Sarcophage / autel -->
    <rect x="720" y="380" width="160" height="100" rx="6" fill="#1e293b" stroke="#22d3ee" stroke-width="2"/>
    <rect x="750" y="400" width="100" height="60" rx="4" fill="#0f172a"/>
    <text x="800" y="360" text-anchor="middle" fill="#22d3ee" font-size="14" opacity="0.6" font-family="sans-serif">RUINES DU TITAN</text>
  </svg>`,

  volcano: () => `
  <svg xmlns="http://www.w3.org/2000/svg" width="1600" height="900" viewBox="0 0 1600 900">
    <defs>
      <filter id="glow"><feGaussianBlur stdDeviation="5"/></filter>
      <radialGradient id="heat" cx="50%" cy="40%" r="50%">
        <stop offset="0%" stop-color="#f97316" stop-opacity="0.4"/>
        <stop offset="100%" stop-color="#000" stop-opacity="0"/>
      </radialGradient>
    </defs>
    ${tileGrid(1600, 900, '#292524', '#1c1917', 40)}
    <rect width="1600" height="900" fill="url(#heat)"/>
    <!-- Forteresse (murs vue dessus) -->
    <rect x="480" y="200" width="640" height="480" rx="8" fill="none" stroke="#57534e" stroke-width="20"/>
    <rect x="520" y="240" width="560" height="400" rx="4" fill="#44403c" opacity="0.8"/>
    <!-- Tours -->
    ${[[500, 200], [1080, 200], [500, 620], [1080, 620]].map(([x, y]) => `
      <rect x="${x}" y="${y}" width="60" height="60" rx="4" fill="#57534e"/>
      <rect x="${x + 8}" y="${y + 8}" width="44" height="44" rx="2" fill="#78716c"/>
    `).join('')}
    <!-- Cour intérieure + lave -->
    <ellipse cx="800" cy="440" rx="180" ry="120" fill="#ea580c" opacity="0.5" filter="url(#glow)"/>
    <ellipse cx="800" cy="440" rx="100" ry="60" fill="#fbbf24" opacity="0.7" filter="url(#glow)"/>
  <!-- Rivières de lave -->
    ${pathD('M 0 700 Q 300 650 500 720 L 800 680 Q 1100 750 1600 700', 24, '#dc2626')}
    ${pathD('M 200 500 Q 400 550 600 500', 16, '#f97316')}
    ${pathD('M 1000 550 Q 1200 600 1400 520', 16, '#f97316')}
    <!-- Bâtiments intérieurs -->
    ${building(600, 300, 80, 70, '#7f1d1d', '#78716c', '#f97316')}
    ${building(920, 300, 80, 70, '#7f1d1d', '#78716c', '#f97316')}
    ${building(720, 520, 160, 90, '#451a03', '#a8a29e', '#fbbf24')}
    <circle cx="800" cy="440" r="25" fill="#fde68a" filter="url(#glow)"/>
  </svg>`,
}
