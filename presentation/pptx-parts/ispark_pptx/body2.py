"""PPTX 전용 파츠 (ispark Storybook 에 아직 없음). 장표 AI 테스트에서 손으로 그려진 반복 패턴을 등록한 것.
데이터 형식·샘플은 parts-extra.json."""
import math
from lxml import etree
from pptx.enum.shapes import MSO_SHAPE
from pptx.oxml.ns import qn
from .core import P, WHITE, mix, set_fill, set_shadow
from .registry import part, runs


def _split_code(t):
    if isinstance(t, dict):
        return t.get('code', ''), t.get('title', '')
    if ' ' in t and t.split(' ', 1)[0][:2].isalpha() and '-' in t.split(' ', 1)[0]:
        return tuple(t.split(' ', 1))
    return '', t


@part('st-tabs')
def st_tabs(S, d, x, y, w, h):
    """세부 전략 진행 탭: 같은 전략 안의 ST 들을 한 줄로, 현재 ST 만 강조. h 0.3~0.45."""
    items = d['items']; cur = d.get('current', 0); n = len(items); gap = 0.12
    tw = (w - gap * (n - 1)) / n; hh = min(h, 0.42)
    for i, t in enumerate(items):
        tx = x + i * (tw + gap); on = i == cur
        code, name = _split_code(t)
        txt = [[(code + '  ', {'bold': True}), (name, {'bold': on})]] if code else [[(name, {'bold': on})]]
        S.label(tx, y + (h - hh) / 2, tw, hh, txt, fill=(P.HERO_H if on else WHITE), color=(WHITE if on else P.muted), size=10,
                line=(None if on else P.line), shadow=('soft' if on else None), name=f'진행 탭 {i + 1}')


@part('condition-pills')
def condition_pills(S, d, x, y, w, h):
    """조건 알약: 순서 없는 짧은 항목(조건·조회 정보·전제) 2~5개를 아이콘 알약으로. vertical=True 면 세로로 쌓는다."""
    items = d['items']; n = len(items); vertical = d.get('vertical', False); gap = 0.14
    if vertical:
        ph = min(0.56, (h - gap * (n - 1)) / n)
    else:
        ph = min(0.56, h)
    for i, it in enumerate(items):
        if vertical:
            px, py, pw = x, y + i * (ph + gap), w
        else:
            pw = (w - gap * (n - 1)) / n; px, py = x + i * (pw + gap), y + (h - ph) / 2
        hi = it.get('highlight')
        S.box(px, py, pw, ph, P.HERO_H if hi else P.SOFT, line=None if hi else mix(P.main, WHITE, 0.72), lw=0.75, r=ph / 2,
              shadow='soft', name=f'알약 {i + 1}')
        S.icon(it.get('icon'), px + ph / 2 + 0.02, py + ph / 2, ph - 0.1, shadow=None)
        S.text(px + ph + 0.1, py, pw - ph - 0.22, ph, runs(it['text'], it.get('strong'), WHITE if hi else P.ink, WHITE if hi else P.deep, bold=True),
               10.5, WHITE if hi else P.ink, True, align='c', anchor='m', name='알약 글', lsp=1.05)


@part('evidence-tags')
def evidence_tags(S, d, x, y, w, h):
    """근거 태그: 위쪽 결과 카드 하나에서 아래 근거 카드 3~6개로 갈라지는 연결. 선택 top = 결과 위의 대응(from → to)."""
    res = d['result']; tags = d['tags']; n = len(tags); top = d.get('top')
    ty0 = y
    if top:
        bw = (w - 0.9) / 2
        S.box(x, y, bw, 0.46, P.SOFT, line=mix(P.main, WHITE, 0.7), r=0.23, name='대응 원천')
        S.text(x, y, bw, 0.46, top['from'], 10.5, P.deep, True, 'c', 'm', name='대응 원천 글')
        S.arrow(x + bw + 0.12, y + 0.23, x + bw + 0.78, y + 0.23, P.main, 1.75, name='대응 화살표')
        if top.get('label'):
            S.text(x + bw, y - 0.26, 0.9, 0.24, top['label'], 9, P.muted, align='c', name='대응 라벨')
        S.label(x + bw + 0.9, y, bw, 0.46, top['to'], fill=P.HERO_H, size=10.5, name='대응 대상')
        S.line(x + w / 2, y + 0.46, x + w / 2, y + 0.66, P.main2, 1.25, name='연결')
        ty0 = y + 0.66
    rh = min(0.62, (h - (ty0 - y)) * 0.3); rw = min(w * 0.42, 4.2)
    rx = x + (w - rw) / 2
    S.box(rx, ty0, rw, rh, P.HERO, r=0.12, shadow='orange', name='결과 카드')
    S.icon(res.get('icon'), rx + 0.4, ty0 + rh / 2, min(0.48, rh - 0.1))
    S.text(rx + 0.75, ty0, rw - 0.9, rh, res['title'], 13, WHITE, True, anchor='m', name='결과 제목')
    gap = 0.14; cw = (w - gap * (n - 1)) / n
    ch = min(1.1, y + h - (ty0 + rh + 0.45)); cy = y + h - ch
    bus = ty0 + rh + (cy - ty0 - rh) / 2
    S.line(x + w / 2, ty0 + rh, x + w / 2, bus, P.main2, 1.25, name='연결')
    S.line(x + cw / 2, bus, x + w - cw / 2, bus, P.main2, 1.25, name='연결 가로')
    for i, t in enumerate(tags):
        cx = x + i * (cw + gap)
        S.line(cx + cw / 2, bus, cx + cw / 2, cy, P.main2, 1.25, name='연결')
        S.card(cx, cy, cw, ch, name=f'근거 · {t["title"]}', r=0.1)
        S.icon(t.get('icon'), cx + cw / 2, cy + min(0.38, ch * 0.36), min(0.5, ch * 0.45))
        S.text(cx + 0.06, cy + ch * 0.62, cw - 0.12, ch * 0.36, t['title'], 10.5, P.ink, True, 'c', 't', name='근거 이름')


@part('venn')
def venn(S, d, x, y, w, h):
    """세 요소 결합(ispark venn): 원 3개가 겹치고, 가운데 공동 항목(center, 선택), 아래 결과(result, 선택).
    circles: 문자열 또는 {icon, title, body}."""
    cs = [c if isinstance(c, dict) else {'title': c} for c in d['circles']]
    res = d.get('result'); rh = 0.5 if res else 0
    ah = h - rh - (0.12 if res else 0)
    R = min(ah * 0.3, w * 0.25)
    cx, cy = x + w / 2, y + ah / 2 + R * 0.1
    pos = [(cx, cy - R * 0.6), (cx - R * 0.68, cy + R * 0.5), (cx + R * 0.68, cy + R * 0.5)]
    fills = [P.main, P.main2, P.deep]
    for i, (px, py) in enumerate(pos):
        S.oval(px - R, py - R, 2 * R, 2 * R, (fills[i % 3], 20), line=mix(fills[i % 3], WHITE, 0.35), lw=1, name=f'원 · {cs[i]["title"]}')
    lab = [(cx, cy - R * 1.05), (cx - R * 1.0, cy + R * 0.72), (cx + R * 1.0, cy + R * 0.72)]
    for i, (lx, ly) in enumerate(lab):
        c = cs[i]; bw = R * 1.15
        top = ly - (0.42 if c.get('icon') else 0.2)
        if c.get('icon'):
            S.icon(c['icon'], lx, top, 0.44, shadow=None, ring=False, ratio=1)
            top += 0.26
        S.text(lx - bw / 2, top, bw, 0.3, c['title'], 12, P.ink, True, 'c', 'm', name='원 이름')
        if c.get('body'):
            S.text(lx - bw / 2, top + 0.3, bw, 0.5, c['body'], 10, P.muted, align='c', name='원 설명', lsp=1.05)
    if d.get('center'):
        oy = cy + R * 0.13
        S.label(cx - 0.72, oy - 0.18, 1.44, 0.36, d['center'], fill=P.DARK_H, size=11, shadow='dark', name='가운데')
    else:
        S.oval(cx - 0.16, cy + R * 0.13 - 0.16, 0.32, 0.32, P.HERO, shadow='orange', name='가운데 점')
    if res:
        S.label(x + w * 0.12, y + h - rh, w * 0.76, rh, res, fill=P.HERO_H, size=12.5, shadow='orange', name='결과')
    if d.get('note'):
        S.text(x, y + ah - 0.28, w, 0.28, d['note'], 10, P.muted, align='c', name='설명')


@part('timeline-rows')
def timeline_rows(S, d, x, y, w, h):
    """시간축 줄: 같은 눈금 위에 줄 2~4개(예 JDC 평가 일정 vs 이관 일정, 구축·안정화·인수인계)를 나란히.
    bars: start·end 는 눈금 칸 번호(1부터, 소수 가능). style: dark · main · soft · dash. marker: 세로 점선 + 글(예 ▲ 개통)."""
    rows = d['rows']; scale = d.get('scale'); ncol = len(scale) if scale else d.get('cols', 6)
    lw_ = 1.6; gx = x + lw_; gw = w - lw_ - 0.15; cw = gw / ncol
    S.card(x, y, w, h, name='시간축 판', r=0.08)
    top = y + 0.1; sh = 0.32 if scale else 0.08
    mk = d.get('marker'); foot = 0.34 if (mk or d.get('note')) else 0.1
    rh = min(0.62, (h - (top - y) - sh - foot) / len(rows))
    if scale:
        for i, s in enumerate(scale):
            S.text(gx + i * cw, top, cw, sh, s, 10, P.muted, False, 'c', 'm', name='눈금')
    for r, row in enumerate(rows):
        ry = top + sh + r * rh
        S.text(x + 0.2, ry, lw_ - 0.25, rh, row['label'], 11, P.ink, True, anchor='m', name='줄 이름')
        th = min(0.46, rh - 0.1)
        S.box(gx, ry + (rh - th) / 2, gw, th, mix(P.surface, WHITE, 0.3), line=mix(P.main, WHITE, 0.87), lw=0.75, r=th / 2, name='줄 트랙')
        bh = th - 0.1
        for b in row['bars']:
            bx = gx + (b['start'] - 1) * cw + 0.04; bw = (b['end'] - b['start'] + 1) * cw - 0.08
            st = b.get('style', 'dark'); by = ry + (rh - bh) / 2
            if st == 'dash':
                S.box(bx, by, bw, bh, mix(P.pt, WHITE, 0.92), line=P.pt, lw=1, dash='dash', r=bh / 2, name='기간 막대')
                S.text(bx, by, bw, bh, b['text'], 10, P.pt, True, 'c', 'm', name='막대 글')
            else:
                fill = {'dark': P.DARK_H, 'main': P.HERO_H, 'soft': P.tint}[st]
                S.label(bx, by, bw, bh, b['text'], fill=fill, color=(P.deep if st == 'soft' else WHITE), size=10, name='기간 막대',
                        shadow=('soft' if st != 'soft' else None))
    yb = top + sh + rh * len(rows)
    if mk:
        mx = gx + (mk['at'] - 1) * cw
        S.line(mx, top + sh, mx, yb + 0.05, P.pt, 1.25, dash='dash', name='표시 선')
        S.text(mx - 1.0, yb + 0.04, 2.0, 0.28, '▲ ' + mk['text'], 10, P.pt, True, 'c', 'm', name='표시 글')
    if d.get('note'):
        S.text(gx, yb + 0.04, gw, 0.28, d['note'], 10, P.muted, align='r', anchor='m', name='덧붙임')


@part('dual-track')
def dual_track(S, d, x, y, w, h):
    """병행 트랙 일정(ispark dual-track): 트랙 2~3개를 같은 월 눈금에. timeline-rows 로 그린다 (홀수 트랙은 메인 색)."""
    rows = [{'label': t['label'], 'bars': [{'start': b['start'], 'end': b['end'], 'text': b['label'], 'style': 'main' if i % 2 else 'dark'} for b in t['bars']]}
            for i, t in enumerate(d['tracks'])]
    ms = d.get('milestones') or []
    timeline_rows(S, {'scale': d['months'], 'rows': rows, 'marker': ({'at': ms[0]['at'], 'text': ms[0]['label']} if ms else None),
                      'note': ' · '.join(f"◆ {m['label']}" for m in ms[1:]) or None}, x, y, w, h)


# ───────────── 간트 + 확인 결과 (글이 많은 일정표) ─────────────
def _em(s):
    """가장 긴 줄의 글자 폭(em). Vue 짝(SectionTemplate.vue emWidth)과 같은 어림값."""
    return max(sum(.87 if '가' <= c <= '힣' else .25 if c == ' ' else .3 if c == '·' else .6 for c in ln) for ln in s.split('\n'))


def _hatch(sp, fg, bg):
    """편집 가능한 빗금 무늬 채우기"""
    set_fill(sp, bg)
    old = sp._element.spPr.find(qn('a:solidFill')); p = etree.Element(qn('a:pattFill'), prst='wdUpDiag')
    for t, c in (('a:fgClr', fg), ('a:bgClr', bg)):
        etree.SubElement(etree.SubElement(p, qn(t)), qn('a:srgbClr')).set('val', c)
    old.addprevious(p); old.getparent().remove(old)


@part('gantt-results')
def gantt_results(S, d, x, y, w, h):
    """간트 + 확인 결과: 비워 둘 기간(빗금)을 먼저 표시하고, 줄마다 막대·할 일·확인 결과.
    start·end 는 착수부터 지난 개월 수. 글자는 막대 안 → 오른쪽 → 왼쪽 순으로 자리를 고른다. 줄 6개면 h 3.3 이상."""
    M, R, hold = d['months'], d['rows'], d.get('hold')
    k = len(M); n = k + (1 if d.get('after') else 0)
    lw, rw, g = w * .1145, w * .197, w * .017
    gx = x + lw; gw = w - lw - rw - g; u = gw / n; rx = x + w - rw
    hd = min(.42, h * .12); y0 = y + hd + (min(.36, h * .097) if hold else .08); rh = (y + h - y0) / len(R)

    def line(x1, y1, x2, y2, c, name, dash=None):
        set_shadow(S.line(x1, y1, x2, y2, c, .75, name=name, **({'dash': dash} if dash else {})), None)

    S.box(rx, y, rw, h, ('grad', 90, [(0, mix(P.main, WHITE, .87)), (100, mix(P.main, WHITE, .94))]), r=.14, name='확인 결과 바탕')
    for i in range(1, n):
        line(gx + i * u, y + hd + .06, gx + i * u, y + h, mix(P.muted, WHITE, .62), '월 눈금선', 'sysDot')
    for i in range(len(R)):
        line(x, y0 + i * rh, x + w, y0 + i * rh, P.line, '줄 구분선')
    if hold:
        hx, hw = gx + hold['start'] * u, (hold['end'] - hold['start']) * u
        sp = S.box(hx, y + hd + .06, hw, h - hd - .06, WHITE, line=mix(P.point, WHITE, .38), lw=1.25, dash='dash', r=.08, name='비워 둔 기간')
        _hatch(sp, mix(P.point, WHITE, .72), mix(P.point, WHITE, .94))
        tb = S.box(hx, y + hd + .06, hw, y0 - y - hd - .1, P.point, r=.08, shape=MSO_SHAPE.ROUND_2_SAME_RECTANGLE, name='비워 둔 기간 이름표')
        S.put(tb, hold['label'], 12, WHITE, True, 'c', inset=(0, 0, 0, 0), lsp=1.0)
    S.text(x, y, lw, hd, d['labelHead'], 12.5, P.muted, True, anchor='m', name='시기 머리')
    S.box(gx, y, u * k, hd, ('grad', 0, [(0, mix(P.main, P.main2, .28)), (55, P.main), (100, mix(P.main, P.deep, .38))]), r=hd / 2, name='개월 띠')
    for i, m in enumerate(M):
        S.text(gx + i * u, y, u, hd, m, 12, WHITE, True, 'c', 'm', name=f'시기 · {m}')
    if d.get('after'):
        S.box(gx + k * u + .07, y, u - .07, hd, mix(P.main, WHITE, .86), r=hd / 2, name='개월 뒤 칸'); S.text(gx + k * u + .07, y, u - .07, hd, d['after'], 12 if u > .8 else 11, P.deep, True, 'c', 'm', name='시기 · ' + d['after'], wrap=False)
    S.text(rx + .25, y, rw - .35, hd, d['resultHead'], 13.5, P.main, True, anchor='m', name='확인 결과 머리')
    clear = lambda a, b: not hold or b <= hold['start'] or a >= hold['end']
    for i, r in enumerate(R):
        ry = y0 + i * rh; a, b, tone, nm = r['start'], r['end'], r.get('tone'), r['label']
        S.text(x, ry, lw, rh, nm, 12.5, P.ink, True, anchor='m', name=f'시기 이름 · {nm}')
        bx, bw, m_ = gx + a * u, (b - a) * u, min(.05, max(.02, (rh - .38) / 2))
        fill = P.HERO if tone == 'key' else mix(P.main, WHITE, .88) if tone == 'extra' else ('grad', 0, [(0, mix(P.main, P.main2, .26)), (100, P.main)])
        ex = dict(line=mix(P.main, WHITE, .35), lw=1.25, dash='dash') if tone == 'extra' else dict(shadow='soft')
        sp = S.box(bx, ry + m_, bw, rh - 2 * m_, fill, r=.1, name=f'일정 막대 · {nm}', **ex)
        em = _em(r['text']); tw = em * 11.5 / 72 + .2; out = tw / u
        if em * 11 / 72 + .15 <= bw:
            S.put(sp, r['text'], 11, P.deep if tone == 'extra' else WHITE, True, 'c', inset=(0, 0, 0, 0), lsp=.95)
        else:
            right, left = b + out <= n, a - out >= 0
            side = ('r' if right and clear(b, b + out) else 'l' if left and clear(a - out, a) else 'r' if right or not left else 'l')
            tw += .15   # 글꼴 차이 여유
            S.text(bx + bw + .12 if side == 'r' else bx - .12 - tw, ry, tw, rh, r['text'], 11.5, P.ink, True, 'l' if side == 'r' else 'r', 'm', name=f'할 일 · {nm}', lsp=1.05)
        S.oval(rx + .25, ry + rh / 2 - .035, .07, .07, P.main if tone == 'key' else mix(P.main, WHITE, .4), name='결과 점')
        S.text(rx + .4, ry, rw - .5, rh, r['result'], 11.5, P.ink, tone == 'key', anchor='m', name=f'확인 결과 · {nm}', lsp=1.05)
