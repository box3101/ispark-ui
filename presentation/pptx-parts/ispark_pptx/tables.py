"""표 파츠: 흰 받침 + 그림자 위에 PowerPoint 표. 행 높이는 영역 높이에 맞춘다."""
from .core import P, WHITE, mix
from .registry import part


def _base(S, x, y, w, h, nrows, head_h=0.4):
    row_h = max(0.3, min(0.52, (h - head_h) / max(nrows, 1)))
    S.box(x, y, w, head_h + row_h * nrows, WHITE, r=0.02, shadow='card', name='표 받침')
    return row_h, head_h


def _icons_col(S, x, y, head_h, row_h, icons):
    for i, ic in enumerate(icons or []):
        if ic:
            S.icon(ic, x + 0.28, y + head_h + row_h * (i + 0.5), min(0.36, row_h - 0.06), shadow=None)


def _cols(rows):
    nc = len(rows[0])
    return [1.3] + [2.0] * (nc - 1)


@part('table')
def table(S, d, x, y, w, h, style='dark'):
    """기본 표 (아이콘 첫 열 선택)."""
    rows = [d['head']] + d['rows']
    rh, hh = _base(S, x, y, w, h, len(d['rows']))
    icons = d.get('icons')
    S.table(x, y, w, rows, d.get('cols', _cols(rows)), rh, hh, style=style, pad0=0.58 if icons else None, name='표')
    _icons_col(S, x, y, hh, rh, icons)


@part('table-dark')
def table_dark(S, d, x, y, w, h):
    """진한 머리글 표."""
    return table(S, d, x, y, w, h, 'dark')


@part('table-rowhead')
def table_rowhead(S, d, x, y, w, h):
    """왼쪽 머리글 표: 메인색 머리글 + 항목 이름(아이콘 선택)이 왼쪽 옅은 색 칸."""
    head = d.get('head') or [''] * (1 + len(d['rows'][0]['cells']))
    rows = [head] + [[r['label']] + r['cells'] for r in d['rows']]
    rh, hh = _base(S, x, y, w, h, len(d['rows']))
    icons = [r.get('icon') for r in d['rows']]
    S.table(x, y, w, rows, d.get('cols', _cols(rows)), rh, hh, style='rowhead', pad0=0.58 if any(icons) else None, name='왼쪽 머리글 표')
    _icons_col(S, x, y, hh, rh, icons)


@part('table-compare')
def table_compare(S, d, x, y, w, h):
    """비교 표: 머리글은 연한 쪽 단색, 제안안 열만 진한 쪽 단색, 위에 「제안」 배지."""
    rows = [d['head']] + d['rows']
    top = 0.3
    rh, hh = _base(S, x, y + top, w, h - top, len(d['rows']))
    cols = d.get('cols', _cols(rows))
    S.table(x, y + top, w, rows, cols, rh, hh, style='soft', pick=d['pick'], align=['l'] + ['c'] * (len(cols) - 1), name='비교 표')
    tot = sum(cols); px = x + w * sum(cols[:d['pick']]) / tot; pw = w * cols[d['pick']] / tot
    S.label(px + pw / 2 - 0.4, y, 0.8, 0.26, d.get('pickLabel', '제안'), fill=P.POINT, size=9.5, name='제안 배지')


@part('table-matrix')
def table_matrix(S, d, x, y, w, h):
    """적용 매트릭스: ● 전체 · ◐ 일부 · ○ 없음 기호."""
    sym = {'full': '●', 'half': '◐', 'none': '○'}
    rows = [d['head']] + [[r['label']] + [sym[m] for m in r['marks']] for r in d['rows']]
    lg = 0.3 if d.get('legend') else 0
    rh, hh = _base(S, x, y, w, h - lg, len(d['rows']))
    nc = len(rows[0])
    gf = S.table(x, y, w, rows, [2.2] + [1] * (nc - 1), rh, hh, style='dark', align=['l'] + ['c'] * (nc - 1), name='매트릭스 표')
    for r in range(1, len(rows)):
        for c in range(1, nc):
            for p in gf.table.cell(r, c).text_frame.paragraphs:
                for run in p.runs:
                    from pptx.dml.color import RGBColor
                    run.font.color.rgb = RGBColor.from_string(P.main if run.text != '○' else P.line2)
                    from pptx.util import Pt
                    run.font.size = Pt(13)
    if lg:
        S.text(x, y + hh + rh * len(d['rows']) + 0.06, w, 0.26, d['legend'], 9.5, P.muted, align='r', name='범례')


@part('table-grouped')
def table_grouped(S, d, x, y, w, h):
    """묶음 표: 첫 칸 구분을 병합해 행을 묶는다. 머리글은 연한 쪽 단색, 구분 칸은 메인색과 강조색을 번갈아 (강조색이 메인색과 같은 테마는 진한 색)."""
    groups = d['groups']
    rows = [d['head']]; spans = []
    for g in groups:
        r0 = len(rows)
        for k, r in enumerate(g['rows']):
            rows.append([g['label'] if k == 0 else ''] + r)
        spans.append((r0, len(rows) - 1))
    rh, hh = _base(S, x, y, w, h, len(rows) - 1)
    cols = d.get('cols', [1.0] + [2.0] * (len(rows[0]) - 1))
    S.table(x, y, w, rows, cols, rh, hh, style='soft', name='묶음 표', merge=[(a, 0, b, 0) for a, b in spans if b > a])
    gw = w * cols[0] / sum(cols)
    for i, (a, b) in enumerate(spans):
        gy = y + hh + rh * (a - 1)
        S.box(x, gy, gw, rh * (b - a + 1), (P.DARK if P.POINT == P.HERO else P.POINT) if i % 2 else P.HERO, r=0, name=f'구분 · {groups[i]["label"]}')
        S.text(x, gy, gw, rh * (b - a + 1), groups[i]['label'], 11, WHITE, True, 'c', 'm', name='구분 이름')


@part('raci')
def raci(S, d, x, y, w, h):
    """RACI: 업무별 실행(R)·승인(A)·협의(C)·공유(I) 알약."""
    roles = d['roles']; tasks = d['tasks']
    rows = [['업무'] + roles] + [[t['name']] + [''] * len(roles) for t in tasks]
    rh, hh = _base(S, x, y, w, h, len(tasks))
    cols = [2.4] + [1] * len(roles)
    S.table(x, y, w, rows, cols, rh, hh, style='dark', align=['l'] + ['c'] * len(roles), name='RACI 표')
    tot = sum(cols)
    colfill = {'R': P.HERO, 'A': P.DARK, 'C': P.tint2, 'I': P.surface}
    for i, t in enumerate(tasks):
        for j, m in enumerate(t['marks']):
            if not m:
                continue
            cx = x + w * (sum(cols[:j + 1]) + cols[j + 1] / 2) / tot
            S.label(cx - 0.18, y + hh + rh * (i + 0.5) - 0.13, 0.36, 0.26, m, fill=colfill[m], color=WHITE if m in 'RA' else P.deep, size=9.5, name=f'역할 {m}')
