"""catalog.src.json(ispark 카탈로그) + 구현 여부 + signals.json → catalog.json, PARTS.md
    node export_catalog.mjs && python build_catalog.py"""
import json, os, sys
HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, HERE)
from ispark_pptx import PARTS
src = json.load(open(os.path.join(HERE, 'catalog.src.json'), encoding='utf8'))
sig = json.load(open(os.path.join(HERE, 'signals.json'), encoding='utf8'))
parts = []
extra = json.load(open(os.path.join(HERE, 'parts-extra.json'), encoding='utf8'))
for e in src['parts'] + extra:
    e = dict(e); e['pptx'] = e['id'] in PARTS; e['signals'] = e.get('signals') or sig.get(e['id'], [])
    e['pptxOnly'] = e in extra or e['id'] in {x['id'] for x in extra}
    parts.append(e)
json.dump({'themes': [t['name'] for t in src['themes']], 'parts': parts}, open(os.path.join(HERE, 'catalog.json'), 'w', encoding='utf8'), ensure_ascii=False, indent=1)
L = ['# PPTX 파츠 목록 (자동 생성 — build_catalog.py)', '', '데이터 형식은 catalog.json 의 sample 과 같다. ✅ = PowerPoint 함수 있음 (`draw()` 로 호출), ⬜ = 아직 없음 (같은 모양의 ✅ 파츠로 대체하거나 새로 등록). 🆕 = PPTX 전용(Storybook 에 없음).', '',
     '- 글자 최저선: 본문 10pt · 표 10pt · 캡션/출처 9pt. 글이 넘치면 글자를 줄이지 말고 h 를 키우거나 다른 파츠로.',
     '- 결론(③) 파츠 모양 무리 — 진한 바탕: takeaway-band · closing-effects · closing-next · closing-standard / 메인 색: closing-arrow · closing-split · closing-formula · closing-number / 밝은 바탕: closing-soft · closing-check · closing-quote · closing-stats · closing-keywords. **같은 무리를 연달아 두 장 쓰지 않는다.**', '']
for slot, title in (('body', '본문 (① ② 블록)'), ('closing', '하단 결론 (③ 블록)')):
    L += [f'## {title}', '', '| | id | 이름 | 반쪽 | 칸 | 이런 레이아웃이면 |', '|---|---|---|---|---|---|']
    for e in parts:
        if e['slot'] == slot:
            L.append(f"| {'✅' if e['pptx'] else '⬜'}{'🆕' if e['pptxOnly'] else ''} | `{e['id']}` | {e['name']} | {'O' if e['fitsHalf'] else ''} | {e['slots']} | {' / '.join(e['signals']) or e['purpose']} |")
    L.append('')
open(os.path.join(HERE, 'PARTS.md'), 'w', encoding='utf8').write('\n'.join(L))
print('catalog.json', sum(p['pptx'] for p in parts), '/', len(parts), 'implemented')
for p in parts:   # 두 벌(Vue·PPTX) 맞춤 점검
    if p['pptx'] and not sig.get(p['id']) and not p.get('signals'):
        print(f"⚠ signals.json 에 「언제 쓰는지」 없음: {p['id']}")
for k in sorted(set(sig) - {p['id'] for p in parts}):
    print(f"⚠ signals.json 에만 있고 카탈로그에 없는 id: {k}")
for k in sorted(set(PARTS) - {p['id'] for p in parts}):
    print(f"⚠ PPTX 에만 있고 카탈로그(Vue·parts-extra)에 없는 파츠: {k}")

# ── 템플릿 (표지·목차·간지·마무리) ──
from ispark_pptx import TEMPLATES
from ispark_pptx.templates2 import DIVIDER_SAMPLE
tsrc = json.load(open(os.path.join(HERE, 'templates.src.json'), encoding='utf8'))
tsig = json.load(open(os.path.join(HERE, 'template-signals.json'), encoding='utf8'))
fam_of = {tid: fn.family for tid, fn in TEMPLATES.items()}
KO = dict(cover='표지', toc='목차', divider='간지', closing='마무리')
tl = []
for t in tsrc['templates'] + tsig.get('extra', []):
    t = dict(t); t['pptx'] = t['id'] in TEMPLATES; t['family'] = fam_of.get(t['id']); t['items'] = tsig.get('items', {}).get(t['id'])
    tl.append(t)
samples = dict(tsrc['samples'], divider=DIVIDER_SAMPLE)
json.dump({'families': tsig['families'], 'rules': tsig['rules'], 'templates': tl, 'samples': samples},
          open(os.path.join(HERE, 'templates.json'), 'w', encoding='utf8'), ensure_ascii=False, indent=1)
L = ['# 표지·목차·간지·마무리 템플릿 (자동 생성 — build_catalog.py)', '',
     '`draw_template(D, id, data, photos=[...])` 로 장 하나를 통째로 그린다. data 는 templates.json 의 samples 와 같은 형식',
     '(cover · toc · tocArrow(toc-arrow-v2 · toc-arrow · toc-icon-right) · divider · closing). photos 를 비우면 기본 사진.', '',
     '## 1. 계열을 먼저 고른다 — 같은 계열의 표지·목차·간지·마무리를 함께 쓴다', '',
     '| 계열 | 표지 | 목차 | 간지 | 마무리 | 분위기 | 사진 | 이런 덱이면 |', '|---|---|---|---|---|---|---|---|']
for fk, f in tsig['families'].items():
    ids = {k: ' '.join(f'`{t}`' for t, fm in fam_of.items() if fm == fk and TEMPLATES[t].kind == k) or '—' for k in KO}
    pair = f" ({f['pairs']})" if f.get('pairs') else ''
    L.append(f"| **{f['name']}** `{fk}` | {ids['cover']} | {ids['toc']} | {ids['divider']} | {ids['closing']} | {f['mood']}{pair} | {f['photos']} | {' / '.join(f['fits'])} |")
L += ['', '## 2. 고르는 규칙', ''] + [f'- {r}' for r in tsig['rules']]
L += ['', '## 3. 전체 목록 (✅ PPTX 있음 · ⬜ Storybook 에만 있음)', '', '| | id | 종류 | 계열 | 항목 | 이름 | 설명 |', '|---|---|---|---|---|---|---|']
for t in tl:
    L.append(f"| {'✅' if t['pptx'] else '⬜'} | `{t['id']}` | {KO[t['kind']]} | {t['family'] or ''} | {tsig.get('items', {}).get(t['id'], '')} | {t['name']} | {t['note']} |")
open(os.path.join(HERE, 'TEMPLATES.md'), 'w', encoding='utf8').write('\n'.join(L) + '\n')
print('templates.json', sum(t['pptx'] for t in tl), '/', len(tl), 'implemented')
