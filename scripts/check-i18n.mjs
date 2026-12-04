#!/usr/bin/env node
/**
 * Fail if Hangul in src/deck.html lacks a stable-key message/unit,
 * or if ko/en/ja/zh-Hant/zh-Hans message key sets diverge.
 */
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { injectCards } from "./uc-cards.mjs";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const src = join(root, "src");
const i18nDir = join(src, "i18n");
const msgDir = join(i18nDir, "messages");
const HG = /[가-힣]/;
const unescapeHtml = (s) =>
  s
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'");
/* Match runtime engine: whitespace only (keep &lt; / &quot; variants distinct). */
const norm = (s) => String(s).replace(/\s+/g, " ").trim();

const ko = JSON.parse(readFileSync(join(msgDir, "ko.json"), "utf8"));
const en = JSON.parse(readFileSync(join(msgDir, "en.json"), "utf8"));
const ja = JSON.parse(readFileSync(join(msgDir, "ja.json"), "utf8"));
const zhHant = JSON.parse(readFileSync(join(msgDir, "zh-Hant.json"), "utf8"));
const zhHans = JSON.parse(readFileSync(join(msgDir, "zh-Hans.json"), "utf8"));
const units = JSON.parse(readFileSync(join(i18nDir, "units.json"), "utf8"));
const fragments = JSON.parse(readFileSync(join(i18nDir, "fragments.json"), "utf8"));
const shorts = JSON.parse(readFileSync(join(i18nDir, "shorts.json"), "utf8"));
const deck = injectCards(readFileSync(join(src, "deck.html"), "utf8"), join(src, "usecases", "cards.json"));

const errors = [];
const koIds = new Set(Object.keys(ko));
const enIds = new Set(Object.keys(en));
const jaIds = new Set(Object.keys(ja));
const zhHantIds = new Set(Object.keys(zhHant));
const zhHansIds = new Set(Object.keys(zhHans));

for (const id of koIds) {
  if (!enIds.has(id)) errors.push(`ko-only message: ${id}`);
  if (!jaIds.has(id)) errors.push(`ko-only (missing ja): ${id}`);
  if (!zhHantIds.has(id)) errors.push(`ko-only (missing zh-Hant): ${id}`);
  if (!zhHansIds.has(id)) errors.push(`ko-only (missing zh-Hans): ${id}`);
  if (!String(ko[id] || "").trim()) errors.push(`empty ko: ${id}`);
}
for (const id of enIds) {
  if (!koIds.has(id)) errors.push(`en-only message: ${id}`);
  if (!String(en[id] || "").trim()) errors.push(`empty en: ${id}`);
}
for (const id of jaIds) {
  if (!koIds.has(id)) errors.push(`ja-only message: ${id}`);
  if (!String(ja[id] || "").trim()) errors.push(`empty ja: ${id}`);
}
for (const id of zhHantIds) {
  if (!koIds.has(id)) errors.push(`zh-Hant-only message: ${id}`);
  if (!String(zhHant[id] || "").trim()) errors.push(`empty zh-Hant: ${id}`);
}
for (const id of zhHansIds) {
  if (!koIds.has(id)) errors.push(`zh-Hans-only message: ${id}`);
  if (!String(zhHans[id] || "").trim()) errors.push(`empty zh-Hans: ${id}`);
}

const byKo = new Map();
for (const [id, text] of Object.entries(ko)) {
  const n = norm(text);
  if (byKo.has(n) && byKo.get(n) !== id) {
    const other = byKo.get(n);
    // Same KO source shared by multiple stable ids is OK when all locales match.
    if (
      en[other] !== en[id] ||
      ja[other] !== ja[id] ||
      zhHant[other] !== zhHant[id] ||
      zhHans[other] !== zhHans[id]
    ) {
      errors.push(`duplicate KO text with divergent translations: ${JSON.stringify(n).slice(0, 80)}`);
    }
  }
  byKo.set(n, id);
}

const unitMatch = new Set();
for (const [id, u] of Object.entries(units)) {
  if (
    !u ||
    u.match == null ||
    u.en == null ||
    u.ja == null ||
    u["zh-Hant"] == null ||
    u["zh-Hans"] == null
  ) {
    errors.push(`incomplete unit ${id}`);
    continue;
  }
  unitMatch.add(norm(u.match));
}

for (const id of fragments) {
  if (!koIds.has(id)) errors.push(`fragment missing message: ${id}`);
}

for (const [id, s] of Object.entries(shorts)) {
  if (
    !s ||
    s.match == null ||
    s.ko == null ||
    s.en == null ||
    s.ja == null ||
    s["zh-Hant"] == null ||
    s["zh-Hans"] == null
  ) {
    errors.push(`incomplete short ${id}`);
  }
}

const found = new Set();

/* Mock/demo JS injects Hangul after walk — require those UI literals in catalogs too. */
for (const sm of deck.matchAll(/<script\b[^>]*>([\s\S]*?)<\/script>/gi)) {
  const sc = sm[1];
  for (const re of [/'([^'\\]*(?:\\.[^'\\]*)*)'/g, /"([^"\\]*(?:\\.[^"\\]*)*)"/g]) {
    let m;
    while ((m = re.exec(sc))) {
      const raw = norm(
        m[1]
          .replace(/\\n/g, "\n")
          .replace(/\\'/g, "'")
          .replace(/\\"/g, '"')
          .replace(/\\\\/g, "\\")
      );
      if (!raw || !HG.test(raw) || raw.length > 120) continue;
      if (/[<{]/.test(raw) || raw.includes("----------")) continue;
      found.add(raw);
    }
  }
  /* PSUM shows bare JSON field values — including inside escaped mock payload strings. */
  for (const re of [
    /"(?:content|description|name|title|text)"\s*:\s*"((?:\\.|[^"\\])*)"/g,
    /\\"(?:content|description|name|title|text)\\"\s*:\s*\\"((?:\\\\.|[^"\\])*)\\"/g,
  ]) {
    let m;
    while ((m = re.exec(sc))) {
      const raw = norm(
        m[1]
          .replace(/\\\\n/g, "\n")
          .replace(/\\n/g, "\n")
          .replace(/\\\\"/g, '"')
          .replace(/\\"/g, '"')
      );
      if (raw && HG.test(raw) && raw.length <= 300) found.add(raw);
    }
  }
}

let body = deck
  .replace(/<script\b[\s\S]*?<\/script>/gi, " ")
  .replace(/<style\b[\s\S]*?<\/style>/gi, " ")
  .replace(/<template\b[\s\S]*?<\/template>/gi, " ");
body = body.replace(
  /<([a-zA-Z0-9]+)([^>]*\bdata-show-lang="ko"[^>]*)>[\s\S]*?<\/\1>/g,
  " "
);

const attrs = ["data-title", "data-label", "data-desc", "title", "aria-label", "placeholder"];
for (const a of attrs) {
  const re = new RegExp(`\\b${a}="([^"]*)"`, "g");
  let m;
  while ((m = re.exec(body))) {
    const raw = norm(m[1]);
    if (raw && HG.test(raw)) found.add(raw);
  }
}
const textRe = />([^<]+)</g;
let tm;
while ((tm = textRe.exec(body))) {
  const raw = norm(tm[1]);
  if (raw && HG.test(raw)) found.add(raw);
}

function covered(k) {
  if (byKo.has(k) || unitMatch.has(k)) return true;
  const u = norm(unescapeHtml(k));
  if (u !== k && (byKo.has(u) || unitMatch.has(u))) return true;
  const nm = k.match(/^([\d.,+~%]+)\s*(\S.*)$/);
  if (nm && (byKo.has(nm[2]) || unitMatch.has(nm[2]))) return true;
  // Child text of HTML units is covered by the full unit match string.
  for (const m of unitMatch) {
    if (m.includes(k) || m.includes(u)) return true;
  }
  return false;
}

const missing = [];
for (const k of found) {
  if (!covered(k)) missing.push(k);
}
missing.sort((a, b) => a.length - b.length);
if (missing.length) {
  console.error(`check-i18n: ${missing.length} Hangul strings not in messages/units (sample):`);
  for (const k of missing.slice(0, 40)) console.error(" -", k.slice(0, 120));
  if (missing.length > 40) console.error(` … and ${missing.length - 40} more`);
  errors.push(`${missing.length} missing translation keys`);
}

if (errors.length) {
  console.error(`check-i18n: FAILED (${errors.length} issues)`);
  for (const e of errors.slice(0, 30)) console.error(" -", e);
  process.exit(1);
}
console.log(
  `check-i18n: OK (messages=${koIds.size}, zh-Hant=${zhHantIds.size}, zh-Hans=${zhHansIds.size}, units=${Object.keys(units).length}, fragments=${fragments.length}, shorts=${Object.keys(shorts).length}, scanned=${found.size})`
);
