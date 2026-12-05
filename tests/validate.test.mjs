import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, "..");

test("root index.html exists and links to existing local game files", () => {
  const indexPath = path.join(rootDir, "index.html");
  assert.ok(fs.existsSync(indexPath), "Missing root index.html");

  const html = fs.readFileSync(indexPath, "utf8");
  const localHrefs = [...html.matchAll(/href="(\.\/[^"]+)"/g)].map((m) => m[1]);
  assert.ok(localHrefs.length >= 1, "Expected at least one local game link in index.html");

  for (const rel of localHrefs) {
    const target = path.resolve(rootDir, rel);
    assert.ok(fs.existsSync(target), `Broken local link in index.html: ${rel}`);
  }
});

test("Angkor-Wizard-Chess.html has valid inline JS syntax and required HUD elements", () => {
  const gamePath = path.join(rootDir, "gemini", "argon", "Angkor-Wizard-Chess.html");
  assert.ok(fs.existsSync(gamePath), "Missing Angkor-Wizard-Chess.html");

  const html = fs.readFileSync(gamePath, "utf8");

  for (const id of [
    "canvas-container",
    "btn-mode",
    "btn-camera",
    "btn-undo",
    "btn-sound",
    "btn-reset",
    "promotion-modal",
    "gameover-modal"
  ]) {
    assert.ok(html.includes(`id="${id}"`), `Missing HUD element id="${id}"`);
  }

  for (const lib of ["three.min.js", "chess.min.js", "Tone.js"]) {
    assert.ok(html.includes(lib), `Missing expected library reference: ${lib}`);
  }

  const inlineScripts = [
    ...html.matchAll(/<script(?![^>]*src=)[^>]*>([\s\S]*?)<\/script>/gi)
  ];
  assert.ok(inlineScripts.length >= 1, "Expected inline game script block");

  inlineScripts.forEach((match, idx) => {
    assert.doesNotThrow(
      () => new vm.Script(match[1], { filename: `Angkor-Wizard-Chess-block-${idx}.js` }),
      `Inline script block ${idx} failed syntax parsing`
    );
  });
});

test("assets/preview.gif exists and has a valid GIF header", () => {
  const gifPath = path.join(rootDir, "assets", "preview.gif");
  assert.ok(fs.existsSync(gifPath), "Missing assets/preview.gif");
  const header = fs.readFileSync(gifPath).subarray(0, 6).toString("ascii");
  assert.match(header, /^GIF8[79]a$/);
});
