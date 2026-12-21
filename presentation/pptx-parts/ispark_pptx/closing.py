"""하단 결론 파츠 (③ 블록). 공통 선택 키: num (예 '3' → ③ 번호 원), highlight (문장 중 강조 부분).
모양 무리: 진한 바탕 = takeaway-band · closing-effects · closing-next · closing-standard / 메인 색 = closing-arrow · closing-split · closing-formula · closing-number /
밝은 바탕 = closing-soft · closing-check · closing-quote · closing-stats · closing-keywords (body3.py). 같은 무리를 연달아 쓰지 않는다."""
from pptx.enum.shapes import MSO_SHAPE
from .core import P, WHITE, mix
from .registry import part, runs


def _pt():
    """포인트 색: 테마 포인트가 차콜이면 메인 색을 강조로 쓴다."""
    return P.pt


def _num(S, x, y, d, dark=False):
    if d.get('num'):
        S.num(x, y, d['num'], d=0.28, fill=WHITE if dark else P.dark, color=P.dark if dark else WHITE, size=9.5)
        return 0.36
    return 0


@part('takeaway-band')
def takeaway_band(S, d, x, y, w, h):
    """진한 결론 띠: 아이콘 + ③ + 라벨 알약 + 문장(강조)."""
    S.box(x, y, w, h, P.DARK_H, r=0.12, shadow='dark', name='결론 띠')
    S.icon(d.get('icon'), x + 0.48, y + h / 2, min(0.58, h - 0.12))
    ox = x + 0.9 + _num(S, x + 0.9, y + h / 2 - 0.14, d, dark=True)
    S.label(ox, y + h / 2 - 0.15, 1.3, 0.3, d['label'], fill=P.HERO, size=10, name='결론 라벨')
    S.text(ox + 1.45, y, w - (ox - x) - 1.6, h, runs(d['text'], d.get('highlight'), WHITE, mix(P.main, WHITE, 0.25)), 13, WHITE, True, anchor='m', name='결론 문장')


@part('closing-soft')
def closing_soft(S, d, x, y, w, h):
    """연한 결론 상자: 아이콘 + ③ 라벨(강조색) + 문장."""
    S.box(x, y, w, h, ('grad', 0, [(0, mix(_pt(), WHITE, 0.88)), (100, mix(_pt(), WHITE, 0.95))]), line=mix(_pt(), WHITE, 0.7), lw=0.75, r=0.12, name='결론 상자')
    S.icon(d.get('icon'), x + 0.5, y + h / 2, min(0.62, h - 0.12))
    ox = x + 0.95 + _num(S, x + 0.95, y + h / 2 - 0.14, d)
    S.text(ox, y, 1.6, h, d['label'], 12.5, _pt(), True, anchor='m', name='결론 라벨')
    S.text(ox + 1.7, y, w - (ox - x) - 1.85, h, runs(d['text'], d.get('highlight'), P.ink, _pt()), 12, P.ink, anchor='m', name='결론 문장')


@part('closing-arrow')
def closing_arrow(S, d, x, y, w, h):
    """화살 결론: 왼쪽 메인 색 화살 라벨 → 오른쪽 문장 (흰 바탕)."""
    S.box(x, y, w, h, WHITE, line=P.line, lw=0.75, r=0.1, shadow='soft', name='결론 바탕')
    aw = min(3.0, max(2.4, w * 0.26))
    S.box(x, y, aw, h, P.HERO_H, r=0, shape=MSO_SHAPE.PENTAGON, adj=[0.3], name='결론 화살')
    S.icon(d.get('icon'), x + 0.42, y + h / 2, min(0.54, h - 0.12))
    ox = x + 0.82 + _num(S, x + 0.82, y + h / 2 - 0.14, d, dark=True)
    S.text(ox, y, aw - (ox - x) - 0.2, h, d['label'], 12, WHITE, True, anchor='m', name='결론 라벨')
    S.text(x + aw + 0.25, y, w - aw - 0.4, h, runs(d['text'], d.get('highlight'), P.ink, _pt()), 12.5, P.ink, anchor='m', name='결론 문장')


@part('closing-check')
def closing_check(S, d, x, y, w, h):
    """체크 결론: 밝은 알약 띠(연한 메인 색)에 체크 원 + (③ 라벨) + 문장."""
    S.box(x, y, w, h, mix(_pt(), WHITE, 0.9), line=mix(_pt(), WHITE, 0.65), lw=0.75, r=min(h / 2, 0.45), name='체크 띠')
    S.oval(x + 0.18, y + h / 2 - 0.22, 0.44, 0.44, P.HERO, shadow='soft', name='체크 원')
    S.text(x + 0.18, y + h / 2 - 0.22, 0.44, 0.44, '✓', 14, WHITE, True, 'c', 'm', name='체크')
    ox = x + 0.8
    if d.get('label'):
        S.text(ox, y, 1.9, h, (('③ ' if d.get('num') else '') + d['label']), 12, P.deep, True, anchor='m', name='결론 라벨')
        S.line(ox + 2.0, y + h * 0.25, ox + 2.0, y + h * 0.75, mix(_pt(), WHITE, 0.55), 1)
        ox += 2.2
    S.text(ox, y, w - (ox - x) - 0.3, h, runs(d['text'], d.get('highlight'), P.ink, _pt()), 13, P.ink, anchor='m', name='결론 문장')


@part('closing-quote')
def closing_quote(S, d, x, y, w, h):
    """인용 결론: 큰 따옴표 + 가운데 큰 문장."""
    S.box(x, y, w, h, P.SOFT, r=0.12, name='인용 바탕')
    S.text(x + 0.3, y - 0.05, 0.6, 0.7, '“', 40, P.main, True, name='따옴표')
    S.text(x + 0.9, y, w - 1.8, h - (0.25 if d.get('source') else 0), runs(d['text'], d.get('highlight'), P.ink, _pt()), 15, P.ink, True, 'c', 'm', name='결론 문장')
    if d.get('source'):
        S.text(x, y + h - 0.32, w - 0.4, 0.26, '— ' + d['source'], 9.5, P.muted, align='r', name='출처')


@part('closing-effects')
def closing_effects(S, d, x, y, w, h):
    """효과 칸 결론: 왼쪽 라벨 + 효과 2~3칸."""
    S.box(x, y, w, h, P.DARK_H, r=0.12, shadow='dark', name='효과 바탕')
    lw_ = 1.9
    ox = x + 0.25 + _num(S, x + 0.25, y + h / 2 - 0.14, d, dark=True)
    S.text(ox, y, lw_ - (ox - x), h, d['label'], 12.5, WHITE, True, anchor='m', name='결론 라벨')
    ef = d['effects']; n = len(ef); gap = 0.14
    ew = (w - lw_ - 0.2 - gap * (n - 1)) / n
    for i, e in enumerate(ef):
        ex = x + lw_ + i * (ew + gap)
        S.box(ex, y + 0.1, ew, h - 0.2, (WHITE, 9), r=0.08, name=f'효과 {i + 1}')
        S.icon(e.get('icon'), ex + 0.36, y + h / 2, min(0.48, h - 0.3))
        S.text(ex + 0.7, y + 0.12, ew - 0.8, (h - 0.24) / 2, e['title'], 11.5, mix(P.main, WHITE, 0.3), True, anchor='b', name='효과 제목')
        S.text(ex + 0.7, y + h / 2, ew - 0.8, (h - 0.24) / 2, e.get('body', ''), 10, WHITE, name='효과 설명')


@part('closing-split')
def closing_split(S, d, x, y, w, h):
    """양쪽 결론: 발주처가 얻는 것 / 사용자가 얻는 것."""
    hw = (w - 0.2) / 2
    for k, side in enumerate((d['left'], d['right'])):
        sx = x + k * (hw + 0.2)
        S.box(sx, y, hw, h, P.DARK_H if k == 0 else P.HERO_H, r=0.12, shadow='card', name=f'결론 · {side["label"]}')
        S.label(sx + 0.2, y + h / 2 - 0.14, 1.4, 0.28, side['label'], fill=(WHITE, 18), size=10)
        S.text(sx + 1.75, y, hw - 1.9, h, side['text'], 12, WHITE, True, anchor='m', name='결론 문장')


@part('closing-formula')
def closing_formula(S, d, x, y, w, h):
    """공식 결론: 요소 + 요소 = 결과."""
    items = d['items']; n = len(items)
    rw = w * 0.32; iw = (w - rw - 0.5 * n) / n
    for i, it in enumerate(items):
        ix = x + i * (iw + 0.5)
        S.put(S.box(ix, y, iw, h, WHITE, line=P.line, r=0.1, shadow='soft', name=f'요소 {i + 1}'), it, 12, P.ink, True, 'c')
        S.text(ix + iw, y, 0.5, h, '+' if i < n - 1 else '=', 18, P.main, True, 'c', 'm', name='기호')
    S.put(S.box(x + w - rw, y, rw, h, P.HERO, r=0.1, shadow='card', name='결과'), d['result'], 13, WHITE, True, 'c')


@part('closing-stats')
def closing_stats(S, d, x, y, w, h):
    """수치 결론: 라벨 + 문장 + 작은 수치 2~3개."""
    S.box(x, y, w, h, P.SOFT, line=P.line, r=0.12, name='결론 상자')
    S.text(x + 0.25, y, 1.5, h, d['label'], 12.5, P.deep, True, anchor='m', name='결론 라벨')
    st = d['stats']; sw = 1.6
    tx = x + 1.8; tw = w - 1.9 - sw * len(st)
    S.text(tx, y, tw, h, d['text'], 12, P.ink, anchor='m', name='결론 문장')
    for i, s in enumerate(st):
        sx = x + w - sw * (len(st) - i)
        S.text(sx, y + 0.06, sw, h * 0.55, s['value'], 20, P.main, True, 'c', 'b', name='수치')
        S.text(sx, y + h * 0.58, sw, h * 0.4, s['label'], 9.5, P.muted, align='c', name='수치 설명')
