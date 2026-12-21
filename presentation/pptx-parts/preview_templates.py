"""구현된 템플릿을 계열별(표지·목차·마무리)로 샘플 데이터로 그린 확인용 장표.
    python preview_templates.py [테마] [출력.pptx]"""
import json, os, sys
HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, HERE)
from ispark_pptx import Deck, TEMPLATES, draw_template
from ispark_pptx.templates2 import DIVIDER_SAMPLE
theme = sys.argv[1] if len(sys.argv) > 1 else "주황/차콜"
only = sys.argv[3].split(",") if len(sys.argv) > 3 else None
out = sys.argv[2] if len(sys.argv) > 2 else os.path.join(HERE, 'preview_templates.pptx')
src = json.load(open(os.path.join(HERE, 'templates.src.json'), encoding='utf8'))
sm = src['samples']
D = Deck(theme=theme)
order = sorted(TEMPLATES, key=lambda t: (TEMPLATES[t].family, ['cover', 'toc', 'divider', 'closing'].index(TEMPLATES[t].kind)))
for tid in [t for t in order if not only or t in only]:
    fn = TEMPLATES[tid]
    data = {'cover': sm['cover'], 'closing': sm['closing'], 'divider': DIVIDER_SAMPLE}.get(fn.kind) or (sm['tocArrow'] if tid in ('toc-arrow-v2', 'toc-arrow', 'toc-icon-right') else sm['toc'])
    draw_template(D, tid, data, notes=f'{tid} · 계열 {fn.family}')
D.save(out)
print('saved', out, len(order))
