# Isekai VTT

Table virtuelle (VTT) **Dungeons & Dragons** au style **anime isekai** premium — interface dark fantasy avec néons violets/bleus, glassmorphism et animations Framer Motion.

## Fonctionnalités

- **Sidebar** animée (Campagne, Joueurs, Cartes, Inventaire, Quêtes, **Outils MJ**, Paramètres)
- **Assets PNG** : 4 maps 1600×900, miniatures, 8 icônes d’objets, 4 portraits
- **Outils Maître du Jeu** : édition personnages (nom, lvl, PV, mana, stats, compétences, équipement), quêtes, bibliothèque d’objets, inventaire par joueur
- **D100** en plus des dés classiques
- **Sauvegarde locale** automatique (localStorage)
- **4 cartes interactives** (village, forêt, ruines, volcan) avec miniatures PNG cliquables
- **Tokens joueurs** draggables sur la carte (React Konva)
- **Zoom** (molette) et **pan** caméra (glisser le fond)
- **Fiches personnages** complètes (stats, PV, mana, équipement, compétences)
- **Inventaire** en grille avec raretés et import d’images
- **Dés animés** D4 à D20 avec historique

## Stack

- React 19 + TypeScript + Vite
- Tailwind CSS v4
- Framer Motion
- React Konva
- Zustand

## Assets PNG

Les images sont dans `public/assets/`. Pour les régénérer :

```bash
npm run download:assets   # photos Unsplash (recommandé)
# ou
npm run generate:assets  # visuels procéduraux de secours
```

## Lancement

```bash
cd Projects/isekai-vtt
npm install
npm run generate:assets
npm run dev
```

Puis ouvrez l’URL affichée (généralement `http://localhost:5173`).

## Build production

```bash
npm run build
npm run preview
```

## Structure

```
src/
  components/   # UI modulaire
  data/         # Maps, personnages, inventaire, quêtes
  hooks/        # useContainerSize
  store/        # Zustand
  styles/       # (globals dans index.css)
```

## Licence

MIT — projet démo prêt pour GitHub.
