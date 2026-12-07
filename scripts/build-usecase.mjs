#!/usr/bin/env node
/**
 * Build kong-usecase.html (Korean-only) from src/usecase.html + cards.json.
 * Shares VERSION with the introduction deck. No multi-language catalog required.
 */
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { spawnSync } from "node:child_process";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { injectCards } from "./uc-cards.mjs";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const src = join(root, "src");
const versionPath = join(root, "VERSION");
const cardsPath = join(src, "usecases", "cards.json");
const libraryPath = join(src, "library.yaml");
const engine = readFileSync(join(src, "i18n-engine.js"), "utf8");

const versionRe = /^\d{4}\.\d{2}\.\d{2}\.[0-9a-f]+$/;
function readVersionFile() {
  if (!existsSync(versionPath)) {
    console.error("build-usecase: VERSION missing");
    process.exit(1);
  }
  const v = readFileSync(versionPath, "utf8").trim();
  if (!versionRe.test(v)) {
    console.error(`build-usecase: VERSION invalid: ${JSON.stringify(v)}`);
    process.exit(1);
  }
  return v;
}

function escBlob(obj) {
  return JSON.stringify(obj)
    .replace(/</g, "\\u003c")
    .replace(/\u2028/g, "\\u2028")
    .replace(/\u2029/g, "\\u2029");
}

/** Minimal YAML for library.yaml: top-level `items:` list of scalar maps. */
function parseLibraryYaml(text) {
  const lines = text.replace(/\r\n/g, "\n").split("\n");
  const items = [];
  let cur = null;
  let seenItems = false;
  for (let i = 0; i < lines.length; i++) {
    const raw = lines[i];
    const line = raw.replace(/#.*$/, "").trimEnd();
    if (!line.trim()) continue;
    if (/^items:\s*$/.test(line)) {
      seenItems = true;
      continue;
    }
    if (!seenItems) {
      console.error(`build-usecase: library.yaml unexpected line ${i + 1}`);
      process.exit(1);
    }
    const itemStart = line.match(/^\s*-\s+(\w+):\s*(.*)$/);
    if (itemStart) {
      cur = {};
      items.push(cur);
      setYamlField(cur, itemStart[1], itemStart[2]);
      continue;
    }
    const field = line.match(/^\s+(\w+):\s*(.*)$/);
    if (field && cur) {
      setYamlField(cur, field[1], field[2]);
      continue;
    }
    console.error(`build-usecase: library.yaml parse error at line ${i + 1}`);
    process.exit(1);
  }
  return { items };
}

function setYamlField(obj, key, rawVal) {
  let v = rawVal.trim();
  if (
    (v.startsWith('"') && v.endsWith('"')) ||
    (v.startsWith("'") && v.endsWith("'"))
  ) {
    v = v.slice(1, -1);
  }
  obj[key] = v;
}

function loadLibrary() {
  if (!existsSync(libraryPath)) return { items: [] };
  const data = parseLibraryYaml(readFileSync(libraryPath, "utf8"));
  return {
    items: (data.items || []).map((it) => ({
      id: it.id,
      name: it.name,
      type: it.type,
      url: it.url,
      tag: it.tag,
    })),
  };
}

const ledgerPath = join(root, "achive", "cases", "cases.yaml");
if (existsSync(ledgerPath) && process.env.KONG_SKIP_UC_EXPORT !== "1") {
  const r = spawnSync("python3", [join(root, "scripts", "export-cases.py")], {
    stdio: "inherit",
  });
  if (r.error) console.warn("build-usecase: python3 없음 — 커밋된 cards.json 사용");
  else if (r.status === 1) process.exit(1);
}

const version = readVersionFile();
const usecasePath = join(src, "usecase.html");
if (!existsSync(usecasePath)) {
  console.error("build-usecase: src/usecase.html missing");
  process.exit(1);
}

let html = injectCards(readFileSync(usecasePath, "utf8"), cardsPath);
if (html.includes("<!-- UC_CARDS -->")) {
  console.error("build-usecase: <!-- UC_CARDS --> placeholder not filled");
  process.exit(1);
}
if (!/const KONG_INTRO_VERSION="[^"]*";/.test(html)) {
  console.error('build-usecase: const KONG_INTRO_VERSION="..." missing');
  process.exit(1);
}
html = html.replace(
  /const KONG_INTRO_VERSION="[^"]*";/,
  `const KONG_INTRO_VERSION="${version}";`
);

const LANG_INIT_RE =
  /L=q\|\|localStorage\.getItem\('kong-lang'\)\|\|'ko';/;
const ENGINE = engine.replace(/^\/\* i18n engine[^\n]*\n/, "");
if (!LANG_INIT_RE.test(ENGINE)) {
  console.error("build-usecase: lang init pattern missing in i18n engine");
  process.exit(1);
}
const eng = ENGINE.replace(LANG_INIT_RE, "L=q||'ko';");
const D = { T: {}, I: {}, U: {}, F: [], S: {} };
const i18nBundle =
  `<script id="i18n-js">\n(function(){\nconst KONG_LANG_LOCKED=true;\nconst D=${escBlob(D)}, HG=/[가-힣]/, LANGS=${JSON.stringify(["ko"])}, IX=${JSON.stringify({})};\n` +
  eng +
  `</script>`;

if (!html.includes("<!-- I18N_BUNDLE -->")) {
  console.error("build-usecase: <!-- I18N_BUNDLE --> missing");
  process.exit(1);
}
html = html.replace("<!-- I18N_BUNDLE -->", i18nBundle);

const library = loadLibrary();
if (!html.includes("<!-- LIBRARY_BUNDLE -->")) {
  console.error("build-usecase: <!-- LIBRARY_BUNDLE --> missing");
  process.exit(1);
}
html = html.replace(
  "<!-- LIBRARY_BUNDLE -->",
  `<script id="library-js">window.KONG_LIBRARY=${escBlob(library)};</script>`
);

if (!/<html\b[^>]*\blang="ko"/.test(html)) {
  html = html.replace(/<html\b([^>]*)\blang="[^"]*"/, '<html$1lang="ko"');
}
if (!/data-lang-locked=/.test(html)) {
  html = html.replace(/<html\b/, '<html data-lang-locked="1"');
}

const out = join(root, "kong-usecase.html");
writeFileSync(out, html, "utf8");
const docsDir = join(root, "docs");
mkdirSync(docsDir, { recursive: true });
/* Pages copy sits next to docs/index.html, not kong-introduction.html */
const docsHtml = html.replaceAll(
  "kong-introduction.html#",
  "index.html#"
);
writeFileSync(join(docsDir, "usecase.html"), docsHtml, "utf8");

console.log(
  `built ${out} + docs/usecase.html (${html.length} bytes, version=${version}, KO-locked, library=${library.items.length})`
);
