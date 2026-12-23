"""웹에만 있던 본문 파츠의 PowerPoint 짝 2 (2026-12-23). 이걸로 모든 파츠가 두 벌이 된다.
Vue 짝: src/presentation/sections (같은 id). 데이터 형식·샘플은 catalog.json."""
import json
import math
import os

from pptx.enum.shapes import MSO_SHAPE

from .core import E, P, WHITE, mix, photo, set_fill, sub
from .registry import part
from .body2 import _em
from .body4 import _ln

_G = json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'glyphs.json'), encoding='utf8'))


def _w(t, size):
    return _em(t) * size / 72


def _rows(t, size, w):
    """글이 w 인치 칸에서 차지할 어림 줄 수"""
    return max(1, math.ceil(_w(t, size) / w * 1.04))


def _glyph(S, key, cx, cy, d, color):
    """단색 기호(phosphor)를 편집 가능한 도형으로"""
    g = _G[key]; k = d / 256
    S.path([[c[0]] + [(cx - d / 2 + p[0] * k, cy - d / 2 + p[1] * k) for p in c[1:]] for c in g], fill=color, closed=True, name=f'기호 · {key}')


def _arc(cx, cy, r, a0, a1):
    """위쪽(12시)에서 시계 방향 각도 a0→a1 의 원호"""
    n = max(1, math.ceil(abs(a1 - a0) / 90)); st = math.radians((a1 - a0) / n); k = 4 / 3 * math.tan(st / 4) * r
    pt = lambda a: (cx + r * math.sin(a), cy - r * math.cos(a)); out = [('M', pt(math.radians(a0)))]
    for i in range(n):
        a = math.radians(a0) + st * i; b = a + st; p, q = pt(a), pt(b)
        out.append(('C', (p[0] + k * math.cos(a), p[1] + k * math.sin(a)), (q[0] - k * math.cos(b), q[1] - k * math.sin(b)), q))
    return out


def _check(S, cx, cy, d=.24, fill=None):
    S.oval(cx - d / 2, cy - d / 2, d, d, fill or P.POINT, name='확인 원')
    S.path([('M', (cx - d * .22, cy + d * .02)), ('L', (cx - d * .05, cy + d * .18)), ('L', (cx + d * .24, cy - d * .15))], line=WHITE, lw=1.6, name='확인 표시')


def _hot():
    """진한 판 위 강조 글자. 강조색이 메인색과 같은 테마(주황 등)는 묻히므로 흰색"""
    return WHITE if P.pt == P.main else mix(P.pt, WHITE, .35)


def _phase(i, n):
    return mix(P.deep, mix(P.main2, WHITE, .25), i / max(1, n - 1) * .72)


def _band(S, x, y, w, h, n, names):
    """이어지는 화살 띠. 칸마다 (왼쪽, 폭) 을 돌려준다."""
    p = min(.26, h * .5); g = .07; cw = (w - p) / n; out = []
    for i in range(n):
        a = x + i * cw; b = a + cw - g
        pts = [(a, y), (b, y), (b + p, y + h / 2), (b, y + h), (a, y + h)] + ([] if i == 0 else [(a + p, y + h / 2)])
        S.path([('M', pts[0])] + [('L', q) for q in pts[1:]], fill=_phase(i, n), closed=True, name=f'화살 칸 · {names[i]}')
        out.append((a + (p if i else 0), cw - g - (0 if i else 0)))
    for k in range(3):
        S.box(x + .12 + k * .13, y, .06, h, (WHITE, 88 - k * 28), r=0, name='시작 무늬')
    return out


@part('phase-arrows')
def phase_arrows(S, d, x, y, w, h):
    """단계 화살표 3~5: 위 기호 원 → 화살 띠 → 이름·설명. h 2.7 이상 권장."""
    st = d['steps']; n = len(st); q = min(1.0, h * .3); by = y + q + .32; bh = .5
    cols = _band(S, x, by, w, bh, n, [s['title'] for s in st])
    for i, (s, (cx, cw)) in enumerate(zip(st, cols)):
        c = _phase(i, n); m = cx + cw / 2; nm = s['title']; off = .16 if i == 0 else 0
        _ln(S, m, y + q, m, by, c, 1.25, name='잇는 선')
        S.oval(m - q / 2 - .06, y - .06, q + .12, q + .12, WHITE, line=mix(c, WHITE, .4), lw=1.25, name='기호 둘레')
        S.oval(m - q / 2, y, q, q, c, shadow='soft', name=f'기호 원 · {nm}'); _glyph(S, s['glyph'], m, y + q / 2, q * .5, WHITE)
        S.text(cx + off, by, cw - off, bh, s['label'], 12, WHITE, True, 'c', 'm', name=f'단계 · {nm}')
        S.text(cx, by + bh + .16, cw, .34, nm, 15, P.ink, True, 'c', 'm', name=f'이름 · {nm}')
        S.text(cx + .15, by + bh + .54, cw - .3, max(.3, y + h - by - bh - .54), s['body'], 12, P.muted, align='c', name=f'설명 · {nm}', lsp=1.2)


@part('phase-band')
def phase_band(S, d, x, y, w, h):
    """단계 화살표 띠 3~6: 한 줄 진행 표시. h 0.5~0.7."""
    st = d['steps']; n = len(st); bh = min(h, .66); by = y + (h - bh) / 2
    for i, (s, (cx, cw)) in enumerate(zip(st, _band(S, x, by, w, bh, n, [s['title'] for s in st]))):
        off = .5 if i == 0 else .08
        S.text(cx + off, by, cw - off, bh, [[(s['label'] + '  ', {'size': 10.5, 'color': mix(WHITE, P.main, .25)}), (s['title'], {'size': 13.5})]], 13.5, WHITE, True, 'c', 'm', name=f'단계 · {s["title"]}')


@part('ribbon-vertical')
def ribbon_vertical(S, d, x, y, w, h):
    """세로 리본 3~6: 가운데 띠 위 아이콘 원, 오른쪽 이름 알약. 첫 단계는 강조색. h 는 단계당 0.75 이상."""
    st = d['steps']; n = len(st); q = min(.74, h / n * .82); sp = (h - q - .12) / max(1, n - 1); tw = max(_w(s['title'], 13) for s in st) + .5
    bw = max(_w(s.get('body') or '', 11) for s in st); cx = x + (w - (q + .35 + max(tw, bw))) / 2 + q / 2; rw = .26
    for i in range(n - 1):
        a = y + q / 2 + i * sp; c = P.pt if i == 0 else mix(P.main2, P.main, i / n)
        S.box(cx - rw / 2, a, rw, sp, ('grad', 90, [(0, c), (100, mix(P.main2, P.main, (i + 1) / n))]), r=0, name='리본')
        m = a + sp / 2
        for o in (-.05, .03):
            S.path([('M', (cx - .06, m + o)), ('L', (cx, m + o + .05)), ('L', (cx + .06, m + o))], line=WHITE, lw=1.5, name='내려가는 표시')
    e = y + q / 2 + (n - 1) * sp + q / 2
    S.path([('M', (cx - .13, e - .06)), ('L', (cx + .13, e - .06)), ('L', (cx, e + .1))], fill=P.deep, closed=True, name='리본 끝')
    for i, s in enumerate(st):
        cy = y + q / 2 + i * sp; hot = i == 0; nm = s['title']; ph = .38
        S.icon(s['icon'], cx, cy, q)
        S.oval(cx - q / 2 - .16, cy - q / 2 - .02, .32, .32, mix(P.pt if hot else P.main, WHITE, .84), line=WHITE, lw=1.25, name='번호 바탕')
        S.text(cx - q / 2 - .16, cy - q / 2 - .02, .32, .32, f'{i + 1:02d}', 10, P.pt if hot else P.main, True, 'c', 'm', name=f'번호 {i + 1}')
        ty = cy - ph / 2 - (.14 if s.get('body') else 0)
        S.label(cx + q / 2 + .3, ty, _w(nm, 13) + .5, ph, nm, fill=mix(P.pt if hot else P.main, WHITE, .93), color=P.pt if hot else P.main, size=13, line=mix(P.pt if hot else P.main, WHITE, .75), shadow='soft', name=f'이름 · {nm}')
        if s.get('body'):
            S.text(cx + q / 2 + .42, ty + ph + .03, max(1, x + w - cx - q / 2 - .42), .26, s['body'], 11, P.muted, anchor='m', name=f'설명 · {nm}')


@part('loop-band')
def loop_band(S, d, x, y, w, h):
    """순환 띠 6~8(짝수): 위 절반은 왼→오, 아래 절반은 오→왼으로 한 바퀴. 항목은 띠 바깥. h 4.0 이상 권장."""
    st = d['steps']; n = len(st); k = n // 2; items = max(len(s.get('items') or []) for s in st); grp = any(s.get('group') for s in st)
    out = (.3 if grp else 0) + .235 * items + (.1 if items or grp else 0); by = y + out; bh = h - 2 * out; t = min(.56, bh * .26)
    S.box(x, by, w, bh, ('grad', 0, [(0, P.deep), (45, P.main), (100, mix(P.main, P.main2, .5))]), line=mix(P.main, WHITE, .75), lw=3, r=bh / 2, shadow='card', name='순환 띠')
    S.box(x + t, by + t, w - 2 * t, bh - 2 * t, ('grad', 90, [(0, WHITE), (100, mix(P.main2, WHITE, .86))]), r=bh / 2 - t, name='가운데 칸')
    c = d['center']; q = min(.8, (bh - 2 * t) * .72); tw = max(_w(c['title'], 17), _w(c.get('body') or '', 12)) + .1; sx = x + (w - q - .2 - tw) / 2; cy = by + bh / 2
    S.icon(c['icon'], sx + q / 2, cy, q)
    S.text(sx + q + .2, cy - .4, tw + .3, .8, [[(c['title'], {'bold': True, 'size': 17})]] + ([[(c['body'], {'color': P.muted})]] if c.get('body') else []), 12, P.ink, anchor='m', name='가운데 글', lsp=1.2)
    inx = x + bh / 2 + .05; cw = (w - bh - .1) / k
    for i, s in enumerate(st):
        up = i < k; j = i if up else n - 1 - i; px = inx + j * cw; ty = by if up else by + bh - t; nm = s['title']
        S.num(px, ty + t / 2 - .14, i + 1, .28, fill=WHITE, color=P.main, size=10.5)
        S.text(px + .36, ty, cw - .38, t, nm, 13, WHITE, True, anchor='m', name=f'단계 · {nm}')
        gy = by - out if up else by + bh + .1
        if s.get('group'):
            S.text(px + .06, gy, cw - .1, .28, s['group'], 12.5, P.main, True, anchor='m', name=f'묶음 · {s["group"]}')
        for m, it in enumerate(s.get('items') or []):
            iy = gy + (.3 if grp else 0) + m * .235
            S.oval(px + .08, iy + .09, .055, .055, P.main2, name='점'); S.text(px + .2, iy, cw - .22, .235, it, 11, P.muted, anchor='m', name=f'항목 · {it}')


@part('hub-base')
def hub_base(S, d, x, y, w, h):
    """기반 띠 + 가운데 원: 여러 영역이 하나의 기반을 쓴다. h 0.9~1.3."""
    q = min(h, 1.25); bh = q * .64; cx, cy = x + w / 2, y + h / 2; c = d['chips']; n = len(c); L = (n + 1) // 2
    S.box(x, cy - bh / 2, w, bh, ('grad', 0, [(0, P.deep), (55, P.main), (100, mix(P.main, P.main2, .5))]), r=.14, shadow='card', name='기반 띠')
    ph = min(.46, bh - .2); g = .14
    for side in (0, 1):
        part_ = c[:L] if side == 0 else c[L:]; ws = [_w(t['title'], 12.5) + ph + .28 for t in part_]; tot = sum(ws) + g * (len(part_) - 1)
        area = w / 2 - q / 2 - .3; px = (x + .15 + (area - tot) / 2) if side == 0 else cx + q / 2 + .15 + (area - tot) / 2
        for t, pw in zip(part_, ws):
            S.box(px, cy - ph / 2, pw, ph, (WHITE, 16), line=mix(P.main, WHITE, .45), r=ph / 2, name=f'칩 · {t["title"]}')
            S.icon(t['icon'], px + ph / 2 + .02, cy, ph - .1, shadow=None); S.text(px + ph + .06, cy - ph / 2, pw - ph, ph, t['title'], 12.5, WHITE, True, anchor='m', name=t['title']); px += pw + g
    S.oval(cx - q / 2, cy - q / 2, q, q, ('grad', 90, [(0, WHITE), (100, mix(P.main2, WHITE, .75))]), line=mix(P.main2, WHITE, .35), lw=3, shadow='card', name='가운데 원')
    S.text(cx - q / 2, cy - q / 2, q, q, d['title'], 15, P.main, True, 'c', 'm', name='가운데 이름')


@part('branch-columns')
def branch_columns(S, d, x, y, w, h):
    """분기형 항목도: 주제 하나에서 영역 3~5로 갈라지고 영역마다 항목 2~4. h 3.0 이상 권장."""
    gs = d['groups']; n = len(gs); g = .2; cw = (w - g * (n - 1)) / n; ic = any(t.get('icon') for t in gs); hh = .42
    S.text(x, y, w, hh, d['heading'], 19, P.ink, True, 'c', 'm', name='주제'); ly = y + hh + .16; cy = ly + (.5 if ic else .2); c = mix(P.main, WHITE, .5)
    _ln(S, x + w / 2, y + hh, x + w / 2, ly, c, 1.5, name='주제 선'); _ln(S, x + cw / 2, ly, x + w - cw / 2, ly, c, 1.5, name='가로 선')
    k = max(len(t['items']) for t in gs); top = .74 if ic else .5; ih = min(.5, (y + h - cy - top - .1) / k); ch = top + ih * k + .1
    for i, t in enumerate(gs):
        px = x + i * (cw + g); nm = t['title']
        _ln(S, px + cw / 2, ly, px + cw / 2, cy - (.26 if ic else 0), c, 1.5, name='영역 선')
        S.box(px, cy, cw, ch, mix(P.main, WHITE, .93), line=P.line, r=.14, shadow='card', name=f'영역 칸 · {nm}')
        S.box(px, cy, cw, top, ('grad', 90, [(0, P.main), (100, mix(P.main, P.deep, .18))]), shape=MSO_SHAPE.ROUND_2_SAME_RECTANGLE, adj=[.14 / min(cw, top), 0], name=f'영역 머리 · {nm}')
        S.text(px, cy + (.24 if ic else 0), cw, top - (.28 if ic else 0), nm, 15, WHITE, True, 'c', 'm', name=f'영역 · {nm}')
        if t.get('icon'):
            S.icon(t['icon'], px + cw / 2, cy, .54)
        for j, m in enumerate(t['items']):
            iy = cy + top + .05 + j * ih
            if j:
                _ln(S, px + .15, iy, px + cw - .15, iy, P.line, .75, name='구분선')
            S.oval(px + .18, iy + ih / 2 - .03, .06, .06, P.pt, name='점'); S.text(px + .34, iy, cw - .42, ih, m, 12.5, P.ink, anchor='m', name=f'항목 · {m}')


@part('measure-cards')
def measure_cards(S, d, x, y, w, h):
    """주요 시책 카드 3~4: 태그 + 큰 제목 + 설명, 오른쪽 아래 큰 아이콘. h 2.8 이상 권장."""
    cs = d['cards']; n = len(cs); g = .24; cw = (w - g * (n - 1)) / n
    for i, c in enumerate(cs):
        px = x + i * (cw + g); nm = c['title']; q = min(1.15, h * .34)
        S.box(px, y, cw, h, ('grad', 45, [(0, WHITE), (100, mix(P.main2, WHITE, .76))]), line=P.line, r=.16, shadow='card', name=f'시책 칸 · {nm}')
        S.label(px + .28, y + .28, _w(c['tag'], 11) + .34, .3, c['tag'], fill=mix(P.main, WHITE, .86), color=P.main, size=11, name=f'태그 · {c["tag"]}')
        r = _rows(nm, 18, cw - .55); S.text(px + .28, y + .7, cw - .5, .34 * r + .06, nm, 18, P.ink, True, name=f'제목 · {nm}')
        S.text(px + .28, y + .86 + .34 * r, cw - .6, max(.5, h - q - 1.0 - .34 * r), c['body'], 12.5, P.muted, name=f'설명 · {nm}', lsp=1.25)
        S.icon(c['icon'], px + cw - .25 - q / 2, y + h - .2 - q / 2, q, ring=False, ratio=1)


@part('table-dense')
def table_dense(S, d, x, y, w, h):
    """많은 양 표: 행 4~8, 칸 사이가 흰 틈으로 나뉜다. 마지막 합계 행은 강조색. 행 높이 0.36 이상."""
    from pptx.oxml.ns import qn
    rows = [[d.get('corner', '')] + d['head']] + [[r['label']] + r['cells'] for r in d['rows']]; tot = d.get('total')
    if tot:
        rows.append([tot['label']] + tot['cells'])
    n = len(rows); rh = min(.5, h / n); nc = len(rows[0])
    ws = [max(max(_w(str(r[c]), 12) for r in rows) + .3, .95) for c in range(nc)]
    gf = S.table(x, y, w, rows, d.get('cols', ws), rh, rh, style='rowhead', size=12, head_size=12, name='많은 양 표')
    tbl = next(s for s in reversed(list(S.sh)) if s.name == '많은 양 표').table
    for r in range(n):
        for c in range(nc):
            tc = tbl.cell(r, c)._tc.tcPr
            for t in ('a:lnL', 'a:lnR', 'a:lnT', 'a:lnB'):
                e = tc.find(qn(t))
                if e is not None:
                    e.set('w', '38100')
                    for ch in list(e):
                        e.remove(ch)
                    sub(sub(e, 'a:solidFill'), 'a:srgbClr', val=WHITE)
            f = P.pt if tot and r == n - 1 and c == 0 else mix(P.pt, WHITE, .9) if tot and r == n - 1 else WHITE if (r, c) == (0, 0) else mix(P.main, WHITE, .965) if r and c else None
            fc = WHITE if tot and r == n - 1 and c == 0 else P.muted if (r, c) == (0, 0) else None
            if f:
                for ch in list(tc):
                    if ch.tag in (qn('a:solidFill'), qn('a:gradFill'), qn('a:noFill')):
                        tc.remove(ch)
                sub(sub(tc, 'a:solidFill'), 'a:srgbClr', val=f)
            for p in tbl.cell(r, c).text_frame.paragraphs:
                if c == 0 or r == 0:
                    p._p.get_or_add_pPr().set('algn', 'ctr')
                for u in p.runs:
                    if tot and r == n - 1:
                        u.font.bold = True
                    if fc:
                        from pptx.dml.color import RGBColor
                        u.font.color.rgb = RGBColor.from_string(fc)


@part('value-circles')
def value_circles(S, d, x, y, w, h):
    """겹친 가치 원 3~4: 옆으로 이어지며 색이 깊어진다. h 2.8 이상 권장."""
    cs = d['circles']; n = len(cs); top = .5 if d.get('label') else 0; tr = _rows(d['text'], 12.5, w * .8) if d.get('text') else 0; bt = .15 + .26 * tr if tr else 0
    R = min((h - top - bt) / 2, w / (2 + (n - 1) * 1.64)); st = R * 1.64; sx = x + w / 2 - st * (n - 1) / 2; cy = y + top + R
    if d.get('label'):
        lw = _w(d['label'], 12) + .5; S.label(x + w / 2 - lw / 2, y, lw, .34, d['label'], fill=P.main, size=12, shadow='soft', name='이름표')
    cols = [(mix(P.main2, WHITE, .1), mix(P.main, P.main2, .35)), (P.main, mix(P.main, P.deep, .45)), (mix(P.deep, P.main, .22), P.deep), (P.deep, P.deep)]
    for i, c in enumerate(cs):
        cx = sx + i * st; a, b = cols[min(3, round(i * 2 / max(1, n - 1)))]; nm = c['title']
        S.oval(cx - R, cy - R, 2 * R, 2 * R, ('grad', 60, [(0, a, 94), (100, b, 94)]), line=mix(a, WHITE, .4), lw=.75, shadow='soft', name=f'원 · {nm}')
    for i, c in enumerate(cs):
        cx = sx + i * st; nm = c['title']; iw = R * 1.5
        S.text(cx - iw / 2, cy - .5, iw, .42, nm, 18, WHITE, True, 'c', 'm', name=nm); _ln(S, cx - .32, cy, cx + .32, cy, mix(P.main2, WHITE, .5), .75, name='구분선')
        S.text(cx - iw / 2, cy + .08, iw, .5, c['sub'], 12, WHITE, True, 'c', name=f'부제 · {nm}')
    if d.get('text'):
        S.text(x + w * .1, cy + R + .15, w * .8, bt, d['text'], 12.5, P.muted, align='c', name='설명', lsp=1.2)


@part('photo-cards')
def photo_cards(S, d, x, y, w, h):
    """사진 카드 흐름 3~4: 위 사진 + 아래 글, 사이 이어짐 표시. h 2.8 이상 권장."""
    cs = d['cards']; n = len(cs); g = .3; cw = (w - g * (n - 1)) / n; r = max(_rows(c['body'], 12, cw - .4) for c in cs); th = .62 + .24 * r; ph = h - th - .1
    for i, c in enumerate(cs):
        px = x + i * (cw + g); nm = c['title']
        photo(S, c['photo'], px, y, cw, ph, r=.12, name=f'사진 · {nm}')
        S.box(px, y + ph * .55, cw, ph * .45, ('grad', 90, [(0, P.deep, 0), (100, P.deep, 62)]), shape=MSO_SHAPE.ROUND_2_SAME_RECTANGLE, adj=[0, .12 / min(cw, ph * .45)], name='사진 아래 막')
        S.text(px + .16, y + ph - .38, .6, .3, f'{i + 1:02d}', 12, WHITE, True, anchor='m', name=f'번호 {i + 1}')
        S.box(px, y + ph + .1, cw, th, ('grad', 90, [(0, WHITE), (100, mix(P.main2, WHITE, .9 - .12 * i / max(1, n - 1) * 1.2))]), line=mix(P.main, WHITE, .82), r=.12, shadow='card', name=f'글 칸 · {nm}')
        S.text(px + .1, y + ph + .2, cw - .2, .32, nm, 15, P.main, True, 'c', 'm', name=f'제목 · {nm}')
        S.text(px + .18, y + ph + .56, cw - .36, .24 * r + .06, c['body'], 12, P.muted, align='c', name=f'설명 · {nm}', lsp=1.18)
        if i:
            S.oval(px - g / 2 - .18, y + ph / 2 - .18, .36, .36, WHITE, line=P.line, shadow='soft', name='이어짐 원'); S.chev(px - g / 2 - .045, y + ph / 2 - .08, .1, .16, P.main)


@part('coverage-bars')
def coverage_bars(S, d, x, y, w, h):
    """커버리지 막대: 행마다 구성비(%) 를 한 줄 막대로. 행 2~5. h 는 1.3 + 행당 0.7 권장."""
    rows = d['rows']; n = len(rows); pw = w - .6; px = x + .3; hd = .46 + (.3 if d.get('subtitle') else 0); lg = .34
    S.card(x, y, w, h, name='막대 판', r=.16); S.text(px, y + .18, pw, .36, d['title'], 17, P.ink, True, anchor='m', name='제목')
    if d.get('subtitle'):
        S.text(px, y + .54, pw, .26, d['subtitle'], 11.5, P.muted, anchor='m', name='부제')
    cols = [P.deep, P.main, mix(P.muted, WHITE, .2) if P.pt == P.main else P.pt, mix(P.main2, WHITE, .2)]; ry = y + hd + .24; rh = (h - hd - lg - .4) / n; bh = min(.4, rh - .38)
    for i, r in enumerate(rows):
        yy = ry + i * rh
        S.text(px, yy, pw, .28, [[(r['label'], {'bold': True})] + ([('  (' + r['code'] + ')', {'size': 11, 'color': P.muted})] if r.get('code') else [])], 13, P.ink, anchor='m', name=f'행 · {r["label"]}')
        bw = pw - .5; bx = px; tot = sum(r['parts']); by = yy + .32
        S.box(px, by, bw, bh, WHITE, line=P.line, r=bh / 2, shadow='soft', name='막대 바탕')
        bx = px + .05; iw = bw - .1; ih = bh - .1; m = len(r['parts'])
        for j, p in enumerate(r['parts']):
            sw = iw * p / tot; k = dict(shape=MSO_SHAPE.ROUND_2_SAME_RECTANGLE, adj=[0, 0])
            if m == 1:
                k = dict(r=ih / 2)
            if m > 1 and j in (0, m - 1):       # 양 끝만 둥글게
                R = min(ih / 2, sw); a, b, t, u = bx, bx + sw, by + .05, by + .05 + ih; q = R * .4477
                pts = [('M', (b, t)), ('L', (a + R, t)), ('C', (a + q, t), (a, t + q * ih / 2 / R), (a, t + ih / 2)), ('C', (a, u - q * ih / 2 / R), (a + q, u), (a + R, u)), ('L', (b, u))]
                if j:
                    pts = [(c[0],) + tuple((a + b - z[0], z[1]) for z in c[1:]) for c in pts]
                S.path(pts, fill=cols[j % 4], closed=True, name=f'{d["legend"][j]} {p}%')
            else:
                S.box(bx, by + .05, sw, ih, cols[j % 4], r=ih / 2 if m == 1 else 0, name=f'{d["legend"][j]} {p}%')
            S.text(bx + sw / 2 - .35, by, .7, bh, f'{p}%', 11.5 if sw > .45 else 10, WHITE, True, 'c', 'm', name=f'값 {p}%'); bx += sw
        _check(S, px + pw - .2, by + bh / 2, .3, P.HERO)
    lx = px; ly = y + h - lg - .1
    for j, t in enumerate(d['legend']):
        S.box(lx, ly + .08, .26, .14, cols[j % 4], r=.07, name='범례 색'); S.text(lx + .34, ly, _w(t, 11.5) + .2, .3, t, 11.5, P.ink, True, anchor='m', name=f'범례 · {t}'); lx += _w(t, 11.5) + .7


@part('insight-panel')
def insight_panel(S, d, x, y, w, h):
    """분석 패널: 진한 판 안 왼쪽 추이 그래프(PowerPoint 차트) + 오른쪽 해석 2~4. h 3.0 이상 권장."""
    from pptx.chart.data import CategoryChartData
    from pptx.dml.color import RGBColor
    from pptx.enum.chart import XL_CHART_TYPE, XL_LEGEND_POSITION, XL_MARKER_STYLE
    from pptx.enum.dml import MSO_LINE_DASH_STYLE
    from pptx.util import Pt
    rgb = RGBColor.from_string; lt = mix(P.main2, WHITE, .35)
    S.box(x, y, w, h, ('grad', 60, [(0, P.deep), (100, mix(P.deep, P.main, .35))]), r=.18, shadow='card', name='분석 판')
    S.icon(d['icon'], x + .6, y + .5, .66); S.text(x + 1.05, y + .17, w - 1.3, .66, d['title'], 17, WHITE, True, anchor='m', name='제목')
    gw = w * .5; gy = y + .95; gh = h - 1.15; S.box(x + .25, gy, gw, gh, (WHITE, 8), line=mix(P.deep, WHITE, .3), r=.1, name='그래프 바탕')
    cd = CategoryChartData(); cd.categories = d['labels']; cd.add_series('실적 추이', d['actual'])
    if d.get('plan'):
        cd.add_series('목표 추이', d['plan'])
    gf = S.sh.add_chart(XL_CHART_TYPE.LINE_MARKERS, E(x + .3), E(gy + .05), E(gw - .1), E(gh - .1), cd); gf.name = '추이 그래프'; ch = gf.chart
    ch.font.size = Pt(10); ch.font.color.rgb = rgb(WHITE); ch.font.name = 'Pretendard'; ch.has_title = False
    ch.has_legend = True; ch.legend.position = XL_LEGEND_POSITION.TOP; ch.legend.include_in_layout = False
    for i, s in enumerate(ch.plots[0].series):
        s.smooth = False; s.format.line.color.rgb = rgb(lt if i == 0 else mix(P.deep, WHITE, .7)); s.format.line.width = Pt(2.25 if i == 0 else 1.5)
        if i:
            s.format.line.dash_style = MSO_LINE_DASH_STYLE.DASH; s.marker.style = XL_MARKER_STYLE.NONE
        else:
            s.marker.style = XL_MARKER_STYLE.CIRCLE; s.marker.size = 7; s.marker.format.fill.solid(); s.marker.format.fill.fore_color.rgb = rgb(WHITE); s.marker.format.line.color.rgb = rgb(lt)
    va = ch.value_axis; hi = max(d['actual'] + (d.get('plan') or [])); va.minimum_scale = 0; va.maximum_scale = math.ceil(hi * 1.45 / 10) * 10; va.visible = False
    va.has_major_gridlines = True; va.major_gridlines.format.line.color.rgb = rgb(mix(P.deep, WHITE, .18)); ch.category_axis.format.line.color.rgb = rgb(mix(P.deep, WHITE, .35))
    if d.get('callout'):
        cw = _w(d['callout'], 11) + .4; S.label(x + .25 + gw - cw - .15, gy + .48, cw, .3, d['callout'], fill=P.main, size=11, line=lt, name='그래프 말풍선')
    it = d['items']; ix = x + .25 + gw + .35; iw = x + w - .3 - ix; ih = gh / len(it); hot = _hot()
    for i, t in enumerate(it):
        iy = gy + i * ih; r = _rows(t['body'], 12, iw); tt = .32 + .23 * r; yy = iy + (ih - tt) / 2
        if i:
            _ln(S, ix, iy, ix + iw, iy, mix(P.deep, WHITE, .3), .75, name='구분선')
        S.text(ix, yy, iw, .3, t['title'], 14, hot, True, anchor='m', name=f'항목 · {t["title"]}'); S.text(ix, yy + .32, iw, .23 * r + .06, t['body'], 12, WHITE, name=f'설명 · {t["title"]}', lsp=1.12)


@part('swot')
def swot(S, d, x, y, w, h):
    """SWOT 4분면: 가운데 원 + 큰 글자 네 칸. h 3.0 이상 권장."""
    g = .18; cw = (w - g) / 2; ch = (h - g) / 2; R = min(.82, h * .24)
    for i, c in enumerate(d['cells'][:4]):
        rt = i % 2; px = x + rt * (cw + g); py = y + (i // 2) * (ch + g); col = P.pt if rt else P.main; nm = c['title']
        tint = {0: mix(P.main, WHITE, .87), 1: mix(P.main, WHITE, .97), 2: mix(P.main2, WHITE, .88), 3: mix(P.pt, WHITE, .87)}[i]
        S.box(px, py, cw, ch, ('grad', 0 if i in (1, 3) else 180, [(0, WHITE), (100, tint)]), line=P.line, r=.16, shadow='card', name=f'칸 · {nm}')
        lx = px + cw - .95 if rt else px + .2; tx = px + R + .1 if rt else px + 1.0; tw = cw - 1.1 - R - .1
        tt = .36 + .29 * len(c['items']); ty = py + max(.12, (ch - tt) / 2); al = 'r' if rt else 'l'
        S.text(lx, ty - .08, .75, .75, c['letter'], 40, col, True, 'c', 'm', name=f'글자 {c["letter"]}')
        S.text(tx, ty, tw, .34, nm, 15, P.main, True, al, 'm', name=nm); S.text(tx, ty + .38, tw, .29 * len(c['items']) + .06, c['items'], 12.5, P.ink, align=al, name=f'내용 · {nm}', lsp=1.3)
    cx, cy = x + w / 2, y + h / 2
    S.oval(cx - R - .1, cy - R - .1, 2 * R + .2, 2 * R + .2, WHITE, line=mix(P.main2, WHITE, .65), lw=5, name='가운데 둘레'); S.oval(cx - R, cy - R, 2 * R, 2 * R, P.HERO, shadow='card', name='가운데 원')
    S.text(cx - R, cy - R, 2 * R, 2 * R, d['center'], 15, WHITE, True, 'c', 'm', name='가운데 글')


@part('nested-scope')
def nested_scope(S, d, x, y, w, h):
    """범위 겹원 3: 바닥을 맞춘 겹원 + 왼쪽 설명 2~3. h 3.2 이상 권장."""
    rs = d['rings']; D = min(h, w * .42); cx = x + w - D / 2 - .1; bt = y + (h + D) / 2; k = [1, .7, .4]
    fills = [('grad', 90, [(0, mix(P.main2, WHITE, .94)), (100, mix(P.main2, WHITE, .72))]), ('grad', 90, [(0, mix(P.main, WHITE, .3)), (100, P.main)]), P.HERO]
    for i, r in enumerate(rs[:3]):
        q = D * k[i]; b = bt - .045 * D * i; tp = b - q; c = (P.main, WHITE, WHITE)[i]; nx = (b - .045 * D - D * k[i + 1]) if i < 2 else b
        S.oval(cx - q / 2, tp, q, q, fills[i], line=mix(P.main2, WHITE, .6) if i == 0 else WHITE, lw=1 if i == 0 else 1.75, shadow='card' if i else None, name=f'원 · {r["name"]}')
        sp = nx - tp; my = tp + sp / 2 + (.06 if i < 2 else 0); f = 11 if D > 3 else 10
        S.text(cx - q * .45, my - .37, q * .9, .28, f'{r["label"]} · {r["name"]}', f, P.main if i == 0 else WHITE, True, 'c', 'm', name=f'범위 · {r["name"]}')
        S.text(cx - q * .45, my - .11, q * .9, .42, r['value'], 20 if i < 2 else 18, c if i < 2 else _hot(), True, 'c', 'm', name=f'값 · {r["value"]}')
    ns = d['notes']; n = len(ns); g = .16; nw = w - D - .7; nh = min(1.05, (h - g * (n - 1)) / n); ny = y + (h - nh * n - g * (n - 1)) / 2
    for i, t in enumerate(ns):
        yy = ny + i * (nh + g); S.card(x, yy, nw, nh, name=f'설명 칸 · {t["title"]}', r=.14); S.num(x + .22, yy + nh / 2 - .17, i + 1, .34, fill=P.POINT if i == n - 1 else P.main, size=12)
        S.text(x + .74, yy, nw - .9, nh, [[(t['title'], {'bold': True, 'size': 15, 'color': P.main})], t['body']], 12.5, P.muted, anchor='m', name=f'설명 · {t["title"]}', lsp=1.25)


@part('quadrant')
def quadrant(S, d, x, y, w, h):
    """포지션 매트릭스: 두 축 위 점 3~6(x·y 0~100), 제안 점만 진하게. 오른쪽 설명 0~3. h 3.0 이상 권장."""
    ns = d.get('notes') or []; pw = w * .6 if ns else w; m = .22; X = lambda v: x + m + .2 + (pw - 2 * m - .4) * v / 100; Y = lambda v: y + h - m - .1 - (h - 2 * m - .2) * v / 100
    S.card(x, y, pw, h, name='매트릭스 판', r=.16); S.box(X(50), y, x + pw - X(50), Y(50) - y, ('grad', 0, [(0, WHITE, 0), (100, mix(P.main, WHITE, .75), 80)]), r=.16, name='좋은 쪽 바탕')
    _ln(S, x + m, Y(50), x + pw - m, Y(50), P.line2, 1.25, name='가로 축'); _ln(S, X(50), y + m, X(50), y + h - m, P.line2, 1.25, name='세로 축')
    a, b = d['xAxis']; lo, hi = d['yAxis']
    S.text(x + m, Y(50) + .05, 2, .24, a, 10.5, P.muted, True, anchor='m', name='가로 축 왼쪽'); S.text(x + pw - m - 2, Y(50) + .05, 2, .24, b + ' ▸', 10.5, P.main, True, 'r', 'm', name='가로 축 오른쪽')
    S.text(X(50) + .1, y + m - .06, 2, .24, '▴ ' + hi, 10.5, P.main, True, anchor='m', name='세로 축 위'); S.text(X(50) + .1, y + h - m - .2, 2, .24, lo, 10.5, P.muted, True, anchor='m', name='세로 축 아래')
    for p in d['points']:
        q = .3 * p.get('size', 1); px, py = X(p['x']), Y(p['y']); us = p.get('us'); nm = p['label']; lw = _w(nm, 11.5) + .36
        if us:
            S.oval(px - q * .8, py - q * .8, q * 1.6, q * 1.6, (P.main2, 28), name='점 둘레')
        S.oval(px - q / 2, py - q / 2, q, q, P.HERO if us else ('grad', 60, [(0, 'F4F6F9'), (100, 'C3CAD4')]), line=WHITE, lw=1.5, shadow='soft', name=f'점 · {nm}')
        if us:
            S.label(px - lw / 2, py + q * .8 + .03, lw, .29, nm, fill=P.POINT, size=11.5, name=f'이름 · {nm}')
        else:
            S.text(px - .9, py + q / 2 + .04, 1.8, .25, nm, 11.5, P.ink, True, 'c', 'm', name=f'이름 · {nm}')
    n = len(ns); g = .16; nx = x + pw + .24; nw = w - pw - .24; hs = [.62 + .24 * _rows(t['body'], 12.5, nw - .5) for t in ns]; yy = y + (h - sum(hs) - g * max(0, n - 1)) / 2
    for i, (t, nh) in enumerate(zip(ns, hs)):
        S.box(nx, yy, nw, nh, P.HERO if i == 0 else P.CARD, line=None if i == 0 else P.line, r=.14, shadow='card', name=f'설명 칸 · {t["title"]}')
        S.text(nx + .25, yy, nw - .45, nh, [[(t['title'], {'bold': True, 'size': 14.5, 'color': WHITE if i == 0 else P.main})], t['body']], 12.5, WHITE if i == 0 else P.muted, anchor='m', name=f'설명 · {t["title"]}', lsp=1.18); yy += nh + g


@part('donuts')
def donuts(S, d, x, y, w, h):
    """비율 도넛 2~3 (0~100%). h 2.4 이상 권장."""
    it = d['items']; n = len(it); g = .22; cw = (w - g * (n - 1)) / n; nr = max(_rows(t.get('note') or '', 11.5, cw - .4) if t.get('note') else 0 for t in it); bt = .42 + .23 * nr; q = min(h - bt - .8, cw * .62, 1.9)
    for i, t in enumerate(it):
        px = x + i * (cw + g); cx = px + cw / 2; nm = t['label']; c = (P.main, P.pt, P.main2)[i % 3]; lw = max(8, q * 9); r = q / 2 - lw / 144; ty = y + (h - q - bt - .12) / 2; cy = ty + q / 2
        S.card(px, y, cw, h, name=f'도넛 칸 · {nm}', r=.16); S.path(_arc(cx, cy, r, 0, 359.9), line=mix(P.main2, WHITE, .82), lw=lw, closed=True, name='도넛 바탕')
        v = max(0, min(100, t['value']))
        if v:
            S.path(_arc(cx, cy, r, 0, 3.599 * v), line=c, lw=lw, name=f'도넛 · {nm} {v}%')
        S.text(cx - q / 2, cy - .3, q, .6, [[(str(t['value']), {'size': 25}), ('%', {'size': 13})]], 25, c, True, 'c', 'm', name=f'값 · {nm}')
        S.text(px + .1, ty + q + .12, cw - .2, .32, nm, 14.5, P.ink, True, 'c', 'm', name=f'라벨 · {nm}')
        if t.get('note'):
            S.text(px + .2, ty + q + .46, cw - .4, .23 * nr + .05, t['note'], 11.5, P.muted, align='c', name=f'설명 · {nm}', lsp=1.12)


@part('tier-cards')
def tier_cards(S, d, x, y, w, h):
    """단계형 옵션 카드 2~4: 고른 안만 진하고 크게. h 3.0 이상 권장."""
    ts = d['tiers']; n = len(ts); g = .24; cw = (w - g * (n - 1)) / n; k = max(len(t['features']) for t in ts); fh = min(.36, (h - 2.0) / k)
    for i, t in enumerate(ts):
        on = bool(t.get('pick')); nm = t['name']; px = x + i * (cw + g); ch = h if on else h - .3; py = y if on else y + .15; c = WHITE if on else P.main; a = px + .3; iw = cw - .6
        S.box(px, py, cw, ch, P.HERO if on else P.CARD, line=None if on else P.line, r=.18, shadow='card', name=f'옵션 칸 · {nm}')
        gap = max(0, (ch - (1.72 + fh * k)) / 2 - .08); ty = py + .12 + gap
        S.text(a, ty, iw - .7, .34, nm, 15, c, True, anchor='m', name=nm)
        if on and d.get('pickLabel'):
            lw = _w(d['pickLabel'], 11) + .36; S.label(px + cw - lw - .22, py + .22, lw, .29, d['pickLabel'], fill=P.POINT if P.POINT != P.HERO else WHITE, color=WHITE if P.POINT != P.HERO else P.main, size=11, name='고른 안 배지')
        S.text(a, ty + .38, iw, .6, [[(t['value'], {'size': 32, 'color': c}), (' ' + t['unit'], {'size': 15, 'color': WHITE if on else P.ink})]], 32, c, True, anchor='m', name=f'값 · {nm}')
        S.text(a, ty + 1.02, iw, .28, t['note'], 12, mix(WHITE, P.main, .1) if on else P.muted, anchor='m', name=f'설명 · {nm}'); _ln(S, a, ty + 1.4, a + iw, ty + 1.4, mix(P.main, WHITE, .4) if on else P.line2, .75, name='구분선')
        for j, f in enumerate(t['features']):
            fy = ty + 1.5 + j * fh; _check(S, a + .12, fy + fh / 2, .22, P.POINT if P.POINT != P.HERO else (P.main if not on else mix(P.main, WHITE, .3))); S.text(a + .34, fy, iw - .34, fh, f, 12.5, WHITE if on else P.ink, on, anchor='m', name=f'기능 · {f}')


@part('bar-growth')
def bar_growth(S, d, x, y, w, h):
    """성장 막대 4~7 + 왼쪽 수치 2: 마지막 막대만 진하게, 점선 화살이 오른다. h 2.6 이상 권장."""
    st = d.get('stats') or []; sw = w * .26 if st else 0; g = .16; m = len(st); sh = min(1.35, (h - g * (m - 1)) / m) if m else 0; sy = y + (h - sh * m - g * (m - 1)) / 2 if m else y
    for i, t in enumerate(st):
        yy = sy + i * (sh + g); on = i == 0
        S.box(x, yy, sw, sh, P.HERO if on else P.CARD, line=None if on else P.line, r=.16, shadow='card', name=f'수치 칸 · {t["label"]}')
        S.text(x + .25, yy, sw - .4, sh, [[(t['value'], {'size': 26, 'bold': True, 'color': WHITE if on else P.main})], t['label']], 12, WHITE if on else P.ink, anchor='m', name=f'수치 · {t["label"]}', lsp=1.15)
    v = d['values']; n = len(v); gx = x + sw + (.6 if st else 0); gw = x + w - gx; base = y + h - .36; top = y + .95; cw = gw / n; bw = min(.78, cw * .55); mx = max(v); hs = [max(.32, (base - top) * a / mx) for a in v]
    _ln(S, gx, base, gx + gw, base, P.line2, 1, name='바닥 선')
    for i, (l, a, bh) in enumerate(zip(d['labels'], v, hs)):
        cx = gx + cw * (i + .5); on = i == n - 1
        S.box(cx - bw / 2, base - bh, bw, bh, ('grad', 90, [(0, P.main), (100, P.deep)]) if on else ('grad', 90, [(0, P.main2), (100, mix(P.main2, WHITE, .62))]), shape=MSO_SHAPE.ROUND_2_SAME_RECTANGLE, adj=[.12, 0], name=f'막대 · {l}')
        S.text(cx - .5, base - bh + .04, 1, .28, str(a) + (d.get('unit', '') if on else ''), 13, WHITE if on else P.deep, True, 'c', 'm', name=f'값 · {l}'); S.text(cx - cw / 2, base + .06, cw, .28, l, 11.5, P.muted, align='c', anchor='m', name=f'라벨 · {l}')
    pts = [(gx + cw * (i + .5), base - bh - .24) for i, bh in enumerate(hs)]
    S.smooth(pts, line=P.pt, lw=2, dash='sysDot', tail='triangle', name='성장 화살')
    if d.get('callout'):
        lw = _w(d['callout'], 12.5) + .5; S.label(gx + gw - lw - cw * .3 if n < 4 else pts[-1][0] - lw * .75, y, lw, .36, d['callout'], fill=P.POINT, size=12.5, shadow='soft', name='말풍선')


@part('keyword-compare')
def keyword_compare(S, d, x, y, w, h):
    """키워드 대비 3~5행: 왼쪽 지금 ─ 가운데 바뀌는 핵심어 ─ 오른쪽 개통 후. 행 높이 0.42 이상."""
    rs = d['rows']; n = len(rs); kw = max(1.3, max(_w(r['keyword'], 13) for r in rs) + .5); gp = .26; cw = (w - kw - 2 * gp) / 2; g = .13; sm = .56 if d.get('summary') else 0; hh = .42; rh = min(.72, (h - hh - sm - g * (n - 1)) / n)
    for t, px, f, c in ((d['left'], x, mix(P.muted, WHITE, .8), P.muted), (d['right'], x + w - cw, P.main, WHITE)):
        lw = _w(t, 12) + .5; S.label(px + cw / 2 - lw / 2, y, lw, .31, t, fill=f, color=c, size=12, name=f'머리 · {t}')
    for i, r in enumerate(rs):
        ry = y + hh + i * (rh + g); kx = x + cw + gp; rx = x + w - cw; kh = min(.42, rh - .04)
        _ln(S, x + cw, ry + rh / 2, rx, ry + rh / 2, P.main2, 1.5, name='잇는 선')
        S.box(x, ry, cw, rh, mix(P.muted, WHITE, .95), line=P.line, r=.14, shadow='card', name=f'지금 칸 {i + 1}'); S.text(x + .22, ry, cw - .35, rh, r['before'], 13, P.muted, anchor='m', name=f'지금 {i + 1}')
        S.label(kx, ry + (rh - kh) / 2, kw, kh, r['keyword'], fill=P.HERO_H, size=13, shadow='soft', name=f'핵심어 · {r["keyword"]}')
        S.card(rx, ry, cw, rh, name=f'이후 칸 {i + 1}', r=.14); _check(S, rx + .3, ry + rh / 2, .25); S.text(rx + .54, ry, cw - .66, rh, r['after'], 13, P.ink, True, anchor='m', name=f'이후 {i + 1}')
    if sm:
        sy = y + hh + n * (rh + g) + .02; S.box(x, sy, w, .46, ('grad', 0, [(0, WHITE), (50, mix(P.main, WHITE, .88)), (100, WHITE)]), r=.12, name='요약 바탕'); S.text(x, sy, w, .46, d['summary'], 14, P.main, True, 'c', 'm', name='요약')


@part('qa-list')
def qa_list(S, d, x, y, w, h):
    """질문과 답 2~4. 칸 높이 0.95 이상."""
    it = d['items']; n = len(it); g = .16; ch = min(1.25, (h - g * (n - 1)) / n)
    for i, t in enumerate(it):
        yy = y + i * (ch + g); r = ch / 2 - .02
        S.card(x, yy, w, ch, name=f'질문 칸 {i + 1}', r=.16); S.num(x + .2, yy + r / 2 + .06 - .19, f'Q{i + 1}', .38, fill=P.HERO, size=11.5, name=f'질문 번호 {i + 1}')
        S.text(x + .74, yy + .06, w - .95, r, t['q'], 14, P.ink, True, anchor='m', name=f'질문 {i + 1}')
        ay = yy + ch / 2 + .01; S.box(x + .62, ay, w - .84, r - .1, mix(P.main, WHITE, .95), r=.1, name='답 바탕')
        S.num(x + .74, ay + (r - .1) / 2 - .14, 'A', .28, fill=P.POINT, size=11, name=f'답 표시 {i + 1}'); S.text(x + 1.14, ay, w - 1.45, r - .1, t['a'], 12.5, P.muted, anchor='m', name=f'답 {i + 1}')
