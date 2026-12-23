"""한 장 템플릿 2차분 — 단독·보조 계열 22종 + 계열별 간지(divider) 4종.
계열: icon(밝은 아이콘) · circle(원형 패널) · photo(사진 중심) · solid(진한 색 바탕) · arrow(목차 보조) · 간지는 계열마다 하나(PPTX 전용)."""
import math
from pptx.enum.shapes import MSO_SHAPE
from .core import P, WHITE, mix, photo, icon_path
from .templates import (template, W, H, _ph, _brown, _light_accent, _ink_bg, logo, _title_runs, _cover_text, _closing_text,
                        _split_art, _arrow_art, _toc_head)

DEF_ICON = 'growth-chart'


# ───────────── 공통 ─────────────
def _soft_bg(S):
    S.box(0, 0, W, H, ('grad', 45, [(0, WHITE), (60, mix(P.surface, WHITE, 0.4)), (100, mix(P.main, WHITE, 0.9))]), r=0, name='연한 바탕')


def _surface_bg(S):
    S.box(0, 0, W, H, mix(P.surface, WHITE, 0.3), r=0, name='옅은 바탕')


def big_icon(S, key, cx, cy, size, floor=True):
    if floor:
        S.oval(cx - size * 0.45, cy + size * 0.36, size * 0.9, size * 0.18, (P.main, 14), name='아이콘 그림자')
    return S.picture(icon_path(key or DEF_ICON), cx - size / 2, cy - size / 2, size, size, name=f'대표 아이콘 · {key or DEF_ICON}')


def _info(c):
    return ' · '.join(v for v in (c.get('presenter'), c.get('date')) if v)


def _c_first(S, x, y, word, size=40, color=None, on_dark=False):
    """첫 글자만 메인 색: Contents → C 강조"""
    w = word or 'Contents'
    S.text(x, y, 7, size / 72 * 1.4, [[(w[0], {'color': P.main}), (w[1:], {'color': WHITE if on_dark else (color or P.ink)})]], size, P.ink, True, name='목차 제목')


def tw(txt, size):
    """글자 폭 어림(인치): 한글 1em, 영문·숫자 0.58em"""
    return sum((1.0 if ord(ch) > 0x2E80 else 0.58) for ch in txt) * size / 72


def _pill(S, x, y, txt, fill=None, color=WHITE, size=10, h=0.42, line=None, shadow='soft'):
    w = max(0.9, tw(txt, size) + 0.5)
    S.label(x, y, w, h, txt, fill=fill or P.HERO_H, color=color, size=size, shadow=shadow, line=line)
    return w


# ═════════════ 표지 ═════════════
@template('cover-tiles', 'cover', 'photo')
def cover_tiles(S, c, photos):
    S.line(0.83, 0.3, 12.33, 0.3, P.line, 0.75); S.line(0.83, 0.3, 1.75, 0.3, P.main, 2.5)
    logo(S, 0.83, 0.62, c.get('org', ''))
    if c.get('eyebrow'):
        S.text(0.83, 2.0, 6, 0.3, c['eyebrow'], 11, P.ink, True, name='머리말')
    S.text(0.83, 2.4, 6, 1.6, _title_runs(c['title'], c.get('accent'), P.ink, P.main, 32), 32, P.ink, True, name='제목', lsp=1.08)
    if c.get('subtitle'):
        S.text(0.83, 4.25, 5.6, 0.4, c['subtitle'], 11.5, P.muted, name='소제목')
    if c.get('presenter'):
        _pill(S, 0.83, 4.85, c['presenter'], fill=mix(P.main2, WHITE, 0.35), shadow='orange')
    photo(S, _ph(photos, 0, '/presentation/samples/jeju-sunset.webp'), 7.0, 0.92, 3.18, 1.7, r=0.22, shadow='card', name='사진 타일 1')
    t = S.box(7.0, 2.8, 3.18, 1.35, mix(P.main2, WHITE, 0.45), r=0.22, shadow='soft', name='영문 타일')
    S.put(t, c.get('english', ''), 8.5, WHITE, True, anchor='t', inset=(0.22, 0.25, 0.9, 0.1))
    k = S.box(10.35, 0.92, 1.98, 3.23, P.HERO, r=0.22, shadow='card', name='제안 타일')
    S.put(k, ['PROPOSAL', c.get('date', '')], 10, WHITE, True, anchor='t', inset=(0.22, 0.25, 0.1, 0.1))
    photo(S, _ph(photos, 1, '/presentation/samples/photo-batdam-sunset.webp'), 7.0, 4.3, 5.33, 2.4, r=0.22, shadow='card', name='사진 타일 2')


@template('cover-photo', 'cover', 'photo')
def cover_photo(S, c, photos):
    photo(S, _ph(photos, 0, '/presentation/samples/jeju-sunset.webp'), 3.5, 0, W - 3.5, H, name='배경 사진')
    S.box(0, 0, 10.0, H, ('grad', 0, [(0, WHITE, 100), (37, WHITE, 100), (54, WHITE, 90), (78, WHITE, 42), (100, WHITE, 0)]), r=0, name='글자 가독용 막')   # 사진이 시작되는 3.5in 까지는 완전히 덮어 경계선이 안 보이게
    logo(S, 0.83, 0.62, c.get('org', ''))
    if c.get('eyebrow'):
        _pill(S, 0.83, 2.1, c['eyebrow'], size=9.5, h=0.36, shadow='orange')
    S.text(0.83, 2.75, 7, 1.6, _title_runs(c['title'], c.get('accent'), P.ink, P.main, 34), 34, P.ink, True, name='제목', lsp=1.08)
    if c.get('subtitle'):
        S.text(0.83, 4.47, 7, 0.4, c['subtitle'], 12, P.muted, name='소제목')
    if _info(c):
        S.text(0.83, 6.6, 6, 0.3, _info(c), 9.5, P.muted, name='발표 정보')


@template('cover-photo-dark', 'cover', 'photo')
def cover_photo_dark(S, c, photos):
    """사진 배경형의 어두운 버전: 사진 전면 + 왼쪽이 어둡게 흐려지고 흰 제목 (SlideTemplate.vue .st--cover-photo-dark)"""
    pd = mix(P.deep, '0B0F17', 0.65)
    S.box(0, 0, W, H, pd, r=0, name='어두운 바탕')
    photo(S, _ph(photos, 0, '/presentation/samples/photo-batdam-sunset.webp'), 0, 0, W, H, name='배경 사진')
    S.box(0, 0, W, H, ('grad', 0, [(0, pd, 100), (30, pd, 94), (46, pd, 72), (60, pd, 32), (74, pd, 0)]), r=0, name='글자 가독용 막')
    logo(S, 0.83, 0.62, c.get('org', ''), dark=True)
    if c.get('eyebrow'):
        _pill(S, 0.83, 2.1, c['eyebrow'], fill=(WHITE, 14), color=WHITE, size=10, h=0.38, line=mix(pd, WHITE, 0.45), shadow=None)
    S.text(0.83, 2.75, 7.2, 1.6, _title_runs(c['title'], c.get('accent'), WHITE, P.main2, 34), 34, WHITE, True, name='제목', lsp=1.08)
    if c.get('subtitle'):
        S.text(0.83, 4.47, 7, 0.4, c['subtitle'], 12.5, mix(WHITE, pd, 0.22), name='소제목')
    if _info(c):
        S.text(0.83, 6.6, 6, 0.3, _info(c), 10, mix(WHITE, pd, 0.22), name='발표 정보')


@template('cover-icon-circle', 'cover', 'icon')
def cover_icon_circle(S, c, photos, icon=None):
    _soft_bg(S)
    for cy in (-0.35, 7.85):
        S.oval(8.55, cy - 1.35, 2.7, 2.7, mix(P.main, WHITE, 0.9), name='흐린 원')
    logo(S, 0.83, 0.62, c.get('org', ''))
    if c.get('eyebrow'):
        S.text(1.0, 2.85, 7, 0.45, c['eyebrow'], 17, P.main, True, name='머리말')
    S.text(1.0, 3.45, 7, 1.8, [[(l, {})] for l in c['title']], 38, P.ink, True, name='제목', lsp=1.05)
    y = 5.75
    for lab, v in (('제안', c.get('presenter')), ('일자', c.get('date'))):
        if v:
            S.label(1.0, y, 0.75, 0.3, lab, fill=P.HERO, size=9)
            S.text(1.9, y, 4, 0.3, v, 11, P.ink, True, anchor='m', name=f'{lab} 정보'); y += 0.48
    cx, cy = 9.9, 3.75
    S.oval(cx - 1.95, cy - 1.95, 3.9, 3.9, ('grad', 45, [(0, P.main2), (100, P.main)]), shadow='orange', name='큰 고리')
    S.oval(cx - 1.55, cy - 1.55, 3.1, 3.1, WHITE, shadow='soft', name='고리 안')
    big_icon(S, icon or (c.get('icon')), cx, cy, 2.1, floor=False)


@template('cover-ring', 'cover', 'icon')
def cover_ring(S, c, photos):
    _soft_bg(S)
    logo(S, 0.83, 0.62, c.get('org', ''))
    if c.get('date'):
        S.text(0.83, 2.4, 6, 0.8, c['date'], 36, P.main, False, name='날짜')
    S.text(0.83, 3.2, 6.2, 1.5, [[(l, {})] for l in c['title']], 32, P.ink, True, name='제목', lsp=1.08)
    if c.get('subtitle'):
        S.text(0.83, 4.85, 6.2, 0.4, c['subtitle'], 11.5, P.muted, name='소제목')
    info = ' · '.join(v for v in [c.get('presenter')] + list(c.get('contacts', [])) if v)
    S.text(0.83, 6.6, 7, 0.3, info, 9.5, P.muted, name='발표 정보')
    cx, cy, R = 9.55, 3.75, 2.75
    S.oval(cx - R, cy - R, 2 * R, 2 * R, None, line=P.line2, lw=0.75, dash='sysDot', name='궤도')
    S.oval(cx - 1.95, cy - 1.95, 3.9, 3.9, ('grad', 45, [(0, P.main2), (100, P.main)]), shadow='orange', name='고리')
    photo(S, _ph(photos, 0, '/presentation/samples/jeju-sunset.webp'), cx - 1.55, cy - 1.55, 3.1, 3.1, oval=True, name='원 사진')
    icons = ['standards-book', 'system-settings', 'data-server', 'headset-soft']
    tags = c.get('tags', ['제도', '시스템', '데이터', '운영'])
    for i, a in enumerate((-150, -42, 22, 128)):
        r = math.radians(a); x = cx + R * math.cos(r); y = cy + R * math.sin(r)
        S.icon(icons[i % 4], x, y, 0.82)
        if i < len(tags):
            lw_ = tw(tags[i], 9) + 0.36
            lx = x + 0.55 if math.cos(r) < 0 else x - 0.55 - lw_
            S.label(lx, y - 0.14, lw_, 0.28, tags[i], fill=WHITE, color=P.deep, size=9, line=P.line, shadow='soft')


@template('cover-wave', 'cover', 'icon')
def cover_wave(S, c, photos):
    logo(S, 0.83, 0.62, c.get('org', ''))
    if c.get('date'):
        S.label(11.25, 0.55, 1.1, 0.32, c['date'], fill=P.HERO_H, size=9)
    for k in range(9):
        amp = 0.35 + k * 0.05; base = 4.55 + k * 0.07
        pts = [(4.0 + t * 9.33 / 30, base + amp * math.sin(t / 30 * 2.2 * math.pi + k * 0.25) - t * 0.02) for t in range(31)]
        S.smooth(pts, line=mix(P.main2, WHITE, 0.3 + k * 0.05), lw=0.75, name='물결 선')
    lines = c['title']
    S.text(0.83, 2.65, 8, 1.6, [[(lines[0], {'color': P.main2})]] + [[(l, {'color': P.ink})] for l in lines[1:]], 34, P.ink, True, name='제목', lsp=1.08)
    if c.get('english'):
        S.line(0.83, 4.42, 1.45, 4.42, P.main, 1.25)
        S.text(1.6, 4.29, 6, 0.26, c['english'], 9, P.muted, True, anchor='m', name='영문 줄', spc=2.5)
    x = 0.83
    for v in [c.get('presenter')] + list(c.get('contacts', [])):
        if v:
            S.oval(x, 6.6, 0.22, 0.22, P.HERO, name='점')
            S.text(x + 0.3, 6.54, 3, 0.34, v, 10, P.ink, True, anchor='m', name='연락처'); x += tw(v, 10) + 0.85


@template('cover-icon-grid', 'cover', 'icon')
def cover_icon_grid(S, c, photos):
    logo(S, 0.83, 0.62, c.get('org', ''))
    if c.get('eyebrow'):
        S.text(0.83, 2.45, 6.5, 0.3, f"[{c['eyebrow']}]", 11, P.ink, True, name='머리말')
    S.text(0.83, 2.9, 6.3, 1.5, _title_runs(c['title'], c.get('accent'), P.ink, P.main, 30), 30, P.ink, True, name='제목', lsp=1.08)
    if c.get('subtitle'):
        S.text(0.83, 4.65, 6, 0.4, c['subtitle'], 11, P.muted, name='소제목')
    icons = {(1, 0): 'system-settings', (1, 1): 'bar-chart-soft', (2, 1): 'portal-dashboard', (2, 2): 'collaboration'}
    for r in range(3):
        for k in range(3):
            x, y = 8.0 + k * 1.37, 1.55 + r * 1.37; d = 1.18
            if (k, r) == (2, 0):
                S.box(x - 0.1, y - 0.6, d + 0.4, d + 0.4, P.HERO, r=0.3, shadow='orange', name='대표 칸')
                S.picture(icon_path(c.get('icon') or DEF_ICON), x + 0.02, y - 0.48, d + 0.16, d + 0.16, name='대표 아이콘')
                continue
            S.oval(x, y, d, d, ('grad', 90, [(0, WHITE), (100, mix(P.surface, WHITE, 0.2))]), shadow='soft', name='격자 원')
            if (k, r) in icons:
                S.picture(icon_path(icons[(k, r)]), x + 0.24, y + 0.24, d - 0.48, d - 0.48, name='격자 아이콘')
    b = S.box(0.83, 6.3, 11.5, 0.58, P.HERO_H, r=0.12, shadow='orange', name='연락처 띠')
    S.put(b, '        '.join(v for v in [c.get('presenter')] + list(c.get('contacts', [])) if v), 10, WHITE, True, inset=(0.3, 0, 0.2, 0))


def _circle_art(S):
    _surface_bg(S)
    S.oval(-1.6, -4.7, 11.6, 11.15, ('grad', 45, [(0, mix(P.main, P.deep, 0.4)), (100, P.deep)]), name='큰 원 패널')
    S.oval(11.1, 6.0, 3.4, 3.4, P.dark, name='진한 원')
    S.text(10.6, 0.5, 1.8, 0.45, '◀◀◀', 18, P.dark, True, 'r', name='장식')


@template('cover-circle', 'cover', 'circle')
def cover_circle(S, c, photos):
    _circle_art(S)
    logo(S, 0.83, 0.62, c.get('org', ''), dark=True)
    if c.get('eyebrow'):
        S.text(0.92, 1.3, 6, 0.3, c['eyebrow'], 10, WHITE, True, name='머리말')
    S.text(0.92, 1.75, 7, 1.5, _title_runs(c['title'], c.get('accent'), WHITE, _light_accent(), 32), 32, WHITE, True, name='제목', lsp=1.08)
    S.line(0.92, 3.55, 3.05, 3.55, mix(WHITE, P.deep, 0.4), 1)
    if c.get('subtitle'):
        S.text(0.92, 3.75, 7, 0.3, c['subtitle'], 10.5, WHITE, name='소제목')
    S.text(0.92, 4.3, 6, 0.3, _info(c), 10, WHITE, True, name='발표 정보')


@template('cover-hero-icon', 'cover', 'icon')
def cover_hero_icon(S, c, photos):
    _soft_bg(S)
    logo(S, 0.83, 0.62, c.get('org', ''))
    lines = c['title']
    S.text(0.83, 2.55, 7.2, 1.7, [[(lines[0], {'color': P.main2})]] + [[(l, {'color': P.ink})] for l in lines[1:]], 36, P.ink, True, name='제목', lsp=1.08)
    if c.get('subtitle'):
        S.text(0.83, 4.5, 6.5, 0.4, c['subtitle'], 11.5, P.muted, name='소제목')
    info = '  |  '.join(v for v in (c.get('presenter'), c.get('date')) if v)
    if info:
        _pill(S, 0.83, 5.1, info, size=11, h=0.52, shadow='orange')
    big_icon(S, c.get('icon'), 9.85, 3.75, 3.3)


@template('cover-big-word', 'cover', 'icon')
def cover_big_word(S, c, photos):
    _surface_bg(S)
    for (x, y, d) in ((9.9, 1.3, 1.15), (10.75, 6.0, 0.65)):
        S.oval(x, y, d, d, ('grad', 45, [(0, WHITE), (100, mix(P.main, WHITE, 0.75))]), shadow='soft', name='구슬')
    logo(S, 0.83, 0.62, c.get('org', ''))
    if c.get('date'):
        S.text(9.33, 0.58, 3.0, 0.3, c['date'], 10, P.muted, True, 'r', 'm', name='날짜')
    if c.get('eyebrow'):
        S.text(0.83, 2.25, 8, 0.3, c['eyebrow'], 12, P.ink, True, name='머리말')
    S.text(0.75, 2.55, 9, 1.3, c.get('bigWord', 'PROPOSAL'), 68, P.ink, True, name='큰 영문')
    S.text(0.83, 3.9, 9, 0.4, ' '.join(c['title']), 18, P.ink, True, name='제목')
    if c.get('tags'):
        _pill(S, 0.83, 4.5, ' · '.join(c['tags'][:2]), fill=P.dark, size=9.5, h=0.38)
    y = 5.3
    for v in [c.get('presenter')] + list(c.get('contacts', [])):
        if v:
            S.oval(0.83, y + 0.03, 0.22, 0.22, WHITE, line=P.gray, lw=0.75, name='화살 원')
            S.text(0.83, y + 0.03, 0.22, 0.22, '→', 7, P.muted, True, 'c', 'm', name='화살')
            S.text(1.15, y, 5, 0.28, v, 10, P.ink, True, anchor='m', name='연락처'); y += 0.38
    big_icon(S, c.get('icon'), 10.9, 3.75, 2.6, floor=False)


@template('cover-solid', 'cover', 'solid')
def cover_solid(S, c, photos):
    S.box(0, 0, W, H, ('grad', 35, [(0, P.deep), (100, mix(P.main2, WHITE, 0.1))]), r=0, name='진한 색 바탕')
    for (x, y, d) in ((10.4, 0.7, 2.6), (10.9, 4.4, 1.85), (9.25, 5.8, 1.3)):
        S.box(x, y, d, d * 0.9, None, line=(mix(WHITE, P.main, 0.3)), lw=0.75, r=0, shape=MSO_SHAPE.HEXAGON, name='선 도형')
    logo(S, 0.83, 0.62, c.get('org', ''), dark=True)
    S.text(0.75, 2.2, 9, 1.3, c.get('bigWord', 'PROPOSAL'), 66, WHITE, True, name='큰 영문')
    S.text(0.83, 3.55, 8.4, 1.3, ' '.join(c['title']), 30, WHITE, False, name='제목', lsp=1.1)
    sub = ' | '.join(v for v in [c.get('eyebrow')] + list(c.get('contacts', []))[:1] if v)
    S.text(0.83, 5.05, 9, 0.3, sub, 11, WHITE, True, name='머리말·연락처')
    S.text(0.83, 6.65, 6, 0.3, _info(c), 9.5, WHITE, name='발표 정보')


# ═════════════ 목차 ═════════════
def _toc_rows_box(S, items, x, y, w, row, hero_first=True, page_big=False):
    compact = row < 0.7; d = min(0.44, row - 0.12)
    for i, it in enumerate(items):
        ry = y + i * row; on = hero_first and i == 0
        if on:
            S.box(x - 0.12, ry, w + 0.24, row - 0.06, P.HERO_H, r=0.08, shadow='orange', name='첫 항목')
        S.oval(x, ry + (row - 0.06 - d) / 2, d, d, (WHITE, 25) if on else P.tint, name='번호 원')
        S.text(x, ry + (row - 0.06 - d) / 2, d, d, f'{i + 1:02d}', 9 if compact else 9.5, WHITE if on else P.main, True, 'c', 'm', name='번호')
        sub = ' · '.join(it.get('sub', []))
        if compact:
            tw_ = (w - 1.3) * 0.5
            S.text(x + d + 0.18, ry, tw_, row - 0.06, it['title'], 12, WHITE if on else P.ink, True, anchor='m', name='항목 제목')
            S.text(x + d + 0.18 + tw_, ry, w - 1.3 - tw_ + 0.5 - d, row - 0.06, sub, 9.5, WHITE if on else P.muted, anchor='m', name='세부')
        else:
            S.text(x + 0.62, ry + 0.08, w - 1.3, 0.32, it['title'], 13, WHITE if on else P.ink, True, name='항목 제목')
            S.text(x + 0.62, ry + 0.4, w - 1.3, 0.26, sub, 9.5, WHITE if on else P.muted, name='세부')
        if it.get('page'):
            S.text(x + w - 0.7, ry, 0.7, row - 0.06, it['page'], 11, WHITE if on else mix(P.main, WHITE, 0.5), True, 'r', 'm', name='쪽')
        if not on and i < len(items) - 1:
            S.line(x, ry + row - 0.03, x + w, ry + row - 0.03, P.line, 0.75)


@template('toc-panel', 'toc', 'photo')
def toc_panel(S, t, photos):
    photo(S, _ph(photos, 0, '/presentation/samples/jeju-sunset.webp'), 8.45, 0, 5.2, 7.7, r=0.4, name='사진 띠')
    logo(S, 0.83, 0.62, t.get('org', ''))
    _c_first(S, 0.83, 3.0, t.get('heading'))
    if t.get('desc'):
        S.text(0.83, 3.75, 5, 0.3, t['desc'], 10.5, P.muted, name='목차 설명')
    S.text(0.83, 4.15, 5, 0.26, f"{len(t['items'])} CHAPTERS", 8.5, P.main, True, name='장 수', spc=2.5)
    n = len(t['items']); row = min(0.84, 5.4 / n)
    S.box(5.25, (H - row * n - 0.4) / 2, 5.35, row * n + 0.4, WHITE, line=P.line, lw=0.5, r=0.18, shadow='float', name='목록 패널')
    _toc_rows_box(S, t['items'], 5.45, (H - row * n - 0.4) / 2 + 0.2, 4.95, row)


@template('toc-timeline', 'toc', 'icon')
def toc_timeline(S, t, photos):
    _soft_bg(S)
    logo(S, 0.83, 0.62, t.get('org', ''))
    _c_first(S, 0.83, 1.3, t.get('heading'), 38)
    if t.get('desc'):
        S.text(0.83, 2.05, 5, 0.3, t['desc'], 10.5, P.muted, name='목차 설명')
    big_icon(S, t.get('icon'), 3.0, 4.4, 2.1)
    items = t['items']; n = len(items); row = min(1.09, 5.9 / n); y0 = 0.85 if n > 6 else 1.1
    S.line(6.45, y0 + row / 2, 6.45, y0 + row * (n - 0.5), mix(P.main, WHITE, 0.5), 1.5, name='타임라인 선')
    for i, it in enumerate(items):
        ry = y0 + i * row
        S.oval(6.26, ry + row / 2 - 0.19, 0.38, 0.38, P.HERO, shadow='orange', name='번호 원')
        S.text(6.26, ry + row / 2 - 0.19, 0.38, 0.38, f'{i + 1:02d}', 8, WHITE, True, 'c', 'm', name='번호')
        S.box(6.9, ry + 0.06, 5.45, row - 0.14, WHITE, r=0.12, shadow='card', name='항목 카드')
        if row < 0.8:
            S.text(7.15, ry + 0.06, 2.2, row - 0.14, it['title'], 12.5, P.ink, True, anchor='m', name='항목 제목')
            S.text(9.35, ry + 0.06, 2.0, row - 0.14, ' · '.join(it.get('sub', [])), 9.5, P.muted, anchor='m', name='세부')
        else:
            S.text(7.15, ry + 0.16, 4, 0.32, it['title'], 13.5, P.ink, True, name='항목 제목')
            S.text(7.15, ry + 0.48, 4, 0.26, ' · '.join(it.get('sub', [])), 9.5, P.muted, name='세부')
        if it.get('page'):
            S.text(11.3, ry + 0.06, 0.9, row - 0.14, it['page'], 20 if row >= 0.8 else 14, mix(P.main, WHITE, 0.6), True, 'r', 'm', name='쪽')


def _grid3(S, items, x, y, on_dark=True):
    for i, it in enumerate(items):
        gx = x + (i % 3) * 2.55; gy = y + (i // 3) * 1.8
        S.text(gx, gy, 2.4, 0.5, f'{i + 1:02d}', 24, _light_accent() if on_dark else P.main, True, name='번호')
        S.text(gx, gy + 0.5, 2.4, 0.36, it['title'], 14.5, WHITE if on_dark else P.ink, True, name='항목 제목')
        S.text(gx, gy + 0.88, 2.45, 0.5, ' · '.join(it.get('sub', [])), 10, mix(WHITE, P.dark, 0.3) if on_dark else P.muted, True, name='세부')


def _dark_bars(S):
    S.box(0, 0, W, H, _ink_bg(), r=0, name='진한 바탕')
    S.box(0, H - 2.2, W, 2.2, ('grad', 90, [(0, P.deep, 0), (100, P.deep, 45)]), r=0, name='아래 빛')
    from .templates import BARS, PX
    for i, hh in enumerate(BARS):
        S.box((i * 44 - 4) * PX, H - hh * PX * 0.6, 31 * PX, hh * PX * 0.6, ('grad', 90, [(0, P.main2, 22), (100, P.main2, 4)]), r=0.04, name='배경 막대')


@template('toc-arrow', 'toc', 'arrow')
def toc_icon_left(S, t, photos):
    _dark_bars(S)
    S.text(W - 3.83, 0.58, 3.0, 0.3, t.get('org', ''), 12, WHITE, True, 'r', 'm', name='회사 이름')
    S.text(0.83, 0.75, 7, 0.9, t.get('heading', 'Contents'), 42, WHITE, True, name='목차 제목')
    if t.get('desc'):
        S.text(0.83, 1.75, 8, 0.32, t['desc'], 12, mix(WHITE, P.dark, 0.25), True, name='목차 설명')
    big_icon(S, t.get('icon'), 3.2, 4.35, 3.2, floor=False)
    _grid3(S, t['items'], 5.55, 2.95)


@template('toc-icon-right', 'toc', 'arrow')
def toc_icon_right(S, t, photos):
    _dark_bars(S)
    S.text(W - 3.83, 0.58, 3.0, 0.3, t.get('org', ''), 12, WHITE, True, 'r', 'm', name='회사 이름')
    S.text(0.83, 0.75, 7, 0.9, t.get('heading', 'Contents'), 42, WHITE, True, name='목차 제목')
    if t.get('desc'):
        S.text(0.83, 1.75, 8, 0.32, t['desc'], 12, mix(WHITE, P.dark, 0.25), True, name='목차 설명')
    _grid3(S, t['items'], 0.83, 3.25)
    big_icon(S, t.get('icon'), 10.3, 4.65, 3.2, floor=False)


@template('toc-index', 'toc', 'solid')
def toc_index(S, t, photos):
    S.box(0, 0, 4.1, H, ('grad', 90, [(0, P.deep), (100, P.main2)]), r=0, name='진한 기둥')
    S.box(0.95, 5.6, 0.9, 0.9, None, line=mix(WHITE, P.main, 0.4), lw=0.75, r=0, shape=MSO_SHAPE.HEXAGON, name='선 도형')
    logo(S, 0.83, 0.62, t.get('org', ''), dark=True)
    S.text(0.6, 2.05, 3.4, 0.95, [[('Index', {'color': WHITE}), ('.', {'color': P.dark})]], 44, WHITE, True, name='목차 제목')
    if t.get('desc'):
        S.text(0.62, 3.1, 3.3, 0.5, t['desc'], 10, WHITE, name='목차 설명')
    nrow = (len(t['items']) + 1) // 2; rh = min(1.65, 5.6 / nrow); y0 = (H - rh * nrow) / 2 + 0.1
    compact = rh < 1.2
    for i, it in enumerate(t['items']):
        x = 4.9 + (i % 2) * 3.95; y = y0 + (i // 2) * rh
        S.line(x, y, x + 3.5, y, P.line, 0.75)
        S.text(x, y + 0.12, 0.8, 0.55, f'{i + 1:02d}', 22 if compact else 26, P.main, True, name='번호')
        S.text(x + 0.82, y + 0.17, 2.6, 0.32, it['title'], 13 if compact else 13.5, P.ink, True, name='항목 제목')
        sub = it.get('sub', [])
        S.text(x + 0.82, y + 0.5, 2.6, rh - 0.55, (' · '.join(sub) if compact else ['· ' + s for s in sub]), 9.5, P.muted, name='세부')


@template('toc-arc', 'toc', 'circle')
def toc_arc(S, t, photos):
    cx, cy, R = -1.6, 3.75, 6.75
    photo(S, _ph(photos, 0, '/presentation/samples/photo-batdam-hills.webp'), cx - R, cy - R, 2 * R, 2 * R, oval=True, name='반원 사진')
    S.oval(cx - R, cy - R, 2 * R, 2 * R, ('grad', 45, [(0, P.main, 88), (100, P.deep, 92)]), name='반원 색')
    logo(S, 0.83, 0.62, t.get('org', ''), dark=True)
    S.text(0.83, 3.05, 4, 0.8, t.get('heading', 'Contents'), 30, WHITE, True, name='목차 제목')
    if t.get('desc'):
        S.text(0.83, 3.8, 4, 0.3, t['desc'], 9.5, WHITE, name='목차 설명')
    items = t['items']; n = len(items)
    for i, it in enumerate(items):
        y = 1.15 + i * (5.2 / max(n - 1, 1)); x = cx + math.sqrt(max(R * R - (y - cy) ** 2, 0)) + 0.1
        S.oval(x - 0.38, y - 0.38, 0.76, 0.76, P.dark if i == 0 else WHITE, line=None if i == 0 else P.line, shadow='card', name='번호 원')
        S.text(x - 0.38, y - 0.38, 0.76, 0.76, f'{i + 1:02d}', 13, WHITE if i == 0 else P.main, True, 'c', 'm', name='번호')
        S.text(x + 0.6, y - 0.3, 12.2 - x - 1.4, 0.32, it['title'], 13.5, P.ink, True, name='항목 제목')
        S.text(x + 0.6, y + 0.04, 12.2 - x - 1.4, 0.26, ' · '.join(it.get('sub', [])), 9, P.muted, name='세부')
        if it.get('page'):
            S.text(11.5, y - 0.2, 0.7, 0.3, it['page'], 10, P.muted, True, 'r', name='쪽')
        S.line(x + 0.6, y + 0.48, 12.2, y + 0.48, P.line, 0.75)


@template('toc-cards', 'toc', 'icon')
def toc_cards(S, t, photos):
    _soft_bg(S)
    logo(S, 0.83, 0.62, t.get('org', ''))
    S.text(0, 1.05, W, 0.8, t.get('heading', 'Contents'), 32, P.ink, True, 'c', name='목차 제목')
    if t.get('desc'):
        S.text(0, 1.8, W, 0.3, t['desc'], 10.5, P.muted, align='c', name='목차 설명')
    items = t['items']; n = len(items); gap = 0.22; cw = min(2.12, (11.5 - gap * (n - 1)) / n)
    x0 = (W - (cw * n + gap * (n - 1))) / 2
    for i, it in enumerate(items):
        x = x0 + i * (cw + gap); on = i == 0
        if on:
            S.box(x, 2.95, cw, 2.85, P.HERO, r=0.16, shadow='orange', name='첫 카드')
        else:
            S.card(x, 2.95, cw, 2.85, name='목차 카드', r=0.16)
        S.icon(it.get('icon') or 'analysis-search', x + cw / 2, 3.75, 0.98)
        S.label(x + cw / 2 - 0.22, 4.38, 0.44, 0.22, f'{i + 1:02d}', fill=WHITE if on else P.dark, color=P.deep if on else WHITE, size=8)
        S.text(x + 0.1, 4.68, cw - 0.2, 0.32, it['title'], 12, WHITE if on else P.ink, True, 'c', name='항목 제목')
        S.text(x + 0.1, 5.0, cw - 0.2, 0.6, it.get('sub', []), 9, WHITE if on else P.muted, align='c', name='세부')


@template('toc-rows', 'toc', 'icon')
def toc_rows(S, t, photos):
    logo(S, 0.83, 0.62, t.get('org', ''))
    S.text(0.83, 1.2, 3.2, 0.75, t.get('heading', 'Contents'), 32, P.ink, True, name='목차 제목')
    if t.get('desc'):
        S.text(4.0, 1.42, 6, 0.4, t['desc'], 10.5, P.muted, anchor='m', name='목차 설명')
    items = t['items']; row = min(0.92, 4.75 / len(items)); y0 = 2.2
    S.line(0.83, y0, 12.33, y0, P.line, 0.75)
    for i, it in enumerate(items):
        y = y0 + i * row
        S.text(0.83, y, 1.1, row, f'{i + 1:02d}', 28 if row >= 0.7 else 20, P.ink if i == 0 else P.main, True, anchor='m', name='번호')
        S.text(2.05, y, 3.5, row, it['title'], 15 if row >= 0.7 else 13.5, P.ink, True, anchor='m', name='항목 제목')
        x = 5.85
        for s in it.get('sub', []):
            w = tw(s, 8.5) + 0.32
            S.label(x, y + row / 2 - 0.14, w, 0.28, s, fill=P.tint, color=P.main, size=8.5); x += w + 0.1
        if it.get('page'):
            S.text(11.6, y, 0.73, row, it['page'], 10, mix(P.main, WHITE, 0.4), True, 'r', 'm', name='쪽')
        S.line(0.83, y + row, 12.33, y + row, P.line, 0.75)


# ═════════════ 마무리 ═════════════
@template('closing-thanks', 'closing', 'icon')
def closing_thanks(S, d, photos):
    _soft_bg(S)
    S.oval(-1.2, -1.4, 4.2, 4.2, (P.main2, 10), name='흐린 빛'); S.oval(10.6, 4.8, 4.0, 4.0, (P.main2, 10), name='흐린 빛')
    logo(S, W / 2 - 0.65, 0.62, d.get('org', ''))
    S.oval(W / 2 - 0.82, 1.35, 1.64, 1.64, WHITE, shadow='card', name='아이콘 받침')
    S.picture(icon_path(d.get('icon') or DEF_ICON), W / 2 - 0.58, 1.59, 1.16, 1.16, name='대표 아이콘')
    S.text(0, 3.22, W, 0.3, d.get('thanks', 'THANK YOU'), 11, P.main, True, 'c', name='감사 영문', spc=4)
    S.text(0, 3.5, W, 1.1, d.get('thanksKo', '감사합니다'), 54, P.main, True, 'c', name='감사 인사')
    if d.get('line'):
        S.text(0, 4.85, W, 0.35, d['line'], 12, P.muted, align='c', name='감사 한 줄')
    vals = [d.get('presenter')] + list(d.get('contacts', []))
    ws = [tw(v, 9.5) + 0.55 for v in vals if v]
    x = (W - sum(ws) - 0.15 * (len(ws) - 1)) / 2
    for k, v in enumerate([v for v in vals if v]):
        if k == 0:
            S.label(x, 5.5, ws[k], 0.44, v, fill=P.HERO_H, size=9.5, shadow='orange')
        else:
            S.label(x, 5.5, ws[k], 0.44, v, fill=WHITE, color=P.ink, size=9.5, line=P.line, shadow='soft')
        x += ws[k] + 0.15


@template('closing-circle', 'closing', 'circle')
def closing_circle(S, d, photos):
    _circle_art(S)
    logo(S, 0.83, 0.62, d.get('org', ''), dark=True)
    t = S.text(0.92, 1.45, 8, 1.1, d.get('thanks', 'THANK YOU'), 52, WHITE, True, name='감사 영문')
    for r in t.text_frame.paragraphs[0].runs:
        r.font.italic = True
    S.text(0.92, 2.55, 6, 0.55, d.get('thanksKo', '감사합니다'), 22, _light_accent(), True, name='감사 인사')
    S.line(0.92, 3.3, 3.95, 3.3, mix(WHITE, P.deep, 0.4), 1)
    if d.get('line'):
        S.text(0.92, 3.5, 7, 0.3, d['line'], 10.5, WHITE, name='감사 한 줄')
    S.text(0.92, 4.05, 7, 0.3, '     '.join(v for v in [d.get('presenter')] + list(d.get('contacts', [])) if v), 10, WHITE, True, name='연락처')


@template('closing-message', 'closing', 'photo')
def closing_message(S, d, photos):
    photo(S, _ph(photos, 0, '/presentation/samples/photo-jeju-olle.webp'), 0, 0, W, H, name='배경 사진')
    S.box(0, 0, 10.5, H, ('grad', 0, [(0, P.main, 94), (55, P.main, 78), (100, P.main, 0)]), r=0, name='글자 가독용 막')
    S.text(W - 3.83, 0.58, 3.0, 0.3, d.get('org', ''), 12, WHITE, True, 'r', 'm', name='회사 이름')
    if d.get('label'):
        S.label(0.83, 0.55, 1.0, 0.36, d['label'], fill=P.dark, size=9.5)
    if d.get('heading'):
        S.text(0.83, 1.2, 9, 0.45, d['heading'], 18, WHITE, True, name='마무리 한 줄')
    y = 2.3
    for pt in d.get('points', []):
        S.box(0.85, y + 0.17, 0.12, 0.12, P.dark, r=0.02, name='점')
        S.text(1.1, y, 7, 0.45, pt, 20, WHITE, True, anchor='m', name='우리의 힘'); y += 0.68
    if d.get('message'):
        S.text(0.83, y + 0.25, 8, 1.1, _title_runs(d['message'], d.get('accent'), WHITE, P.dark, 24), 24, WHITE, True, name='다짐', lsp=1.15)
    if d.get('quote'):
        S.text(0.83, 6.0, 0.4, 0.5, '“', 28, P.dark, True, name='따옴표')
        S.text(1.25, 6.08, 6, 0.6, d['quote'], 11, WHITE, name='슬로건')


# ───────────── 사진 배경형 목차·마무리 (cover-photo / cover-photo-dark 와 같은 사진·흐림·글자 자리) ─────────────
def _photo_bg(S, photos, dark):
    """사진 배경형 바탕. dark 면 어두운 판 색을, 아니면 None 을 돌려준다."""
    if not dark:
        photo(S, _ph(photos, 0, '/presentation/samples/jeju-sunset.webp'), 3.5, 0, W - 3.5, H, name='배경 사진')
        S.box(0, 0, 10.0, H, ('grad', 0, [(0, WHITE, 100), (37, WHITE, 100), (54, WHITE, 90), (78, WHITE, 42), (100, WHITE, 0)]), r=0, name='글자 가독용 막')
        return None
    pd = mix(P.deep, '0B0F17', 0.65)
    S.box(0, 0, W, H, pd, r=0, name='어두운 바탕')
    photo(S, _ph(photos, 0, '/presentation/samples/photo-batdam-sunset.webp'), 0, 0, W, H, name='배경 사진')
    S.box(0, 0, W, H, ('grad', 0, [(0, pd, 100), (30, pd, 94), (46, pd, 72), (60, pd, 32), (74, pd, 0)]), r=0, name='글자 가독용 막')
    return pd


def _toc_photo(S, t, photos, dark):
    pd = _photo_bg(S, photos, dark)
    fc = WHITE if dark else P.ink
    sc = mix(WHITE, pd, 0.22) if dark else P.muted
    nc = mix(P.main2, WHITE, 0.45) if dark else P.main
    lc = mix(pd, WHITE, 0.25) if dark else P.line
    logo(S, 0.83, 0.62, t.get('org', ''), dark=dark)
    S.text(0.83, 1.1, 6.2, 0.8, [[(t.get('heading', 'Contents'), {'color': fc}), ('.', {'color': nc})]], 38, fc, True, name='목차 제목')
    if t.get('desc'):
        S.text(0.83, 1.95, 6.2, 0.35, t['desc'], 12, sc, name='목차 설명')
    items = t['items']; n = len(items); x, y, w = 0.83, 2.72, 6.25
    row = min(0.78, 4.25 / n)
    for i, it in enumerate(items):
        ry = y + i * row
        S.line(x, ry, x + w, ry, lc, 0.75, name='나눔 선')
        S.text(x, ry, 0.6, row, f'{i + 1:02d}', 16, nc, True, anchor='m', name='번호')
        sub = ' · '.join(it.get('sub', []))
        if sub and row >= 0.62:
            S.text(x + 0.72, ry + row / 2 - 0.33, w - 1.5, 0.36, it['title'], 15, fc, True, anchor='b', name='항목 제목')
            S.text(x + 0.72, ry + row / 2 + 0.04, w - 1.5, 0.28, sub, 10, sc, name='세부')
        else:
            S.text(x + 0.72, ry, w - 1.5, row, it['title'] + (f'   {sub}' if sub else ''), 14, fc, True, anchor='m', name='항목 제목')
        if it.get('page'):
            S.text(x + w - 0.7, ry, 0.7, row, it['page'], 10.5, sc, True, 'r', 'm', name='쪽')


@template('toc-photo', 'toc', 'photo')
def toc_photo(S, t, photos):
    """사진 배경형 목차: 표지 cover-photo 와 같은 사진·흰 흐림, 왼쪽 Contents 아래 번호 목록"""
    _toc_photo(S, t, photos, False)


@template('toc-photo-dark', 'toc', 'photo')
def toc_photo_dark(S, t, photos):
    """어두운 사진 배경형 목차: 표지 cover-photo-dark 와 같은 어두운 흐림 + 흰 목록"""
    _toc_photo(S, t, photos, True)


def _closing_photo(S, d, photos, dark):
    pd = _photo_bg(S, photos, dark)
    fc = WHITE if dark else P.ink
    sc = mix(WHITE, pd, 0.22) if dark else P.muted
    logo(S, 0.83, 0.62, d.get('org', ''), dark=dark)
    th = d.get('thanks', 'THANK YOU')
    if dark:
        _pill(S, 0.83, 2.1, th, fill=(WHITE, 14), color=WHITE, size=10, h=0.38, line=mix(pd, WHITE, 0.45), shadow=None)
    else:
        _pill(S, 0.83, 2.1, th, size=9.5, h=0.36, shadow='orange')
    S.text(0.83, 2.75, 7.2, 0.85, d.get('thanksKo', '감사합니다'), 40, fc, True, name='감사 인사')
    if d.get('line'):
        S.text(0.83, 3.8, 7, 0.4, d['line'], 12.5, sc, name='감사 한 줄')
    info = '     '.join(v for v in [d.get('presenter')] + list(d.get('contacts', [])) if v)
    if info:
        S.text(0.83, 6.6, 8, 0.3, info, 10, sc, name='연락처')


@template('closing-photo', 'closing', 'photo')
def closing_photo(S, d, photos):
    """사진 배경형 마무리: 표지 cover-photo 와 같은 자리에 THANK YOU 알약 · 감사합니다 · 한 줄 · 연락처"""
    _closing_photo(S, d, photos, False)


@template('closing-photo-dark', 'closing', 'photo')
def closing_photo_dark(S, d, photos):
    """어두운 사진 배경형 마무리: 표지 cover-photo-dark 와 같은 배치 · 흰 글자"""
    _closing_photo(S, d, photos, True)


# ═════════════ 간지 (계열별 전략 구분 장) ═════════════
def _progress(S, x, y, n, cur, dark=True):
    for k in range(n):
        on = k == cur
        S.label(x + k * 0.62, y, 0.52, 0.24, f'{k + 1:02d}', fill=(P.HERO if on else ((WHITE, 18) if dark else P.tint)),
                color=WHITE if on or dark else P.main, size=8.5, name=f'진행 {k + 1}')


def _divider_text(S, d, x, y, w, dark=True, prog_y=6.65):
    fc = WHITE if dark else P.ink
    S.text(x, y, 3, 1.2, d.get('no', '01'), 72, _light_accent() if dark else P.main, True, name='큰 번호')
    if d.get('label'):
        S.text(x, y + 1.35, w, 0.32, d['label'], 12, mix(WHITE, P.dark, 0.2) if dark else P.main, True, name='라벨')
    S.text(x, y + 1.75, w, 1.3, d['title'], 30, fc, True, name='간지 제목', lsp=1.1)
    if d.get('desc'):
        S.text(x, y + 3.1, w, 0.9, d['desc'], 12, mix(WHITE, P.dark, 0.2) if dark else P.muted, name='간지 설명', lsp=1.3)
    if d.get('total'):
        _progress(S, x, prog_y, d['total'], int(d.get('no', '1')) - 1, dark)


@template('divider-photo', 'divider', 'photo')
def divider_photo(S, d, photos):
    """사진 중심 계열 간지: cover-photo-dark 와 같은 어두운 사진 배경 + 흰 글자"""
    pd = mix(P.deep, '0B0F17', 0.65)
    S.box(0, 0, W, H, pd, r=0, name='어두운 바탕')
    photo(S, _ph(photos, 0, '/presentation/samples/photo-batdam-sunset.webp'), 0, 0, W, H, name='배경 사진')
    S.box(0, 0, W, H, ('grad', 0, [(0, pd, 100), (30, pd, 94), (46, pd, 72), (60, pd, 32), (74, pd, 0)]), r=0, name='글자 가독용 막')
    _divider_text(S, d, 0.83, 1.2, 6.2)


@template('divider-split', 'divider', 'split')
def divider_split(S, d, photos):
    _split_art(S, _ph(photos, 0, '/presentation/samples/photo-jeju-coast.webp'), 3.55, (1.15, 1.6, 4.55, 4.3))
    _divider_text(S, d, 6.65, 1.2, 6.0, dark=False)


@template('divider-arrow', 'divider', 'arrow')
def divider_arrow(S, d, photos):
    _arrow_art(S)
    S.text(0.83, 0.9, 3, 1.2, d.get('no', '01'), 72, _light_accent(), True, name='큰 번호')
    if d.get('label'):
        S.text(0.83, 2.25, 7, 0.32, d['label'], 12, mix(WHITE, P.dark, 0.2), True, name='라벨')
    S.text(0.83, 2.65, 7.5, 1.3, d['title'], 30, WHITE, True, name='간지 제목', lsp=1.1)
    if d.get('desc'):
        S.text(0.83, 4.0, 6.5, 0.9, d['desc'], 12, mix(WHITE, P.dark, 0.2), name='간지 설명', lsp=1.3)
    if d.get('total'):
        _progress(S, 0.83, 6.65, d['total'], int(d.get('no', '1')) - 1)


@template('divider-icon', 'divider', 'icon')
def divider_icon(S, d, photos):
    _soft_bg(S)
    S.oval(9.1, 1.4, 4.7, 4.7, mix(P.main, WHITE, 0.92), name='흐린 원')
    big_icon(S, d.get('icon'), 10.45, 3.6, 3.0)
    _divider_text(S, d, 0.83, 1.2, 7.0, dark=False)


@template('divider-circle', 'divider', 'circle')
def divider_circle(S, d, photos):
    _circle_art(S)
    _divider_text(S, d, 0.92, 0.75, 6.5, prog_y=4.9)


@template('divider-solid', 'divider', 'solid')
def divider_solid(S, d, photos):
    S.box(0, 0, W, H, ('grad', 35, [(0, P.deep), (100, mix(P.main2, WHITE, 0.1))]), r=0, name='진한 색 바탕')
    for (x, y, dd) in ((10.4, 0.7, 2.6), (10.9, 4.4, 1.85), (9.25, 5.8, 1.3)):
        S.box(x, y, dd, dd * 0.9, None, line=mix(WHITE, P.main, 0.3), lw=0.75, r=0, shape=MSO_SHAPE.HEXAGON, name='선 도형')
    _divider_text(S, d, 0.83, 1.2, 8.0)


# 간지 샘플 (ispark 에는 간지 템플릿이 없어 여기서 정의)
DIVIDER_SAMPLE = {'no': '02', 'total': 5, 'label': '전략 02 · 제도와 시스템 반영',
                  'title': ['제도가 그대로', '화면이 되도록'], 'desc': '컨설팅에서 정한 평가 기준을 기능 단위로 나누어 요구사항에 매핑합니다.'}
