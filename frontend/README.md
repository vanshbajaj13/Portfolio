# Vansh Bajaj — The Integrator's Path

An immersive, anime-inspired 3D portfolio. Scroll to travel through the journey:
Prologue → Academy (VIT) → Awakening (Deloitte USI) → Missions → Seals (certifications) → New World (Gartner) → Arsenal → Epilogue.

**Stack:** Vite · React 18 · Three.js · React Three Fiber · drei · postprocessing (bloom) · GSAP ScrollTrigger · Lenis smooth scroll.

## Run
```bash
cd frontend
npm install
npm run dev      # local dev server
npm run build    # production build -> frontend/build
npm run preview  # serve the build locally
```

## Edit content
Everything you'd want to change (jobs, missions, skills, links) is in `src/data.js`.
The resume served by the site is `public/Vansh-Bajaj-Resume.pdf`.

## Structure
- `src/three/` — the 3D world. `stations.js` places each chapter; `CameraRig.jsx` flies the camera along a spline driven by scroll.
- `src/ui/` — HTML overlay sections, loader, cursor, nav, chapter rail.
- `src/store.js` — tiny shared state between the DOM and the 3D scene (hover a mission/route/skill → the 3D reacts).
