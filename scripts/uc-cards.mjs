/**
 * Use cases 사례 카드 렌더러 — src/usecases/cards.json → <template id="uc-lib"> 안의 <article class="uc-c">.
 * build.mjs와 check-i18n.mjs가 함께 쓴다. 카드 원본은 로컬 원장(achive/cases/cases.yaml)이고
 * scripts/export-cases.py가 익명 필드만 cards.json으로 내보낸다.
 *
 * 필드: uc · tag · ind · topics[] · domain? · langs("ko"|"all") · title(필수) · summary? ·
 *       challenge? · approach? · results[](문자열 또는 {text, langs:"ko"}) · replaced?{label,text} · key?
 */
import { readFileSync } from "node:fs";

const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

export function renderCard(c) {
  let h = `<article class="uc-c" data-uc-id="${c.uc}" data-ind="${esc(c.ind)}" data-topics="${(c.topics || []).join(" ")}"`;
  if (c.domain) h += ` data-uc-domain="${esc(c.domain)}"`;
  if (c.langs !== "all") h += ` data-show-lang="ko"`;
  h += `><div class="uc-tag">${esc(c.tag)}</div>`;
  if (c.summary) h += `<div class="uc-c-n">${esc(c.summary)}</div>`;
  h += `<h3 class="uc-c-t">${esc(c.title)}</h3>`;
  if (c.challenge || c.approach) {
    h += `<dl class="uc-c-how">`;
    if (c.challenge) h += `<dt>과제</dt><dd>${esc(c.challenge)}</dd>`;
    if (c.approach) h += `<dt>구성</dt><dd>${esc(c.approach)}</dd>`;
    h += `</dl>`;
  }
  if (c.results && c.results.length) h += `<ul class="uc-c-r">${c.results.map((r) => (typeof r === "string" ? `<li>${esc(r)}</li>` : `<li${r.langs === "ko" ? ' data-show-lang="ko"' : ""}>${esc(r.text)}</li>`)).join("")}</ul>`;
  if (c.replaced && c.replaced.text) h += `<p class="uc-c-vs" data-show-lang="ko"><b>${esc(c.replaced.label || "대체")}</b>${esc(c.replaced.text)}</p>`;
  if (c.key) h += `<p class="uc-key">${esc(c.key)}</p>`;
  return h + `</article>`;
}

export function renderCards(cards) {
  return cards.map(renderCard).join("\n");
}

/** usecase HTML의 `<!-- UC_CARDS -->` 자리에 카드를 넣는다. 자리가 없으면 그대로 둔다. */
export function injectCards(html, cardsPath) {
  if (!html.includes("<!-- UC_CARDS -->")) return html;
  const cards = JSON.parse(readFileSync(cardsPath, "utf8"));
  return html.replace("<!-- UC_CARDS -->", renderCards(cards));
}
