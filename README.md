# Artemis II

Scroll-driven cinematic Artemis II mission experience built with React, Vite, React Three Fiber, and drei.

## Run

```bash
npm install
npm run dev
```

## Structure

- `src/components/SceneManager.jsx`: mission staging, lighting, and scene composition
- `src/components/CameraController.jsx`: Catmull-Rom camera spline + optional free-look
- `src/components/UIOverlay.jsx`: timeline, story copy, and controls
- `src/components/objects/*`: procedural Earth, Moon, Orion, launch stack, ocean, trajectory
- `src/components/effects/*`: atmosphere shell, particles, stars, postprocessing

## Notes

- The experience is immediately runnable with procedural stand-in geometry.
- To swap in production assets, set `slsModel` and `orionModel` in [src/config/assetManifest.js](/Applications/XAMPP/xamppfiles/htdocs/GithubProject/Artemis2/src/config/assetManifest.js) to files in `public/assets`.
- Earth and Moon currently use procedural materials so the project can build without external texture packs.
- Audio is synthesized with Web Audio so the toggle works without shipping external sound files.
