#!/usr/bin/env python3
"""로컬 사례 원장(achive/cases/cases.yaml)의 덱 카드를 공개용 src/usecases/cards.json으로 내보낸다.

- 원장은 git 밖(실명 · 계약 금액 포함). 이 스크립트는 익명 카드 필드만 내보낸다.
- 카드: 원장 각 고객의 `deck[]` 항목 = { uc, anon, card: {...} }
    title(필수) · summary(한 줄 요약, 선택) · challenge · approach(과제 · 구성, 선택) ·
    results[](문자열 또는 {text, langs: ko}) · replaced{label,text} · key · topics[] · domain · langs(기본 ko) · ind(없으면 고객 ind)
- title이 없으면 그 카드는 건너뛰고 경고한다. 필드가 없으면 카드에서 그 줄이 빠진다.
- 고객 실명 · 별칭 · 계약 금액이 카드 문구에 있으면 실패한다(exit 1).

사용: python3 scripts/export-cases.py [--check]   (--check: 쓰지 않고 검사만)
build.mjs가 원장이 있을 때 자동 실행한다.
"""
import json
import os
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
LEDGER = Path(os.environ.get("KONG_CASES_LEDGER") or ROOT / "achive/cases/cases.yaml")  # 테스트용 재지정
OUT = Path(os.environ.get("KONG_CARDS_OUT") or ROOT / "src/usecases/cards.json")
IND = {"fin", "tel", "mfg", "pub", "plat", "retail", "logi", "health", "psvc"}
DOMAIN = {"ai", "api", "mesh", "event"}
FIELDS = ("title", "summary", "challenge", "approach", "results", "replaced", "key", "topics", "domain", "langs", "ind")


def main():
    try:
        import yaml
    except ImportError:
        print("export-cases: PyYAML이 없어 건너뜀(pip install pyyaml)", file=sys.stderr)
        return 2
    if not LEDGER.exists():
        print("export-cases: 원장이 없어 건너뜀", file=sys.stderr)
        return 2
    cases = yaml.safe_load(LEDGER.read_text(encoding="utf-8"))["cases"]
    err, warn, cards, seen = [], [], [], set()
    for c in cases:
        for d in c.get("deck") or []:
            uc = d.get("uc")
            card = d.get("card") or {}
            if not uc or not re.fullmatch(r"uc-\d{3}", uc):
                err.append(f"{c.get('id')}: uc 형식 오류 {uc!r}")
                continue
            if uc in seen:
                err.append(f"{uc}: 중복")
                continue
            seen.add(uc)
            unknown = set(card) - set(FIELDS)
            if unknown:
                err.append(f"{uc}: 알 수 없는 card 필드 {sorted(unknown)}")
            if not (card.get("title") or "").strip():
                warn.append(f"{uc}: title 없음 — 카드 제외 ({c.get('id')})")
                continue
            if not (d.get("anon") or "").strip():
                err.append(f"{uc}: anon(익명 업종 표기) 없음")
                continue
            ind = card.get("ind") or c.get("ind")
            if not ind or any(x not in IND for x in str(ind).split()):
                err.append(f"{uc}: ind={ind!r}")
            topics = card.get("topics") or []
            if any(not re.fullmatch(r"t\d+", t) for t in topics):
                err.append(f"{uc}: topics={topics!r}")
            dom = card.get("domain")
            if dom and dom not in DOMAIN:
                err.append(f"{uc}: domain={dom!r}")
            langs = card.get("langs") or "ko"
            if langs not in ("ko", "all"):
                err.append(f"{uc}: langs={langs!r}(ko|all)")
            rep = card.get("replaced")
            out = {"uc": uc, "tag": d["anon"].strip(), "ind": ind, "topics": topics}
            if dom:
                out["domain"] = dom
            out["langs"] = langs
            out["title"] = card["title"].strip()
            for k in ("summary", "challenge", "approach"):
                if (card.get(k) or "").strip():
                    out[k] = card[k].strip()
            res = []
            for r in card.get("results") or []:
                if isinstance(r, dict):
                    if (r.get("text") or "").strip():
                        res.append({"text": r["text"].strip(), "langs": "ko"} if r.get("langs") == "ko" else r["text"].strip())
                elif str(r).strip():
                    res.append(str(r).strip())
            out["results"] = res
            if rep and (rep.get("text") or "").strip():
                out["replaced"] = {"label": (rep.get("label") or "대체").strip(), "text": rep["text"].strip()}
            if (card.get("key") or "").strip():
                out["key"] = card["key"].strip()
            cards.append(out)

    # 유출 검사: 모든 고객의 실명 · 별칭 · 계약 금액이 어떤 카드 문구에도 없어야 한다(check.py와 같은 규칙)
    def text(o):
        parts = [o["tag"], o["title"], o.get("summary", ""), o.get("challenge", ""), o.get("approach", ""), o.get("key", "")]
        parts += [r if isinstance(r, str) else r["text"] for r in o["results"]] + ([o["replaced"]["text"]] if "replaced" in o else [])
        return " ".join(parts)
    texts = {o["uc"]: text(o) for o in cards}
    for c in cases:
        names = [c.get("customer")] + (c.get("aliases") or [])
        money = set()
        for e in c.get("events") or []:
            money |= set(re.findall(r"\$[\d][\d,.]*[KMB]?", e.get("deal_confidential") or ""))
        for uc, t in texts.items():
            for nm in filter(None, names):
                if len(nm) >= 3 and re.search(r"(?<![\w])" + re.escape(nm) + r"(?![\w])", t, re.I):
                    err.append(f"{uc}: 고객 실명 노출 '{nm}'")
            for m in money:
                if len(m) > 3 and m in t:
                    err.append(f"{uc}: 계약 금액 노출 '{m}'")

    cards.sort(key=lambda o: int(o["uc"][3:]))
    for w in warn:
        print("WARN", w, file=sys.stderr)
    if err:
        for e in err:
            print("ERR", e, file=sys.stderr)
        print(f"export-cases: 실패({len(err)}건) — cards.json을 쓰지 않음", file=sys.stderr)
        return 1
    body = json.dumps(cards, ensure_ascii=False, indent=1) + "\n"
    if "--check" in sys.argv:
        same = OUT.exists() and OUT.read_text(encoding="utf-8") == body
        print(f"export-cases: OK {len(cards)}장 · cards.json {'최신' if same else '갱신 필요'}")
        return 0
    OUT.parent.mkdir(parents=True, exist_ok=True)
    changed = not OUT.exists() or OUT.read_text(encoding="utf-8") != body
    if changed:
        OUT.write_text(body, encoding="utf-8")
    print(f"export-cases: {len(cards)}장 → {OUT}{' (갱신)' if changed else ' (변경 없음)'}")
    return 0


if __name__ == "__main__":
    sys.exit(main())
