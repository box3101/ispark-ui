"""입체 장면 카드 (2026-12-23). 한 갈래짜리 파츠: 1~4개를 나란히 놓고 색·아이콘만 바꿔 쓴다.
Vue 짝: src/presentation/sections (같은 id). 데이터 형식·샘플은 catalog.json."""
from .core import P, WHITE, mix
from .registry import part
from .body2 import _em
from .body6 import _glyph


@part('scene-card')
def scene_card(S, d, x, y, w, h):
    """구분·제목·기존 방식 → 돔 장면(입체 아이콘 1~2) → 단계 2~3 → 설명 → 효과(선택).
    색: tone(primary 기본·accent·secondary) 또는 color(직접 준 색). iconSet: orange·teal·lavender·navy 아이콘 묶음.
    폭 2.7~4.6 (더 넓으면 가운데 4.6 만 쓴다), h 3.0~4.0. 나란히 놓을 땐 같은 h, 간격 .3."""
    if w > 4.6:
        x += (w - 4.6) / 2; w = 4.6
    c = d['color'].lstrip('#').upper() if d.get('color') else {'accent': P.pt, 'secondary': mix(P.main2, P.main, .35)}.get(d.get('tone'), P.main)
    ink = mix(c, P.ink, .2); m = x + w / 2; nm = d['title']
    fit = lambda t, size, ww: min(size, max(11, ww * 72 / max(_em(t), .1)))      # 좁은 칸에서는 한 줄에 들어가게 줄인다
    th = .36 if d.get('tag') else 0; ah = .25 if d.get('asis') else 0; ST = .66
    bh = .23 * len(d['body'].split('\n')) + .1 if d.get('body') else 0
    rh = .36 if d.get('result') else 0
    top = y + th + .38 + ah + .04; scene = h - (top - y) - ST - bh - (rh + .04 if rh else 0) - .02
    if scene < .8:
        import sys; print(f'[ispark_pptx] scene-card 장면 높이가 {scene:.2f}in 입니다. h 를 {h + .8 - scene:.1f} 이상으로 키우세요.', file=sys.stderr); scene = max(scene, .5)
    if scene > 2.0:                     # 너무 높은 칸이면 장면만 늘리지 않고 가운데 둔다
        k = (scene - 2.0) / 2; y += k; top += k; scene = 2.0
    yst = top + scene; yy = y
    # 머리: 구분 · 제목 · 기존 방식
    if d.get('tag'):
        no = str(d['no']) if d.get('no') else ''; nw = .54 if no else 0
        tw = min(w, _em(d['tag']) * 11 / 72 + nw + .32); tx = m - tw / 2
        S.box(tx, yy, tw, .3, ('grad', 0, [(0, mix(c, WHITE, .72)), (100, mix(c, WHITE, .9))]), r=.15, name=f'구분 판 · {nm}')
        if no:
            S.label(tx, yy, .5, .3, no, fill=('grad', 45, [(0, mix(c, WHITE, .18)), (100, c)]), size=11, name=f'번호 · {nm}')
        S.text(tx + nw, yy, tw - nw - (.06 if no else 0), .3, d['tag'], 11, P.ink, True, 'c', 'm', name=f'구분 · {nm}')
    yy += th
    S.text(x, yy, w, .38, nm, fit(nm, 20, w - .1), ink, True, 'c', 'm', name=f'제목 · {nm}'); yy += .38
    if ah:
        S.text(x, yy, w, ah, [[('As-is  ', {'bold': True}), d['asis']]], 11, P.muted, align='c', anchor='m', name=f'기존 방식 · {nm}')
    # 장면: 돔 + 받침 + 입체 아이콘
    ax, aw = x + w * .06, w * .88; b = yst + .2; rx = aw * .3; ry = min(scene * .8, rx)
    S.path([('M', (ax, b)), ('L', (ax, top + ry)), ('C', (ax, top + ry * .4), (ax + rx * .4, top), (ax + rx, top)), ('L', (ax + aw - rx, top)),
            ('C', (ax + aw - rx * .4, top), (ax + aw, top + ry * .4), (ax + aw, top + ry)), ('L', (ax + aw, b))],
           fill=('grad', 90, [(0, mix(c, WHITE, .66)), (100, mix(c, WHITE, .93))]), closed=True, name=f'장면 배경 · {nm}')
    gl = min(scene * 1.15, aw * .5)
    S.oval(m - gl * .8, top + scene * .08, gl * 1.6, scene * .85, ('grad', 90, [(0, WHITE, 70), (100, WHITE, 10)]), name='장면 빛')
    dw, dh = aw * .62, .3; dy = yst - dh - .08
    S.oval(m - dw / 2, dy + .07, dw, dh, mix(c, WHITE, .7), shadow='soft', name='받침 옆면')
    S.oval(m - dw / 2, dy, dw, dh, ('grad', 90, [(0, mix(c, WHITE, .93)), (100, WHITE)]), line=WHITE, lw=1, name='받침 윗면')
    q = min(scene * .84, 1.3, aw * .42); base = dy + dh * .62; keep = P.icons; P.icons = d.get('iconSet') or keep
    try:
        S.icon(d['icon'], m - (q * .3 if d.get('sub') else 0), base - q / 2, q, ring=False, ratio=1, name=f'장면 · {nm}')
        if d.get('sub'):
            z = q * .62; S.icon(d['sub'], m + q * .42, base + .04 - z / 2, z, ring=False, ratio=1, name=f'장면 보조 · {nm}')
    finally:
        P.icons = keep
    # 단계
    S.box(x, yst, w, ST, ('grad', 90, [(0, mix(c, WHITE, .74)), (100, mix(c, WHITE, .86))]), line=WHITE, lw=1, r=.16, shadow='soft', name=f'단계 판 · {nm}')
    st = d['steps']; n = len(st); sg = .19; sw = (w - .18 - sg * (n - 1)) / n
    for j, s in enumerate(st):
        sx = x + .09 + j * (sw + sg); gx = .34 if s.get('glyph') and sw >= .98 else 0; ts = s['text'].replace('\n', ' ')
        S.box(sx, yst + .08, sw, ST - .16, WHITE, r=.09, shadow='soft', name=f'단계 칸 · {ts}')
        if gx:
            _glyph(S, s['glyph'], sx + .2, yst + ST / 2, .24, c)
        S.text(sx + gx, yst + .08, sw - gx - (.03 if gx else 0), ST - .16, s['text'], 11, P.ink, True, 'c', 'm', name=f'단계 · {ts}', lsp=1.02)
        if j < n - 1:
            S.chev(sx + sw + .05, yst + ST / 2 - .07, .09, .14, c)
    # 설명 · 효과
    yb = yst + ST + .06
    if bh:
        S.text(x, yb, w, bh - .06, d['body'], 12, P.ink, align='c', anchor='m', name=f'설명 · {nm}', lsp=1.1)
    if rh:
        yr = yst + ST + bh + .04; rw = min(w, _em(d['result']) * 14 / 72 + .84); r0 = m - rw / 2
        S.box(r0, yr, rw, rh, ('grad', 0, [(0, mix(c, WHITE, .8)), (100, mix(c, WHITE, .93))]), line=mix(c, WHITE, .5), lw=.75, r=rh / 2, shadow='soft', name=f'효과 판 · {nm}')
        S.oval(r0 + .07, yr + .05, rh - .1, rh - .1, ('grad', 45, [(0, mix(c, WHITE, .18)), (100, c)]), name='효과 표시')
        ox, oy = r0 + .02 + rh / 2, yr + rh / 2
        S.path([('M', (ox, oy - .065)), ('L', (ox, oy + .065))], line=WHITE, lw=1.5, name='아래 화살 줄기')
        S.path([('M', (ox - .05, oy + .015)), ('L', (ox, oy + .065)), ('L', (ox + .05, oy + .015))], line=WHITE, lw=1.5, name='아래 화살 촉')
        S.text(r0 + rh + .02, yr, rw - rh - .12, rh, d['result'], 14, ink, True, 'c', 'm', name=f'효과 · {nm}')
