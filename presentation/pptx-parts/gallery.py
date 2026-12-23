"""구현된 파츠·템플릿을 실제 모양 그대로 모은 그림 카탈로그 → gallery/*.jpg (파츠를 추가·수정하면 다시 돌린다).

    python gallery.py [테마 이름]      (PowerPoint 가 있는 Windows 에서. 기본 테마: 파랑)
"""
import json, math, os, subprocess, sys, tempfile
from PIL import Image, ImageChops, ImageDraw, ImageFont
HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, HERE)
from ispark_pptx import Deck, PARTS, TEMPLATES, draw, draw_template
from ispark_pptx.templates2 import DIVIDER_SAMPLE

theme = sys.argv[1] if len(sys.argv) > 1 else '파랑'
OUT = os.path.join(HERE, 'gallery'); os.makedirs(OUT, exist_ok=True)
load = lambda f: json.load(open(os.path.join(HERE, f), encoding='utf8'))
cat = [e for e in load('catalog.src.json')['parts'] + load('parts-extra.json') if e['id'] in PARTS]
D = Deck(theme=theme); cells = []
for e in cat:
    S = D.slide(); d = dict(e['sample']); half = e['fitsHalf'] and e['slot'] != 'closing'; w = 6.0 if half else 12.13
    h = .8 if e['slot'] == 'closing' else max(1.3, min(5.2, e['height'] / 1040 * 12.13))
    if e['slot'] == 'closing':
        d.setdefault('num', '3')
    draw(S, d, .6, .5, w, h)
    cells.append((('결론 띠' if e['slot'] == 'closing' else e['shape']), e['id'], e['name'], e['slots']))
sm = load('templates.src.json')['samples']; KO = {'cover': '표지', 'toc': '목차', 'divider': '간지', 'closing': '마무리'}
for tid in sorted(TEMPLATES, key=lambda t: list(KO).index(TEMPLATES[t].kind)):
    k = TEMPLATES[tid].kind
    data = {'cover': sm['cover'], 'closing': sm['closing'], 'divider': DIVIDER_SAMPLE}.get(k) or (sm['tocArrow'] if tid in ('toc-arrow-v2', 'toc-arrow', 'toc-icon-right') else sm['toc'])
    draw_template(D, tid, data); cells.append(('템플릿 ' + KO[k], tid, '', ''))
tmp = tempfile.mkdtemp(); f = os.path.join(tmp, 'g.pptx'); D.save(f)
subprocess.run(['powershell', '-NoProfile', '-ExecutionPolicy', 'Bypass', '-File', os.path.join(HERE, 'render.ps1'), f, tmp], check=True)
png = sorted((p for p in os.listdir(tmp) if p.lower().endswith('.png')), key=lambda p: int(''.join(c for c in p if c.isdigit())))
assert len(png) == len(cells), (len(png), len(cells))
b, r = (ImageFont.truetype(rf'C:\Windows\Fonts\{n}.ttf', s) for n, s in (('malgunbd', 21), ('malgun', 16)))
groups = {}
for c, p in zip(cells, png):
    groups.setdefault(c[0], []).append((c, os.path.join(tmp, p)))
for old in os.listdir(OUT):
    if old.endswith('.jpg'):
        os.remove(os.path.join(OUT, old))


def trim(path, g):
    a = Image.open(path).convert('RGB')
    if g.startswith('템플릿'):
        return a
    x0, y0, x1, y1 = ImageChops.difference(a, Image.new('RGB', a.size, 'white')).convert('L').point(lambda v: 255 if v > 6 else 0).getbbox()
    return a.crop((max(0, x0 - 12), max(0, y0 - 12), min(a.width, x1 + 12), min(a.height, y1 + 12)))


n = 0; index = []
for g, items in groups.items():
    per = 12 if g.startswith('템플릿') else 8
    for pg in range(math.ceil(len(items) / per)):
        chunk = items[pg * per:(pg + 1) * per]; W, H, C = 780, (90 if g == '결론 띠' else 400), 2
        if g.startswith('템플릿'):
            W, H, C = 510, 287, 3
        if not g.startswith('템플릿'):       # 칸 높이는 이 그림에서 가장 큰 파츠에 맞춘다
            H = max(min(H, round(t.height * min(1, W / t.width))) for t in (trim(p, g) for _, p in chunk)) + 4
        im = Image.new('RGB', (C * (W + 20) + 20, math.ceil(len(chunk) / C) * (H + 60) + 20), '#eef1f5'); dr = ImageDraw.Draw(im)
        for i, ((_, pid, name, slots), path) in enumerate(chunk):
            a = trim(path, g); a.thumbnail((W, H), Image.LANCZOS)
            cx, cy = 20 + i % C * (W + 20), 20 + i // C * (H + 60)
            dr.text((cx, cy), pid, '#123a7a', b); dr.text((cx + b.getlength(pid) + 12, cy + 5), f'{name}  {slots}'[:58], '#5b6675', r)
            dr.rectangle((cx, cy + 34, cx + W, cy + 34 + H), 'white'); im.paste(a, (cx + (W - a.width) // 2, cy + 34 + (H - a.height) // 2))
        n += 1; fn = f'{n:02d}_{g.replace("·", "-").replace(" ", "_")}{"" if len(items) <= per else f"_{pg + 1}"}.jpg'
        im.save(os.path.join(OUT, fn), quality=84, optimize=True); index.append((fn, [c[1] for c, _ in chunk]))
for fn, ids in index:
    print(fn, ' '.join(ids))
