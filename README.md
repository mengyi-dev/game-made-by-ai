# Game Made by AI

<p align="left">
  <img src="https://img.shields.io/badge/3D%20Engine-Three.js%20r128-000000?style=flat-square&logo=threedotjs&logoColor=white" alt="Three.js" />
  <img src="https://img.shields.io/badge/Logic-Chess.js-F59E0B?style=flat-square" alt="Chess.js" />
  <img src="https://img.shields.io/badge/Audio-Tone.js%20Synth-10B981?style=flat-square" alt="Tone.js" />
  <img src="https://img.shields.io/badge/License-MIT-3B82F6?style=flat-square" alt="MIT License" />
</p>

A collection of playable browser games built through **AI-assisted engineering workflows** — zero build setup required, running directly in modern desktop and mobile browsers.

## Live Preview

<p align="center">
  <img src="./assets/preview.gif" alt="Angkor Wizard's Chess 3D Three.js WebGL gameplay preview" width="820" />
</p>

---

## Featured Game

### ចត្រង្គអង្គរ • Angkor Wizard's Chess

Located at [`gemini/argon/Angkor-Wizard-Chess.html`](./gemini/argon/Angkor-Wizard-Chess.html) and launchable from the root [`index.html`](./index.html) portal.

| Feature | Details |
| :--- | :--- |
| **3D WebGL Sanctuary** | Built with **Three.js r128** featuring sculpted Marble vs. Obsidian chess pieces, shatter capture effects, and smooth orbit/zoom camera controls |
| **Full Chess Rules & AI** | Powered by **Chess.js** with **vs Khmer AI** and **2-Player Pass & Play** modes, move undo, captured material score, and pawn ascension modal (Apsara Queen, Prang Tower, Garuda Sage, Naga Steed) |
| **Procedural Temple Audio** | Synthesized stone slides, Khmer bronze chimes, and shatter strikes via **Tone.js** with one-tap mute toggle |
| **Responsive HUD** | Material Design 3 glassmorphism HUD with Khmer Kbach corner accents, camera angle presets, and touch/pinch gestures |

---

## Play Locally

Open `index.html` directly in your browser, or run a local static server from the repository root:

```powershell
# Using Python
python -m http.server 8080

# Or using Node.js
npx serve .
```

Then open `http://localhost:8080` and click **▶ Launch Angkor Wizard's Chess**.

---

## Automated Validation

Verify HTML structure, local launcher links, required HUD elements, and inline JavaScript syntax (Node 18+):

```powershell
node --test
```

---

## Repository Structure

```text
game-made-by-ai/
├── assets/
│   └── preview.gif                          # Live 3D WebGL gameplay preview GIF
├── index.html                               # Arcade launcher (GitHub Pages ready)
├── gemini/
│   └── argon/
│       └── Angkor-Wizard-Chess.html         # 3D Three.js + Chess.js + Tone.js game
├── tests/
│   └── validate.test.mjs                    # HTML, link, and JS syntax verification
└── LICENSE
```

---

## License

MIT — see [LICENSE](./LICENSE).
