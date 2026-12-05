# Game Made by AI — Multi-Game Browser Arcade

<p align="left">
  <a href="https://mengyi-dev.github.io/game-made-by-ai/"><img src="https://img.shields.io/badge/Live%20Arcade-Play%20Online-F59E0B?style=flat-square&logo=githubpages&logoColor=000" alt="Play Live Arcade" /></a>
  <img src="https://img.shields.io/badge/3D%20Engine-Three.js%20%7C%20WebGL-000000?style=flat-square&logo=threedotjs&logoColor=white" alt="Three.js" />
  <img src="https://img.shields.io/badge/Deploy-GitHub%20Pages%20%7C%20Vercel-0EA5E9?style=flat-square" alt="Deploy Ready" />
  <img src="https://img.shields.io/badge/License-MIT-10B981?style=flat-square" alt="MIT License" />
</p>

**Live Arcade:** [https://mengyi-dev.github.io/game-made-by-ai/](https://mengyi-dev.github.io/game-made-by-ai/)

A scalable, zero-install **AI-built browser game arcade**. Every game lives in its own self-contained folder under `games/<slug>/` and is registered in [`games.json`](./games.json), powering an automatic searchable, filterable arcade hub (`index.html`) ready for **GitHub Pages** and **Vercel**.

## Live Preview

<p align="center">
  <img src="./games/angkor-wizard-chess/preview.gif" alt="Angkor Wizard's Chess 3D Three.js WebGL gameplay preview" width="820" />
</p>

---

## Playable Games Catalog

| Game | AI Model | Genre | Tech Stack | Entry |
| :--- | :---: | :---: | :--- | :--- |
| **Angkor Wizard's Chess (`ចត្រង្គអង្គរ`)** | `Gemini` | Strategy | Three.js, Chess.js, Tone.js, WebGL | [`games/angkor-wizard-chess/`](./games/angkor-wizard-chess/index.html) |

*(Add more entries to [`games.json`](./games.json) — the arcade hub automatically updates filters, counts, and cards.)*

---

## Scalable Project Structure

```text
game-made-by-ai/
├── index.html                           # Dynamic Arcade Hub (search, model & genre filters)
├── games.json                           # Single source of truth catalog for all games
├── assets/
│   ├── arcade.css                       # Arcade hub styling
│   └── arcade.js                        # Catalog loader, filter/search engine, card renderer
├── games/
│   └── angkor-wizard-chess/
│       ├── index.html                   # Self-contained 3D game
│       └── preview.gif                  # Per-game animated card preview
├── gemini/argon/Angkor-Wizard-Chess.html # Backwards-compatible redirect shim
├── .github/workflows/deploy-pages.yml   # Automated test + GitHub Pages deployment
├── vercel.json                          # Zero-config Vercel static deployment config
├── tests/
│   └── validate.test.mjs                # Validates games.json, every game's JS syntax, & GIFs
└── LICENSE
```

---

## How to Add a New Game (3 Steps)

1. **Create a game folder:** Add `games/<your-game-slug>/index.html` (plus any game-local assets and an optional `preview.gif`).
2. **Register it in [`games.json`](./games.json):** Append one object with `id`, `title`, `description`, `path`, `preview`, `aiModel`, `genre`, `tech`, `players`, and `addedAt`.
3. **Validate & push:**
   ```powershell
   node --test
   git add -A
   git commit -m "feat: add <your-game-slug>"
   git push origin main
   ```

---

## Hosting (GitHub Pages & Vercel)

- **GitHub Pages (automatic via Actions):** In GitHub repository **Settings → Pages**, set **Source** to **GitHub Actions**. Every push to `main` runs `node --test` and publishes live at `https://mengyi-dev.github.io/game-made-by-ai/`.
- **Vercel (one-click static deploy):** Import `mengyi-dev/game-made-by-ai` in Vercel (uses `vercel.json` with zero build step) or deploy from CLI with `npx vercel --prod`.

---

## Local Development & Testing

```powershell
# Run local static server
python -m http.server 8080

# Run automated schema, JS syntax, link, and asset validation
node --test
```

---

## License

MIT — see [LICENSE](./LICENSE).
