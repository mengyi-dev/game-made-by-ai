const FALLBACK_GAMES = [
  {
    id: "angkor-wizard-chess",
    title: "Angkor Wizard's Chess",
    subtitle: "ចត្រង្គអង្គរ",
    description:
      "3D Khmer Angkor-inspired Wizard's Chess arena with sculpted Sacred Marble & Obsidian pieces, vs Khmer AI & 2-player local modes, orbit camera presets, shatter captures, and procedural Tone.js temple acoustics.",
    path: "./games/angkor-wizard-chess/index.html",
    preview: "./games/angkor-wizard-chess/preview.gif",
    aiModel: "Gemini",
    genre: "Strategy",
    tech: ["Three.js", "Chess.js", "Tone.js", "WebGL"],
    players: "1P vs AI · 2P Local",
    controls: "Tap piece to move · Drag to orbit · Scroll/Pinch to zoom",
    featured: true,
    addedAt: "2026-10-15"
  }
];

function collectUniqueValues(games, key) {
  const seen = new Set();
  for (const game of games) {
    if (game && game[key]) seen.add(String(game[key]));
  }
  return ["All", ...Array.from(seen).sort()];
}

function filterGames(games, { query = "", aiModel = "All", genre = "All" } = {}) {
  const q = String(query).trim().toLowerCase();
  return games.filter((g) => {
    if (aiModel !== "All" && g.aiModel !== aiModel) return false;
    if (genre !== "All" && g.genre !== genre) return false;
    if (!q) return true;

    const haystack = [
      g.title,
      g.subtitle,
      g.description,
      g.aiModel,
      g.genre,
      g.players,
      ...(Array.isArray(g.tech) ? g.tech : [])
    ]
      .filter(Boolean)
      .join(" ")
      .toLowerCase();

    return haystack.includes(q);
  });
}

function escapeHtml(text) {
  return String(text ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function renderGameCardHtml(game, isSingleFeatured) {
  const featuredClass = game.featured && isSingleFeatured ? " featured" : "";
  const techTags = (Array.isArray(game.tech) ? game.tech : [])
    .map((t) => `<span class="tag">${escapeHtml(t)}</span>`)
    .join("");
  const subtitleHtml = game.subtitle
    ? `<span class="card-subtitle">${escapeHtml(game.subtitle)}</span>`
    : "";

  return `
    <article class="game-card${featuredClass}" data-game-id="${escapeHtml(game.id)}">
      <div class="card-media">
        <img src="${escapeHtml(game.preview)}" alt="${escapeHtml(game.title)} preview" loading="lazy" />
        <div class="card-badges">
          <span class="badge badge--model">AI: ${escapeHtml(game.aiModel)}</span>
          <span class="badge badge--genre">${escapeHtml(game.genre)}</span>
        </div>
      </div>
      <div class="card-body">
        <div>
          <div class="card-title-row">
            <h2 class="card-title">${escapeHtml(game.title)}</h2>
            ${subtitleHtml}
          </div>
          <p class="card-desc">${escapeHtml(game.description)}</p>
        </div>
        <div class="tags">${techTags}</div>
        <div class="card-meta">${escapeHtml(game.players || "")}${game.controls ? ` · ${escapeHtml(game.controls)}` : ""}</div>
        <div class="card-actions">
          <a class="btn-play" href="${escapeHtml(game.path)}">▶ Play Now</a>
          <span class="card-meta">Added ${escapeHtml(game.addedAt || "")}</span>
        </div>
      </div>
    </article>
  `;
}

async function initArcadeHub() {
  const grid = document.getElementById("gamesGrid");
  if (!grid) return;

  const countBadge = document.getElementById("gameCountBadge");
  const searchInput = document.getElementById("searchInput");
  const modelFilters = document.getElementById("modelFilters");
  const genreFilters = document.getElementById("genreFilters");
  const emptyState = document.getElementById("emptyState");
  const resetFiltersBtn = document.getElementById("resetFiltersBtn");

  let games = FALLBACK_GAMES;
  try {
    const res = await fetch("./games.json", { cache: "no-store" });
    if (res.ok) {
      const parsed = await res.json();
      if (Array.isArray(parsed) && parsed.length > 0) {
        games = parsed;
      }
    }
  } catch (_) {
    // Running via file:// — fall back cleanly to embedded catalog
  }

  const state = { query: "", aiModel: "All", genre: "All" };

  function renderFilterPills(container, label, values, activeVal, onSelect) {
    container.innerHTML =
      `<span class="filter-label">${escapeHtml(label)}:</span>` +
      values
        .map(
          (val) =>
            `<button type="button" class="filter-pill${val === activeVal ? " active" : ""}" data-val="${escapeHtml(val)}">${escapeHtml(val)}</button>`
        )
        .join("");

    container.querySelectorAll(".filter-pill").forEach((btn) => {
      btn.addEventListener("click", () => onSelect(btn.dataset.val));
    });
  }

  function render() {
    const filtered = filterGames(games, state);
    const total = games.length;
    countBadge.textContent = `${total} Playable ${total === 1 ? "Game" : "Games"}`;

    renderFilterPills(
      modelFilters,
      "Model",
      collectUniqueValues(games, "aiModel"),
      state.aiModel,
      (val) => {
        state.aiModel = val;
        render();
      }
    );

    renderFilterPills(
      genreFilters,
      "Genre",
      collectUniqueValues(games, "genre"),
      state.genre,
      (val) => {
        state.genre = val;
        render();
      }
    );

    if (filtered.length === 0) {
      grid.innerHTML = "";
      emptyState.classList.remove("hidden");
      return;
    }

    emptyState.classList.add("hidden");
    const useFeaturedHero = filtered.length <= 2;
    grid.innerHTML = filtered.map((g) => renderGameCardHtml(g, useFeaturedHero)).join("");
  }

  searchInput.addEventListener("input", (e) => {
    state.query = e.target.value;
    render();
  });

  resetFiltersBtn.addEventListener("click", () => {
    state.query = "";
    state.aiModel = "All";
    state.genre = "All";
    searchInput.value = "";
    render();
  });

  render();
}

if (typeof document !== "undefined") {
  document.addEventListener("DOMContentLoaded", initArcadeHub);
}

if (typeof module !== "undefined" && module.exports) {
  module.exports = {
    FALLBACK_GAMES,
    collectUniqueValues,
    filterGames,
    escapeHtml,
    renderGameCardHtml
  };
}
