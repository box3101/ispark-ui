"""파츠 등록·호출. 데이터 형식은 ispark-ui section-catalog.ts 의 SectionData 와 같다."""
from pptx.oxml.ns import qn

PARTS = {}


def _scale(el, ox, oy, k):
    """(ox, oy) EMU 를 기준으로 도형·글자·선 굵기·표를 통째로 k 배."""
    for t in el.iter(qn('a:off'), qn('a:ext'), qn('a:rPr'), qn('a:ln'), qn('a:bodyPr'), qn('a:gridCol'), qn('a:tr'), qn('a:tcPr'), qn('a:spcPts')):
        g = lambda n, f=k: t.get(n) is not None and t.set(n, str(round(int(t.get(n)) * f)))
        if t.tag == qn('a:off'):
            t.set('x', str(round(ox + (int(t.get('x')) - ox) * k))); t.set('y', str(round(oy + (int(t.get('y')) - oy) * k)))
        elif t.tag == qn('a:ext'):
            g('cx'); g('cy')
        elif t.tag == qn('a:rPr'):
            if t.get('sz'):
                t.set('sz', str(round(int(t.get('sz')) * k / 50) * 50))   # 0.5pt 단위
        elif t.tag == qn('a:spcPts'):
            g('val')
        elif t.tag == qn('a:tr'):
            g('h')
        elif t.tag == qn('a:gridCol'):
            g('w')
        elif t.tag == qn('a:tcPr'):
            [g(n) for n in ('marL', 'marR', 'marT', 'marB')]
            for b in t:
                if b.tag in (qn('a:lnL'), qn('a:lnR'), qn('a:lnT'), qn('a:lnB')) and b.get('w'):
                    b.set('w', str(round(int(b.get('w')) * k)))
        elif t.tag == qn('a:ln'):
            g('w')
        else:
            [g(n) for n in ('lIns', 'tIns', 'rIns', 'bIns')]


def part(kind):
    def deco(fn):
        PARTS[kind] = fn
        fn.kind = kind
        return fn
    return deco


def draw(S, data, x, y, w, h, grow=1):
    """data = {'kind': 'step-flow', ...} 를 (x, y, w, h) 인치 영역에 그린다.
    grow: 파츠 글자가 작을 때 1.1~1.25. 같은 영역 안에서 도형·글자·선을 통째로 키운다 (글이 길면 줄바꿈이 늘 수 있으니 렌더로 확인)."""
    kind = data['kind']
    if kind not in PARTS:
        raise KeyError(f'PPTX 파츠 미구현: {kind} — catalog.json 의 pptx:false 항목. 같은 모양의 구현 파츠를 고르거나 새로 만들어 등록하라.')
    tree = S.s.shapes._spTree; n = len(tree)
    r = PARTS[kind](S, data, x, y, w / grow, h / grow)
    if grow != 1:
        for el in list(tree)[n:]:
            # 실제로 그린 도형만 (extLst 등은 제외)
            if el.tag != qn('p:extLst'):
                _scale(el, x * 914400, y * 914400, grow)
    S.used.append(kind)
    return r


def runs(text, highlight=None, color=None, hl_color=None, bold=False):
    """문장 안 highlight 부분만 포인트 색 굵게 (fill_tf 문단 형식)"""
    o = {k: v for k, v in (('color', color), ('bold', bold)) if v is not None}
    if not highlight or highlight not in text:
        return [[(text, o)]]
    a, b = text.split(highlight, 1)
    seg = [(a, o)] if a else []
    seg.append((highlight, {k: v for k, v in (('color', hl_color), ('bold', True)) if v is not None}))
    if b:
        seg.append((b, o))
    return [seg]
