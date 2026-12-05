# GTA VI // Leonida Connections — 3D Universe

[![Launch Live Demo](https://img.shields.io/badge/LIVE_DEMO-Launch_3D_Universe-ff2e97?style=for-the-badge&logo=githubpages&logoColor=white)](https://scaleto.github.io/GTA-VI-Connections/)
[![Deploy to GitHub Pages](https://github.com/scaleto/GTA-VI-Connections/actions/workflows/deploy.yml/badge.svg)](https://scaleto.github.io/GTA-VI-Connections/)

An interactive **Three.js + React + TypeScript** 3D star-universe web app exploring the character network, relationship story cubes, branching decisions, side-mission stars, and endings of **Grand Theft Auto VI**, styled in Vice City / Leonida neon aesthetics.

> **Live Demo:** [https://scaleto.github.io/GTA-VI-Connections/](https://scaleto.github.io/GTA-VI-Connections/)

## Features

- **3D Star Universe (`Three.js`)**:
  - **Character Stars (Spheres)**: 32 major and supporting characters across Leonida Keys, Port Gellhorn, Vice City, and Giorgio Gallo's network.
  - **Relationship Story Cubes**: 38 rotating 3D neon cubes connecting linked characters; clicking any cube opens its full relationship history and key missions.
  - **Trajectory & Branching Paths**: Selecting any node highlights the **Cyan** path from the Prologue up to that point and **Pink/Gold** downstream branches toward all reachable endings.
  - **Separate Side Missions Layer**: 32 side-mission stars (Strangers & Freaks, missable jobs, contracts, and hidden mysteries) linked directly to main-story chapters, toggled from the top-right hamburger menu (`Main Story` ON by default, `Side Missions` OFF by default).
- **GTA VI Ending Simulator**: Simulate all 8 main endings (plus *BuckMe Family Savings* `$2,000,000`, *Relationship Level*, and *Criminal Profile* variations) directly in 3D.
- **Bilingual Frontend (`EN` / `ES`)**: English primary interface with instant live switching to Spanish.
- **Mobile & Touch Ready**: Responsive HUD, swipeable inspector bottom sheet, portrait-aware camera framing, and magnetic screen-space touch picking for stars, cubes, and floating labels.
- **Performance Optimized**: Half-resolution adaptive `UnrealBloomPass`, shared geometries, `MeshLambertMaterial` / `MeshBasicMaterial`, throttled raycasting, and live FPS / Quality selector (`Auto` / `Turbo` / `High`).

## Local & LAN Development

```bash
npm install
npm run dev
```

Vite binds to `0.0.0.0:5173`, so it is accessible both locally (`http://localhost:5173`) and from other devices on your local network (`http://<YOUR_LOCAL_IP>:5173`).

## Production Build

```bash
npm run build
npm run preview
```

## Deploying to GitHub & GitHub Pages

This repository includes `.github/workflows/deploy.yml` and `base: './'` in `vite.config.ts` for automatic deployment on GitHub Pages.

1. Create a new repository on GitHub (for example `GTA-VI-Connections`).
2. Add the remote and push the `main` branch:
   ```bash
   git remote add origin https://github.com/scaleto/GTA-VI-Connections.git
   git branch -M main
   git push -u origin main
   ```
3. In your GitHub repository, open **Settings → Pages**.
4. Under **Build and deployment → Source**, choose **GitHub Actions**.
5. The **Deploy to GitHub Pages** workflow will run automatically on push and publish your live site at `https://scaleto.github.io/GTA-VI-Connections/`.
