"""한 장 템플릿 (표지·목차·마무리). Storybook 「Presentation / Slide Templates」의 PowerPoint 짝.

    draw_template(D, 'cover-split', cover, photos=[...])   → Slide
데이터는 slide-templates.ts 의 CoverData / TocData / ClosingData 와 같다. photos 를 비우면 템플릿 기본 사진.
같은 계열(family)의 표지·목차·마무리를 함께 쓴다: split · arrow (나머지 계열은 templates2.py).
"""
from pptx.enum.shapes import MSO_SHAPE
from .core import P, WHITE, mix, photo, svg_path, E

TEMPLATES = {}
W, H = 13.333, 7.5
PX = W / 1280                  # Vue 캔버스(1280×720) px → 인치


def template(tid, kind, family):
    def deco(fn):
        TEMPLATES[tid] = fn
        fn.kind, fn.family = kind, family
        return fn
    return deco


def draw_template(D, tid, data, photos=None, notes=None):
    if tid not in TEMPLATES:
        raise KeyError(f'PPTX 템플릿 미구현: {tid} — TEMPLATES.md 의 ✅ 템플릿 중에서 고르라.')
    S = D.slide(notes=notes)
    S.template = tid
    TEMPLATES[tid](S, data, photos or [])
    return S


# ───────────── 공통 조각 ─────────────
def _ph(photos, k, default):
    return photos[k] if len(photos) > k else default


def _ink_bg():
    """진한 바탕: 잉크에 메인 색을 아주 조금"""
    return mix(mix(P.ink, '000000', 0.35), P.deep, 0.08)


def _brown():
    """사진 위 진한 판 (메인 진한 색 + 잉크)"""
    return mix(P.deep, P.dark, 0.5)


def _light_accent():
    """진한 바탕 위 강조 글자"""
    return mix(P.main2, WHITE, 0.15)


def logo(S, x, y, org, dark=False):
    for k in range(2):
        S.box(x + k * 0.13, y, 0.13, 0.2, WHITE if dark else P.HERO, r=0, shape=MSO_SHAPE.PARALLELOGRAM, adj=[0.25], name='로고 조각')
    S.text(x + 0.36, y - 0.04, 3, 0.28, org, 12, WHITE if dark else P.ink, True, anchor='m', name='회사 이름')


def _title_runs(lines, accent, base, acc_color, size, bold_base=True):
    out = []
    for ln in lines:
        if accent and accent in ln:
            a, b = ln.split(accent, 1)
            seg = ([(a, {'color': base, 'bold': bold_base})] if a else []) + [(accent, {'color': acc_color, 'bold': True})] + ([(b, {'color': base, 'bold': bold_base})] if b else [])
            out.append(seg)
        else:
            out.append([(ln, {'color': base, 'bold': bold_base})])
    return out


def _dots(S, x, y, dark=True):
    for k, a in enumerate((90, 60, 35)):
        S.oval(x + k * 0.15, y, 0.09, 0.09, ((WHITE if dark else P.main), a), name='점')


def _cover_text(S, c, x, y, w, dark=True, size=30):
    """표지 왼쪽 글 묶음: 머리말 · 제목(강조) · 소제목 · 발표 정보"""
    fc = WHITE if dark else P.ink
    if c.get('eyebrow'):
        S.line(x, y + 0.13, x + 0.3, y + 0.13, (mix(WHITE, P.dark, 0.4) if dark else P.muted), 1.5)
        S.text(x + 0.42, y, w, 0.28, c['eyebrow'], 11, mix(WHITE, P.dark, 0.35) if dark else P.muted, True, anchor='m', name='머리말')
    ty = y + 0.45
    n = len(c['title'])
    S.text(x, ty, w, size / 72 * 1.25 * n + 0.1, _title_runs(c['title'], c.get('accent'), fc, _light_accent() if dark else P.main, size), size, fc, True, name='제목', lsp=1.08)
    sy = ty + size / 72 * 1.25 * n + 0.25
    if c.get('subtitle'):
        S.text(x, sy, w, 0.6, c['subtitle'], 12, mix(WHITE, P.dark, 0.2) if dark else P.muted, name='소제목', lsp=1.3)
    info = ' · '.join(v for v in (c.get('presenter'), c.get('date')) if v)
    if info:
        _dots(S, x, sy + 0.95, dark)
        S.text(x + 0.55, sy + 0.84, w, 0.3, info, 11, fc, True, anchor='m', name='발표 정보')


def _closing_text(S, d, x, y, w, dark=True, big=True):
    fc = WHITE if dark else P.ink
    S.text(x, y, w, 1.0, d.get('thanks', 'THANK YOU'), 50, fc, True, name='감사 영문')
    S.text(x, y + 1.05, w, 0.55, d.get('thanksKo', '감사합니다'), 24, _light_accent() if dark else P.main, True, name='감사 인사')
    if d.get('line'):
        S.text(x, y + 1.7, w, 0.6, d['line'], 12, mix(WHITE, P.dark, 0.2) if dark else P.muted, name='감사 한 줄', lsp=1.3)
    info = '    '.join(v for v in [d.get('presenter')] + list(d.get('contacts', [])) if v)
    if info:
        _dots(S, x, y + 2.62, dark)
        S.text(x + 0.55, y + 2.5, w, 0.3, info, 11, fc, True, anchor='m', name='연락처')


# ───────────── 왼쪽 사진 계열 ─────────────
def _split_art(S, ph, pw, card):
    r = 0.7
    S.path([('M', (0, 0)), ('L', (pw, 0)), ('L', (pw, H - r)), ('C', (pw, H - r * 0.45), (pw - r * 0.45, H), (pw - r, H)), ('L', (0, H))],
           fill=('grad', 75, [(0, P.deep), (100, P.main2)]), closed=True, name='왼쪽 색 판')
    x, y, w, h = card
    S.box(x - 0.08, y - 0.08, w + 0.16, h + 0.16, WHITE, r=0.3, shadow='float', name='사진 테')
    photo(S, ph, x, y, w, h, r=0.25, name='사진 카드')


@template('cover-split', 'cover', 'split')
def cover_split(S, c, photos):
    _split_art(S, _ph(photos, 0, '/presentation/samples/photo-jeju-coast.webp'), 3.55, (1.15, 1.6, 4.55, 4.3))
    logo(S, 0.83, 0.62, c.get('org', ''), dark=True)
    x, w = 6.65, 6.2
    if c.get('eyebrow'):
        S.text(x, 1.9, w, 0.3, c['eyebrow'], 11.5, P.muted, True, name='머리말')
    n = len(c['title'])
    S.text(x, 2.3, w, 0.6 * n + 0.1, _title_runs(c['title'], c.get('accent'), P.ink, P.main, 32), 32, P.ink, True, name='제목', lsp=1.08)
    y = 2.4 + 0.6 * n + 0.05
    if c.get('english'):
        S.text(x, y, w, 0.26, c['english'], 9, P.main, True, name='영문 줄', spc=2.5); y += 0.4
    if c.get('subtitle'):
        S.text(x, y, w, 0.4, c['subtitle'], 12, P.muted, name='소제목'); y += 0.6
    info = ' · '.join(v for v in (c.get('presenter'), c.get('date')) if v)
    if info:
        S.label(x, y, max(1.8, len(info) * 0.11 + 0.5), 0.46, info, fill=P.HERO_H, size=10.5, shadow='orange', name='발표 정보')


@template('toc-split', 'toc', 'split')
def toc_split(S, t, photos):
    _split_art(S, _ph(photos, 0, '/presentation/samples/photo-jeju-coast.webp'), 3.1, (0.92, 1.65, 4.0, 4.25))
    logo(S, 0.83, 0.62, t.get('org', ''), dark=True)
    _toc_head(S, t, 5.95, None, top=0.75)
    _toc_list(S, t['items'], 5.95, 2.45, 6.55, first_hero=True, row=min(0.92, 4.7 / len(t['items'])))


@template('closing-split', 'closing', 'split')
def closing_split(S, d, photos):
    _split_art(S, _ph(photos, 0, '/presentation/samples/photo-jeju-coast.webp'), 3.55, (1.15, 1.6, 4.55, 4.3))
    logo(S, 0.83, 0.62, d.get('org', ''), dark=True)
    x, w = 6.65, 6.2
    S.text(x, 2.5, w, 0.3, d.get('thanks', 'THANK YOU'), 10, P.main, True, name='감사 영문', spc=2.5)
    S.text(x, 2.85, w, 0.75, d.get('thanksKo', '감사합니다'), 34, P.ink, True, name='감사 인사')
    if d.get('line'):
        S.text(x, 3.75, w, 0.4, d['line'], 12, P.muted, name='감사 한 줄')
    y = 4.4
    if d.get('presenter'):
        S.label(x, y, 1.6, 0.46, d['presenter'], fill=P.HERO_H, size=10.5, shadow='orange', name='발표팀')
    if d.get('contacts'):
        S.text(x + 1.8, y, w - 1.8, 0.46, '    '.join(d['contacts']), 11, P.ink, anchor='m', name='연락처')


# ───────────── 상승 화살표 계열 ─────────────
RISE = ('M466 661 C678 637 891 535 1042 325 L1006 315 Q985 309 1003 296 L1128 209 Q1149 195 1153 220 '
        'L1171 347 Q1174 369 1153 362 L1112 348 C955 559 719 663 471 685 C451 687 447 664 466 661Z')
BARS = [56, 87, 122, 72, 38, 51, 32, 66, 90, 138, 98, 53, 76, 108, 64, 92, 158, 116, 80, 54, 84, 126, 172, 209, 137, 93, 124, 166, 111, 68]


def _arrow_art(S, small=False):
    S.box(0, 0, W, H, _ink_bg(), r=0, name='진한 바탕')
    S.box(0, H - 2.2, W, 2.2, ('grad', 90, [(0, P.deep, 0), (100, P.deep, 45)]), r=0, name='아래 빛')
    for i, hh in enumerate(BARS):
        S.box((i * 44 - 4) * PX, H - hh * PX, 31 * PX, hh * PX, ('grad', 90, [(0, P.main2, 26), (100, P.main2, 4)]), r=0.04, name='배경 막대')
    if small:
        tf = lambda x, y: ((x - 451) * 0.53 + 55) * PX
        tg = lambda x, y: ((y - 720) * 0.53 + 632) * PX
        cols = [(431, 745, 80), (546, 711, 86), (665, 675, 92), (784, 631, 94), (906, 570, 98), (1032, 483, 102)]
        bottom = 900
        af = lambda x, y: tf(x, y) - 8 * PX
        ag = lambda x, y: tg(x, y) - 12 * PX
    else:
        tf = lambda x, y: x * PX
        tg = lambda x, y: y * PX
        cols = [(665, 675, 92), (784, 631, 94), (906, 570, 98), (1032, 483, 102)]
        bottom = 760
        af, ag = tf, tg
    for (cx, cy, cw) in cols:
        x0, y0 = tf(cx, cy), tg(cx, cy); x1 = tf(cx + cw, cy); yb = min(H, tg(cx, bottom))
        if yb - y0 < 0.05:
            continue
        S.box(x0, y0, x1 - x0, yb - y0, ('grad', 90, [(0, P.main2, 62), (100, P.main2, 12)]), r=0.08, name='기둥')
    cmds = svg_path(RISE, af, ag)
    S.path([(c[0], *[(p[0] + 0.03, p[1] + 0.06) for p in c[1:]]) for c in cmds], fill=(P.deep, 70), closed=True, name='화살표 그림자')
    S.path(cmds, fill=('grad', 315, [(0, P.main), (40, P.main2), (78, mix(P.main2, WHITE, 0.55)), (100, P.main2)]), closed=True, shadow='float', name='상승 화살표')


@template('cover-arrow', 'cover', 'arrow')
def cover_arrow(S, c, photos):
    _arrow_art(S)
    logo(S, 0.83, 0.62, c.get('org', ''), dark=True)
    if c.get('date'):
        S.text(W - 3.83, 0.58, 3.0, 0.3, c['date'], 11, WHITE, True, 'r', 'm', name='날짜')
    lines = c['title']
    S.text(0.83, 1.35, 8, 1.6, [[(lines[0], {'color': WHITE, 'bold': False})]] + [[(l, {'color': _light_accent(), 'bold': True})] for l in lines[1:]], 34, WHITE, name='제목', lsp=1.1)
    if c.get('subtitle'):
        S.text(0.83, 3.1, 7.5, 0.4, c['subtitle'], 12.5, mix(WHITE, P.dark, 0.25), True, name='소제목')
    if c.get('presenter'):
        S.oval(0.83, 6.43, 0.12, 0.12, P.main2, name='점')
        S.text(1.05, 6.3, 4, 0.28, c['presenter'], 10.5, WHITE, True, anchor='m', name='발표팀')
        if c.get('contacts'):
            S.text(1.05, 6.56, 4, 0.26, c['contacts'][0], 9.5, mix(WHITE, P.dark, 0.4), anchor='m', name='연락처')


@template('toc-arrow-v2', 'toc', 'arrow')
def toc_arrow(S, t, photos):
    _arrow_art(S, small=True)
    S.text(W - 3.83, 0.58, 3.0, 0.3, t.get('org', ''), 12, WHITE, True, 'r', 'm', name='회사 이름')
    S.text(0.83, 0.75, 7, 0.9, t.get('heading', 'Contents'), 42, WHITE, True, name='목차 제목')
    if t.get('desc'):
        S.text(0.83, 1.75, 8, 0.32, t['desc'], 12, mix(WHITE, P.dark, 0.25), True, name='목차 설명')
    items = t['items']; cols = 3
    for i, it in enumerate(items):
        x = 5.1 + (i % cols) * 2.6; y = 2.95 + (i // cols) * 1.85
        S.text(x, y, 2.4, 0.5, f'{i + 1:02d}', 24, _light_accent(), True, name='번호')
        S.text(x, y + 0.5, 2.4, 0.36, it['title'], 14.5, WHITE, True, name='항목 제목')
        S.text(x, y + 0.88, 2.45, 0.5, ' · '.join(it.get('sub', [])), 10, mix(WHITE, P.dark, 0.3), True, name='세부')


@template('closing-arrow', 'closing', 'arrow')
def closing_arrow(S, d, photos):
    _arrow_art(S)
    logo(S, 0.83, 0.62, d.get('org', ''), dark=True)
    S.text(0.83, 1.55, 8, 1.1, d.get('thanks', 'THANK YOU'), 54, WHITE, True, name='감사 영문')
    S.text(0.83, 2.65, 8, 0.6, d.get('thanksKo', '감사합니다'), 26, _light_accent(), True, name='감사 인사')
    if d.get('line'):
        S.text(0.83, 3.45, 7.5, 0.36, d['line'], 12, mix(WHITE, P.dark, 0.25), True, name='감사 한 줄')
    if d.get('presenter'):
        S.oval(0.83, 6.43, 0.12, 0.12, P.main2, name='점')
        S.text(1.05, 6.3, 4, 0.28, d['presenter'], 10.5, WHITE, True, anchor='m', name='발표팀')
        if d.get('contacts'):
            S.text(1.05, 6.56, 5, 0.26, '    '.join(d['contacts']), 9.5, mix(WHITE, P.dark, 0.4), anchor='m', name='연락처')


# ───────────── 목차 공통 ─────────────
def _toc_head(S, t, x, logo_y, top=1.3):
    if logo_y is not None:
        logo(S, x, logo_y, t.get('org', ''))
    S.text(x, top, 6, 0.9, [[(t.get('heading', 'Contents'), {'color': P.ink}), ('.', {'color': P.main})]], 42, P.ink, True, name='목차 제목')
    if t.get('desc'):
        S.text(x, top + 0.95, 6, 0.3, t['desc'], 11, P.muted, name='목차 설명')


def _toc_list(S, items, x, y, w, alt=False, first_hero=False, row=None):
    """세로 목차 목록. 항목이 많아 줄이 낮으면(0.7in 미만) 제목·세부를 한 줄로 놓는 촘촘한 모드."""
    n = len(items); row = row or min(0.9, 4.3 / n)
    compact = row < 0.7; d = min(0.48, row - 0.1)
    for i, it in enumerate(items):
        ry = y + i * row; ny = ry + (row - d) / 2 - (0.02 if not compact else 0)
        if alt:
            S.num(x, ny, f'{i + 1:02d}', d=d, fill=P.HERO if i % 2 else P.dark, size=9.5 if compact else 10)
        elif first_hero and i == 0:
            S.box(x, ny, d, d, P.HERO, r=d / 2, shadow='orange', name='번호 원')
            S.text(x, ny, d, d, f'{i + 1:02d}', 9.5 if compact else 10, WHITE, True, 'c', 'm', name='번호')
        else:
            S.oval(x, ny, d, d, P.tint, name='번호 원')
            S.text(x, ny, d, d, f'{i + 1:02d}', 9.5 if compact else 10, P.main, True, 'c', 'm', name='번호')
        sub = ' · '.join(it.get('sub', []))
        if compact:
            tw_ = (w - 1.4) * 0.45
            S.text(x + d + 0.22, ry, tw_, row - 0.04, it['title'], 13, P.ink, True, anchor='m', name='항목 제목')
            S.text(x + d + 0.22 + tw_, ry, w - 1.4 - tw_ + 0.4 - d, row - 0.04, sub, 10, P.muted, anchor='m', name='세부')
        else:
            S.text(x + 0.72, ry + 0.04, w - 1.4, 0.36, it['title'], 14.5, P.ink, True, name='항목 제목')
            S.text(x + 0.72, ry + 0.4, w - 1.4, 0.28, sub, 10, P.muted, name='세부')
        if it.get('page'):
            S.text(x + w - 0.7, ry, 0.7, row - 0.04, it['page'], 11, P.muted, True, 'r', 'm', name='쪽')
        if i < n - 1:
            S.line(x, ry + row - 0.04, x + w, ry + row - 0.04, P.line, 0.75, name='나눔 선')
