"""입체 아이콘의 파란 계열만 다른 메인 컬러로 옮긴다 (주황 포인트·흰색·그림자는 유지).

제안서마다 메인 컬러가 다르므로, 아이콘을 새로 생성하지 않고 색만 맞춰 쓰기 위한 도구.
명암(입체감)은 원본 그대로 두고 색상(hue)과 채도만 바꾼 뒤, 밝기는 대상 색 쪽으로 끌어올린다.

usage:
  python scripts/recolor-icons.py <입력 폴더|파일> <출력 폴더> <#대상색> [--lift 0.35] [--sat 1.0] [--val 1.0]
예:
  python scripts/recolor-icons.py public/presentation/illustrated/icons/matte out/green "#1F8A5B"
"""
import argparse, colorsys, sys
from pathlib import Path
import numpy as np
from PIL import Image


def hex_rgb(h: str):
    h = h.lstrip('#')
    return tuple(int(h[i:i + 2], 16) / 255 for i in (0, 2, 4))


def recolor(img: Image.Image, target: str, lift: float = 0.35, hue_lo=185, hue_hi=285, sat: float = 1.0, val: float = 1.0) -> Image.Image:
    rgba = np.asarray(img.convert('RGBA')).astype(np.float32) / 255
    rgb, a = rgba[..., :3], rgba[..., 3:]
    r, g, b = rgb[..., 0], rgb[..., 1], rgb[..., 2]
    mx, mn = rgb.max(-1), rgb.min(-1)
    v = mx
    s = np.where(mx > 0, (mx - mn) / np.maximum(mx, 1e-6), 0)
    d = np.maximum(mx - mn, 1e-6)
    h = np.where(mx == r, ((g - b) / d) % 6, np.where(mx == g, (b - r) / d + 2, (r - g) / d + 4)) * 60
    th, ts, tv = colorsys.rgb_to_hsv(*hex_rgb(target))
    # 파란 계열이면서 채도가 어느 정도 있는 픽셀만 (흰색·회색·주황은 제외), 경계는 부드럽게
    in_hue = np.clip(np.minimum(h - hue_lo, hue_hi - h) / 12, 0, 1)
    weight = in_hue * np.clip((s - 0.08) / 0.12, 0, 1)
    nh = np.full_like(h, th * 360)
    ns = np.clip(s * (ts / 0.62) * sat, 0, 1)     # 원래 채도 비율 유지하며 대상 채도로 (sat로 더 차분하게)
    nv = np.clip((v + (tv - v) * lift * (1 - v)) * val, 0, 1)  # 어두운 부분일수록 대상 밝기 쪽으로 (val로 전체 명도 조절)
    # hsv -> rgb
    hh = (nh / 60) % 6
    c = nv * ns
    x = c * (1 - np.abs(hh % 2 - 1))
    m = nv - c
    z = np.zeros_like(hh)
    i = np.floor(hh).astype(int)
    sel = [(c, x, z), (x, c, z), (z, c, x), (z, x, c), (x, z, c), (c, z, x)]
    out = np.zeros_like(rgb)
    for k, (rr, gg, bb) in enumerate(sel):
        mask = i == k
        out[..., 0] = np.where(mask, rr + m, out[..., 0])
        out[..., 1] = np.where(mask, gg + m, out[..., 1])
        out[..., 2] = np.where(mask, bb + m, out[..., 2])
    w = weight[..., None]
    mixed = rgb * (1 - w) + out * w
    return Image.fromarray((np.concatenate([mixed, a], -1) * 255).round().astype(np.uint8), 'RGBA')


if __name__ == '__main__':
    ap = argparse.ArgumentParser()
    ap.add_argument('src'); ap.add_argument('dst'); ap.add_argument('target')
    ap.add_argument('--lift', type=float, default=0.35)
    ap.add_argument('--sat', type=float, default=1.0, help='채도 배율 (쨍한 색을 차분하게: 0.6~0.8)')
    ap.add_argument('--val', type=float, default=1.0, help='명도 배율 (형광 느낌을 줄이려면 0.85~0.95)')
    o = ap.parse_args()
    src, dst = Path(o.src), Path(o.dst)
    dst.mkdir(parents=True, exist_ok=True)
    files = [src] if src.is_file() else sorted(p for p in src.iterdir() if p.suffix.lower() in ('.png', '.webp'))
    for f in files:
        out = recolor(Image.open(f), o.target, o.lift, sat=o.sat, val=o.val)
        out.save(dst / (f.stem + '.webp'), quality=90, method=6)
    print(f'{len(files)}개 → {dst} ({o.target})', file=sys.stderr)
