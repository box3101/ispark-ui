"""무게가 다른 파츠 · 기존 파츠 변형 · 자주 쓰인 모양 · 결론 추가 (2026-12-21, 장표 v1 테스트 후).
Vue 짝: src/presentation/sections (같은 id). 데이터 형식·샘플은 catalog.json."""
from pptx.enum.shapes import MSO_SHAPE
from .core import P, WHITE, mix, photo
from .registry import part, runs


def _on_hero(text, hl):
    """메인 색 바탕 위 문장: 강조는 흰색, 나머지는 살짝 흐리게 (테마 포인트가 메인 색과 같아도 보이게)."""
    return runs(text, hl, mix(WHITE, P.main, 0.2) if hl else WHITE, WHITE)


def _check(S, x, cy, d=0.22, fill=None):
    S.oval(x, cy - d / 2, d, d, fill or P.POINT, name='체크')
    S.text(x, cy - d / 2, d, d, '✓', 8, WHITE, True, 'c', 'm', name='체크 표시')


# ───────────── 큰 숫자 · 사진 · 큰 도식 ─────────────
@part('hero-number')
def hero_number(S, d, x, y, w, h):
    """주인공 숫자: 왼쪽 큰 숫자 카드, 오른쪽 문장 + 근거 2~3개."""
    cw = min(w * 0.38, 4.4)
    S.card(x, y, cw, h, name='숫자 카드', r=0.14)
    top = y + 0.2
    if d.get('icon'):
        S.icon(d['icon'], x + cw / 2, y + 0.55, 0.62); top = y + 0.95
    S.text(x, top, cw, h * 0.5, [[(d['value'], {'size': 72, 'bold': True, 'color': P.pt}), (d.get('unit', ''), {'size': 20, 'bold': True, 'color': P.deep})]], align='c', anchor='m', name='큰 숫자')
    S.text(x + 0.2, y + h - 0.6, cw - 0.4, 0.4, d['label'], 13, P.deep, True, 'c', 'm', name='숫자 라벨')
    rx = x + cw + 0.45; rw = w - cw - 0.45
    pts = d.get('points', [])
    th = h * (0.5 if pts else 1)
    S.text(rx, y, rw, th, runs(d['text'], d.get('highlight'), P.ink, P.pt), 19, P.ink, True, anchor=('b' if pts else 'm'), name='문장', lsp=1.25)
    for i, pt in enumerate(pts):
        py = y + th + 0.22 + i * 0.42
        _check(S, rx, py + 0.15)
        S.text(rx + 0.34, py, rw - 0.34, 0.3, pt, 12, P.ink, anchor='m', name=f'근거 {i + 1}')


@part('photo-split')
def photo_split(S, d, x, y, w, h):
    """사진 + 메시지: 큰 둥근 사진과 제목·문장·요점 2~3개 (side='right' 면 사진이 오른쪽)."""
    pw = w * 0.5; gap = 0.4; right = d.get('side') == 'right'
    px = x + w - pw if right else x
    photo(S, d['photo'], px, y, pw, h, r=0.18, shadow='card', name='사진')
    if d.get('label'):
        S.label(px + 0.2, y + 0.2, 1.3, 0.3, d['label'], fill=P.POINT, size=10, name='사진 라벨')
    bx = x if right else x + pw + gap; bw = w - pw - gap
    pts = d['points']; n = len(pts)
    S.text(bx, y, bw, 0.75, d['title'], 18, P.ink, True, anchor='b', name='메시지 제목', lsp=1.15)
    ty = y + 0.85
    if d.get('text'):
        S.text(bx, ty, bw, 0.6, d['text'], 11.5, P.muted, name='메시지 글', lsp=1.3); ty += 0.7
    rh = min(0.78, (y + h - ty - 0.1 * (n - 1)) / n)
    for i, pt in enumerate(pts):
        ry = ty + i * (rh + 0.1)
        S.card(bx, ry, bw, rh, name=f'요점 {i + 1}', r=0.1, shadow='soft')
        if pt.get('icon'):
            S.icon(pt['icon'], bx + 0.42, ry + rh / 2, min(0.5, rh - 0.12))
        else:
            S.label(bx + 0.2, ry + rh / 2 - 0.13, 0.44, 0.26, f'{i + 1:02d}', fill=P.HERO, size=9)
        S.text(bx + 0.8, ry + 0.06, bw - 0.95, rh * 0.45, pt['title'], 12.5, P.main, True, anchor='b', name='요점 제목')
        S.text(bx + 0.8, ry + rh * 0.5, bw - 0.95, rh * 0.45, pt['body'], 10.5, P.muted, name='요점 설명')


@part('stack-layers')
def stack_layers(S, d, x, y, w, h):
    """쌓아 올리는 층: 아래(기반)가 넓고 위로 좁아지는 층 도식 + 오른쪽 설명. layers 는 아래→위 순서."""
    L = d['layers']; n = len(L); tw = w * 0.47; gap = 0.08
    top_h = 0.42 if d.get('top') else 0
    lh = min(0.78, (h - top_h - 0.1 - gap * (n - 1)) / n)
    for i, ly in enumerate(L):          # i=0 맨 아래
        k = n - 1 - i                   # 위에서부터 칸 순서
        lw = tw * (1 - 0.42 * (i / max(n - 1, 1)))
        yy = y + top_h + 0.1 + k * (lh + gap)
        c = mix(P.deep, mix(P.main, WHITE, 0.2), i / max(n - 1, 1))   # 아래 진하게 → 위로 연하게
        S.box(x + (tw - lw) / 2, yy, lw, lh, c, r=0.1, shadow='card', name=f'층 {i + 1}')
        S.text(x + (tw - lw) / 2, yy, lw, lh, ly['label'], 13, WHITE, True, 'c', 'm', name='층 이름')
    if d.get('top'):
        S.label(x + tw / 2 - 1.3, y, 2.6, 0.36, d['top'], fill=P.POINT, size=11, shadow='soft', name='맨 위 결과')
    nx = x + tw + 0.45; nw = w - tw - 0.45
    rh = (h - 0.1 * (n - 1)) / n
    for k in range(n):
        i = n - 1 - k; ly = L[i]; ry = y + k * (rh + 0.1)
        S.label(nx, ry + 0.04, 0.46, 0.26, f'{i + 1:02d}', fill=(P.POINT if k == 0 else P.HERO), size=9)
        S.text(nx + 0.6, ry, nw - 0.6, 0.34, ly['label'], 12.5, P.main, True, anchor='m', name='층 제목')
        S.text(nx + 0.6, ry + 0.34, nw - 0.6, rh - 0.36, ly['text'], 10.5, P.muted, name='층 설명', lsp=1.2)


# ───────────── 기존 파츠 변형 ─────────────
@part('reason-split')
def reason_split(S, d, x, y, w, h):
    """이유 강조형 (reason-columns 변형): 왼쪽 큰 글 카드, 오른쪽에 나머지 글 + 기대효과 패널."""
    cols = d['columns']; eff = d['effects']; gap = 0.22
    mw = w * 0.55; c0 = cols[0]
    S.card(x, y, mw, h, name='주 글 카드', r=0.14)
    S.icon(c0.get('icon'), x + 0.55, y + 0.55, 0.66)
    S.text(x + 1.0, y + 0.3, mw - 1.2, 0.5, c0['title'], 16, P.main, True, anchor='m', name='주 카드 제목')
    S.text(x + 0.35, y + 1.05, mw - 0.7, h - 1.2, c0['body'], 12.5, P.ink, name='주 카드 글', lsp=1.45)
    sx = x + mw + gap; sw = w - mw - gap
    rest = cols[1:]; eh = max(1.1, h * 0.42)
    ch = (h - eh - gap * len(rest)) / max(len(rest), 1)
    for i, c in enumerate(rest):
        cy = y + i * (ch + gap)
        S.card(sx, cy, sw, ch, name=f'글 카드 {i + 2}', r=0.12, shadow='soft')
        S.icon(c.get('icon'), sx + 0.36, cy + 0.34, 0.42)
        S.text(sx + 0.66, cy + 0.14, sw - 0.8, 0.4, c['title'], 13, P.main, True, anchor='m', name='카드 제목')
        S.text(sx + 0.25, cy + 0.6, sw - 0.5, ch - 0.66, c['body'], 10.5, P.muted, name='카드 글', lsp=1.25)
    ey = y + h - eh
    S.box(sx, ey, sw, eh, P.HERO, r=0.12, shadow='card', name='기대효과 패널')
    S.text(sx + 0.25, ey + 0.14, sw - 0.5, 0.34, eff['title'], 13, WHITE, True, anchor='m', name='패널 제목')
    items = eff['items']; ih = min(0.36, (eh - 0.62) / max(len(items), 1) - 0.05)
    for k, it in enumerate(items):
        iy = ey + 0.56 + k * (ih + 0.05)
        S.box(sx + 0.2, iy, sw - 0.4, ih, (WHITE, 14), r=ih / 2, name='효과 줄')
        _check(S, sx + 0.28, iy + ih / 2, 0.2)
        S.text(sx + 0.56, iy, sw - 0.8, ih, it, 10.5, WHITE, True, anchor='m', name='효과')


@part('icon-feature')
def icon_feature(S, d, x, y, w, h):
    """대표 카드 + 목록 (icon-cards 변형): 핵심 하나를 큰 강조 카드로, 나머지는 옆 목록."""
    cards = d['cards']; f = d.get('feature', 0); gap = 0.22
    mw = w * 0.43; c = cards[f]
    S.box(x, y, mw, h, P.HERO, r=0.14, shadow='card', name='대표 카드')
    S.icon(c['icon'], x + 0.95, y + 0.95, 1.2)
    S.label(x + 0.35, y + 1.75, 0.5, 0.26, f'{f + 1:02d}', fill=P.POINT, size=9)
    S.text(x + 0.35, y + 2.1, mw - 0.7, 0.5, c['title'], 18, WHITE, True, anchor='m', name='대표 제목')
    S.text(x + 0.35, y + 2.65, mw - 0.7, h - 2.75, c['body'], 12, mix(WHITE, P.main, 0.12), name='대표 설명', lsp=1.35)
    rest = [(i, cc) for i, cc in enumerate(cards) if i != f]
    lx = x + mw + gap; lw = w - mw - gap
    rh = (h - 0.14 * (len(rest) - 1)) / len(rest)
    for k, (i, cc) in enumerate(rest):
        ry = y + k * (rh + 0.14)
        S.card(lx, ry, lw, rh, name=f'목록 {i + 1}', r=0.12, shadow='soft')
        S.icon(cc['icon'], lx + 0.45, ry + rh / 2, min(0.56, rh - 0.14))
        S.label(lx + 0.86, ry + rh / 2 - 0.12, 0.42, 0.24, f'{i + 1:02d}', fill=P.HERO, size=8.5)
        S.text(lx + 1.38, ry + 0.06, lw - 1.5, rh * 0.46, cc['title'], 13, P.main, True, anchor='b', name='목록 제목')
        S.text(lx + 1.38, ry + rh * 0.52, lw - 1.5, rh * 0.44, cc['body'], 10.5, P.muted, name='목록 설명')


# ───────────── 자주 쓰인 모양 ─────────────
@part('circle-flow')
def circle_flow(S, d, x, y, w, h):
    """원형 단계 흐름: 큰 원 아이콘 + 번호 + 굵은 화살 띠, 마지막 단계 강조."""
    st = d['steps']; n = len(st); cw = w / n
    dd = min(1.05, h * 0.5, cw * 0.55); cy = y + 0.1 + dd / 2
    for i in range(n - 1):
        ax = x + cw * i + cw / 2 + dd * 0.3; aw = cw - dd * 0.8 - 0.14   # 왼쪽은 원 뒤에서 시작, 끝은 다음 원과 띄움
        last = i == n - 2; k = i / max(n - 2, 1)
        fill = ('grad', 0, [(0, P.deep), (100, P.pt)]) if last else ('grad', 0, [(0, mix(P.main, WHITE, 0.78 - 0.4 * k)), (100, mix(P.main, WHITE, 0.62 - 0.4 * k))])
        S.box(ax, cy - 0.12, aw, 0.24, fill, r=0, shape=MSO_SHAPE.PENTAGON, adj=[0.45], name=f'흐름 화살 {i + 1}')
        S.text(ax, cy - 0.12, aw - 0.1, 0.24, '»', 10, WHITE, True, 'c', 'm', name='진행 표시')
    for i, s in enumerate(st):
        cx = x + cw * i + cw / 2; last = i == n - 1
        S.icon(s['icon'], cx, cy, dd)
        S.oval(cx - dd / 2 - 0.04, cy - dd / 2 - 0.04, 0.34, 0.34, (P.POINT if last else P.DARK), line=WHITE, lw=2, name=f'번호 {i + 1}')
        S.text(cx - dd / 2 - 0.04, cy - dd / 2 - 0.04, 0.34, 0.34, f'{i + 1:02d}', 8.5, WHITE, True, 'c', 'm', name='번호 글')
        S.text(x + cw * i + 0.05, cy + dd / 2 + 0.12, cw - 0.1, 0.36, s['title'], 13.5, (P.pt if last else P.ink), True, 'c', 'm', name='단계 제목')
        S.text(x + cw * i + 0.05, cy + dd / 2 + 0.5, cw - 0.1, 0.5, s['body'], 10.5, P.muted, align='c', name='단계 설명')


@part('numbered-list')
def numbered_list(S, d, x, y, w, h):
    """번호 목록: 번호 원 + 한 줄 문장 카드 2~5개."""
    it = d['items']; n = len(it); gap = 0.12
    rh = min(0.62, (h - gap * (n - 1)) / n)
    for i, t in enumerate(it):
        ry = y + i * (rh + gap)
        S.card(x, ry, w, rh, name=f'줄 {i + 1}', r=0.12, shadow='soft')
        S.oval(x + 0.16, ry + rh / 2 - 0.16, 0.32, 0.32, P.POINT, shadow='soft', name='번호 원')
        S.text(x + 0.16, ry + rh / 2 - 0.16, 0.32, 0.32, str(i + 1), 10.5, WHITE, True, 'c', 'm', name='번호')
        S.text(x + 0.66, ry, w - 0.85, rh, t, 11.5, P.ink, anchor='m', name='문장')


@part('venn-overlap')
def venn_overlap(S, d, x, y, w, h):
    """겹치는 세 원: 반투명 원 3개가 겹치고 가운데 합의 원, 아래 결론 띠."""
    cs = d['circles'][:3]; bh = 0.5 if d.get('result') else 0
    sh = h - bh - (0.2 if bh else 0)
    D = min(sh / 1.62, w / 2.25)
    cx = x + w / 2; off = D * 0.36
    pos = [(cx - D / 2, y), (cx - D / 2 + off * 1.1, y + D * 0.62), (cx - D / 2 - off * 1.1, y + D * 0.62)]
    cols = [P.main, P.dark, P.pt if P.pt != P.main else P.deep]
    for (ox, oy), c in zip(pos, cols):
        S.oval(ox, oy, D, D, (c, 26), line=mix(c, WHITE, 0.4), lw=1, name='원')
    lab = [(0, -0.3), (0.42, 0.12), (-0.42, 0.12)]
    for i, c in enumerate(cs):
        ox, oy = pos[i]; lx = ox + D / 2 + lab[i][0] * D; ly = oy + D / 2 + lab[i][1] * D
        if c.get('icon'):
            S.icon(c['icon'], lx, ly - 0.32, 0.46)
        S.text(lx - 1.0, ly - 0.06, 2.0, 0.3, c['title'], 12.5, P.ink, True, 'c', 'm', name='원 제목')
        if c.get('body'):
            S.text(lx - 1.0, ly + 0.24, 2.0, 0.28, c['body'], 9.5, P.muted, align='c', name='원 설명')
    ccy = y + D * 0.62 + D * 0.12; cd = 0.62 if d.get('core') else 0.34
    S.oval(cx - cd / 2, ccy - cd / 2, cd, cd, P.POINT, line=WHITE, lw=2.5, shadow='soft', name='가운데 원')
    if d.get('core'):
        S.text(cx - cd / 2, ccy - cd / 2, cd, cd, d['core'], 10.5, WHITE, True, 'c', 'm', name='가운데 글')
    if bh:
        bw = min(w, 6.4)
        S.box(cx - bw / 2, y + h - bh, bw, bh, P.HERO_H, r=bh / 2, shadow='card', name='결론 띠')
        S.text(cx - bw / 2, y + h - bh, bw, bh, _on_hero(d['result'], d.get('highlight')), 13.5, WHITE, True, 'c', 'm', name='결론 문장')


@part('formula-cards')
def formula_cards(S, d, x, y, w, h):
    """더하기 공식 카드: 아이콘 요소 카드 + 둥근 연산 기호 + 강조 결과 카드."""
    it = d['items']; n = len(it); op = 0.36; gap = 0.14
    rw = w * 0.3; iw = (w - rw - n * (op + gap * 2)) / n
    xx = x
    for i, c in enumerate(it):
        S.card(xx, y, iw, h, name=f'요소 {i + 1}', r=0.14)
        S.icon(c['icon'], xx + iw / 2, y + h * 0.3, min(0.66, h * 0.36))
        S.text(xx + 0.08, y + h * 0.52, iw - 0.16, 0.36, c['title'], 14, P.main, True, 'c', 'm', name='요소 제목')
        if c.get('body'):
            S.text(xx + 0.1, y + h * 0.52 + 0.38, iw - 0.2, h * 0.48 - 0.42, c['body'], 10, P.muted, align='c', name='요소 설명')
        xx += iw + gap
        S.oval(xx, y + h / 2 - op / 2, op, op, WHITE, line=mix(P.pt, WHITE, 0.6), lw=1, shadow='soft', name='연산 원')
        S.text(xx, y + h / 2 - op / 2, op, op, '+' if i < n - 1 else '=', 14, P.pt, True, 'c', 'm', name='연산 기호')
        xx += op + gap
    r = d['result']; rw = x + w - xx
    S.box(xx, y, rw, h, P.HERO, r=0.14, shadow='card', name='결과 카드')
    tx = xx + 0.25
    if r.get('icon'):
        S.icon(r['icon'], xx + 0.6, y + h / 2, 0.66); tx = xx + 1.1
    S.text(tx, y + 0.1, xx + rw - tx - 0.2, h * 0.55, r['title'], 15.5, WHITE, True, anchor='b', name='결과 제목', lsp=1.15)
    if r.get('body'):
        S.text(tx, y + h * 0.58 + 0.06, xx + rw - tx - 0.2, h * 0.4, r['body'], 10, mix(WHITE, P.main, 0.15), name='결과 설명')


# ───────────── 결론 추가 ─────────────
@part('closing-number')
def closing_number(S, d, x, y, w, h):
    """숫자 결론 띠 (메인 색): 큰 숫자·라벨 | 문장."""
    S.box(x, y, w, h, P.HERO_H, r=0.12, shadow='card', name='결론 띠')
    nw = 2.6
    S.text(x + 0.25, y, nw - 0.3, h * 0.68, [[(d['value'], {'size': 32, 'bold': True}), (d.get('unit', ''), {'size': 13, 'bold': True})]], color=WHITE, anchor='b', name='결론 숫자')
    S.text(x + 0.25, y + h * 0.64, nw - 0.3, h * 0.32, d['label'], 9.5, mix(WHITE, P.main, 0.2), True, name='숫자 라벨')
    S.line(x + nw, y + 0.16, x + nw, y + h - 0.16, mix(WHITE, P.main, 0.55), 0.75, name='구분선')
    S.text(x + nw + 0.3, y, w - nw - 0.5, h, _on_hero(d['text'], d.get('highlight')), 13, WHITE, True, anchor='m', name='결론 문장')


@part('closing-next')
def closing_next(S, d, x, y, w, h):
    """다음 장 질문 띠 (진한 바탕): ? 원 + 작은 라벨 + 질문 + 다음 장 알약."""
    S.box(x, y, w, h, P.DARK_H, r=0.12, shadow='dark', name='질문 띠')
    q = min(0.5, h - 0.2)
    S.oval(x + 0.22, y + h / 2 - q / 2, q, q, P.POINT, name='질문 원')
    S.text(x + 0.22, y + h / 2 - q / 2, q, q, '?', 16, WHITE, True, 'c', 'm', name='물음표')
    tw = w - 1.0 - (2.4 if d.get('to') else 0.2)
    S.text(x + 0.9, y + 0.08, tw, h * 0.34, d.get('label', '다음 장으로'), 9, mix(WHITE, P.dark, 0.35), True, anchor='b', name='질문 라벨')
    S.text(x + 0.9, y + h * 0.4, tw, h * 0.5, d['text'], 13.5, WHITE, True, anchor='t', name='질문')
    if d.get('to'):
        S.label(x + w - 2.4, y + h / 2 - 0.17, 2.15, 0.34, d['to'] + '  →', fill=(WHITE, 14), size=10, name='다음 장')


@part('closing-keywords')
def closing_keywords(S, d, x, y, w, h):
    """키워드 결론 띠 (밝은 바탕): 라벨 + 키워드 알약(+) + 문장."""
    S.box(x, y, w, h, WHITE, line=P.line, lw=0.75, r=0.12, shadow='soft', name='결론 바탕')
    S.text(x + 0.25, y, 1.4, h, d['label'], 12, P.main, True, anchor='m', name='결론 라벨')
    kx = x + 1.7
    for i, k in enumerate(d['keywords']):
        kw = 0.42 + 0.17 * len(k)
        S.label(kx, y + h / 2 - 0.16, kw, 0.32, k, fill=P.HERO, size=10.5, name=f'키워드 {i + 1}')
        kx += kw
        if i < len(d['keywords']) - 1:
            S.text(kx, y, 0.28, h, '+', 12, P.muted, True, 'c', 'm', name='더하기'); kx += 0.28
    S.text(kx + 0.25, y, x + w - kx - 0.45, h, runs(d['text'], d.get('highlight'), P.ink, P.pt), 12.5, P.ink, True, anchor='m', name='결론 문장')


@part('closing-standard')
def closing_standard(S, d, x, y, w, h):
    """기준 결론 띠 (진한 알약): 체크 원 + 라벨 | 구분선 + 기준 문장."""
    S.box(x, y, w, h, P.DARK_H, r=h / 2, shadow='dark', name='기준 띠')
    q = min(0.46, h - 0.16)
    S.oval(x + 0.14, y + h / 2 - q / 2, q, q, P.POINT, name='체크 원')
    S.text(x + 0.14, y + h / 2 - q / 2, q, q, '✓', 13, WHITE, True, 'c', 'm', name='체크')
    lw = 2.1
    S.text(x + 0.75, y, lw - 0.8, h, d['label'], 12, WHITE, True, anchor='m', name='기준 라벨')
    S.line(x + lw, y + h * 0.28, x + lw, y + h * 0.72, mix(WHITE, P.dark, 0.5), 0.75, name='구분선')
    S.text(x + lw + 0.25, y, w - lw - 0.55, h, runs(d['text'], d.get('highlight'), WHITE, mix(P.pt, WHITE, 0.3)), 12.5, WHITE, anchor='m', name='기준 문장')
