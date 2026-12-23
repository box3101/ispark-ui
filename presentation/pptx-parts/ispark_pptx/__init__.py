"""ispark-ui 발표 파츠 → PowerPoint.

    import sys; sys.path.insert(0, r'<ispark-ui>/presentation/pptx-parts')
    from ispark_pptx import Deck, draw, header, sec
    D = Deck(theme='주황/차콜')            # 또는 Deck('layout.pptx', theme=...)
    S = D.slide(notes='원본 노트')
    header(S, '제목', '소제목', kicker='ST-01 · 유형', path='전략 01 · 이름')
    sec(S, 0.6, 2.05, 1, '블록 제목')
    draw(S, {'kind': 'step-flow', 'steps': [...]}, 0.6, 2.5, 12.13, 2.0)
    draw(S, {'kind': 'closing-arrow', 'num': '3', 'icon': 'goal-target', 'label': '관리 산출물', 'text': '…', 'highlight': '…'}, 0.6, 6.1, 12.13, 0.75)
    D.save('out.pptx')
"""
from .core import Deck, Slide, P, THEMES, set_theme, mix, icon_path
from .registry import PARTS, draw, part, runs
from . import body, body2, body3, body4, body5, body6, body7, tables, closing  # noqa: F401  (등록)
from .title import header, sec, BODY
from .templates import TEMPLATES, draw_template
from . import templates2  # noqa: F401  (등록)

__all__ = ['Deck', 'Slide', 'P', 'THEMES', 'set_theme', 'mix', 'icon_path', 'PARTS', 'draw', 'part', 'runs', 'header', 'sec', 'BODY', 'TEMPLATES', 'draw_template']
