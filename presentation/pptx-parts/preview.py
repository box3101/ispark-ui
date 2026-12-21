"""구현된 PPTX 파츠를 카탈로그 샘플 데이터로 한 장씩 그린 확인용 장표.

    python preview.py [테마 이름] [출력.pptx]      예) python preview.py 주황/차콜 preview.pptx
"""
import json, os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from ispark_pptx import Deck, PARTS, draw, header, sec, P

HERE = os.path.dirname(os.path.abspath(__file__))
theme = sys.argv[1] if len(sys.argv) > 1 else '주황/차콜'
out = sys.argv[2] if len(sys.argv) > 2 else os.path.join(HERE, 'preview.pptx')
cat = json.load(open(os.path.join(HERE, 'catalog.src.json'), encoding='utf8'))['parts'] + json.load(open(os.path.join(HERE, 'parts-extra.json'), encoding='utf8'))
only = sys.argv[3].split(',') if len(sys.argv) > 3 else None
D = Deck(theme=theme)
for e in cat:
    if e['id'] not in PARTS or (only and e['id'] not in only):
        continue
    S = D.slide(notes=f"{e['id']} · {e['purpose']}")
    header(S, f"{e['name']}", f"{e['purpose']}  ·  칸 {e['slots']}  ·  글자 {e['limits']}", kicker=e['id'], path=f"{e['shape']} · {'반쪽 칸 가능' if e['fitsHalf'] else '전체 폭'}")
    data = dict(e['sample'])
    if e['slot'] == 'closing':
        data.setdefault('num', '3')
        sec(S, 0.6, 2.2, 1, '하단 결론 — 전체 폭')
        draw(S, data, 0.6, 2.7, 12.13, 0.8)
        if e['fitsHalf']:
            sec(S, 0.6, 4.0, 2, '반쪽 칸')
            draw(S, data, 0.6, 4.5, 6.0, 1.0)
        continue
    hh = max(1.3, min(4.4, e['height'] / 1040 * 12.13))
    if e['fitsHalf']:
        sec(S, 0.6, 2.05, 1, '반쪽 칸 (왼쪽)')
        draw(S, data, 0.6, 2.5, 6.0, min(hh, 4.3))
        sec(S, 6.9, 2.05, 2, '참고 — 카탈로그 장면')
        S.text(6.9, 2.5, 5.8, 1.5, e['fromDraft'], 11, P.muted, name='참고')
    else:
        sec(S, 0.6, 2.05, 1, '전체 폭')
        draw(S, data, 0.6, 2.5, 12.13, hh)
D.save(out)
print('saved', out, len(D.prs.slides), 'slides /', len(PARTS), 'parts')
