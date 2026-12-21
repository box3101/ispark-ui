"""제목 영역과 블록 머리. 모든 내용 장에서 같은 위치."""
from .core import P, WHITE, mix


def header(S, title, subtitle=None, kicker=None, path=None, photo=None, mark=None):
    """kicker: 「ST-01 · 유형」(강조색), path: 「전략 01 · 이름」(회색), mark: 왼쪽 작은 표식 글자(예 「1단」).
    photo: 상단 전체 폭 배경 사진 경로(jpg·png 모두 됨 — 왼쪽·아래는 흰 막으로 사라지게 처리). 장이 시작되는 첫 장에만 쓰기를 권장."""
    if photo:
        from .core import photo as _photo
        _photo(S, photo, 0, 0, 13.333, 3.0, name='배경 사진')   # 비율 유지해 자름
        S.box(0, 0, 10.5, 3.0, ('grad', 0, [(0, WHITE, 82), (60, WHITE, 55), (100, WHITE, 0)]), r=0, name='글자 가독용 막')
        S.box(0, 1.7, 13.333, 1.32, ('grad', 90, [(0, WHITE, 0), (100, WHITE, 100)]), r=0, name='아래로 사라지는 막')
    x = 0.6
    if mark:
        S.label(x, 0.44, 0.5, 0.3, mark, fill=P.HERO, size=9.5, name='표식')
        x += 0.6
    runs_ = []
    if kicker:
        runs_.append((kicker + '   ', {'color': P.deep, 'bold': True}))
    if path:
        runs_.append((path, {'color': P.muted}))
    if runs_:
        S.text(x, 0.44, 11, 0.3, [runs_], 12, P.muted, anchor='m', name='장 경로')
    S.text(0.6, 0.84, 12.1, 0.6, title, 26, P.ink, True, name='제목', lsp=1.0)
    if subtitle:
        S.text(0.6, 1.45, 8.3 if photo else 12.1, 0.6, subtitle, 13.5 if len(subtitle) <= 62 else 12.5, mix(P.deep, P.ink, 0.3), name='소제목')


def sec(S, x, y, n, title, w=6.0):
    """블록 머리: 작은 진한 번호 원 + 굵은 글자 (막대·밑줄 없음)"""
    S.num(x, y + 0.03, n, d=0.3, size=10.5)
    S.text(x + 0.4, y, w - 0.4, 0.36, title, 14, P.ink, True, anchor='m', name=f'블록 {n} 제목')


BODY = dict(x=0.6, y=2.05, w=12.13, h=4.85)   # 본문 영역 (y 2.05~6.9)
