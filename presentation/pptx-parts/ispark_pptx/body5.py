"""웹에만 있던 본문 파츠의 PowerPoint 짝 (2026-12-22).
Vue 짝: src/presentation/sections (같은 id). 데이터 형식·샘플은 catalog.json."""
from .core import P, WHITE, mix
from .registry import part
from .body2 import _em
from .body4 import _ln


def _deepen(i, n):
    """단계가 갈수록 깊어지는 색. (그라데이션, 글자가 흰색이어야 하는가)"""
    t = i / max(1, n - 1)
    f = lambda v: mix(mix(P.main, WHITE, .34), P.main, v / .6) if v < .6 else mix(P.main, P.deep, (v - .6) / .4)
    return ('grad', 60, [(0, f(max(0, t - .12))), (100, f(min(1, t + .1)))])


def _wide(t, size, w):
    """글 한 줄이 w 인치 안에 들어가는가"""
    return _em(t) * size / 72 <= w


@part('stair-blocks')
def stair_blocks(S, d, x, y, w, h):
    """오르는 단계 블록 3~5: 블록이 높아지고 색이 깊어진다. 설명은 블록 위.
    note(블록 안 짧은 글: 산출물·다음 단계 조건)는 선택, d['noteLabel'] 은 그 이름표. h 3.4 이상 권장."""
    st = d['steps']; n = len(st); g = .12; bw = (w - g * (n - 1)) / n; tw = bw - .16
    rows = max(sum(1 if _wide(t, 12, tw) else 2 for t in s['lines']) for s in st)
    head = .36; th = head + .06 + .235 * rows + .1
    lo = 1.62 if any(s.get('note') for s in st) else .9; hi = max(lo + .5, h - th)
    for i, s in enumerate(st):
        bx = x + i * (bw + g); bh = lo + (hi - lo) * i / max(1, n - 1); by = y + h - bh; nm = s['title']; last = i == n - 1
        r = sum(1 if _wide(t, 12, tw) else 2 for t in s['lines']); ty = by - (head + .06 + .235 * r + .1)
        S.label(bx + .04, ty + .04, .68, .27, f'Step {i + 1}', fill=P.POINT if last else P.main, size=9.5, name=f'단계 {i + 1}')
        S.text(bx + .8, ty, bw - .8, head, nm, 14, P.ink, True, anchor='m', name=f'단계 이름 · {nm}')
        S.text(bx + .04, ty + head + .04, bw - .06, .235 * r + .06, s['lines'], 12, P.muted, name=f'설명 · {nm}', lsp=1.12)
        S.box(bx, by, bw, bh, _deepen(i, n), r=.12, shadow='card', name=f'블록 · {nm}')
        q = .56
        S.icon(s.get('icon'), bx + bw - .16 - q / 2, by + .16 + q / 2, q)
        c = WHITE   # Vue 와 같이 단계 상관없이 흰 글자
        if s.get('note'):
            S.text(bx + .18, by + bh - .98, bw - .95 if bh < 1.8 else bw - .3, .24, d.get('noteLabel', ''), 10.5, mix(c, P.main, .2), True, anchor='m', name=f'이름표 · {nm}')
            S.text(bx + .18, by + bh - .72, bw - .3, .6, s['note'], 13, c, True, anchor='t', name=f'블록 글 · {nm}', lsp=1.12)
        else:
            S.text(bx + .18, by + bh - .7, bw - .3, .22, f'Step {i + 1}.', 10, c, name=f'번호 · {nm}')
            S.text(bx + .18, by + bh - .47, bw - .3, .34, nm, 14, c, True, anchor='m', name=f'블록 이름 · {nm}')


@part('step-header-cards')
def step_header_cards(S, d, x, y, w, h):
    """STEP 머리 카드 3~4: 머리 알약 색이 단계마다 깊어진다. h 2.8 이상 권장."""
    st = d['steps']; n = len(st); g = .4; cw = (w - g * (n - 1)) / n; cy = y + .17
    need = max(sum((.28 if _wide(t, 12, cw - .75) else .5) + .1 for t in s['points']) for s in st)
    h = min(h, .17 + 1.36 + need + .2)   # 카드 아래가 비지 않게 내용만큼만
    for i, s in enumerate(st):
        cx = x + i * (cw + g); nm = s['title']; last = i == n - 1
        S.card(cx, cy, cw, h - .17, name=f'단계 칸 · {nm}', r=.16)
        S.label(cx + .2, y, cw - .4, .36, s.get('label') or f'STEP {i + 1:02d}', fill=_deepen(i, n), color=WHITE, size=11, name=f'머리 · {nm}')
        S.text(cx + .2, cy + .32, cw - .4, .44, nm, 19, P.main if last else P.ink, True, 'c', 'm', name=f'단계 이름 · {nm}')
        S.text(cx + .15, cy + .78, cw - .3, .3, s['subtitle'], 12, P.muted, True, 'c', 'm', name=f'부제 · {nm}')
        _ln(S, cx + .25, cy + 1.22, cx + cw - .25, cy + 1.22, P.line2, .75, dash='dash', name='구분선')
        yy = cy + 1.36
        for t in s['points']:
            hh = .28 if _wide(t, 12, cw - .75) else .5
            S.oval(cx + .28, yy + .105, .075, .075, P.main2, name='점')
            S.text(cx + .45, yy, cw - .65, hh, t, 12, P.ink, name=f'내용 · {nm}', lsp=1.15); yy += hh + .1
        if not last:
            S.chev(cx + cw + g / 2 - .08, cy + (h - .17) / 2 - .14, .16, .28, P.main2)


def _rows(s, size, w):
    """낱말 단위로 줄을 채웠을 때의 줄 수. \\u00a0 로 이은 낱말은 한 덩어리로 본다."""
    n = 0
    for ln in s.split('\n'):
        cur = ''; n += 1
        for wd in ln.split(' '):
            nxt = f'{cur} {wd}' if cur else wd
            if cur and _em(nxt.replace('\u00a0', ' ')) * size / 72 > w:
                n += 1; cur = wd
            else:
                cur = nxt
    return n


@part('kpi-text')
def kpi_text(S, d, x, y, w, h):
    """문장형 지표 카드 2~4: 옅은 판 + 구분 배지 · 지표 이름 · 목표 문장(강조 낱말) · 조건(선택).
    head: left(기본, 전폭 낮은 띠, h 1.2~1.5) | top(좁은 칸·두 줄 문장, h 1.8~2.1)."""
    it = d['items']; n = len(it); top = d.get('head') == 'top'; pad = .12; g = .13
    S.box(x, y, w, h, P.SOFT, r=.16, name='지표 판')
    if top:
        S.text(x + pad + .08, y + .06, w - .4, .34, d['title'].replace('\n', ' '), 14, P.main, True, anchor='m', name='지표 제목')
        ax, ay, aw, ah = x + pad, y + .44, w - 2 * pad, h - .44 - pad
    else:
        hw = max(_em(t) for t in d['title'].split('\n')) * 14 / 72 + .12
        S.text(x + .24, y, hw, h, d['title'], 14, P.main, True, anchor='m', name='지표 제목', lsp=1.18)
        ax = x + .24 + hw + .14; ay, aw, ah = y + pad, x + w - pad - ax, h - 2 * pad
    cw = (aw - g * (n - 1)) / n; q = min(.38 if top else .52, ah - .2)
    ox = .16 if top else .12 + q + .1      # 글이 시작하는 자리 (아이콘이 없는 칸은 .16)
    left = lambda t: ox if t.get('icon') else .16
    row = lambda s, size, t: _rows(s, size, cw - left(t) - .06)
    val = lambda t: t['value'].replace(t['highlight'], t['highlight'].replace(' ', '\u00a0')) if t.get('highlight') else t['value']
    lr = max(row(t['label'], 11, t) for t in it); vr = max(row(val(t), 14.3, t) for t in it)
    nr = max((row(t['note'], 11, t) for t in it if t.get('note')), default=0)
    tg = (max(.25, q + .02) if top else .29) if any(t.get('tag') or (top and t.get('icon')) for t in it) else 0
    need = tg + .2 * lr + .27 * vr + .2 * nr + .04
    if need > ah:
        import sys; print(f'[ispark_pptx] kpi-text 글이 칸보다 {need - ah:.2f}in 깁니다. h 를 키우거나 head=top 으로.', file=sys.stderr)
    y0 = ay + max(.04, (ah - need) / 2)
    for i, t in enumerate(it):
        cx = ax + i * (cw + g); nm = t['label'].replace('\n', ' '); tx = cx + left(t); tw = cw - left(t) - .06; yy = y0
        S.card(cx, ay, cw, ah, name=f'지표 칸 · {nm}', r=.12, shadow='soft')
        if t.get('icon'):
            S.icon(t['icon'], cx + cw - .1 - q / 2 if top else cx + .12 + q / 2, y0 + q / 2 - .03 if top else ay + ah / 2, q)
        if t.get('tag'):
            S.label(tx, yy, _em(t['tag']) * 10 / 72 + .26, .24, t['tag'], fill=mix(P.main, WHITE, .82), color=P.deep, size=10, name=f'구분 · {nm}')
        yy += tg
        S.text(tx, yy, tw, .2 * lr, t['label'], 11, P.muted, anchor='b', name=f'지표 이름 · {nm}', lsp=1.05); yy += .2 * lr + .02
        hl = t.get('highlight'); ps = []
        for ln in t['value'].split('\n'):
            if hl and hl in ln:
                a, b = ln.split(hl, 1); ps.append([s for s in (a, (hl.replace(' ', '\u00a0'), {'size': 14.5, 'color': P.main}), b) if s])   # 강조 낱말은 중간에서 줄이 바뀌지 않게
            else:
                ps.append([ln])
        S.text(tx, yy, tw, .27 * vr, ps, 14, P.ink, True, name=f'목표 · {nm}', lsp=1.05); yy += .27 * row(val(t), 14.3, t)
        if t.get('note'):
            S.text(tx, yy, tw, .2 * nr, t['note'], 11, P.muted, name=f'조건 · {nm}', lsp=1.05)


@part('kpi-tiles')
def kpi_tiles(S, d, x, y, w, h):
    """핵심 수치 타일: 왼쪽 설명 한 칸 + 수치 2~4. h 2.4 이상 권장."""
    g = .2; lw = w * .33; l = d['lead']; q = min(1.0, h * .34)
    S.box(x, y, lw, h, P.HERO, r=.18, shadow='card', name='설명 칸')
    bl = 1 if _wide(l['body'], 12, lw - .6) else 2 if _wide(l['body'], 12, (lw - .6) * 1.9) else 3
    hh = q + .16 + .4 + .06 + .23 * bl; ty = y + max(.12, (h - hh) / 2)
    S.icon(l['icon'], x + .3 + q / 2, ty + q / 2, q)
    S.text(x + .3, ty + q + .16, lw - .5, .4, l['title'], 17, WHITE, True, anchor='m', name='설명 제목')
    S.text(x + .3, ty + q + .62, lw - .55, .23 * bl + .08, l['body'], 12, mix(WHITE, P.main, .12), name='설명', lsp=1.15)
    ts = d['tiles']; two = len(ts) > 2; cols = 2; rows = 2 if two else 1; gw = .16
    tx = x + lw + g; tw = (w - lw - g - gw) / cols; th = (h - gw * (rows - 1)) / rows
    for i, t in enumerate(ts):
        wide = len(ts) == 3 and i == 2
        cx = tx + (i % cols) * (tw + gw); cy = y + (i // cols) * (th + gw); cw = tw * 2 + gw if wide else tw; nm = t['label']
        S.card(cx, cy, cw, th, name=f'수치 칸 · {nm}', r=.16); m = cy + (th - 1.0) / 2
        S.text(cx + .25, m, cw - 1.6 if t.get('delta') else cw - .4, .64, [[(t['value'], {'size': 32, 'bold': True, 'color': P.main}), (' ' + t['unit'], {'size': 14, 'bold': True, 'color': P.main})]], 14, P.main, True, anchor='m', name=f'수치 · {nm}')
        S.text(cx + .25, m + .66, cw - .4, .32, nm, 13, P.ink, True, anchor='m', name=f'라벨 · {nm}')
        if t.get('delta'):
            dw = _em(t['delta']) * 10 / 72 + .3
            S.label(cx + cw - dw - .16, cy + .16, dw, .27, t['delta'], fill=mix(P.pt, WHITE, .87), color=P.pt, size=10, name=f'변화 · {nm}')


@part('org-chart')
def org_chart(S, d, x, y, w, h):
    """수행 조직도: 책임자 → 팀 2~5(팀원 2~4), 양옆 점선은 협의·보조. h 3.2 이상 권장."""
    t = d['top']; tw = max(3.3, max(_em(t['role']) * 15, _em(t['name']) * 11.5) / 72 + 1.35); th = .92; cx = x + w / 2; lc = P.main2
    sides = (d.get('sides') or [])[:2]
    for i, s in enumerate(sides):
        sw = min((w - tw) / 2 - .5, max(_em(s['role']) * 13, _em(s['name']) * 11) / 72 + .5); sx = cx - tw / 2 - .5 - sw if i == 0 else cx + tw / 2 + .5
        _ln(S, sx + sw if i == 0 else cx + tw / 2, y + th / 2, cx - tw / 2 if i == 0 else sx, y + th / 2, lc, 1.5, dash='dash', name='협의 선')
        S.box(sx, y + .1, sw, th - .2, WHITE, line=lc, lw=1.25, r=.14, dash='dash', name=f'협의 칸 · {s["role"]}')
        S.text(sx + .1, y + .1, sw - .2, th - .2, [[(s['role'], {'bold': True, 'size': 13, 'color': P.main})], s['name']], 11, P.muted, align='c', anchor='m', name=f'협의 · {s["role"]}', lsp=1.2)
    ts = d['teams']; n = len(ts); g = .2; cw = (w - g * (n - 1)) / n; ly = y + th + .24; cy = ly + .24; ch = y + h - cy
    _ln(S, cx, y + th, cx, ly, lc, 1.75, name='조직 선')
    _ln(S, x + cw / 2, ly, x + w - cw / 2, ly, lc, 1.75, name='조직 가로선')
    S.box(cx - tw / 2, y, tw, th, P.HERO, r=.16, shadow='card', name='책임자 칸')
    S.icon(t['icon'], cx - tw / 2 + .16 + .33, y + th / 2, .66)
    S.text(cx - tw / 2 + .98, y, tw - 1.1, th, [[(t['role'], {'bold': True, 'size': 15})], t['name']], 11.5, WHITE, anchor='m', name='책임자', lsp=1.2)
    k = max(len(t['members']) for t in ts); mh = min(.42, (ch - .42 - .24) / k - .08); ch = .42 + .24 + k * (mh + .08) - .08
    for i, t in enumerate(ts):
        tx = x + i * (cw + g); nm = t['name']
        _ln(S, tx + cw / 2, ly, tx + cw / 2, cy, lc, 1.75, name='팀 선')
        S.card(tx, cy, cw, ch, name=f'팀 칸 · {nm}', r=.12)
        S.box(tx, cy, cw, .42, ('grad', 45, [(0, P.main), (100, mix(P.main, P.main2, .45))]), r=.12, name=f'팀 머리 · {nm}')
        S.text(tx, cy, cw, .42, nm, 13.5, WHITE, True, 'c', 'm', name=f'팀 이름 · {nm}')
        for j, m in enumerate(t['members']):
            my = cy + .54 + j * (mh + .08)
            S.box(tx + .14, my, cw - .28, mh, mix(P.main, WHITE, .93), r=.08, name='역할 바탕')
            S.text(tx + .14, my, cw - .28, mh, m, 12, P.ink, align='c', anchor='m', name=f'역할 · {m}')


@part('risk-response')
def risk_response(S, d, x, y, w, h):
    """리스크와 대응 3~5행: 왼쪽 위험(등급 상·중·하) → 오른쪽 대응. 행 높이 0.42 이상."""
    rows = d['rows']; n = len(rows); gw = .56; cw = (w - gw) / 2; hh = .34; g = .13
    S.label(x, y, 1.35, .3, '예상 리스크', fill=mix(P.main, WHITE, .86), color=P.deep, size=11, name='머리 · 리스크')
    S.label(x + cw + gw, y, 1.15, .3, '대응 방안', fill=P.HERO, size=11, name='머리 · 대응')
    rh = min(.72, (h - hh - .08 - g * (n - 1)) / n); fills = {'상': P.POINT, '중': P.main, '하': mix(P.muted, WHITE, .3)}
    for i, r in enumerate(rows):
        ry = y + hh + .08 + i * (rh + g); rx = x + cw + gw; q = min(.36, rh - .1)
        S.card(x, ry, cw, rh, name=f'리스크 칸 {i + 1}', r=.12)
        S.label(x + .16, ry + (rh - q) / 2, q, q, r['level'], fill=fills.get(r['level'], P.main), size=11.5, r=.09, name=f'등급 {i + 1}')
        S.text(x + .3 + q, ry, cw - q - .42, rh, r['risk'], 13, P.ink, anchor='m', name=f'리스크 {i + 1}')
        S.chev(x + cw + gw / 2 - .13, ry + rh / 2 - .11, .11, .22, P.main2); S.chev(x + cw + gw / 2 + .02, ry + rh / 2 - .11, .11, .22, P.main)
        S.box(rx, ry, cw, rh, ('grad', 90, [(0, WHITE), (100, mix(P.main, WHITE, .93))]), line=mix(P.main, WHITE, .7), r=.12, shadow='card', name=f'대응 칸 {i + 1}')
        S.oval(rx + .18, ry + rh / 2 - .13, .26, .26, P.main, name='확인 원')
        S.path([('M', (rx + .245, ry + rh / 2 + .005)), ('L', (rx + .295, ry + rh / 2 + .05)), ('L', (rx + .378, ry + rh / 2 - .045))], line=WHITE, lw=1.75, name='확인 표시')
        S.text(rx + .56, ry, cw - .68, rh, r['response'], 13, P.ink, True, anchor='m', name=f'대응 {i + 1}')


@part('layer-architecture')
def layer_architecture(S, d, x, y, w, h):
    """계층 아키텍처: 사용자 → 채널 → 업무 영역 → 공통 → 기반, 오른쪽 운영 패널은 선택. 한 장을 다 쓴다 (h 4.4 이상)."""
    side = d.get('side'); g = .12; mw = w - (1.55 + .16 if side else 0)
    sv = d.get('services'); fixed = .52 + .16 + .4 + (.46 + g if sv else 0) + .56 + g * 2
    # 1) 사용자
    a = d['actors']; S.card(x, y, mw, .52, name='사용자 층', r=.14); aw = mw / len(a)
    for i, t in enumerate(a):
        tw = _em(t['title']) * 11.5 / 72; ax = x + aw * i + (aw - tw - .44) / 2
        S.icon(t['icon'], ax + .18, y + .26, .36, shadow=None)
        S.text(ax + .42, y, tw + .25, .52, t['title'], 11.5, P.ink, True, anchor='m', name=f'사용자 · {t["title"]}', wrap=False)
    cx = x + mw / 2; cy = y + .52
    S.path([('M', (cx, cy + .03)), ('L', (cx + .11, cy + .13)), ('L', (cx - .11, cy + .13))], fill=P.main2, closed=True, name='위로 표시')
    # 2) 채널
    cy += .16; c = d['channels']; cw = (mw - .1 * (len(c) - 1)) / len(c)
    for i, t in enumerate(c):
        S.label(x + i * (cw + .1), cy, cw, .4, t, fill=('grad', 45, [(0, P.main), (100, mix(P.main, P.main2, .45))]), size=12, r=.1, name=f'채널 · {t}')
    # 3) 업무 영역
    cy += .4 + g; dh = h - fixed; ds = d['domains']; n = len(ds); pw = (mw - .24 - .1 * (n - 1)) / n
    S.box(x, cy, mw, dh, mix(P.main, WHITE, .95), line=P.line, r=.14, name='업무 층')
    k = max(len(t['items']) for t in ds); ih = min(.5, (dh - .24 - .4) / k - .06)
    for i, t in enumerate(ds):
        px = x + .12 + i * (pw + .1)
        S.label(px, cy + .12, pw, .34, t['title'], fill=mix(P.main, WHITE, .8), color=P.deep, size=11.5, r=.08, name=f'영역 · {t["title"]}')
        for j, m in enumerate(t['items']):
            S.label(px, cy + .53 + j * (ih + .06), pw, ih, m, fill=WHITE, color=P.ink, size=10.5, bold=False, r=.07, line=mix(P.main, WHITE, .82), name=f'기능 · {m}')
    cy += dh + g
    # 4) 공통
    if sv:
        S.box(x, cy, mw, .46, mix(P.main2, WHITE, .84), r=.12, name='공통 층')
        lw = _em(sv['label']) * 11 / 72 + .34; S.label(x + .1, cy + .09, lw, .28, sv['label'], fill=P.main, size=11, name='공통 이름')
        sx = x + lw + .2; sw = (mw - lw - .3 - .08 * (len(sv['items']) - 1)) / len(sv['items'])
        for i, m in enumerate(sv['items']):
            S.label(sx + i * (sw + .08), cy + .07, sw, .32, m, fill=WHITE, color=P.ink, size=11, r=.08, name=f'공통 · {m}')
        cy += .46 + g
    # 5) 기반
    b = d['base']; S.box(x, cy, mw, .56, P.HERO_H, r=.14, shadow='card', name='기반 층')
    lw = _em(b['label']) * 11.5 / 72 + .3; S.text(x + .16, cy, lw, .56, b['label'], 11.5, WHITE, True, anchor='m', name='기반 이름')
    sx = x + .16 + lw; sw = (mw - lw - .28 - .08 * (len(b['items']) - 1)) / len(b['items'])
    for i, t in enumerate(b['items']):
        bx = sx + i * (sw + .08); tw = _em(t['title']) * 11 / 72; ax = bx + max(.04, (sw - tw - .42) / 2)
        S.box(bx, cy + .08, sw, .4, (WHITE, 13), r=.09, name='기반 칸')
        S.icon(t['icon'], ax + .15, cy + .28, .3, shadow=None)
        S.text(ax + .36, cy, tw + .2, .56, t['title'], 11, WHITE, True, anchor='m', name=f'기반 · {t["title"]}', wrap=False)
    # 옆 패널
    if side:
        px = x + mw + .16; S.box(px, y, 1.55, h, P.HERO, r=.16, shadow='card', name='옆 패널')
        S.text(px, y + .2, 1.55, .36, side['title'], 14, WHITE, True, 'c', 'm', name='옆 패널 이름')
        m = len(side['items']); sh = (h - .7) / m
        for i, t in enumerate(side['items']):
            yy = y + .62 + i * sh + (sh - 1.02) / 2
            S.icon(t['icon'], px + .775, yy + .33, .66); S.text(px, yy + .7, 1.55, .32, t['title'], 12, WHITE, True, 'c', 'm', name=f'옆 패널 · {t["title"]}')
