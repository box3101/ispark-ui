"""ispark-ui 발표 파츠의 PowerPoint 엔진.

python-pptx + DrawingML 직접 작성. 모든 도형은 PowerPoint 개체이고, 그림은 사진·아이콘뿐이다.
색은 ispark-ui `sectionThemes`(section-catalog.ts)에서 받는다: set_theme('주황/차콜').
"""
import glob, json, math, os
from lxml import etree
from pptx import Presentation
from pptx.util import Emu, Pt
from pptx.enum.shapes import MSO_SHAPE, MSO_CONNECTOR
from pptx.oxml.ns import qn

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.abspath(os.path.join(HERE, '..'))                 # presentation/pptx-parts
REPO = os.path.abspath(os.path.join(ROOT, '..', '..'))            # ispark-ui
ICON_DIR = os.path.join(REPO, 'public', 'presentation', 'illustrated', 'icons')
CACHE = os.path.join(ROOT, '.cache')
FONT = 'Pretendard'
WHITE = 'FFFFFF'


def _hex(c):
    return c.lstrip('#').upper()


def mix(a, b, t):
    """a 와 b 를 섞는다 (t=0 → a, t=1 → b)"""
    a, b = _hex(a), _hex(b)
    ca = [int(a[i:i + 2], 16) for i in (0, 2, 4)]
    cb = [int(b[i:i + 2], 16) for i in (0, 2, 4)]
    return ''.join(f'{round(x + (y - x) * t):02X}' for x, y in zip(ca, cb))


class Palette:
    """테마 색 + 파츠에서 쓰는 파생 색. 파츠는 항상 P.xxx 로 읽는다 (호출 시점 값)."""

    def load(self, t):
        self.name = t['name']
        self.main = _hex(t['primary']); self.main2 = _hex(t['secondary']); self.deep = _hex(t['deep'])
        self.point = _hex(t['accent']); self.point2 = _hex(t.get('accent2') or t['accent'])
        self.ink = _hex(t['ink']); self.muted = _hex(t['muted'])
        self.surface = _hex(t['surface']); self.line = _hex(t['line'])
        self.icons = t.get('icons')
        self.th, self.th_soft = [_hex(c) for c in t.get('th') or (self.main, mix(self.main, self.main2, 0.45))]   # 표 머리글 단색: 진한 쪽(강조 칸) · 연한 쪽
        self.tint = mix(self.main, WHITE, 0.9)        # 아주 옅은 메인
        self.tint2 = mix(self.main, WHITE, 0.8)
        self.line2 = mix(self.line, self.ink, 0.12)
        self.gray = mix(self.muted, WHITE, 0.3)
        self.dark = mix(self.ink, '2E3135', 0.5)      # 진한 패널
        self.dark2 = mix(self.dark, self.muted, 0.3)
        # 채우기 묶음
        self.HERO = ('grad', 45, [(0, self.main), (100, self.deep)])          # 결과·강조 칸
        self.HERO_H = ('grad', 0, [(0, self.main), (100, self.deep)])
        self.DARK = ('grad', 45, [(0, self.dark2), (100, self.dark)])          # 진한 패널
        self.DARK_H = ('grad', 0, [(0, self.dark), (100, self.dark2)])
        lum = lambda h: (0.299 * int(h[0:2], 16) + 0.587 * int(h[2:4], 16) + 0.114 * int(h[4:6], 16)) / 255
        dark_point = lum(self.point) < 0.4          # 포인트가 차콜이면 강조는 메인 색으로
        self.pt = self.main if dark_point else self.point
        self.POINT = self.HERO if dark_point else ('grad', 45, [(0, self.point2), (100, self.point)])  # 포인트 강조 채우기
        self.CARD = ('grad', 90, [(0, WHITE), (100, mix(self.surface, WHITE, 0.4))])
        self.SOFT = ('grad', 0, [(0, self.tint2), (100, self.tint)])
        return self


THEMES = {t['name']: t for t in json.load(open(os.path.join(ROOT, 'catalog.src.json'), encoding='utf8'))['themes']}
P = Palette().load(THEMES['주황/차콜'])


def set_theme(name_or_dict):
    """ispark-ui sectionThemes 이름('파랑', '주황/차콜' …) 또는 같은 키를 가진 dict"""
    t = THEMES[name_or_dict] if isinstance(name_or_dict, str) else name_or_dict
    P.load(t)
    return P


def icon_path(key):
    """ispark 아이콘 id → PNG 경로 (테마 색 버전 우선, webp 를 PNG 로 바꿔 캐시)"""
    cands = []
    if P.icons:
        cands.append(os.path.join(ICON_DIR, 'themed', P.icons, key + '.webp'))
    for s in ('soft', 'matte', 'clean', 'studio'):
        cands.append(os.path.join(ICON_DIR, s, key + '.webp'))
    cands += glob.glob(os.path.join(ICON_DIR, 'jdc-glass', key + '*'))
    cands.append(os.path.join(ICON_DIR, key + '.png'))
    src = next((c for c in cands if os.path.exists(c)), None)
    if src is None:
        raise FileNotFoundError(f'아이콘 없음: {key} (public/presentation/illustrated/icons 확인)')
    if src.endswith('.png'):
        return src
    out = os.path.join(CACHE, 'icons', P.icons or 'base', key + '.png')
    if not os.path.exists(out) or os.path.getmtime(out) < os.path.getmtime(src):   # 아이콘을 다시 만들면 캐시도 새로
        from PIL import Image
        os.makedirs(os.path.dirname(out), exist_ok=True)
        im = Image.open(src).convert('RGBA')
        im.thumbnail((512, 512))
        im.save(out)
    return out


def E(v):
    return Emu(int(round(v * 914400)))


WARNINGS = []


def _size(w, h, name):
    """음수·0 크기는 PowerPoint 가 파일을 못 연다 → 최소 크기로 막고 경고를 남긴다."""
    if w <= 0.01 or h <= 0.01:
        msg = f'[ispark_pptx] 크기 {w:.2f}×{h:.2f}in 인 「{name}」 — 영역(h·w)이 너무 작습니다. 최소 크기로 그렸습니다.'
        if msg not in WARNINGS:
            WARNINGS.append(msg)
            import sys; print(msg, file=sys.stderr)
    return max(w, 0.02), max(h, 0.02)

def sub(parent, tag, **attrs):
    el = etree.SubElement(parent, qn(tag))
    for k, v in attrs.items():
        el.set(k, str(v))
    return el

# ── 채우기·선·그림자 ──
def _fill_el(spec):
    """spec: None | 'RRGGBB' | ('RRGGBB', alpha%) | ('grad', angle, [(pos%, color, alpha%), ...])"""
    if spec is None:
        return etree.Element(qn('a:noFill'))
    if isinstance(spec, str):
        spec = (spec, 100)
    if spec[0] == 'grad':
        _, ang, stops = spec
        g = etree.Element(qn('a:gradFill'), rotWithShape='1')
        gl = sub(g, 'a:gsLst')
        for st in stops:
            pos, col = st[0], st[1]
            al = st[2] if len(st) > 2 else 100
            gs = sub(gl, 'a:gs', pos=int(pos * 1000))
            c = sub(gs, 'a:srgbClr', val=col)
            if al < 100:
                sub(c, 'a:alpha', val=int(al * 1000))
        sub(g, 'a:lin', ang=int(ang * 60000), scaled='0')
        return g
    col, al = spec
    s = etree.Element(qn('a:solidFill'))
    c = sub(s, 'a:srgbClr', val=col)
    if al < 100:
        sub(c, 'a:alpha', val=int(al * 1000))
    return s

FILL_TAGS = [qn(t) for t in ('a:noFill', 'a:solidFill', 'a:gradFill', 'a:blipFill', 'a:pattFill', 'a:grpFill')]

def set_fill(shape, spec):
    spPr = shape._element.spPr
    for ch in list(spPr):
        if ch.tag in FILL_TAGS:
            spPr.remove(ch)
    geom = spPr.find(qn('a:prstGeom'))
    if geom is None:
        geom = spPr.find(qn('a:custGeom'))
    idx = list(spPr).index(geom) + 1 if geom is not None else len(spPr)
    spPr.insert(idx, _fill_el(spec))

def set_line(shape, color=None, w=0.75, dash=None, alpha=100, head=None, tail=None, cap=None, grad=None):
    spPr = shape._element.spPr
    old = spPr.find(qn('a:ln'))
    if old is not None:
        spPr.remove(old)
    ln = etree.Element(qn('a:ln'), w=str(int(w * 12700)))
    if cap:
        ln.set('cap', cap)
    if grad is not None:
        ln.append(_fill_el(grad))
    elif color is None:
        sub(ln, 'a:noFill')
    else:
        ln.append(_fill_el((color, alpha)))
    if dash:
        sub(ln, 'a:prstDash', val=dash)
    sub(ln, 'a:round')
    if head:
        sub(ln, 'a:headEnd', type=head, w='med', len='med')
    if tail:
        sub(ln, 'a:tailEnd', type=tail, w='med', len='med')
    # ln 은 fill 뒤, effectLst 앞
    eff = spPr.find(qn('a:effectLst'))
    if eff is not None:
        eff.addprevious(ln)
    else:
        spPr.append(ln)

SHADOWS = {
    'card': dict(blur=20, dist=5, alpha=13, color='1E2A33'),
    'soft': dict(blur=12, dist=3, alpha=10, color='1E2A33'),
    'float': dict(blur=26, dist=8, alpha=16, color='1E2A33'),
    'orange': dict(blur=22, dist=6, alpha=30, color='C9601A'),
    'dark': dict(blur=22, dist=6, alpha=28, color='1C1F22'),
    'icon': dict(blur=10, dist=3, alpha=14, color='1E2A33'),
}

def set_shadow(shape, kind='card'):
    spPr = shape._element.spPr
    eff = spPr.find(qn('a:effectLst'))
    if eff is not None:
        spPr.remove(eff)
    eff = sub(spPr, 'a:effectLst')   # 비어 있으면 테마 기본 그림자(effectRef)를 끈다
    if not kind:
        return
    p = SHADOWS[kind]
    sh = sub(eff, 'a:outerShdw', blurRad=int(p['blur'] * 12700), dist=int(p['dist'] * 12700),
             dir='5400000', algn='t', rotWithShape='0')
    c = sub(sh, 'a:srgbClr', val=p['color'])
    sub(c, 'a:alpha', val=int(p['alpha'] * 1000))

# ── 글자 ──
def _rpr(r_el, size, color, bold, alpha=100, spc=None):
    rPr = r_el.find(qn('a:rPr'))
    if rPr is None:
        rPr = etree.SubElement(r_el, qn('a:rPr'))
        r_el.insert(0, rPr)
    rPr.set('lang', 'ko-KR'); rPr.set('altLang', 'en-US')
    rPr.set('sz', str(int(round(size * 100))))
    rPr.set('b', '1' if bold else '0')
    rPr.set('dirty', '0')
    if spc is not None:
        rPr.set('spc', str(int(spc * 100)))
    for ch in list(rPr):
        rPr.remove(ch)
    sf = sub(rPr, 'a:solidFill'); c = sub(sf, 'a:srgbClr', val=color)
    if alpha < 100:
        sub(c, 'a:alpha', val=int(alpha * 1000))
    sub(rPr, 'a:latin', typeface=FONT); sub(rPr, 'a:ea', typeface=FONT); sub(rPr, 'a:cs', typeface=FONT)

def fill_tf(tf, paras, size=12, color=None, bold=False, align='l', anchor='t', lsp=1.12,
            inset=(0, 0, 0, 0), after=0, wrap=True, spc=None):
    """paras: str (\n = 문단) | list of paragraph; paragraph = str | list of run(str | (text, dict))"""
    color = color or P.ink
    tf.word_wrap = wrap
    body = tf._txBody
    bp = body.find(qn('a:bodyPr'))
    l, t, r, b = inset
    bp.set('lIns', str(int(l * 914400))); bp.set('tIns', str(int(t * 914400)))
    bp.set('rIns', str(int(r * 914400))); bp.set('bIns', str(int(b * 914400)))
    bp.set('anchor', {'t': 't', 'm': 'ctr', 'b': 'b'}[anchor])
    bp.set('wrap', 'square' if wrap else 'none')
    for ch in list(bp):
        bp.remove(ch)
    sub(bp, 'a:noAutofit')
    if isinstance(paras, str):
        paras = paras.split('\n')
    for p in body.findall(qn('a:p')):
        body.remove(p)
    for i, para in enumerate(paras):
        p = sub(body, 'a:p')
        pPr = sub(p, 'a:pPr', algn={'l': 'l', 'c': 'ctr', 'r': 'r'}[align])
        pPr.set('eaLnBrk', '1'); pPr.set('latinLnBrk', '0'); pPr.set('hangingPunct', '1')
        ls = sub(pPr, 'a:lnSpc'); sub(ls, 'a:spcPct', val=int(lsp * 100000))
        if after and i < len(paras) - 1:
            sa = sub(pPr, 'a:spcAft'); sub(sa, 'a:spcPts', val=int(after * 100))
        sub(pPr, 'a:buNone')
        runs = para if isinstance(para, list) else [para]
        for run in runs:
            if isinstance(run, tuple):
                txt, o = run
            else:
                txt, o = run, {}
            r = sub(p, 'a:r')
            _rpr(r, o.get('size', size), o.get('color', color), o.get('bold', bold), o.get('alpha', 100), o.get('spc', spc))
            t_el = sub(r, 'a:t'); t_el.text = txt
        end = sub(p, 'a:endParaRPr', lang='ko-KR', altLang='en-US', sz=str(int(size * 100)))
    return tf


class Deck:
    """template 이 없으면 빈 13.333×7.5in 장표. 있으면 그 장표의 장을 지우고 레이아웃만 쓴다."""

    def __init__(self, template=None, theme=None):
        if theme:
            set_theme(theme)
        self.made = []
        self.prs = Presentation(template) if template else Presentation()
        if not template:
            self.prs.slide_width = E(13.333); self.prs.slide_height = E(7.5)
        sldIdLst = self.prs.slides._sldIdLst
        for sldId in list(sldIdLst):
            self.prs.part.drop_rel(sldId.get(qn('r:id')))
            sldIdLst.remove(sldId)
        lays = self.prs.slide_layouts
        self.layout = lays[6] if (not template and len(lays) > 6) else lays[0]

    def slide(self, notes=None, layout=None):
        s = self.prs.slides.add_slide(layout or self.layout)
        for ph in list(s.placeholders):
            ph._element.getparent().remove(ph._element)
        if notes:
            s.notes_slide.notes_text_frame.text = notes
        S = Slide(s)
        self.made.append(S)
        return S

    def save(self, path):
        self.prs.save(path)

    def usage(self):
        """쪽마다 실제로 부른 파츠·템플릿을 세어 출력한다. 돌려주는 값: [(쪽, 템플릿 id 또는 None, [본문 파츠], [결론 파츠])]"""
        out = [(i, S.template, [k for k in S.used if not k.startswith('closing-')], [k for k in S.used if k.startswith('closing-')]) for i, S in enumerate(self.made, 1)]
        for i, t, b, c in out:
            print(f'{i:>3}쪽  ' + (f'템플릿 {t}' if t else '본문 ' + (', '.join(b) or '직접 그림') + (f'  /  결론 {", ".join(c)}' if c else '')))
        body = [r for r in out if not r[1]]
        print(f'템플릿 {len(out) - len(body)}쪽 · 본문 {len(body)}쪽 중 파츠를 쓴 쪽 {sum(1 for r in body if r[2])}')
        return out


class Slide:
    def __init__(self, s):
        self.s = s
        self.sh = s.shapes
        self.used = []          # draw() 로 부른 파츠 id (Deck.usage 가 센다)
        self.template = None    # draw_template() 로 그린 장이면 템플릿 id

    def box(self, x, y, w, h, fill=WHITE, line=None, lw=0.75, r=0.12, shadow=None, name='카드', shape=None, dash=None, adj=None):
        if shape is None:
            shape = MSO_SHAPE.ROUNDED_RECTANGLE if r else MSO_SHAPE.RECTANGLE
        w, h = _size(w, h, name)
        sp = self.sh.add_shape(shape, E(x), E(y), E(w), E(h))
        sp.name = name
        if shape == MSO_SHAPE.ROUNDED_RECTANGLE and r:
            sp.adjustments[0] = min(0.5, r / max(min(w, h), 0.01))
        if adj:
            for i, v in enumerate(adj):
                sp.adjustments[i] = v
        set_fill(sp, fill)
        set_line(sp, line, lw, dash=dash) if line else set_line(sp, None)
        set_shadow(sp, shadow)
        sp.text_frame.text = ''
        return sp

    def card(self, x, y, w, h, name='카드', r=0.1, shadow='card'):
        return self.box(x, y, w, h, P.CARD, line=P.line, lw=0.5, r=r, shadow=shadow, name=name)

    def oval(self, x, y, w, h, fill=WHITE, line=None, lw=0.75, shadow=None, name='원', dash=None):
        return self.box(x, y, w, h, fill, line, lw, r=0, shadow=shadow, name=name, shape=MSO_SHAPE.OVAL, dash=dash)

    def text(self, x, y, w, h, paras, size=12, color=None, bold=False, align='l', anchor='t', name='글자', lsp=1.12, after=0, spc=None, wrap=True):
        w, h = _size(w, h, name)
        tb = self.sh.add_textbox(E(x), E(y), E(w), E(h))
        tb.name = name
        fill_tf(tb.text_frame, paras, size, color or P.ink, bold, align, anchor, lsp, after=after, spc=spc, wrap=wrap)
        return tb

    def label(self, x, y, w, h, txt, fill=None, color=WHITE, size=10, bold=True, r=None, name='배지', shadow=None, line=None, align='c'):
        sp = self.box(x, y, w, h, fill or P.dark, line=line, r=(h / 2 if r is None else r), shadow=shadow, name=name)
        fill_tf(sp.text_frame, txt, size, color, bold, align, 'm', 1.0, inset=(0.04, 0, 0.04, 0))
        return sp

    def put(self, sp, paras, size=12, color=None, bold=False, align='l', anchor='m', inset=(0.1, 0.05, 0.1, 0.05), lsp=1.12, after=0):
        fill_tf(sp.text_frame, paras, size, color or P.ink, bold, align, anchor, lsp, inset=inset, after=after)
        return sp

    def line(self, x1, y1, x2, y2, color=None, w=1.25, dash=None, head=None, tail=None, name='선'):
        c = self.sh.add_connector(MSO_CONNECTOR.STRAIGHT, E(x1), E(y1), E(x2), E(y2))
        c.name = name
        set_line(c, color or P.line2, w, dash=dash, head=head, tail=tail, cap='rnd')
        return c

    def arrow(self, x1, y1, x2, y2, color=None, w=1.5, dash=None, name='화살표'):
        return self.line(x1, y1, x2, y2, color or P.gray, w, dash, tail='triangle', name=name)

    def chev(self, x, y, w=0.16, h=0.26, color=None, name='진행 표시'):
        return self.box(x, y, w, h, color or P.line2, r=0, shape=MSO_SHAPE.CHEVRON, name=name, adj=[0.55])

    def picture(self, path, x, y, w=None, h=None, name='사진'):
        pic = self.sh.add_picture(path, E(x), E(y), E(w) if w else None, E(h) if h else None)
        pic.name = name
        return pic

    def path(self, cmds, fill=None, line=None, lw=1.5, name='곡선', closed=False, dash=None, grad_line=None, shadow=None, tail=None):
        xs = [p[0] for c in cmds for p in c[1:]]; ys = [p[1] for c in cmds for p in c[1:]]
        x0, y0 = min(xs), min(ys)
        w = max(max(xs) - x0, 0.01); h = max(max(ys) - y0, 0.01)
        sp = self.sh.add_shape(MSO_SHAPE.RECTANGLE, E(x0), E(y0), E(w), E(h))
        sp.name = name
        spPr = sp._element.spPr
        pg = spPr.find(qn('a:prstGeom'))
        cg = etree.Element(qn('a:custGeom'))
        for t in ('a:avLst', 'a:gdLst', 'a:ahLst', 'a:cxnLst'):
            sub(cg, t)
        sub(cg, 'a:rect', l='l', t='t', r='r', b='b')
        pth = sub(sub(cg, 'a:pathLst'), 'a:path', w=int(w * 914400), h=int(h * 914400))
        if not fill:
            pth.set('fill', 'none')
        P_ = lambda px, py: (str(int((px - x0) * 914400)), str(int((py - y0) * 914400)))
        for c in cmds:
            tag = {'M': 'a:moveTo', 'L': 'a:lnTo', 'C': 'a:cubicBezTo'}[c[0]]
            m = sub(pth, tag)
            for q in c[1:]:
                X, Y = P_(*q); sub(m, 'a:pt', x=X, y=Y)
        if closed:
            sub(pth, 'a:close')
        pg.addprevious(cg); spPr.remove(pg)
        set_fill(sp, fill)
        if line or grad_line:
            set_line(sp, line, lw, dash=dash, grad=grad_line, cap='rnd', tail=tail)
        else:
            set_line(sp, None)
        set_shadow(sp, shadow)
        return sp

    def smooth(self, pts, closed=False, **kw):
        """점들을 Catmull-Rom 으로 매끈하게 이은 곡선"""
        n = len(pts)
        cmds = [('M', pts[0])]
        rng = range(n) if closed else range(n - 1)
        for i in rng:
            p0 = pts[i - 1] if (i > 0 or closed) else pts[i]
            p1, p2 = pts[i], pts[(i + 1) % n]
            p3 = pts[(i + 2) % n] if (i + 2 < n or closed) else p2
            c1 = (p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6)
            c2 = (p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6)
            cmds.append(('C', c1, c2, p2))
        return self.path(cmds, closed=closed, **kw)

    def icon(self, key, cx, cy, d=0.62, ring=True, ratio=0.7, bg=WHITE, shadow='icon', name=None):
        if not key:
            return None
        if ring:
            self.oval(cx - d / 2, cy - d / 2, d, d, fill=bg, line=mix(P.line, WHITE, 0.3), lw=0.75, shadow=shadow, name='아이콘 받침')
        s = d * ratio
        return self.picture(icon_path(key), cx - s / 2, cy - s / 2, s, s, name=name or f'아이콘 · {key}')

    def num(self, x, y, n, d=0.3, fill=None, color=WHITE, size=10.5, name=None):
        sp = self.oval(x, y, d, d, fill=fill or P.dark, name=name or f'번호 {n}')
        fill_tf(sp.text_frame, str(n), size, color, True, 'c', 'm', 1.0)
        return sp

    def table(self, x, y, w, rows, cols_w, row_h=0.4, head_h=0.42, style='dark', size=10.5, head_size=10.5,
              first_bold=True, name='표', pick=None, align=None, pad0=None, merge=None):
        """style: dark(진한 머리글) | rowhead(왼쪽 머리글) | soft(머리글 그라데이션의 연한 쪽 단색, 강조 열은 진한 쪽) | main(메인색 머리글)
        pick: 강조 열 번호. merge: [(r0, c0, r1, c1), ...] 병합"""
        nr, nc = len(rows), len(rows[0])
        gf = self.sh.add_table(nr, nc, E(x), E(y), E(w), E(head_h + row_h * (nr - 1)))
        gf.name = name
        tbl = gf.table
        tblPr = tbl._tbl.tblPr
        for k in ('firstRow', 'bandRow'):
            tblPr.set(k, '0')
        sid = tblPr.find(qn('a:tableStyleId'))
        if sid is not None:
            tblPr.remove(sid)
        tot = sum(cols_w)
        for i, cw in enumerate(cols_w):
            tbl.columns[i].width = E(w * cw / tot)
        for r in range(nr):
            tbl.rows[r].height = E(head_h if r == 0 else row_h)
        for r in range(nr):
            for c in range(nc):
                cell = tbl.cell(r, c)
                head = r == 0
                if style == 'dark':
                    bg, fc = (P.DARK_H, WHITE) if head else (WHITE, P.ink)
                elif style == 'main':
                    bg, fc = (P.HERO_H, WHITE) if head else (WHITE, P.ink)
                elif style == 'rowhead':
                    bg, fc = (P.HERO_H, WHITE) if head else ((mix(P.main, WHITE, 0.87), P.deep) if c == 0 else (WHITE, P.ink))
                else:
                    bg, fc = (P.th_soft, WHITE) if head else (WHITE, P.ink)
                b = head or (first_bold and c == 0)
                if pick is not None and c == pick:
                    bg, fc = (P.th, WHITE) if head else (mix(P.main, WHITE, 0.9), P.th)
                    b = True
                tcPr = cell._tc.get_or_add_tcPr()
                for ch in list(tcPr):
                    tcPr.remove(ch)
                cell.margin_left = E(pad0 if (pad0 and c == 0 and r > 0) else 0.14); cell.margin_right = E(0.1)
                cell.margin_top = E(0.03); cell.margin_bottom = E(0.03)
                tcPr.set('anchor', 'ctr')

                def ln(tag, col, wpt):
                    l = sub(tcPr, tag, w=int(wpt * 12700))
                    if col:
                        sub(sub(l, 'a:solidFill'), 'a:srgbClr', val=col)
                    else:
                        sub(l, 'a:noFill')
                ln('a:lnL', None, 0); ln('a:lnR', None, 0)
                ln('a:lnT', None, 0) if r <= 1 else ln('a:lnT', P.line, 0.75)
                ln('a:lnB', None, 0) if head else ln('a:lnB', P.line, 0.75)
                tcPr.append(_fill_el(bg))
                fill_tf(cell.text_frame, rows[r][c], head_size if head else size, fc, b, align[c] if align else 'l', 'm', 1.08)
                tc = cell._tc
                tc.remove(tcPr); tc.append(tcPr)
        for (r0, c0, r1, c1) in (merge or []):
            tbl.cell(r0, c0).merge(tbl.cell(r1, c1))
        return gf


# ───────────── 사진 (템플릿용) ─────────────
PUBLIC = os.path.join(REPO, 'public')


def photo_path(p):
    """로컬 경로 또는 '/presentation/samples/x.webp' (ispark public 기준) → JPG 경로"""
    src = p if os.path.exists(p) else os.path.join(PUBLIC, p.lstrip('/').replace('/', os.sep))
    if not os.path.exists(src):
        raise FileNotFoundError(f'사진 없음: {p}')
    if src.lower().endswith(('.jpg', '.jpeg', '.png')):
        return src
    out = os.path.join(CACHE, 'photos', os.path.splitext(os.path.basename(src))[0] + '.jpg')
    if not os.path.exists(out):
        from PIL import Image
        os.makedirs(os.path.dirname(out), exist_ok=True)
        Image.open(src).convert('RGB').save(out, quality=90)
    return out


def _photo_cover(S, path, x, y, w, h, name):
    """영역을 꽉 채우도록 잘라 넣은 사진"""
    from PIL import Image
    path = photo_path(path)
    iw, ih = Image.open(path).size
    pic = S.sh.add_picture(path, E(x), E(y), E(w), E(h))
    pic.name = name
    ba, ia = w / h, iw / ih
    if ia > ba:
        c = (1 - ba / ia) / 2; pic.crop_left = c; pic.crop_right = c
    else:
        c = (1 - ia / ba) / 2; pic.crop_top = c; pic.crop_bottom = c
    return pic


def photo(S, path, x, y, w, h, poly=None, name='사진', r=None, shadow=None, line=None, lw=0, oval=False):
    """사진을 영역에 꽉 채워 넣고, poly(슬라이드 좌표 점 목록)가 있으면 그 다각형으로 자른다. r 은 둥근 모서리."""
    pic = _photo_cover(S, path, x, y, w, h, name)
    spPr = pic._element.spPr
    pg = spPr.find(qn('a:prstGeom'))
    if poly:
        cg = etree.Element(qn('a:custGeom'))
        for t in ('a:avLst', 'a:gdLst', 'a:ahLst', 'a:cxnLst'):
            sub(cg, t)
        sub(cg, 'a:rect', l='l', t='t', r='r', b='b')
        pth = sub(sub(cg, 'a:pathLst'), 'a:path', w=int(w * 914400), h=int(h * 914400))
        for i, (px, py) in enumerate(poly):
            m = sub(pth, 'a:moveTo' if i == 0 else 'a:lnTo')
            sub(m, 'a:pt', x=str(int((px - x) * 914400)), y=str(int((py - y) * 914400)))
        sub(pth, 'a:close')
        pg.addprevious(cg); spPr.remove(pg)
    elif oval:
        pg.set('prst', 'ellipse')
    elif r:
        pg.set('prst', 'roundRect')
        av = pg.find(qn('a:avLst'))
        if av is None:
            av = sub(pg, 'a:avLst')
        sub(av, 'a:gd', name='adj', fmla=f'val {int(min(50000, r / min(w, h) * 100000))}')
    if line:
        set_line(pic, line, lw)
    if shadow:
        set_shadow(pic, shadow)
    return pic


def svg_path(d, fx, fy):
    """SVG 경로(M L C Q Z, 절대 좌표)를 Slide.path 명령으로. fx, fy: 좌표 변환 함수(px → in)"""
    import re
    tok = re.findall(r'[MLCQZ]|-?[\d.]+', d)
    cmds = []; i = 0; cur = None; op = None; start = None
    while i < len(tok):
        t = tok[i]
        if t in 'MLCQZ':
            op = t; i += 1
            if op == 'Z':
                cmds.append(('L', start)); continue
        n = {'M': 2, 'L': 2, 'C': 6, 'Q': 4}[op]
        v = [float(a) for a in tok[i:i + n]]; i += n
        pts = [(fx(v[k], v[k + 1]), fy(v[k], v[k + 1])) for k in range(0, n, 2)]
        if op == 'M':
            cmds.append(('M', pts[0])); cur = start = pts[0]
        elif op == 'L':
            cmds.append(('L', pts[0])); cur = pts[0]
        elif op == 'C':
            cmds.append(('C', *pts)); cur = pts[2]
        elif op == 'Q':
            q, e = pts
            c1 = (cur[0] + 2 / 3 * (q[0] - cur[0]), cur[1] + 2 / 3 * (q[1] - cur[1]))
            c2 = (e[0] + 2 / 3 * (q[0] - e[0]), e[1] + 2 / 3 * (q[1] - e[1]))
            cmds.append(('C', c1, c2, e)); cur = e
    return cmds
