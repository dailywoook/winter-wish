# 이름표에 쓰는 커피물 든 종이(stain.jpg)를 만든다: python3 tools/stain.py
import numpy as np
from PIL import Image
W, H = 480, 156
rng = np.random.default_rng(11)

def noise(cell, octaves=4):
    out, amp = np.zeros((H, W)), 1.0
    for _ in range(octaves):
        g = rng.random((max(2, int(H / cell) + 2), max(2, int(W / cell) + 2)))
        out += amp * np.asarray(Image.fromarray((g * 255).astype('uint8')).resize((W, H), Image.BICUBIC), float) / 255
        cell, amp = max(2, cell / 2), amp * .5
    return (out - out.min()) / (out.max() - out.min())

def smooth(a, b, x):
    t = np.clip((x - a) / (b - a), 0, 1)
    return t * t * (3 - 2 * t)

y, x = np.mgrid[0:H, 0:W]
edge = np.minimum(np.minimum(x, W - x), np.minimum(y, H - y)) / (H / 2)
tone = .20 + .16 * noise(120)
for cell, level, depth in ((95, .52, .15), (70, .60, .13), (50, .68, .10)):  # 번졌다 마른 자국. 안은 옅고 마른 가장자리만 짙다
    n = noise(cell, 5)
    wet = smooth(level - .02, level + .02, n)
    tone += depth * wet * (.45 + .55 * np.exp(-np.clip(n - level, 0, 1) / .05))
tone += .42 * smooth(.55, 0, edge + .35 * (noise(40) - .5))  # 가장자리로 갈수록 짙게
tone += .05 * (noise(5, 2) - .5)  # 종이결
STRENGTH = .6  # 커피물의 진하기. 1이면 처음 만든 진한 판
tone = np.clip(tone, 0, 1)[..., None] * STRENGTH
light, dark = np.array([236, 214, 180.]), np.array([128, 82, 46.])
CURVE = .86  # 톤 곡선. 1보다 작으면 흰색과 검은색은 두고 중간 톤만 밝아진다
paper = (light + (dark - light) * tone).clip(0, 255)
Image.fromarray((255 * (paper / 255) ** CURVE).astype('uint8')).save('stain.jpg', quality=78)
