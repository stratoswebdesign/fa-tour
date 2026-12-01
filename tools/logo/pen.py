"""Hegyes tollas (pointed pen) vonásszimulátor.

A betűket középvonalakkal adjuk meg (álló koordinátákban, y felfelé, x-magasság = 100),
a program megdönti őket, és a vonal vastagságát a húzás irányából számolja:
lefelé húzva a toll szétnyílik (árnyékvonal), felfelé és oldalra hajszálvonal marad.
"""
import math, random

SLANT_DEG = 58.0
SH = 1.0 / math.tan(math.radians(SLANT_DEG))
DOWN = complex(-math.cos(math.radians(SLANT_DEG)), -math.sin(math.radians(SLANT_DEG)))


def el(cx, cy, rx, ry, a0, a1, n=None):
    """Ellipszisív pontjai a0-tól a1-ig (fok, pozitív = óramutatóval ellentétes)."""
    n = n or max(3, int(abs(a1 - a0) / 22))
    return [(cx + rx * math.cos(math.radians(a0 + (a1 - a0) * i / n)),
             cy + ry * math.sin(math.radians(a0 + (a1 - a0) * i / n))) for i in range(n + 1)]


def catmull(pts, sub=0.6):
    """Centripetális Catmull–Rom görbe a pontokon át, sűrűn mintavételezve."""
    P = [complex(*p) for p in pts]
    P = [2 * P[0] - P[1]] + P + [2 * P[-1] - P[-2]]
    out = []
    for i in range(1, len(P) - 2):
        p0, p1, p2, p3 = P[i - 1], P[i], P[i + 1], P[i + 2]
        t0 = 0.0
        t1 = t0 + max(abs(p1 - p0), 1e-6) ** 0.5
        t2 = t1 + max(abs(p2 - p1), 1e-6) ** 0.5
        t3 = t2 + max(abs(p3 - p2), 1e-6) ** 0.5
        n = max(2, int(abs(p2 - p1) / sub))
        for k in range(n):
            t = t1 + (t2 - t1) * k / n
            A1 = (t1 - t) / (t1 - t0) * p0 + (t - t0) / (t1 - t0) * p1
            A2 = (t2 - t) / (t2 - t1) * p1 + (t - t1) / (t2 - t1) * p2
            A3 = (t3 - t) / (t3 - t2) * p2 + (t - t2) / (t3 - t2) * p3
            B1 = (t2 - t) / (t2 - t0) * A1 + (t - t0) / (t2 - t0) * A2
            B2 = (t3 - t) / (t3 - t1) * A2 + (t - t1) / (t3 - t1) * A3
            out.append((t2 - t) / (t2 - t1) * B1 + (t - t1) / (t2 - t1) * B2)
    out.append(P[-2])
    return out


def resample(C, step=1.0):
    acc = [0.0]
    for a, b in zip(C, C[1:]):
        acc.append(acc[-1] + abs(b - a))
    total = acc[-1]
    n = max(2, int(total / step))
    out, j = [], 0
    for i in range(n + 1):
        s = total * i / n
        while j < len(acc) - 2 and acc[j + 1] < s:
            j += 1
        seg = acc[j + 1] - acc[j]
        u = 0 if seg == 0 else (s - acc[j]) / seg
        out.append(C[j] + (C[j + 1] - C[j]) * u)
    return out, total / n


def gauss(v, sigma):
    r = int(sigma * 3)
    ker = [math.exp(-0.5 * (k / sigma) ** 2) for k in range(-r, r + 1)]
    tot = sum(ker)
    n = len(v)
    return [sum(ker[k + r] * v[min(n - 1, max(0, i + k))] for k in range(-r, r + 1)) / tot for i in range(n)]


def smooth01(a, b, x):
    t = min(1.0, max(0.0, (x - a) / (b - a)))
    return t * t * (3 - 2 * t)


class Stroke:
    def __init__(self, pts, sq_start=False, sq_end=False, ball_start=0, ball_end=0, press=1.0, hair=1.0,
                 notaper=False, butt=False, at=(0, 0)):
        self.pts = [(x + at[0], y + at[1]) for x, y in pts]
        self.sq_start, self.ball_start, self.ball_end = sq_start, ball_start, ball_end
        self.press, self.hair, self.sq_end, self.notaper = press, hair, sq_end or butt, notaper or butt
        self.butt = butt


def build(stroke, hair=2.2, shade=14.0, k=4.5, wobble=0.0, seed=1, soft=5.0):
    """Visszaadja a megdöntött középvonalat, a szélességeket és a körvonalat."""
    C = catmull(stroke.pts)
    C = [complex(p.real + p.imag * SH, p.imag) for p in C]
    S, step = resample(C, 1.0)
    n = len(S)
    T = []
    for i in range(n):
        d = S[min(n - 1, i + 2)] - S[max(0, i - 2)]
        T.append(d / (abs(d) or 1))
    g = [max(0.0, t.real * DOWN.real + t.imag * DOWN.imag) ** k for t in T]
    g = gauss(g, soft / step)
    rnd = random.Random(seed)
    ph = [rnd.uniform(0, 6.28) for _ in range(3)]
    W = []
    for i in range(n):
        s = i * step
        w = hair * stroke.hair + shade * stroke.press * g[i]
        if wobble:
            w *= 1 + wobble * (math.sin(s / 31 + ph[0]) * 0.55 + math.sin(s / 13 + ph[1]) * 0.3 + math.sin(s / 5.7 + ph[2]) * 0.15)
        # a toll letétele és felemelése: a vonal vége elvékonyodik
        if not stroke.sq_start and not stroke.ball_start and not stroke.notaper:
            w *= 0.45 + 0.55 * smooth01(0, 26, s)
        if not stroke.ball_end and not stroke.sq_end and not stroke.notaper:
            w *= 0.35 + 0.65 * smooth01(0, 34, (n - 1 - i) * step)
        # tintacsepp a vonal végén
        if stroke.ball_start:
            w += stroke.ball_start * 2 * math.exp(-((s - stroke.ball_start * 0.6) / (stroke.ball_start * 1.15)) ** 2)
        if stroke.ball_end:
            e = (n - 1 - i) * step
            w += stroke.ball_end * 2 * math.exp(-((e - stroke.ball_end * 0.6) / (stroke.ball_end * 1.15)) ** 2)
        W.append(w)
    L, R = [], []
    for p, t, w in zip(S, T, W):
        nrm = complex(-t.imag, t.real)
        L.append(p + nrm * w / 2)
        R.append(p - nrm * w / 2)
    if stroke.sq_start and not stroke.butt:
        # a szár tetejét az alapvonallal párhuzamosan vágjuk le, ahogy a toll hegye leteszi
        y0 = S[0].imag
        for side in (L, R):
            j = 0
            while j < len(side) - 1 and side[j].imag > y0:
                j += 1
            P = side[j] + T[j] * ((y0 - side[j].imag) / (T[j].imag or -1e-9))
            for i in range(max(j, 1)):
                side[i] = P
    return S, T, W, L, R


def cap(p, t, w, start, flat=False, n=8):
    """Kerek (vagy egyenes) vonalvég pontjai."""
    if flat:
        return []
    nrm = complex(-t.imag, t.real)
    out = []
    for i in range(1, n):
        a = math.pi * i / n
        if start:   # jobb oldalról a bal felé, hátrafelé domborodva
            out.append(p + (-nrm * math.cos(a) - t * math.sin(a)) * w / 2)
        else:       # bal oldalról a jobb felé, előre domborodva
            out.append(p + (nrm * math.cos(a) + t * math.sin(a)) * w / 2)
    return out


def outline(stroke, **kw):
    S, T, W, L, R = build(stroke, **kw)
    poly = cap(S[0], T[0], W[0], True, flat=stroke.sq_start or stroke.butt) + L + cap(S[-1], T[-1], W[-1], False, flat=stroke.sq_end) + R[::-1]
    return poly


def rdp(P, eps):
    if len(P) < 3:
        return P
    keep = [False] * len(P)
    keep[0] = keep[-1] = True
    stack = [(0, len(P) - 1)]
    while stack:
        a, b = stack.pop()
        A, B = P[a], P[b]
        d = B - A
        L = abs(d) or 1e-9
        mx, mi = 0, -1
        for i in range(a + 1, b):
            v = P[i] - A
            dist = abs(v.real * d.imag - v.imag * d.real) / L
            if dist > mx:
                mx, mi = dist, i
        if mx > eps:
            keep[mi] = True
            stack += [(a, mi), (mi, b)]
    return [p for p, k in zip(P, keep) if k]


def bez(p0, p1, p2, p3, n=10, skip_first=False):
    """Harmadfokú Bézier-görbe pontjai (sima, kézzel tervezett ívekhez)."""
    out = []
    for i in range(1 if skip_first else 0, n + 1):
        t = i / n
        a, b, c, d = (1 - t) ** 3, 3 * (1 - t) ** 2 * t, 3 * (1 - t) * t * t, t ** 3
        out.append((a * p0[0] + b * p1[0] + c * p2[0] + d * p3[0], a * p0[1] + b * p1[1] + c * p2[1] + d * p3[1]))
    return out
