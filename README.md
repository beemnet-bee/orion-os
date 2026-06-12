# Orion.OS 🪐

**Orion.OS** is an interactive, cinematic 3D planetary explorer built with React and Three.js. It allows users to study the Solar System through a highly polished, immersive head-up display (HUD) with real planetary textures and fluid camera dynamics.

## 🚀 Features

- **Interactive 3D Planets:** High-quality planet meshes rendered using Three.js with accurate diffuse maps and atmospheric glows.
- **Dynamic Orbital View:** Seamless camera transitions (powered by GSAP) from a cinematic data perspective to a fully controllable 360-degree orbital view.
- **Complex Geometry:** Features custom rendering for Saturn's rings utilizing dual texture mapping (diffuse and alpha masks) for realistic transparency.
- **Cinematic UI:** A sleek, glassmorphism-based dashboard displaying planetary telemetry, featuring deep space aesthetics and immersive typography. 

## 🛠 Tech Stack

- **Core:** React 18, TypeScript, Vite
- **3D Rendering:** `three`, `@react-three/fiber`, `@react-three/drei`
- **Post-Processing:** `@react-three/postprocessing` (Atmospheric Bloom)
- **Animations:** `gsap` (GreenSock Animation Platform)
- **Styling:** Tailwind CSS

## ⚙️ Getting Started

To run Orion.OS locally:

1. **Install dependencies:**
   ```bash
   npm install

2. **Start the development server:**
   ```bash
   npm run dev

## 🌌 Credits & Assets
- **Textures:** Authentic planetary textures sourced from the open-source Three.js and WebGL community.
- **Typography:** Utilizing Cinzel for dramatic headings and Rajdhani for precise data readouts (via Google Fonts).
