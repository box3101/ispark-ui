"""발표용 입체 아이콘 만들기 — 기존 세트(반광·무광·클린)와 같은 질감·크기·그림자로.

질감별 스타일 문장은 public/presentation/illustrated/icons/<세트>/generation.json 의 styleTemplate 를 그대로 쓴다
(기준은 한 곳에만 둔다). 만든 아이콘은 그 세트 폴더에 webp 로 저장하고, 테마 색 버전 4종(themed/*)도 함께 만든다.

준비:  pip install pillow numpy scipy
       이미지 생성 서버 = TeamAgent AI(/image_query). 기본 주소 http://127.0.0.1:9000 → `ssh -N ta-tunnel` 로 터널을 연다.
       다른 주소면 환경 변수 ICON_API 로 바꾼다.

usage:
  python scripts/make-icon.py soft control-tower-soft "an airport air traffic control tower with blue windows"
  python scripts/make-icon.py soft team-bust-soft "<영어 설명>" --tries 2      # 후보 2장을 만들어 고른 뒤
  python scripts/make-icon.py soft team-bust-soft --pick 2                       # 2번 후보로 확정
  python scripts/make-icon.py soft my-icon --from-image raw.png                  # 다른 생성기(ChatGPT 등)로 만든 그림을 맞춤만

  - 설명(subject)은 영어로, "무엇이 어떻게 놓였는지"만 쓴다. 질감·색·배경은 styleTemplate 가 정한다.
  - 다른 생성기를 쓸 때: styleTemplate 의 {subject} 자리에 설명을 넣어 그대로 요청하고(배경 마젠타 #FF00FF),
    받은 그림을 --from-image 로 넘기면 배경 제거·크기·그림자가 기존 아이콘과 같게 맞춰진다.
  - 확정 뒤 할 일: src/presentation/system/illustration-assets.ts 에 id 등록(+ softIcons 같은 세트 목록), generation.json 의 icons 에 추가.
"""
import argparse, base64, json, os, subprocess, sys, uuid, urllib.request
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
import numpy as np
from PIL import Image, ImageDraw, ImageFilter
from scipy import ndimage

ROOT = Path(__file__).resolve().parent.parent
ICONS = ROOT / 'public/presentation/illustrated/icons'
API = os.environ.get('ICON_API', 'http://127.0.0.1:9000') + '/image_query'
# 테마 색 버전 (section-catalog.ts 의 sectionThemes icons 값과 같은 폴더) — recolor-icons.py 인자
THEMES = {'teal': ('#34CDBE', 0.6, 0.8), 'orange': ('#F18736', 1, 1), 'lavender': ('#AD92D4', 1, 1), 'navy': ('#2B4C8C', 1, 1)}


def generate(prompt: str) -> bytes:
    body = json.dumps({'query': prompt, 'model': 'gpt', 'gpt_image_model': 'gpt-image-2.5-sunburst', 'quality': 'high',
                       'aspect_ratio': '1:1', 'image_size': '1k', 'room_id': 'icon-' + uuid.uuid4().hex}).encode()
    req = urllib.request.Request(API, body, {'Content-Type': 'application/json'})
    with urllib.request.urlopen(req, timeout=300) as r:
        data = json.load(r)
    if data.get('errorCode') not in (None, 'None'):
        raise RuntimeError(f"{data['errorCode']} {data.get('errorContent', '')}")
    return base64.b64decode((data.get('image') or '').split(',', 1)[-1])


def key_out(raw: Image.Image) -> Image.Image:
    """마젠타 배경을 지우고 가장자리 번짐을 정리한다."""
    a = np.asarray(raw.convert('RGB')).astype(np.float32)
    r, g, b = a[..., 0], a[..., 1], a[..., 2]
    alpha = np.clip(1 - ((np.minimum(r, b) - g) - 70) / (190 - 70), 0, 1)
    solid = alpha > 0.5
    lab, n = ndimage.label(solid)
    if n:   # 본체만 남기고 부스러기 제거
        sizes = ndimage.sum(solid, lab, range(1, n + 1))
        keep = ndimage.binary_fill_holes(np.isin(lab, [i + 1 for i, s in enumerate(sizes) if s >= sizes.max() * 0.02]))
        alpha = np.where(ndimage.binary_dilation(keep, iterations=3), alpha, 0)
    M = np.array([255, 0, 255], np.float32)
    fg = np.clip((a - (1 - alpha[..., None]) * M) / np.maximum(alpha, 1e-3)[..., None], 0, 255)
    spill = np.clip(np.minimum(fg[..., 0], fg[..., 2]) - fg[..., 1], 0, None) * (1 - alpha)
    fg[..., 0] -= spill; fg[..., 2] -= spill
    return Image.fromarray(np.dstack([np.clip(fg, 0, 255), alpha * 255]).astype(np.uint8), 'RGBA')


def compose(icon: Image.Image, size=512, fill=0.78) -> Image.Image:
    """512px 칸의 78%에 맞추고, 모든 아이콘이 같은 바닥 그림자를 갖게 한다."""
    icon = icon.crop(icon.getchannel('A').point(lambda v: 255 if v > 8 else 0).getbbox())
    k = fill * size / max(icon.size)
    icon = icon.resize((max(1, round(icon.width * k)), max(1, round(icon.height * k))), Image.LANCZOS)
    x, y = (size - icon.width) // 2, (size - icon.height) // 2 - round(size * 0.02)
    sh = Image.new('L', (size, size), 0); sw, shh = icon.width * 0.62, size * 0.055; cy = y + icon.height - shh * 0.25
    ImageDraw.Draw(sh).ellipse([size / 2 - sw / 2, cy - shh / 2, size / 2 + sw / 2, cy + shh / 2], fill=70)
    shade = Image.new('RGBA', (size, size), (24, 40, 62, 0)); shade.putalpha(sh.filter(ImageFilter.GaussianBlur(size * 0.022)))
    canvas = Image.alpha_composite(Image.new('RGBA', (size, size), (0, 0, 0, 0)), shade)
    canvas.alpha_composite(icon, (x, y))
    return canvas


def finish(set_dir: Path, key: str, img: Image.Image, themed: bool):
    out = set_dir / f'{key}.webp'
    img.save(out, quality=90, method=6)
    print('저장', out.relative_to(ROOT))
    if themed:
        tmp = set_dir / f'_{key}.png'; img.save(tmp)
        for t, (c, sat, val) in THEMES.items():
            subprocess.run([sys.executable, str(ROOT / 'scripts/recolor-icons.py'), str(tmp), str(ICONS / 'themed' / t), c,
                            '--sat', str(sat), '--val', str(val)], check=True, capture_output=True)
            (ICONS / 'themed' / t / f'_{key}.webp').replace(ICONS / 'themed' / t / f'{key}.webp')
        tmp.unlink()
        print('테마 색 버전', ', '.join(THEMES))


if __name__ == '__main__':
    sys.stdout.reconfigure(encoding='utf-8'); sys.stderr.reconfigure(encoding='utf-8')   # 한글 출력이 Windows 콘솔·파이프에서 깨지지 않게
    ap = argparse.ArgumentParser(description=__doc__.split('\n')[0])
    ap.add_argument('set', help='soft(반광) · matte(무광) · clean(클린)')
    ap.add_argument('id', help='아이콘 id (예: control-tower-soft)')
    ap.add_argument('subject', nargs='?', help='무엇을 그릴지 (영어)')
    ap.add_argument('--tries', type=int, default=1, help='후보 수. 2 이상이면 저장하지 않고 후보만 만든다')
    ap.add_argument('--pick', type=int, help='만들어 둔 후보 번호로 확정')
    ap.add_argument('--from-image', help='다른 생성기로 만든 그림 (마젠타 배경)')
    ap.add_argument('--no-themed', action='store_true', help='테마 색 버전은 만들지 않음')
    o = ap.parse_args()
    set_dir = ICONS / o.set
    meta = json.loads((set_dir / 'generation.json').read_text(encoding='utf-8'))
    cand = Path(__import__('tempfile').gettempdir()) / 'ispark-icon-candidates'; cand.mkdir(parents=True, exist_ok=True)
    if o.from_image:
        finish(set_dir, o.id, compose(key_out(Image.open(o.from_image))), not o.no_themed)
    elif o.pick:
        finish(set_dir, o.id, Image.open(cand / f'{o.id}__{o.pick}.png'), not o.no_themed)
    else:
        if not o.subject:
            ap.error('subject(무엇을 그릴지)가 필요합니다')
        prompt = meta['styleTemplate'].format(subject=o.subject)
        with ThreadPoolExecutor(4) as ex:
            imgs = list(ex.map(lambda _: compose(key_out(Image.open(__import__('io').BytesIO(generate(prompt))))), range(o.tries)))
        if o.tries == 1:
            finish(set_dir, o.id, imgs[0], not o.no_themed)
        else:
            for i, im in enumerate(imgs, 1):
                im.save(cand / f'{o.id}__{i}.png'); print('후보', cand / f'{o.id}__{i}.png')
            print(f'고른 뒤: python scripts/make-icon.py {o.set} {o.id} --pick <번호>')
