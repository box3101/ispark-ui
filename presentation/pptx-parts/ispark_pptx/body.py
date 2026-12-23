"""본문 구조 파츠 (① ② 블록). 각 함수: fn(S, data, x, y, w, h) — 영역 안에 그린다.
모양 기준: Storybook 「Presentation / Parts Library / 2. 본문 구조 파츠」."""
import math
from pptx.enum.shapes import MSO_SHAPE
from .core import P, WHITE, mix
from .registry import part, runs


def _last(i, n):
    return i == n - 1


# ───────────── 흐름·단계 ─────────────
@part('step-flow')
def step_flow(S, d, x, y, w, h):
    """곡선 단계 흐름: 물결 선 위에 아이콘 원, 번호·제목·설명. 마지막 단계 강조."""
    steps = d['steps']; n = len(steps); seg = w / n
    dd = min(0.86, h * 0.32)
    cy = y + dd / 2 + 0.12
    amp = 0.12
    pts = []
    for k in range(41):
        t = k / 40
        px = x + t * w
        pts.append((px, cy + amp * math.sin(t * n * math.pi * 1.0 + math.pi / 2) * (-1)))
    S.smooth(pts, line=None, lw=2.5, name='흐름 곡선',
             grad_line=('grad', 0, [(0, mix(P.main2, WHITE, 0.4)), (60, P.main), (100, P.deep)]))
    for i, s in enumerate(steps):
        cx = x + seg * (i + 0.5); last = _last(i, n)
        S.icon(s.get('icon'), cx, cy, dd, ratio=0.66)
        S.label(cx - 0.24, cy + dd / 2 + 0.08, 0.48, 0.24, f'{i + 1:02d}', fill=(P.HERO if last else P.dark), size=9.5, name=f'번호 {i + 1:02d}')
        S.text(cx - seg / 2 + 0.08, cy + dd / 2 + 0.38, seg - 0.16, 0.3, s['title'], 13.5, P.deep if last else P.ink, True, 'c', name='단계 제목', lsp=1.0)
        S.text(cx - seg / 2 + 0.14, cy + dd / 2 + 0.7, seg - 0.28, max(0.3, h - dd - 0.82), s.get('body', ''), 10.5, P.muted, align='c', name='단계 설명', lsp=1.1)


@part('ribbon-process')
def ribbon_process(S, d, x, y, w, h):
    """리본 프로세스: 이어진 화살 리본(뒤로 갈수록 진하게) 위 아이콘 원, 아래 제목."""
    steps = d['steps']; n = len(steps); seg = w / n
    dd = min(0.95, h * 0.42)
    cy = y + dd / 2 + 0.22
    rh = 0.34
    for i in range(n):
        t = i / max(n - 1, 1)
        col = mix(mix(P.line, P.main2, 0.35), P.main, t) if i < n - 1 else P.main
        fill = P.HERO_H if i == n - 1 else ('grad', 0, [(0, col), (100, mix(col, P.main, 0.2))])
        sp = S.box(x + seg * i + (0 if i == 0 else -0.05), cy - rh / 2, seg + (0.05 if i else 0), rh, fill, r=0,
                   shape=MSO_SHAPE.PENTAGON, name=f'리본 {i + 1}', adj=[0.35] if i < n - 1 else [0.9])   # 마지막은 원 밖으로 끝 화살
    for i, s in enumerate(steps):
        cx = x + seg * (i + 0.5); last = _last(i, n)
        S.icon(s.get('icon'), cx, cy, dd, ratio=0.64, shadow='card')
        S.num(cx - dd / 2 - 0.02, cy - dd / 2 - 0.06, f'{i + 1:02d}', d=0.34, fill=P.HERO if last else P.dark, size=8.5)
        S.text(cx - seg / 2 + 0.05, cy + dd / 2 + 0.14, seg - 0.1, max(0.4, h - dd - 0.4), s['title'], 12.5, P.deep if last else P.ink, True, 'c', name='단계 제목', lsp=1.05)
        if s.get('body'):
            S.text(cx - seg / 2 + 0.1, cy + dd / 2 + 0.46, seg - 0.2, 0.5, s['body'], 10, P.muted, align='c', name='단계 설명')


@part('step-chips')
def step_chips(S, d, x, y, w, h):
    """가로 단계 칩: 아이콘·번호·제목·설명 카드 사이 진행 표시, 마지막 칩 강조."""
    steps = d['steps']; n = len(steps); gap = 0.3
    cw = (w - gap * (n - 1)) / n; ch = min(h, 1.35)
    for i, s in enumerate(steps):
        cx = x + i * (cw + gap); last = _last(i, n)
        if last:
            S.box(cx, y, cw, ch, P.HERO, r=0.12, shadow='card', name=f'단계 {i + 1}')
        else:
            S.card(cx, y, cw, ch, name=f'단계 {i + 1}', r=0.12)
        S.icon(s.get('icon'), cx + 0.5, y + ch / 2, 0.66)
        S.label(cx + 0.95, y + 0.15, 0.46, 0.24, f'{i + 1:02d}', fill=(WHITE if last else P.dark), color=(P.deep if last else WHITE), size=9)
        S.text(cx + 0.95, y + 0.43, cw - 1.05, 0.32, s['title'], 13, WHITE if last else P.ink, True, name='단계 제목', lsp=1.0)
        S.text(cx + 0.95, y + 0.74, cw - 1.05, ch - 0.78, s.get('body', ''), 10, mix(WHITE, P.main, 0.1) if last else P.muted, name='단계 설명', lsp=1.06)
        if i < n - 1:
            S.chev(cx + cw + gap / 2 - 0.07, y + ch / 2 - 0.13, 0.14, 0.26)


@part('vertical-steps')
def vertical_steps(S, d, x, y, w, h, pillar=False):
    """세로 단계: 왼쪽 아이콘, 번호 알약·제목·설명 행. 마지막 행 강조."""
    steps = d['steps']; n = len(steps); gap = 0.1
    rh = min(0.62, (h - gap * (n - 1)) / n)
    ix = x + 0.32
    if pillar:
        S.box(ix - 0.05, y + rh / 2, 0.1, (rh + gap) * (n - 1), ('grad', 90, [(0, mix(P.main, WHITE, 0.6)), (100, P.main)]), r=0.05, name='리본 기둥')
    for i, s in enumerate(steps):
        ry = y + i * (rh + gap); last = _last(i, n)
        S.icon(s.get('icon'), ix, ry + rh / 2, min(0.5, rh - 0.04))
        if last:
            S.box(x + 0.72, ry, w - 0.72, rh, P.HERO_H, r=0.1, shadow='card', name=f'단계 {i + 1}')
        else:
            S.card(x + 0.72, ry, w - 0.72, rh, name=f'단계 {i + 1}', r=0.1, shadow='soft')
        S.label(x + 0.86, ry + rh / 2 - 0.12, 0.44, 0.24, f'{i + 1:02d}', fill=(WHITE if last else P.HERO), color=(P.deep if last else WHITE), size=9)
        t = S.text(x + 1.42, ry, w - 1.55, rh, [[(s['title'] + '   ', {'bold': True, 'size': 12, 'color': WHITE if last else P.ink}),
                                              (s.get('body', ''), {'size': 10, 'color': mix(WHITE, P.main, 0.15) if last else P.muted})]],
                   anchor='m', name='단계 글')


@part('ribbon-steps')
def ribbon_steps(S, d, x, y, w, h):
    """리본 세로 단계: 세로 단계 + 아이콘을 잇는 리본 기둥."""
    return vertical_steps(S, d, x, y, w, h, pillar=True)


@part('arrow-stack')
def arrow_stack(S, d, x, y, w, h):
    """화살 칩 쌓기: 아래로 이어지는 막대, 뒤로 갈수록 색이 깊어짐."""
    steps = d['steps']; n = len(steps); gap = 0.12
    rh = min(0.66, (h - gap * (n - 1)) / n)
    for i, s in enumerate(steps):
        ry = y + i * (rh + gap); t = i / max(n - 1, 1)
        ind = 0.18 * i
        fill = P.HERO_H if i == n - 1 else ('grad', 0, [(0, mix(P.dark, WHITE, 0.32 * (1 - t))), (100, mix(P.dark2, WHITE, 0.32 * (1 - t)))])
        S.box(x + ind, ry, w - ind * 2, rh, fill, r=0.08, shadow='card', name=f'단계 {i + 1}')
        S.icon(s.get('icon'), x + ind + 0.42, ry + rh / 2, rh - 0.14)
        S.text(x + ind + 0.85, ry, w * 0.3, rh, s['title'], 12, WHITE, True, anchor='m', name='단계 제목')
        if s.get('body'):
            S.text(x + ind + 0.85 + w * 0.3, ry, w - ind * 2 - 1.0 - w * 0.3, rh, s['body'], 10, mix(WHITE, P.ink, 0.15), anchor='m', name='단계 설명')
        if i < n - 1:
            S.box(x + w / 2 - 0.12, ry + rh + 0.01, 0.24, gap - 0.02, P.line2, r=0, shape=MSO_SHAPE.DOWN_ARROW, name='아래 화살')


@part('swimlane')
def swimlane(S, d, x, y, w, h):
    """역할별 처리 흐름: 왼쪽 역할 칸, 오른쪽 번호 단계와 진행 표시. 마지막 단계 강조."""
    lanes = d['lanes']; n = len(lanes); gap = 0.16
    lh = min(0.95, (h - gap * (n - 1)) / n); aw = 1.5
    for li, ln in enumerate(lanes):
        ly = y + li * (lh + gap)
        S.box(x, ly, aw, lh, P.DARK if li % 2 == 0 else P.HERO, r=0.1, shadow='card', name=f'역할 · {ln["actor"]}')
        S.icon(ln.get('icon'), x + 0.36, ly + lh / 2, 0.48)
        S.text(x + 0.66, ly, aw - 0.7, lh, ln['actor'], 12.5, WHITE, True, anchor='m', name='역할 이름')
        S.card(x + aw + 0.12, ly, w - aw - 0.12, lh, name='처리 줄', r=0.1, shadow='soft')
        st = ln['steps']; m = len(st); sw = (w - aw - 0.3) / m
        for si, txt in enumerate(st):
            sx = x + aw + 0.22 + si * sw; last = si == m - 1
            if last:
                S.box(sx - 0.04, ly + 0.1, sw - 0.14, lh - 0.2, mix(P.main, WHITE, 0.86), r=0.08, name='결과 단계')
            S.num(sx + 0.06, ly + lh / 2 - 0.13, si + 1, d=0.26, fill=P.HERO if last else P.dark, size=9)
            S.text(sx + 0.38, ly, sw - 0.6, lh, txt, 10.5, P.deep if last else P.ink, last, anchor='m', name='단계')
            if si < m - 1:
                S.chev(sx + sw - 0.2, ly + lh / 2 - 0.1, 0.1, 0.2)


@part('gantt-phases')
def gantt_phases(S, d, x, y, w, h):
    """단계 간트: 월 칸, 강조 월 띠, 단계별 막대와 옆 설명, 아래 덧붙임 줄."""
    months = d['months']; rows = d['rows']; nm = len(months)
    lw_ = 1.4; gx = x + lw_; gw = w - lw_; cw = gw / nm
    foot = d.get('footer'); fh = 0.4 if foot else 0
    S.card(x, y, w, h, name='일정 판', r=0.08)
    top = y + 0.12; hh = 0.32
    rh = min(0.5, (h - hh - fh - 0.3) / len(rows))
    focus = d.get('focus')
    if focus:
        fx = gx + (focus - 1) * cw
        S.box(fx, top, cw, hh + rh * len(rows) + 0.06, mix(P.pt, WHITE, 0.86), r=0.04, name='강조 월')
    for i, m in enumerate(months):
        S.text(gx + i * cw, top, cw, hh, m, 10, P.pt if (focus and i == focus - 1) else P.muted, bool(focus and i == focus - 1), 'c', 'm', name='월')
    S.line(x + 0.15, top + hh, x + w - 0.15, top + hh, P.line, 0.75)
    for r, row in enumerate(rows):
        ry = top + hh + 0.04 + r * rh
        S.text(x + 0.2, ry, lw_ - 0.2, rh, row['label'], 10.5, P.ink, True, anchor='m', name='단계 이름')
        bx = gx + (row['start'] - 1) * cw + 0.05; bw = (row['end'] - row['start'] + 1) * cw - 0.1
        S.label(bx, ry + rh / 2 - 0.15, bw, 0.3, row['bar'], fill=(P.POINT if row.get('highlight') else P.DARK_H), size=9.5, name='기간 막대')
        if row.get('note'):
            right = row['end'] < nm - 1
            nx = bx + bw + 0.08 if right else gx
            nw = (x + w - nx - 0.1) if right else (bx - gx - 0.1)
            S.text(nx, ry, nw, rh, ('· ' + row['note']) if right else (row['note'] + ' ·'), 10, P.muted, align='l' if right else 'r', anchor='m', name='막대 설명')
    if foot:
        fy = y + h - fh - 0.08
        S.box(x + 0.15, fy, w - 0.3, fh - 0.04, mix(P.pt, WHITE, 0.92), line=mix(P.pt, WHITE, 0.5), lw=0.75, dash='dash', r=0.06, name='덧붙임')
        S.text(x + 0.3, fy, w - 0.5, fh - 0.04, [[(foot['label'] + '   ', {'bold': True, 'color': P.pt}), (foot['text'], {})]], 10, P.ink, anchor='m', name='덧붙임 글')


@part('stairs')
def stairs(S, d, x, y, w, h):
    """계단 로드맵: 단계가 오를수록 높아지고 진해지는 카드."""
    steps = d['steps']; n = len(steps); gap = 0.14
    cw = (w - gap * (n - 1)) / n; step_up = min(0.35, h * 0.1)
    for i, s in enumerate(steps):
        cx = x + i * (cw + gap); last = _last(i, n)
        top = y + (n - 1 - i) * step_up; ch = h - (n - 1 - i) * step_up
        if last:
            S.box(cx, top, cw, ch, P.HERO, r=0.1, shadow='card', name=f'계단 {i + 1}')
        else:
            S.box(cx, top, cw, ch, ('grad', 90, [(0, WHITE), (100, mix(P.main, WHITE, 0.92 - 0.06 * i))]), line=P.line, lw=0.5, r=0.1, shadow='card', name=f'계단 {i + 1}')
        fc = WHITE if last else P.ink
        S.label(cx + 0.16, top + 0.16, 0.9, 0.24, s.get('when', f'{i + 1:02d}'), fill=(WHITE if last else P.dark), color=(P.deep if last else WHITE), size=9)
        S.text(cx + 0.16, top + 0.5, cw - 0.3, 0.5, s['title'], 13, fc, True, name='단계 제목', lsp=1.05)
        S.text(cx + 0.16, top + 1.0, cw - 0.3, ch - 1.1, ['· ' + t for t in s.get('items', [])], 10, mix(WHITE, P.main, 0.1) if last else P.muted, name='단계 항목', after=3)


# ───────────── 카드·목록 ─────────────
@part('icon-cards')
def icon_cards(S, d, x, y, w, h):
    """아이콘 카드 나열: 위 아이콘 원, 번호, 제목, 설명."""
    cards = d['cards']; n = len(cards); gap = 0.2
    cw = (w - gap * (n - 1)) / n
    for i, c in enumerate(cards):
        cx = x + i * (cw + gap)
        S.box(cx, y, cw, h, ('grad', 90, [(0, mix(P.main, WHITE, 0.9)), (100, WHITE)]), line=P.line, lw=0.5, r=0.12, shadow='card', name=f'카드 {i + 1}')
        dd = min(0.86, h * 0.36)
        S.icon(c.get('icon'), cx + cw / 2, y + 0.18 + dd / 2, dd)
        S.label(cx + cw / 2 - 0.22, y + 0.26 + dd, 0.44, 0.22, f'{i + 1:02d}', fill=P.HERO, size=8.5)
        S.text(cx + 0.12, y + 0.56 + dd, cw - 0.24, 0.32, c['title'], 13, P.deep, True, 'c', name='카드 제목')
        S.text(cx + 0.16, y + 0.9 + dd, cw - 0.32, h - dd - 1.0, c.get('body', ''), 10, P.muted, align='c', name='카드 설명')


@part('numbered-rows')
def numbered_rows(S, d, x, y, w, h):
    """번호 행 + 세부 항목: 왼쪽 색 번호 칸, 아이콘·제목, 오른쪽 세부 항목."""
    rows = d['rows']; n = len(rows); gap = 0.12
    rh = min(0.9, (h - gap * (n - 1)) / n)
    for i, r in enumerate(rows):
        ry = y + i * (rh + gap)
        S.card(x, ry, w, rh, name=f'행 {i + 1}', r=0.08, shadow='soft')
        S.box(x, ry, 0.62, rh, P.HERO if i % 2 == 0 else P.DARK, r=0.08, name=f'번호 칸 {i + 1}')
        S.text(x, ry, 0.62, rh, f'{i + 1:02d}', 15, WHITE, True, 'c', 'm', name='번호')
        S.icon(r.get('icon'), x + 0.98, ry + rh / 2, min(0.5, rh - 0.12))
        tw = w * 0.3
        S.text(x + 1.32, ry, tw, rh, r['title'], 12.5, P.ink, True, anchor='m', name='행 제목')
        pts = r.get('points', [])
        S.text(x + 1.4 + tw, ry, w - tw - 1.5, rh, [[('●  ', {'color': P.main, 'size': 7}), (p, {})] for p in pts], 10.5, P.ink, anchor='m', name='세부 항목', after=2)


@part('index-cards')
def index_cards(S, d, x, y, w, h):
    """전략 번호 카드: 코드 알약·태그·제목, 현재 카드 강조."""
    cards = d['cards']; n = len(cards); gap = 0.16
    cw = (w - gap * (n - 1)) / n; cur = d.get('current')
    for i, c in enumerate(cards):
        cx = x + i * (cw + gap); on = cur is not None and i == cur
        if on:
            S.box(cx, y, cw, h, P.HERO, r=0.1, shadow='card', name=f'카드 {c["code"]}')
        else:
            S.card(cx, y, cw, h, name=f'카드 {c["code"]}')
        S.label(cx + 0.14, y + 0.14, 0.8, 0.26, c['code'], fill=(WHITE if on else P.HERO), color=(P.deep if on else WHITE), size=9.5)
        S.text(cx + 1.0, y + 0.14, cw - 1.5, 0.26, c.get('tag', ''), 9, WHITE if on else P.gray, anchor='m', name='태그')
        if c.get('icon'):
            S.icon(c['icon'], cx + cw - 0.32, y + 0.28, 0.4)
        S.text(cx + 0.14, y + 0.52, cw - 0.28, h - 0.6, c['title'], 11, WHITE if on else P.ink, True, name='카드 제목', lsp=1.08)


@part('reason-columns')
def reason_columns(S, d, x, y, w, h):
    """이유 3단: 글 카드 2개 + 진한 기대효과 패널."""
    cols = d['columns']; eff = d['effects']; gap = 0.2
    n = len(cols) + 1; cw = (w - gap * (n - 1)) / n
    for i, c in enumerate(cols):
        cx = x + i * (cw + gap)
        S.card(cx, y, cw, h, name=f'글 카드 {i + 1}')
        S.icon(c.get('icon'), cx + 0.42, y + 0.42, 0.52)
        S.text(cx + 0.8, y + 0.22, cw - 0.9, 0.4, c['title'], 13.5, P.ink, True, anchor='m', name='카드 제목')
        S.text(cx + 0.25, y + 0.8, cw - 0.5, h - 0.9, c['body'], 10.5, P.muted, name='카드 글', lsp=1.25)
    ex = x + len(cols) * (cw + gap)
    S.box(ex, y, cw, h, P.DARK, r=0.12, shadow='dark', name='기대효과 패널')
    S.text(ex + 0.25, y + 0.18, cw - 0.5, 0.36, eff['title'], 13.5, WHITE, True, name='패널 제목')
    items = eff['items']; ih = min(0.42, (h - 0.75) / max(len(items), 1) - 0.06)
    for k, it in enumerate(items):
        iy = y + 0.66 + k * (ih + 0.06)
        S.box(ex + 0.18, iy, cw - 0.36, ih, (WHITE, 8), r=0.06, name='효과 줄')
        S.oval(ex + 0.28, iy + ih / 2 - 0.1, 0.2, 0.2, P.POINT, name='체크')
        S.text(ex + 0.28, iy + ih / 2 - 0.1, 0.2, 0.2, '✓', 8, WHITE, True, 'c', 'm', name='체크 표시')
        S.text(ex + 0.58, iy, cw - 0.8, ih, it, 10.5, WHITE, True, anchor='m', name='효과')


@part('big-metrics')
def big_metrics(S, d, x, y, w, h):
    """큰 숫자 강조: 아이콘 + 큰 수치 + 단위 + 설명."""
    ms = d['metrics']; n = len(ms); gap = 0.2
    cw = (w - gap * (n - 1)) / n; ch = min(h, 1.3)
    for i, m in enumerate(ms):
        cx = x + i * (cw + gap)
        S.card(cx, y, cw, ch, name=f'수치 {i + 1}')
        S.icon(m.get('icon'), cx + 0.5, y + ch / 2, 0.62)
        S.text(cx + 0.95, y + 0.12, cw - 1.0, 0.62, [[(m['value'], {'size': 30, 'bold': True, 'color': P.main}), (' ' + m.get('unit', ''), {'size': 12, 'bold': True, 'color': P.deep})]], anchor='b', name='수치')
        S.text(cx + 0.95, y + 0.76, cw - 1.0, ch - 0.8, m['label'], 10, P.muted, name='수치 설명')


# ───────────── 비교·전후 ─────────────
@part('asis-tobe')
def asis_tobe(S, d, x, y, w, h):
    """현재 → 목표 대비: 구분(아이콘), 현재(회색 칸) » 목표(강조 칸)."""
    rows = d['rows']; n = len(rows); gap = 0.14
    head = 0.3; rh = min(0.62, (h - head - gap * n) / n)
    lw_ = 1.4; aw = (w - lw_ - 0.5) / 2
    S.label(x + lw_ + aw / 2 - 0.5, y, 1.0, 0.24, d.get('asisLabel', 'AS-IS · 현재'), fill=P.surface, color=P.muted, size=8.5, line=P.line)
    S.label(x + lw_ + aw + 0.5 + aw / 2 - 0.5, y, 1.0, 0.24, d.get('tobeLabel', 'TO-BE · 목표'), fill=P.HERO, size=8.5)
    for i, r in enumerate(rows):
        ry = y + head + gap + i * (rh + gap)
        S.icon(r.get('icon'), x + 0.26, ry + rh / 2, min(0.46, rh))
        S.text(x + 0.56, ry, lw_ - 0.6, rh, r['label'], 11.5, P.deep, True, anchor='m', name='구분')
        S.put(S.box(x + lw_, ry, aw, rh, WHITE, line=P.line, lw=0.75, r=0.08, shadow='soft', name='현재'), r['asis'], 10, P.muted, inset=(0.14, 0.03, 0.1, 0.03))
        S.text(x + lw_ + aw, ry, 0.5, rh, '»', 16, P.main2, True, 'c', 'm', name='바뀜 표시')
        sp = S.box(x + lw_ + aw + 0.5, ry, aw, rh, P.HERO_H, r=0.08, shadow='card', name='목표')
        S.put(sp, [[('✓  ', {'color': WHITE}), (r['tobe'], {})]], 10.5, WHITE, True, inset=(0.16, 0.03, 0.1, 0.03))


@part('issue-goal')
def issue_goal(S, d, x, y, w, h):
    """현상 과제 → 개선 목표: 왼쪽 과제 글, 오른쪽 목표 알약."""
    rows = d['rows']; n = len(rows); gap = 0.12; head = 0.32
    rh = min(0.56, (h - head - gap * n) / n); half = (w - 0.5) / 2
    S.text(x, y, half, head, d.get('left', '현상 과제'), 11, P.muted, True, name='왼쪽 머리')
    S.text(x + half + 0.5, y, half, head, d.get('right', '개선 목표'), 11, P.deep, True, name='오른쪽 머리')
    for i, r in enumerate(rows):
        ry = y + head + gap + i * (rh + gap)
        S.put(S.box(x, ry, half, rh, P.surface, r=rh / 2, name='과제'), r['issue'], 10.5, P.ink, inset=(0.2, 0.02, 0.1, 0.02))
        S.arrow(x + half + 0.08, ry + rh / 2, x + half + 0.42, ry + rh / 2, P.main, 1.75)
        S.put(S.box(x + half + 0.5, ry, half, rh, P.HERO_H, r=rh / 2, shadow='card', name='목표'), r['goal'], 10.5, WHITE, True, inset=(0.2, 0.02, 0.1, 0.02))


@part('match-check')
def match_check(S, d, x, y, w, h):
    """두 화면 대조: 기존·신규 화면 틀 + 같음 원 + 결과 카드."""
    rw = w * 0.26; sw = (w - rw - 0.9) / 2
    for k, side in enumerate((d['left'], d['right'])):
        sx = x + k * (sw + 0.5)
        S.card(sx, y, sw, h, name=f'화면 · {side["title"]}')
        S.box(sx, y, sw, 0.36, P.DARK_H if k == 0 else P.HERO_H, r=0.08, name='화면 머리')
        S.text(sx + 0.15, y, sw - 0.3, 0.36, '● ● ●   ' + side['title'], 10.5, WHITE, True, anchor='m', name='화면 이름')
        for j, it in enumerate(side['items']):
            S.text(sx + 0.2, y + 0.5 + j * 0.34, sw - 0.4, 0.3, ('✓ ' if k else '· ') + it, 10.5, P.ink, name='화면 항목')
    S.oval(x + sw + 0.05, y + h / 2 - 0.2, 0.4, 0.4, P.POINT, shadow='card', name='같음 원')
    S.text(x + sw + 0.05, y + h / 2 - 0.2, 0.4, 0.4, '=', 16, WHITE, True, 'c', 'm', name='같음')
    S.text(x + 2 * sw + 0.5, y + h / 2 - 0.2, 0.4, 0.4, '»', 18, P.main2, True, 'c', 'm', name='넘김')
    rx = x + w - rw
    r = d['result']
    S.box(rx, y, rw, h, P.HERO, r=0.12, shadow='card', name='결과 카드')
    S.icon(r.get('icon'), rx + 0.45, y + 0.45, 0.56)
    S.text(rx + 0.18, y + 0.86, rw - 0.36, 0.36, r['title'], 13, WHITE, True, name='결과 제목')
    S.text(rx + 0.18, y + 1.22, rw - 0.36, h - 1.3, r.get('body', ''), 10, mix(WHITE, P.main, 0.1), name='결과 설명')


@part('needs-split')
def needs_split(S, d, x, y, w, h):
    """양쪽 니즈: 가운데 원을 좌우로 나누고, 양옆에 번호 항목 알약."""
    sm = d.get('summary'); sh = 0.36 if sm else 0
    ch = h - sh - 0.15
    D = min(ch, 2.4); cx = x + w / 2; cy = y + ch / 2
    S.oval(cx - D / 2 - 0.12, cy - D / 2 - 0.12, D + 0.24, D + 0.24, P.tint, name='원 바탕')
    L, R = d['left'], d['right']
    r_, k = D / 2, 0.5523 * D / 2
    S.path([('M', (cx, cy - r_)), ('C', (cx - k, cy - r_), (cx - r_, cy - k), (cx - r_, cy)), ('C', (cx - r_, cy + k), (cx - k, cy + r_), (cx, cy + r_))],
           fill=('grad', 0, [(0, mix(P.main, WHITE, 0.8)), (100, mix(P.main, WHITE, 0.6))]), closed=True, name='왼쪽 반원')
    S.path([('M', (cx, cy - r_)), ('C', (cx + k, cy - r_), (cx + r_, cy - k), (cx + r_, cy)), ('C', (cx + r_, cy + k), (cx + k, cy + r_), (cx, cy + r_))],
           fill=P.HERO, closed=True, name='오른쪽 반원')
    S.icon(L.get('icon'), cx - D / 4, cy - 0.2, 0.46, ring=False)
    S.text(cx - D / 2 + 0.05, cy + 0.12, D / 2 - 0.1, 0.4, L['title'], 11.5, P.deep, True, 'c', name='왼쪽 제목')
    S.icon(R.get('icon'), cx + D / 4, cy - 0.2, 0.46, ring=False)
    S.text(cx + 0.05, cy + 0.12, D / 2 - 0.1, 0.4, R['title'], 11.5, WHITE, True, 'c', name='오른쪽 제목')
    for side, items, sign in ((L, L['items'], -1), (R, R['items'], 1)):
        m = len(items); pw = (w - D) / 2 - 0.5
        for j, it in enumerate(items):
            t = (j + 0.5) / m
            py = cy - ch / 2 + 0.1 + t * (ch - 0.2) - 0.16
            bend = 0.35 * math.sin(t * math.pi)
            if sign < 0:
                px = cx - D / 2 - 0.25 - pw + bend
                S.put(S.box(px, py, pw - bend, 0.32, WHITE, line=P.line, r=0.16, shadow='soft', name='왼쪽 항목'), it, 10, P.ink, True, 'r', inset=(0.1, 0, 0.42, 0))
                S.num(px + pw - bend - 0.34, py + 0.03, j + 1, d=0.26, fill=P.tint2, color=P.deep, size=9)
            else:
                px = cx + D / 2 + 0.25
                S.put(S.box(px, py, pw - bend, 0.32, WHITE, line=P.line, r=0.16, shadow='soft', name='오른쪽 항목'), it, 10, P.ink, True, 'l', inset=(0.42, 0, 0.1, 0))
                S.num(px + 0.06, py + 0.03, j + 1, d=0.26, fill=P.HERO, size=9)
    if sm:
        S.put(S.box(x + w * 0.15, y + h - sh, w * 0.7, sh, P.tint, line=P.line, r=0.1, name='요약'), sm, 10.5, P.deep, True, 'c')


# ───────────── 관계·구조 ─────────────
def _node_card(S, nx, ny, nw, nh, n):
    S.card(nx, ny, nw, nh, name=f'주변 · {n["title"]}', r=0.1)
    if nh >= 1.1:  # 높은 카드: 아이콘·제목을 한 줄로, 설명은 그 아래 (아이콘이 설명 옆 가운데 뜨지 않게)
        ic = 0.56
        S.icon(n.get('icon'), nx + 0.2 + ic / 2, ny + 0.2 + ic / 2, ic)
        S.text(nx + 0.36 + ic, ny + 0.2, nw - 0.5 - ic, ic, n['title'], 13.5, P.ink, True, anchor='m', name='주변 제목')
        S.text(nx + 0.24, ny + 0.34 + ic, nw - 0.44, nh - 0.46 - ic, n.get('body', ''), 11, P.muted, name='주변 설명', lsp=1.15)
        return
    S.icon(n.get('icon'), nx + 0.36, ny + nh / 2, 0.5)
    S.text(nx + 0.68, ny + 0.08, nw - 0.76, 0.3, n['title'], 12, P.ink, True, name='주변 제목')
    S.text(nx + 0.68, ny + 0.38, nw - 0.76, nh - 0.42, n.get('body', ''), 10, P.muted, name='주변 설명', lsp=1.05)


@part('hub-orbit')
def hub_orbit(S, d, x, y, w, h):
    """중심 + 주변 연결: 가운데 강조 원, 점선 궤도, 둘레 카드."""
    nodes = d['nodes']; n = len(nodes); c = d['center']
    cx, cy = x + w / 2, y + h / 2
    R = min(h * 0.36, 1.15)
    S.oval(cx - w * 0.33, cy - h * 0.36, w * 0.66, h * 0.72, None, line=P.line2, lw=1, dash='dash', name='궤도')
    nw, nh = min(2.5, w * 0.3), 0.78
    for i, nd in enumerate(nodes):
        a = -math.pi / 2 + 2 * math.pi * i / n
        px = cx + (w / 2 - nw / 2 - 0.05) * math.cos(a); py = cy + (h / 2 - nh / 2 - 0.02) * math.sin(a)
        S.line(cx, cy, px, py, P.line2, 1, name='연결선')
    S.oval(cx - R - 0.1, cy - R - 0.1, 2 * R + 0.2, 2 * R + 0.2, (P.main, 12), name='가운데 후광')
    S.oval(cx - R, cy - R, 2 * R, 2 * R, P.HERO, shadow='card', name='가운데 원')
    S.icon(c.get('icon'), cx, cy - R * 0.3, R * 0.7, ring=False)
    S.text(cx - R, cy + R * 0.12, 2 * R, R * 0.6, c['title'], 13, WHITE, True, 'c', name='가운데 제목')
    for i, nd in enumerate(nodes):
        a = -math.pi / 2 + 2 * math.pi * i / n
        px = cx + (w / 2 - nw / 2 - 0.05) * math.cos(a); py = cy + (h / 2 - nh / 2 - 0.02) * math.sin(a)
        _node_card(S, px - nw / 2, py - nh / 2, nw, nh, nd)


@part('center-quad')
def center_quad(S, d, x, y, w, h):
    """가운데 + 네 관점: 가운데 원, 네 귀퉁이 카드."""
    c = d['center']; cards = d['cards']
    cx, cy = x + w / 2, y + h / 2; R = min(h * 0.24, 0.9)
    nw, nh = (w - 2 * R - 0.6) / 2, (h - 0.2) / 2
    pos = [(x, y), (x + w - nw, y), (x, y + h - nh), (x + w - nw, y + h - nh)]
    for (px, py) in pos:
        S.line(cx, cy, px + nw / 2, py + nh / 2, P.line2, 1, dash='dash', name='연결선')
    for i, (px, py) in enumerate(pos[:len(cards)]):
        _node_card(S, px, py, nw, nh, cards[i])
    S.oval(cx - R, cy - R, 2 * R, 2 * R, P.DARK, shadow='dark', name='가운데 원')
    S.icon(c.get('icon'), cx, cy - R * 0.35, R * 0.62, ring=False)
    S.text(cx - R, cy + R * 0.05, 2 * R, R * 0.7, c['title'], 12, WHITE, True, 'c', name='가운데 제목')


@part('cycle-ring')
def cycle_ring(S, d, x, y, w, h):
    """원 사이클 + 네 카드: 가운데 고리 위 아이콘 4개, 양옆 카드 4장."""
    steps = d['steps'][:4]
    cx, cy = x + w / 2, y + h / 2; R = min(h / 2 - 0.05, 1.25)
    S.oval(cx - R, cy - R, 2 * R, 2 * R, ('grad', 45, [(0, mix(P.main, WHITE, 0.55)), (100, mix(P.main, WHITE, 0.25))]), shadow='card', name='고리')
    r2 = R * 0.6
    S.oval(cx - r2, cy - r2, 2 * r2, 2 * r2, WHITE, shadow='soft', name='가운데 원')
    S.text(cx - r2, cy - r2, 2 * r2, 2 * r2, d['center'], 13, P.ink, True, 'c', 'm', name='가운데 글')
    ang = [-135, -45, 45, 135]
    cw = (w - 2 * R - 0.9) / 2; ch = min(1.0, (h - 0.3) / 2)
    cards = [(x, y + 0.05), (x + w - cw, y + 0.05), (x + w - cw, y + h - ch - 0.05), (x, y + h - ch - 0.05)]
    for i, s in enumerate(steps):
        a = math.radians(ang[i]); ir = R * 0.8
        S.icon(s.get('icon'), cx + ir * math.cos(a), cy + ir * math.sin(a), R * 0.42, ratio=0.66)
        px, py = cards[i]
        S.card(px, py, cw, ch, name=f'단계 · {s["title"]}')
        S.label(px + cw / 2 - 0.5, py + 0.1, 1.0, 0.22, f'{i + 1:02d}', fill=P.tint2, color=P.deep, size=8.5)
        S.text(px + 0.1, py + 0.36, cw - 0.2, 0.28, s['title'], 12, P.ink, True, 'c', name='단계 제목')
        S.text(px + 0.12, py + 0.64, cw - 0.24, ch - 0.66, s.get('body', ''), 10, P.muted, align='c', name='단계 설명')
    for k, a in enumerate((0, 90, 180, 270)):
        r = math.radians(a)
        S.text(cx + R * 0.8 * math.cos(r) - 0.15, cy + R * 0.8 * math.sin(r) - 0.12, 0.3, 0.24, '»', 11, WHITE, True, 'c', 'm', name='도는 방향')


@part('fan-out')
def fan_out(S, d, x, y, w, h):
    """분기 정리: 왼쪽 원천 카드에서 갈래 카드로 곡선 연결, 오른쪽 메모(선택)."""
    src = d['source']; br = d['branches']; note = d.get('note'); n = len(br)
    sw = w * 0.28; nw_ = w * 0.22 if note else 0
    bx = x + sw + 0.55; bw = w - sw - 0.55 - (nw_ + 0.35 if note else 0)
    if h < 1.9:   # 낮은 영역: 원천 카드를 꽉 채우고 아이콘·제목을 한 줄로
        S.box(x, y, sw, h, P.HERO, r=0.12, shadow='card', name='원천 카드')
        S.icon(src.get('icon'), x + 0.4, y + 0.42, min(0.5, h * 0.4))
        S.text(x + 0.75, y + 0.12, sw - 0.85, 0.6, src['title'], 12.5, WHITE, True, anchor='m', name='원천 제목')
        S.text(x + 0.2, y + 0.75, sw - 0.4, max(0.3, h - 0.8), src.get('body', ''), 10, mix(WHITE, P.main, 0.1), name='원천 설명')
    else:
        S.box(x, y + h * 0.1, sw, h * 0.8, P.HERO, r=0.12, shadow='card', name='원천 카드')
        S.icon(src.get('icon'), x + 0.45, y + h * 0.1 + 0.45, 0.56)
        S.text(x + 0.2, y + h * 0.1 + 0.85, sw - 0.4, 0.34, src['title'], 13, WHITE, True, name='원천 제목')
        S.text(x + 0.2, y + h * 0.1 + 1.2, sw - 0.4, max(0.3, h * 0.8 - 1.25), src.get('body', ''), 10, mix(WHITE, P.main, 0.1), name='원천 설명')
    gap = 0.1; bh = (h - gap * (n - 1)) / n
    sx, sy = x + sw, y + h / 2
    for i, b in enumerate(br):
        by = y + i * (bh + gap); ty = by + bh / 2
        S.path([('M', (sx, sy)), ('C', (sx + 0.3, sy), (bx - 0.3, ty), (bx, ty))], line=P.main2, lw=1.5, name='갈래 선')
        hi = b.get('highlight')
        if hi:
            S.box(bx, by, bw, bh, P.HERO_H, r=0.1, shadow='card', name=f'갈래 · {b["title"]}')
        else:
            S.card(bx, by, bw, bh, name=f'갈래 · {b["title"]}')
        S.icon(b.get('icon'), bx + 0.32, ty, min(0.44, bh - 0.08))
        S.text(bx + 0.62, by, bw * 0.36, bh, b['title'], 11.5, WHITE if hi else P.ink, True, anchor='m', name='갈래 제목')
        S.text(bx + 0.62 + bw * 0.36, by, bw - bw * 0.36 - 0.72, bh, b.get('body', ''), 10, mix(WHITE, P.main, 0.1) if hi else P.muted, anchor='m', name='갈래 설명')
    if note:
        nx = x + w - nw_
        S.line(bx + bw + 0.05, y + h / 2, nx - 0.05, y + h / 2, P.line2, 1, dash='dash', name='메모 선')
        S.box(nx, y + h * 0.1, nw_, h * 0.8, mix(P.main, WHITE, 0.93), line=P.main2, lw=1, dash='dash', r=0.1, name='메모')
        S.icon(note.get('icon'), nx + 0.36, y + h * 0.1 + 0.4, 0.46)
        S.text(nx + 0.68, y + h * 0.1 + 0.22, nw_ - 0.75, 0.36, note['title'], 11.5, P.deep, True, anchor='m', name='메모 제목')
        S.text(nx + 0.18, y + h * 0.1 + 0.75, nw_ - 0.36, max(0.3, h * 0.8 - 0.8), note.get('body', ''), 10, P.muted, name='메모 설명')


@part('convert-flow')
def convert_flow(S, d, x, y, w, h):
    """변환 흐름 + 예외: 원천 → 변환 기준 → 새 기록, 옆에 예외 검토."""
    rh = (h - 0.5) / 3
    def row(b, ry, rx, rw, fill, fc, sub_c, name, dash=False):
        if fill == 'card':
            S.card(rx, ry, rw, rh, name=name)
        elif dash:
            S.box(rx, ry, rw, rh, mix(P.pt, WHITE, 0.92), line=P.pt, lw=1, dash='dash', r=0.1, name=name)
        else:
            S.box(rx, ry, rw, rh, fill, r=0.1, shadow='card', name=name)
        d_ = min(0.5, rh - 0.1)
        S.icon(b.get('icon'), rx + 0.24 + d_ / 2, ry + rh / 2, d_)
        # 제목·설명을 한 글상자에 넣어 카드 안에서 세로 가운데로 (Vue .sk-conv__box align-items:center)
        paras = [[(b['title'], {'size': 12, 'bold': True, 'color': fc})]]
        if b.get('body'):
            paras.append([(b['body'], {'size': 10, 'bold': False, 'color': sub_c})])
        S.text(rx + 0.24 + d_ + 0.2, ry + 0.1, rw - (0.24 + d_ + 0.2) - 0.25, rh - 0.2, paras, 12, fc, anchor='m', after=3, name=name + ' 글')
    row(d['source'], y, x, w, 'card', P.ink, P.muted, '원천')
    S.arrow(x + w / 2, y + rh + 0.03, x + w / 2, y + rh + 0.22, P.gray, 1.5)
    row(d['rule'], y + rh + 0.25, x, w, P.SOFT, P.deep, P.muted, '변환 기준')
    S.arrow(x + w * 0.28, y + 2 * rh + 0.28, x + w * 0.28, y + 2 * rh + 0.47, P.gray, 1.5)
    S.arrow(x + w * 0.75, y + 2 * rh + 0.28, x + w * 0.75, y + 2 * rh + 0.47, P.pt, 1.5, dash='dash')
    hw = (w - 0.25) / 2
    row(d['result'], y + 2 * rh + 0.5, x, hw, P.HERO_H, WHITE, mix(WHITE, P.main, 0.1), '새 기록')
    row(d['exception'], y + 2 * rh + 0.5, x + hw + 0.25, hw, None, P.pt, P.muted, '예외 검토', dash=True)


@part('cascade')
def cascade(S, d, x, y, w, h):
    """계단식 계층: 위에서 아래로 들여 쓴 막대, 아래로 갈수록 강조."""
    lv = d['levels']; n = len(lv); gap = 0.1
    rh = min(0.62, (h - gap * (n - 1)) / n); ind = min(0.3, w * 0.04)
    for i, l in enumerate(lv):
        ry = y + i * (rh + gap); t = i / max(n - 1, 1); rx = x + ind * i; rw = w - ind * (n - 1)
        fill = P.HERO_H if i == n - 1 else ('grad', 0, [(0, mix(P.dark, WHITE, 0.3 * t)), (100, mix(P.dark2, WHITE, 0.3 * t))])
        S.box(rx, ry, rw, rh, fill, r=0.08, shadow='card', name=f'계층 {i + 1}')
        S.icon(l.get('icon'), rx + 0.36, ry + rh / 2, rh - 0.14)
        S.text(rx + 0.72, ry, rw * 0.3, rh, l['title'], 12, WHITE, True, anchor='m', name='계층 제목')
        S.text(rx + 0.72 + rw * 0.3, ry, rw * 0.7 - 0.85, rh, l.get('body', ''), 10, mix(WHITE, P.ink, 0.1), anchor='m', name='계층 설명')


@part('line-trend')
def line_trend(S, d, x, y, w, h):
    """추세 선 그래프 (PowerPoint 차트): 계열 1~3, 목표선 선택."""
    from pptx.chart.data import CategoryChartData
    from pptx.enum.chart import XL_CHART_TYPE, XL_LEGEND_POSITION, XL_LABEL_POSITION
    from pptx.dml.color import RGBColor
    from .core import E
    from pptx.util import Pt as _Pt
    S.card(x, y, w, h, name='그래프 판')
    cd = CategoryChartData(); cd.categories = d['labels']
    for s in d['series']:
        cd.add_series(s['name'], s['values'])
    tg = d.get('target')
    if tg:
        cd.add_series(tg['label'], [tg['value']] * len(d['labels']))
    gf = S.sh.add_chart(XL_CHART_TYPE.LINE_MARKERS, E(x + 0.15), E(y + 0.15), E(w - 0.3), E(h - 0.3), cd)
    gf.name = '추세 그래프'
    ch = gf.chart
    ch.has_legend = True; ch.legend.position = XL_LEGEND_POSITION.BOTTOM; ch.legend.include_in_layout = False
    cols = [P.main, P.dark, P.main2]
    for i, ser in enumerate(ch.plots[0].series):
        is_t = tg and i == len(ch.plots[0].series) - 1
        c = P.gray if is_t else cols[i % 3]
        ser.format.line.color.rgb = RGBColor.from_string(c); ser.format.line.width = E(0.03)
        ser.smooth = False
        if is_t or (i < len(d['series']) and d['series'][i].get('dashed')):
            from pptx.enum.dml import MSO_LINE_DASH_STYLE
            ser.format.line.dash_style = MSO_LINE_DASH_STYLE.DASH
        ser.marker.format.fill.solid(); ser.marker.format.fill.fore_color.rgb = RGBColor.from_string(c)
        ser.marker.format.line.color.rgb = RGBColor.from_string(WHITE)
        if is_t:
            from pptx.enum.chart import XL_MARKER_STYLE
            ser.marker.style = XL_MARKER_STYLE.NONE
        else:
            ser.data_labels.show_value = True; ser.data_labels.position = XL_LABEL_POSITION.ABOVE
            ser.data_labels.font.size = _Pt(9); ser.data_labels.font.color.rgb = RGBColor.from_string(c)
    va = ch.value_axis; va.has_major_gridlines = True
    vals = [v for s_ in d['series'] for v in s_['values'] if v is not None] + ([tg['value']] if tg else [])
    lo, hi = min(vals), max(vals); pad = (hi - lo) * 0.2 or 5
    va.minimum_scale = max(0, round(lo - pad)); va.maximum_scale = round(hi + pad)
    va.major_gridlines.format.line.color.rgb = RGBColor.from_string(P.line)
    va.format.line.fill.background()
    for ax in (va, ch.category_axis):
        ax.tick_labels.font.color.rgb = RGBColor.from_string(P.muted)
    ch.category_axis.format.line.color.rgb = RGBColor.from_string(P.line2)
    ch.font.size = _Pt(9); ch.font.name = 'Pretendard'
