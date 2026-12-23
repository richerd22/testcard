"""OG image + touch icon for The Test Card: an original card (moth, circle, bars). No broadcaster's card is copied."""
import os, sys
from PIL import Image, ImageDraw, ImageFont
H = os.path.dirname(os.path.abspath(__file__))
OUT = os.environ.get("TESTCARD_OUT", "/home/claude/testcard")
T = lambda n, s: ImageFont.truetype(f"{H}/ttf/{n}.ttf", s)
MI = "michroma-latin-400-normal"
BG, INK, CYAN, MUTED, NIGHT, W2 = (10, 13, 18), (233, 237, 240), (79, 214, 220), (151, 163, 174), (15, 22, 44), (238, 241, 243)
YL, CY, GN, MG, RD, BL = (214, 208, 44), (44, 195, 201), (48, 181, 64), (192, 47, 182), (201, 49, 44), (47, 64, 196)
S = 2
def bez(p):
    out = [tuple(p[:2])]; cur = p[:2]
    for i in range(2, len(p), 6):
        a, b, c = p[i:i+2], p[i+2:i+4], p[i+4:i+6]
        for k in range(1, 25):
            t = k / 24; out.append(tuple((1-t)**3*cur[q] + 3*(1-t)**2*t*a[q] + 3*(1-t)*t*t*b[q] + t**3*c[q] for q in (0, 1)))
        cur = c
    return out
UP = [316, 214, 280, 150, 200, 130, 168, 158, 160, 190, 190, 240, 316, 246]; LO = [316, 238, 250, 236, 214, 262, 226, 296, 250, 322, 300, 306, 316, 262]
def moth(im, cx, cy, k):
    """Draw the moth, whose native center is (320, 226), at cx, cy, scaled by k."""
    f = lambda x, y: ((x - 320) * k + cx, (y - 226) * k + cy)
    d = ImageDraw.Draw(im)
    for pts, bands, m in ((UP, [(YL, 150, 222), (CY, 222, 270), (GN, 270, 330)], 1), (UP, [(BL, 150, 222), (RD, 222, 270), (MG, 270, 330)], -1), (LO, [(MG, 200, 250), (YL, 250, 330)], 1), (LO, [(GN, 200, 250), (CY, 250, 330)], -1)):
        poly = [f(320 + (x - 320) * m, y) for x, y in bez(pts)]
        mask = Image.new("L", im.size, 0); ImageDraw.Draw(mask).polygon(poly, fill=255)
        lay = Image.new("RGB", im.size); ld = ImageDraw.Draw(lay)
        for c, a, b in bands:
            xs = sorted((f(320 + (a - 320) * m, 0)[0], f(320 + (b - 320) * m, 0)[0])); ld.rectangle([xs[0], 0, xs[1], im.size[1]], fill=c)
        im.paste(lay, (0, 0), mask); d.line(poly + [poly[0]], fill=W2, width=max(2, int(4 * k)), joint="curve")
    for x in (214, 426):
        for r, c in ((14, W2), (7, BG)): a, b = f(x, 178); d.ellipse([a - r*k, b - r*k, a + r*k, b + r*k], fill=c)
    d.ellipse([*f(309, 196), *f(331, 296)], fill=W2)
    for q in range(5): d.rectangle([*f(311, 240 + q * 11), *f(329, 243 + q * 11)], fill=BG)
    d.ellipse([*f(308, 182), *f(332, 206)], fill=W2)
    for e in (-1, 1): d.line([f(320 + e*5, 184), f(320 + e*12, 164), f(320 + e*24, 153), f(320 + e*38, 148)], fill=W2, width=max(2, int(3 * k)), joint="curve")
im = Image.new("RGB", (1200 * S, 630 * S), BG); d = ImageDraw.Draw(im)
R = lambda *v: [q * S for q in v]
d.rounded_rectangle(R(640, 60, 1150, 540), 34 * S, fill=(112, 118, 124))
for k in range(12): d.line(R(640 + k * 46.4, 60, 640 + k * 46.4, 540), fill=(226, 230, 232), width=3)
for k in range(11): d.line(R(640, 60 + k * 48, 1150, 60 + k * 48), fill=(226, 230, 232), width=3)
d.ellipse(R(675, 80, 1115, 520), fill=NIGHT, outline=W2, width=12)
moth(im, 895 * S, 278 * S, 1.2 * S)
for k in range(7):
    v = int(k * 255 / 6); x = 763 + k * 44; d.ellipse(R(x - 16, 414, x + 16, 446), fill=(v, v, v), outline=(150, 158, 170), width=3)
mask = Image.new("L", im.size, 255); ImageDraw.Draw(mask).rounded_rectangle(R(640, 60, 1150, 540), 34 * S, fill=0)
im.paste(Image.new("RGB", im.size, BG), (0, 0), mask)
d = ImageDraw.Draw(im)
n_src = sys.argv[1] if len(sys.argv) > 1 else ""
mono = T("ibm-plex-mono-latin-600-normal", 22 * S)
d.text(R(60, 72), "COLD.FYI DEEP DIVE NO. 30", font=mono, fill=MUTED)
for q, (w, c) in enumerate((("The", INK), ("Test", CYAN), ("Card", CYAN))): d.text(R(54, 132 + q * 116), w, font=T(MI, 96 * S), fill=c)
d.text(R(60, 520), "TESTCARD.COLD.FYI" + (f"  -  {n_src} SOURCES" if n_src else ""), font=mono, fill=MUTED)
for k, c in enumerate(((201, 205, 207), YL, CY, GN, MG, RD, BL)): d.rectangle(R(k * 1200 / 7, 594, (k + 1) * 1200 / 7, 630), fill=c)
im.resize((1200, 630), Image.LANCZOS).save(f"{OUT}/og.png")
ic = Image.new("RGB", (720, 720), NIGHT); ImageDraw.Draw(ic).ellipse([40, 40, 680, 680], outline=W2, width=20); moth(ic, 360, 350, 1.72)
ic.resize((180, 180), Image.LANCZOS).save(f"{OUT}/apple-touch-icon.png")
print("og ok")
