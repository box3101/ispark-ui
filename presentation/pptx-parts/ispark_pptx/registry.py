"""파츠 등록·호출. 데이터 형식은 ispark-ui section-catalog.ts 의 SectionData 와 같다."""
PARTS = {}


def part(kind):
    def deco(fn):
        PARTS[kind] = fn
        fn.kind = kind
        return fn
    return deco


def draw(S, data, x, y, w, h):
    """data = {'kind': 'step-flow', ...} 를 (x, y, w, h) 인치 영역에 그린다."""
    kind = data['kind']
    if kind not in PARTS:
        raise KeyError(f'PPTX 파츠 미구현: {kind} — catalog.json 의 pptx:false 항목. 같은 모양의 구현 파츠를 고르거나 새로 만들어 등록하라.')
    return PARTS[kind](S, data, x, y, w, h)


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
