"""장표 v3 에서 잘 나온 모양을 등록한 본문 파츠 (2026-12-22).
Vue 짝: src/presentation/sections (같은 id). 데이터 형식·샘플은 catalog.json."""
from .core import P, WHITE, mix, photo, set_shadow
from .registry import part
from .body2 import _em


def _ln(S, *a, **k):
    c = S.line(*a, **k); set_shadow(c, None); return c


def _decider(S, t, x, y, w, h):
    """의사결정자 카드 (decider-card · decision-triangle 위 칸): 진한 강조 카드 + 흰 원 아이콘 + 이름 · 하는 일"""
    q = min(.82, h - .2)
    S.box(x, y, w, h, P.HERO, r=.16, shadow='card', name='의사결정자 칸')
    S.icon(t['icon'], x + .25 + q / 2, y + h / 2, q)
    S.text(x + q + .45, y, w - q - .6, h, [[(t['title'], {'bold': True, 'size': 15.5})], t['body']], 12, WHITE, anchor='m', name='의사결정자', lsp=1.2)


def _role_dh(p, cw):
    return .52 if _em(p['duty']) * 13 / 72 > cw - .55 else .28   # 맡은 일이 두 줄이면 칸을 늘린다


def _role_h(p, cw):
    return 1.2 + _role_dh(p, cw) + (.84 if p.get('basis') else .2)


def _role(S, p, px, cy, cw, ch, dh):
    """책임자 카드 (role-card · decision-triangle 양옆 칸): 아이콘 · 이름 · 직함 알약 · 맡은 일 · 근거"""
    nm = p['name']; q = .82; ix = px + .28
    S.box(px, cy, cw, ch, P.CARD, line=P.line, r=.16, shadow='card', name=f'책임자 칸 · {nm}')
    S.icon(p['icon'], ix + q / 2, cy + .24 + q / 2, q)
    S.text(ix + q + .2, cy + .22, cw - q - .65, .42, nm, 16, P.ink, True, anchor='m', name=f'이름 · {nm}')
    S.label(ix + q + .2, cy + .7, .36 + .105 * sum(2 if '가' <= c <= '힣' else 1 for c in p['role']), .3, p['role'], fill=P.main, size=10.5, name=f'직함 · {nm}')
    S.text(ix, cy + 1.2, cw - .5, dh, p['duty'], 13, P.ink, True, anchor='m', name=f'맡은 일 · {nm}', lsp=1.15)
    if p.get('basis'):
        by = cy + 1.2 + dh + .1; _ln(S, ix, by, px + cw - .28, by, P.line, .75, name='구분선')
        S.text(ix, by + .04, cw - .5, cy + ch - by - .12, p['basis'], 11.5, P.muted, anchor='m', name=f'근거 · {nm}', lsp=1.15)


@part('decider-card')
def decider_card(S, d, x, y, w, h):
    """의사결정자 카드 1장 (decision-triangle 위 칸을 떼어 낸 것). 영역 가운데에 너비 4.6·높이 1.1 까지."""
    cw = min(w, 4.6); ch = min(h, 1.1)
    _decider(S, d, x + (w - cw) / 2, y + (h - ch) / 2, cw, ch)


@part('role-card')
def role_card(S, d, x, y, w, h):
    """책임자 카드 1장 (decision-triangle 양옆 칸을 떼어 낸 것). 영역 가운데에 너비 4.6 까지, 높이는 글에 맞춤."""
    cw = min(w, 4.6); dh = _role_dh(d, cw); ch = min(h, _role_h(d, cw))
    _role(S, d, x + (w - cw) / 2, y + (h - ch) / 2, cw, ch, dh)


@part('decision-triangle')
def decision_triangle(S, d, x, y, w, h):
    """삼각 의사결정: 아래 두 책임자(role-card)에서 올라온 선이 하나로 모여 위 의사결정자(decider-card)에게 올라간다.
    가운데 = 올리는 내용, 아래 점선 = 함께 조율. 바탕 면·큰 화살표 없음. h 3.6 이상 권장."""
    cx = x + w / 2; tw = min(4.4, w * .36); th = min(1.1, h * .24); cw = w * .35
    dh = max(_role_dh(p, cw) for p in (d['left'], d['right']))
    ch = min(1.2 + dh + .84, h * .66); h = min(h, th + .85 + ch); cy = y + h - ch
    _decider(S, d['top'], cx - tw / 2, y, tw, th)
    # 두 카드 → 모이는 선 → 결정자
    wire = mix(P.main, WHITE, .5); a1 = x + cw * .76; a2 = x + w - cw * .76; jy = y + th + (cy - y - th) * .55; r = .14
    S.path([('M', (a1, cy)), ('L', (a1, jy + r)), ('C', (a1, jy + r * .45), (a1 + r * .45, jy), (a1 + r, jy)), ('L', (a2 - r, jy)),
            ('C', (a2 - r * .45, jy), (a2, jy + r * .45), (a2, jy + r)), ('L', (a2, cy))], line=wire, lw=1.75, name='모이는 선')
    _ln(S, cx, jy, cx, y + th, wire, 1.75, name='올리는 선')
    bd = .36; S.oval(cx - bd / 2, jy - bd / 2, bd, bd, P.HERO, line=WHITE, lw=2.25, shadow='soft', name='올림 표시')   # 모이는 자리의 둥근 올림 표시
    S.path([('M', (cx - .075, jy + .04)), ('L', (cx, jy - .035)), ('L', (cx + .075, jy + .04))], line=WHITE, lw=2, name='올림 화살')
    # 가운데: 올리는 내용 + 함께 조율 점선
    mx = x + cw; mw = w - 2 * cw; zh = y + h - cy
    S.text(mx + .1, cy + zh * .16, mw - .2, .62, d['message'], 14, P.deep, True, 'c', 'm', name='올리는 내용', lsp=1.2)
    ly = cy + zh * .66; lw_ = min(mw - .6, .42 + .19 * len(d['link']))
    _ln(S, mx, ly, mx + mw, ly, wire, 1.5, dash='dash', name='함께 조율 선')
    S.label(cx - lw_ / 2, ly - .19, lw_, .38, d['link'], fill=WHITE, color=P.main, size=11.5, line=P.main, name='함께 조율')
    for i, p in enumerate((d['left'], d['right'])):
        _role(S, p, x if i == 0 else x + w - cw, cy, cw, ch, dh)


@part('profile-cards')
def profile_cards(S, d, x, y, w, h):
    """담당자 카드 1~3명: 얼굴(아이콘·사진) + 직함·이름 → 근거 경험(기관 태그) → 맡을 일(아래 칸, lead 는 진하게). 태그가 여러 줄이면 h 보다 카드가 길어진다 (한 줄 3.75 · 두 줄 4.15)."""
    ps = d['people']; n = len(ps); g = .26; cw = min(5.95, (w - g * (n - 1)) / n); x0 = x + (w - cw * n - g * (n - 1)) / 2; iw = cw - .68

    def tag_rows(p):
        rows = []; used = 0
        for t in p.get('tags', []):
            tw = _em(t) * 11 / 72 + .36
            if not rows or used + tw > iw:
                rows.append([]); used = 0
            rows[-1].append((t, used, tw)); used += tw + .08
        return rows

    basis_h = lambda p: 0 if not p.get('basis') else .3 if _em(p['basis']) * 12.5 / 72 <= iw - .1 else .52
    duty_h = lambda p: .98 if _em(p['duty']) * 15 / 72 <= cw - .85 else 1.22
    h = max([h] + [1.52 + .27 + basis_h(p) + .08 + .38 * len(tag_rows(p)) + .08 + duty_h(p) + .16 for p in ps])   # 맡을 일 칸이 태그를 가리지 않게
    for i, p in enumerate(ps):
        cx = x0 + i * (cw + g); ix = cx + .34; q = 1.06; nm = p['name']; lead = p.get('lead') or n == 1
        S.card(cx, y, cw, h, name=f'담당자 칸 · {nm}', r=.18)
        if p.get('photo'):
            photo(S, p['photo'], ix, y + .28, q, q, name=f'인물 사진 · {nm}', oval=True)
        else:
            S.icon(p.get('icon'), ix + q / 2, y + .28 + q / 2, q)
        S.text(ix + q + .24, y + .36, iw - q - .24, .3, p['role'], 12.5, P.main, True, anchor='m', name=f'직함 · {nm}')
        S.text(ix + q + .24, y + .68, iw - q - .24, .5, nm, 20, P.ink, True, anchor='m', name=f'이름 · {nm}')
        fh = duty_h(p); fy = y + h - fh - .16
        ty = y + 1.52
        if p.get('basis') or p.get('tags'):
            S.text(ix, ty, iw, .24, d['basisLabel'], 10.5, P.muted, True, anchor='m', name=f'근거 머리 · {nm}'); ty += .27
        if p.get('basis'):
            bh = basis_h(p)
            S.text(ix, ty, iw, bh, p['basis'], 12.5, P.ink, True, anchor='m', name=f'근거 경험 · {nm}', lsp=1.1); ty += bh + .08
        for k, row in enumerate(tag_rows(p)):
            for t, dx, tw in row:
                S.box(ix + dx, ty + .38 * k, tw, .31, mix(P.main, WHITE, .9), r=.155, name='태그 바탕')
                S.text(ix + dx, ty + .38 * k, tw, .31, t, 11, P.ink, True, 'c', 'm', name=f'태그 · {t}', wrap=False)
        S.box(cx + .16, fy, cw - .32, fh, P.HERO if lead else mix(P.main, WHITE, .86), r=.13, name=f'맡을 일 칸 · {nm}')
        S.text(cx + .38, fy + .13, cw - .76, .26, d['dutyLabel'], 10.5, mix(WHITE, P.main, .15) if lead else P.muted, True, anchor='m', name=f'맡을 일 머리 · {nm}')
        S.text(cx + .38, fy + .39, cw - .76, fh - .5, p['duty'], 15, WHITE if lead else P.deep, True, anchor='m', name=f'맡을 일 · {nm}', lsp=1.1)


@part('story-wave')
def story_wave(S, d, x, y, w, h):
    """물결 이야기: 한 줄로 이어진 물결 위 장면 3~5개, 카드가 아래·위로 엇갈리고 마지막만 강조. 전체 폭이면 물결이 장표 끝까지 이어진다. h 4.3 이상 권장."""
    it = d['items']; n = len(it); cy = y + h * .49; amp = min(.2, h * .042); R = min(.98, h * .2)
    cw = (w - .4 * (n // 2)) / (n // 2 + 1); step = (w - cw) / max(1, n - 1); ch = min(1.55, h * .315)
    xs = [x + cw / 2 + i * step for i in range(n)]
    x0, x1 = (0, 13.333) if w > 12 else (x, x + w)
    pts = [(x0, cy)] + [(xx, cy + (amp if i % 2 else -amp)) for i, xx in enumerate(xs)] + [(x1, cy)]
    S.smooth(pts, lw=15, grad_line=('grad', 0, [(0, mix(P.main, WHITE, .86)), (100, mix(P.main, WHITE, .7))]), name='물결 바탕')
    S.smooth(pts, lw=3, grad_line=('grad', 0, [(0, mix(P.main2, WHITE, .3)), (60, P.main), (100, P.deep)]), name='하나로 이어진 값')
    for i, (t, xx) in enumerate(zip(it, xs)):
        yy = pts[i + 1][1]; up = i % 2; last = i == n - 1; top = y if up else y + h - ch; nm = t['title']
        _ln(S, xx, top + ch if up else top, xx, yy, P.main2, 1.25, dash='sysDash', name='이음선')
        S.box(xx - cw / 2, top, cw, ch, P.HERO if last else P.CARD, line=None if last else P.line, r=.16, shadow='card', name=f'장면 · {nm}')
        S.text(xx - cw / 2 + .24, top + .12, cw - .48, .38, nm, 15.5, WHITE if last else P.main, True, anchor='m', name=f'인물 · {nm}')
        S.text(xx - cw / 2 + .24, top + .53, cw - .42, ch - .6, t['body'], 12.5, WHITE if last else P.ink, name=f'장면 글 · {nm}', lsp=1.18)
        S.icon(t.get('icon'), xx, yy, R)


@part('relay-rows')
def relay_rows(S, d, x, y, w, h):
    """이어달리기 줄: 옅은 근거 경험 → 가운데 흰 사람 칸 → 진한 역할. 줄 2~4, 줄마다 h 1.0 이상 권장."""
    rows = d['rows']; n = len(rows); g = .16; hd = .4; rh = (h - hd - g * (n - 1)) / n
    a = w * .41; pw = w * .22; b = a + pw; k = min(1, w / 10)
    S.text(x + .25, y, a - .3, hd - .06, d['leftHead'], 13.5, P.muted, True, anchor='m', name='왼쪽 머리')
    S.text(x + b + .25, y, w - b - .3, hd - .06, d['rightHead'], 13.5, P.main, True, anchor='m', name='오른쪽 머리')
    for i, r in enumerate(rows):
        ry = y + hd + i * (rh + g)
        S.box(x, ry + .1, w, rh - .2, ('grad', 0, [(0, WHITE), (41, WHITE), (60, P.main), (100, P.deep)]), line=P.line, lw=.75, r=.16, shadow='soft', name=f'이어지는 길 {i + 1}')   # 왼쪽은 흰색(연한 색 그라데이션 없음), 오른쪽만 진한 그라데이션
        S.text(x + .25, ry, a - .4, rh, r['from'], 11 + 1.5 * k, P.ink, anchor='m', name=f'경험 {i + 1}', lsp=1.18)
        S.box(x + a, ry, pw, rh, WHITE, r=.16, shadow='card', name=f'사람 {i + 1}')
        two = 1 + r['who'].count('\n')
        S.icon(r['icon'], x + a + pw / 2, ry + rh * (.36 if two == 1 else .32), rh * .5, ring=False, ratio=1)
        S.text(x + a, ry + rh * .61, pw, rh * .32, r['who'], 13 if two == 1 else 11, P.ink, True, 'c', 'm', name=f'이름 {i + 1}', lsp=1.02)
        S.text(x + b + .25, ry, w - b - .4, rh, r['to'], 12 + 1.5 * k, WHITE, True, anchor='m', name=f'역할 {i + 1}', lsp=1.18)


@part('icon-rows')
def icon_rows(S, d, x, y, w, h):
    """아이콘 줄 목록: 줄마다 아이콘 원 + 이름 + 한 줄 설명. 반쪽 칸 권장, 줄 3~5."""
    R = d['rows']; hd = .42 if d.get('head') else 0; g = .12; rh = min(.95, (h - hd - g * (len(R) - 1)) / len(R)); q = min(.62, rh - .12)
    if hd:
        S.text(x, y, w, .34, d['head'], 13.5, P.muted, True, anchor='m', name='목록 머리')
    for i, r in enumerate(R):
        ry = y + hd + i * (rh + g); tx = x + .2 + (q + .2 if r.get('icon') else 0)
        S.box(x, ry, w, rh, P.CARD, line=P.line, r=.14, shadow='card', name=f'줄 {i + 1}')
        S.icon(r.get('icon'), x + .16 + q / 2, ry + rh / 2, q)
        S.text(tx, ry, x + w - tx - .12, rh, [[(r['title'], {'bold': True, 'size': 13, 'color': P.ink})], r['body']], 11, P.muted, anchor='m', name=f'줄 글 {i + 1}', lsp=1.15)
