import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, "..");

function loadArcadeExports() {
  const source = fs.readFileSync(path.join(rootDir, "assets", "arcade.js"), "utf8");
  const sandbox = { module: { exports: {} }, exports: {}, console };
  sandbox.globalThis = sandbox;
  vm.runInNewContext(source, sandbox, { filename: "arcade.js" });
  return sandbox.module.exports;
}

test("games.json catalog schema, entry files, JS syntax, and preview GIFs are valid", () => {
  const catalogPath = path.join(rootDir, "games.json");
  assert.ok(fs.existsSync(catalogPath), "Missing games.json");

  const games = JSON.parse(fs.readFileSync(catalogPath, "utf8"));
  assert.ok(Array.isArray(games) && games.length >= 1, "games.json must be a non-empty array");

  const seenIds = new Set();
  for (const game of games) {
    for (const field of ["id", "title", "description", "path", "preview", "aiModel", "genre"]) {
      assert.ok(game[field], `Game entry missing required field: ${field}`);
    }
    assert.ok(!seenIds.has(game.id), `Duplicate game id: ${game.id}`);
    seenIds.add(game.id);

    const gameFile = path.resolve(rootDir, game.path);
    assert.ok(fs.existsSync(gameFile), `Missing game entry file: ${game.path}`);

    const previewFile = path.resolve(rootDir, game.preview);
    assert.ok(fs.existsSync(previewFile), `Missing game preview file: ${game.preview}`);
    if (previewFile.toLowerCase().endsWith(".gif")) {
      const header = fs.readFileSync(previewFile).subarray(0, 6).toString("ascii");
      assert.match(header, /^GIF8[79]a$/, `Invalid GIF header: ${game.preview}`);
    }

    const html = fs.readFileSync(gameFile, "utf8");
    const inlineScripts = [
      ...html.matchAll(/<script(?![^>]*src=)[^>]*>([\s\S]*?)<\/script>/gi)
    ];
    inlineScripts.forEach((match, idx) => {
      assert.doesNotThrow(
        () => new vm.Script(match[1], { filename: `${game.id}-script-${idx}.js` }),
        `Syntax error in ${game.id} inline script block ${idx}`
      );
    });
  }
});

test("arcade.js filtering, search, and safe HTML escaping work across multi-game catalogs", () => {
  const { collectUniqueValues, filterGames, escapeHtml, renderGameCardHtml } = loadArcadeExports();
  const sample = [
    {
      id: "g1",
      title: "Angkor Chess",
      description: "3D strategy game",
      path: "./games/g1/index.html",
      preview: "./games/g1/preview.gif",
      aiModel: "Gemini",
      genre: "Strategy",
      tech: ["Three.js"]
    },
    {
      id: "g2",
      title: "Neon Runner",
      description: "Fast arcade dash",
      path: "./games/g2/index.html",
      preview: "./games/g2/preview.gif",
      aiModel: "Claude",
      genre: "Arcade",
      tech: ["Canvas"]
    }
  ];

  assert.deepEqual([...collectUniqueValues(sample, "aiModel")], ["All", "Claude", "Gemini"]);
  assert.equal(filterGames(sample, { aiModel: "Gemini" }).length, 1);
  assert.equal(filterGames(sample, { genre: "Arcade" }).length, 1);
  assert.equal(filterGames(sample, { query: "three.js" }).length, 1);
  assert.equal(filterGames(sample, { query: "nonexistent" }).length, 0);
  assert.equal(escapeHtml('<script>"&'), "&lt;script&gt;&quot;&amp;");
  assert.match(renderGameCardHtml(sample[0], true), /Play Now/);
});

test("legacy redirect shim, GitHub Pages workflow, and vercel.json are valid", () => {
  const shimPath = path.join(rootDir, "gemini", "argon", "Angkor-Wizard-Chess.html");
  assert.ok(fs.existsSync(shimPath), "Missing legacy redirect shim");
  const shim = fs.readFileSync(shimPath, "utf8");
  assert.match(shim, /\.\.\/\.\.\/games\/angkor-wizard-chess\/index\.html/);

  const wfPath = path.join(rootDir, ".github", "workflows", "deploy-pages.yml");
  assert.ok(fs.existsSync(wfPath), "Missing GitHub Pages deploy workflow");
  const wf = fs.readFileSync(wfPath, "utf8");
  assert.match(wf, /deploy-pages@v4/);
  assert.match(wf, /node --test/);

  const vercelPath = path.join(rootDir, "vercel.json");
  assert.ok(fs.existsSync(vercelPath), "Missing vercel.json");
  const vercelCfg = JSON.parse(fs.readFileSync(vercelPath, "utf8"));
  assert.equal(vercelCfg.cleanUrls, true);
});
