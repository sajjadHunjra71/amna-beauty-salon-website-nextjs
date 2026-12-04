"""Grade every raw photo as one shoot and export web sizes.
Usage: python3 scripts/process-images.py <raw_dir> <out_dir> <meta_json>
Grade: gentle S-curve, shadows lifted toward plum, warm highlights, slightly lower saturation.
"""
import sys, json, base64, io, pathlib
from PIL import Image, ImageEnhance

raw, out, meta_path = map(pathlib.Path, sys.argv[1:4])
out.mkdir(parents=True, exist_ok=True)
PLUM = (36, 7, 26)
WARM = (255, 236, 214)

def curve(v):
    x = v / 255.0
    y = x * x * (3 - 2 * x) * 0.35 + x * 0.65  # soft S
    return int(max(0, min(255, y * 255)))

LUT = [curve(i) for i in range(256)] * 3

def grade(im):
    im = im.convert("RGB").point(LUT)
    im = ImageEnhance.Color(im).enhance(0.92)
    lum = im.convert("L")
    shadow = lum.point(lambda v: int(max(0, 90 - v) * 1.1))  # mask of darks
    light = lum.point(lambda v: int(max(0, v - 170) * 0.9))
    im = Image.composite(Image.new("RGB", im.size, PLUM), im, shadow.point(lambda v: int(v * 0.45)))
    im = Image.composite(Image.new("RGB", im.size, WARM), im, light.point(lambda v: int(v * 0.25)))
    return im

meta = {}
for f in sorted(raw.glob("*.jpg")):
    im = grade(Image.open(f))
    w, h = im.size
    for target in (1600, 800):
        r = im.copy()
        if w > target:
            r = r.resize((target, round(h * target / w)), Image.LANCZOS)
        r.save(out / f"{f.stem}-{target}.webp", "WEBP", quality=78, method=6)
    t = im.copy(); t.thumbnail((16, 16))
    b = io.BytesIO(); t.save(b, "WEBP", quality=40)
    meta[f.stem] = {"w": 1600 if w > 1600 else w, "h": round(h * min(1600, w) / w), "blur": "data:image/webp;base64," + base64.b64encode(b.getvalue()).decode()}
    print(f.stem, im.size)
meta_path.write_text(json.dumps(meta, indent=1))
