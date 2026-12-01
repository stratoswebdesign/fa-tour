"""A „Fatour” szójel vonásai és a kimenetek (PNG-előnézet, SVG)."""
import sys, math
from pen import Stroke, el, build, outline, rdp


# A betűk közti kötővonalak megnyújtása: a betűtestek nem torzulnak, csak a hajszálvonalak hosszabbodnak.
ZONES = [(110, 136, 8), (225, 275, 16), (300, 345, 16), (412, 452, 16), (530, 580, 16)]
TOTAL = sum(z[2] for z in ZONES)


def zone_warp(x):
    d = 0.0
    for x0, x1, add in ZONES:
        t = min(1.0, max(0.0, (x - x0) / (x1 - x0)))
        d += add * t * t * (3 - 2 * t)
    return d


def lin_warp(x):
    return TOTAL * min(1.0, max(0.0, (x - 110) / (580 - 110)))


def Z(pts):
    return [(x + zone_warp(x), y) for x, y in pts]


def Lw(pts):
    return [(x + lin_warp(x), y) for x, y in pts]


def strokes():
    S = []
    # ---- F ----
    # felső szalag: bal oldali hurokból induló hullám
    S.append(Stroke(Lw(el(-25, 190, 34, 33, 62, 310, 11) +
                    [(12, 183), (28, 199), (52, 204), (80, 199), (112, 203), (150, 214), (192, 225), (234, 231)])))
    # szár: összetett ív, alul balra kunkorodik
    S.append(Stroke([(81, 199), (80, 174), (77, 130), (72, 88), (64, 48), (50, 18), (28, 3), (4, 1),
                     (-17, 12), (-25, 33), (-15, 50), (3, 50), (11, 37), (5, 27)], press=1.12, ball_end=3.4))
    # keresztvonás
    S.append(Stroke([(36, 97), (49, 107), (66, 103), (86, 95), (102, 99), (108, 109)], ball_end=2.6))
    # ---- a ----
    S.append(Stroke(Z([(205, 84), (198, 95), (184, 100)] + el(170, 50, 33, 50, 105, 360) + [(205, 76), (206.5, 97)])))
    S.append(Stroke(Z([(207, 100), (207, 55), (207.5, 22), (212, 7), (222, 0.5), (236, 6), (252, 30),
                       (266, 64), (277, 98)]), sq_start=True))
    # ---- t ----
    S.append(Stroke(Z([(278, 184), (278, 110), (278.5, 24), (283, 8), (294, 0.5), (308, 6), (324, 28),
                       (338, 52), (346, 66)]), sq_start=True))
    S.append(Stroke(Lw([(234, 127), (256, 131), (278, 130), (306, 125), (340, 123), (380, 127), (430, 138),
                        (490, 150), (550, 157), (610, 159), (660, 162), (706, 170), (744, 186), (766, 210),
                        (758, 236), (734, 242), (718, 224), (728, 200), (762, 186), (812, 182)]), press=0.7))
    # ---- o ----
    S.append(Stroke(Z(el(380, 50, 31, 50, 75, 435, 16) + [(372, 99), (366, 93), (370, 86), (384, 84),
                                                           (405, 87), (430, 95), (452, 100)])))
    # ---- u ----
    S.append(Stroke(Z([(455, 100), (455, 24), (459, 8), (469, 1), (482, 5), (496, 30), (506, 66), (512, 98)]),
                    sq_start=True))
    S.append(Stroke(Z([(513, 100), (513, 24), (517, 8), (527, 1), (541, 6), (556, 30), (570, 70), (580, 104),
                       (584, 116)]), sq_start=True, ball_end=3.2))
    # ---- r + aláhúzó lendület ----
    S.append(Stroke(Lw([(585, 112), (591, 105), (601, 101), (613, 102), (624, 100), (631, 90), (634, 70), (634, 24),
                        (638, 8), (649, 1), (675, 9), (700, 26), (722, 47), (742, 60), (758, 55), (763, 37),
                        (750, 9), (713, -25), (650, -50), (545, -64), (420, -60), (300, -58), (180, -70),
                        (70, -92), (-10, -98), (-62, -86), (-86, -60), (-76, -34), (-50, -28), (-32, -44),
                        (-40, -64), (-56, -62)]), ball_end=3.2))
    return S


def bounds(polys, pad):
    xs = [p.real for P in polys for p in P]
    ys = [p.imag for P in polys for p in P]
    return min(xs) - pad, min(ys) - pad, max(xs) + pad, max(ys) + pad


def png(path, scale=2.0, ss=3, fg=(20, 16, 12), bg=(250, 247, 240), **kw):
    from PIL import Image, ImageDraw
    data = [build(s, seed=i + 1, **kw) for i, s in enumerate(strokes())]
    polys = [L + R for (_, _, _, L, R) in data]
    x0, y0, x1, y1 = bounds(polys, 24)
    f = scale * ss
    W, H = int((x1 - x0) * f), int((y1 - y0) * f)
    im = Image.new('RGB', (W, H), bg)
    d = ImageDraw.Draw(im)
    tr = lambda p: ((p.real - x0) * f, (y1 - p.imag) * f)
    for st, (S, T, Wd, L, R) in zip(strokes(), data):
        for i in range(len(S) - 1):
            d.polygon([tr(L[i]), tr(L[i + 1]), tr(R[i + 1]), tr(R[i])], fill=fg)
        for i, flat in ((0, st.sq_start or st.butt), (len(S) - 1, st.sq_end)):
            if not flat:
                c, r = tr(S[i]), Wd[i] / 2 * f
                d.ellipse([c[0] - r, c[1] - r, c[0] + r, c[1] + r], fill=fg)
    im = im.resize((W // ss, H // ss), Image.LANCZOS)
    im.save(path)
    print(path, im.size)


def svg(path, eps=0.12, **kw):
    polys = [outline(s, seed=i + 1, **kw) for i, s in enumerate(strokes())]
    x0, y0, x1, y1 = bounds(polys, 14)
    d = []
    n = 0
    for P in polys:
        m = len(P) // 2
        Q = rdp(P[:m + 1], eps)[:-1] + rdp(P[m:], eps)
        n += len(Q)
        d.append('M' + 'L'.join('%.1f %.1f' % (p.real - x0, y1 - p.imag) for p in Q) + 'Z')
    w, h = x1 - x0, y1 - y0
    out = ('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 %.0f %.0f" role="img" aria-label="Fatour">'
           '<path fill="currentColor" d="%s"/></svg>\n' % (w, h, ''.join(d)))
    open(path, 'w').write(out)
    print(path, '%.0f×%.0f' % (w, h), n, 'pont', len(out), 'bájt')


if __name__ == '__main__':
    mode, path = sys.argv[1], sys.argv[2]
    kw = dict(a.split('=') for a in sys.argv[3:])
    kw = {k: float(v) for k, v in kw.items()}
    (png if mode == 'png' else svg)(path, **kw)
