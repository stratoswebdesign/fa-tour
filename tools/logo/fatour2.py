"""„Fatour” – álló, erős kontrasztú betűk hosszú tollvonásos lendülettel (2. irány)."""
import sys
import pen, fatour
from pen import Stroke, el, bez

pen.SH = 0.0                 # álló betűk
pen.DOWN = complex(0, -1)    # a lefelé húzott vonal vastag, a többi hajszál


HAIR = 2.4


def strokes():
    S = []
    h = HAIR / 2
    H = dict(notaper=True)
    top, foot = 100 - h, h                      # a talpak a szárak végével egy vonalban

    def serif(x0, x1, y):
        S.append(Stroke([(x0, y), ((x0 + x1) / 2, y), (x1, y)], butt=True))

    def stem(x, y1, y0=0):
        S.append(Stroke([(x, y1), (x, (y1 + y0) / 2), (x, y0)], sq_start=True, sq_end=True))

    # ---- F ----
    # balról érkező hosszú lendület, amely a betű felső karjává válik
    S.append(Stroke(bez((-275, 92), (-160, 58), (-120, 178), (0, 178), 14) + [(40, 178), (78, 178), (102, 178)],
                    sq_end=True))
    S.append(Stroke([(102, 178 + h), (102, 165), (102, 152)], butt=True, press=0.4))
    S.append(Stroke([(0, 178 + h), (0, 100)] + bez((0, 12), (0, -40), (-40, -68), (-94, -58), 10),
                    sq_start=True, ball_end=3.5))
    serif(0, 47, 94)
    S.append(Stroke([(46, 105), (46, 94), (46, 83)], butt=True, press=0.22))
    # ---- a ----
    S.append(Stroke(el(98, 50, 42, 52, 38, 325, 14)))
    stem(140, 100)
    serif(140, 164, foot)
    # ---- t ----
    S.append(Stroke([(192, 140), (192, 90)] + bez((192, 46), (192, 10), (204, 0), (219, 0), 8) +
                    bez((219, 0), (230, 0), (238, 8), (242, 21), 6, True), sq_start=True))
    serif(170, 226, top)
    # ---- o ----
    S.append(Stroke(el(296, 50, 50, 53, 82, 278, 12), **H))
    S.append(Stroke(el(296, 50, 50, 53, 98, -98, 12), **H))
    # ---- u ----
    S.append(Stroke([(378, 100), (378, 72)] + bez((378, 44), (378, 8), (396, -1), (413, -1), 8) +
                    bez((413, -1), (433, -1), (448, 22), (452, 58), 8, True), sq_start=True))
    serif(360, 378, top)
    stem(452, 100)
    serif(434, 452, top)
    serif(452, 474, foot)
    # ---- r ----
    stem(500, 100)
    serif(482, 500, top)
    serif(482, 520, foot)
    S.append(Stroke(bez((500, 60), (502, 92), (524, 106), (562, 104), 8) +
                    bez((562, 104), (612, 102), (632, 90), (682, 96), 8, True) +
                    bez((682, 96), (722, 101), (750, 124), (764, 152), 8, True)))
    return S


fatour.strokes = strokes

if __name__ == '__main__':
    mode, path = sys.argv[1], sys.argv[2]
    kw = {k: float(v) for k, v in (a.split('=') for a in sys.argv[3:])}
    kw = {'hair': 2.4, 'shade': 16.0, 'k': 2.2, 'soft': 3.0, **kw}
    HAIR = kw['hair']
    (fatour.png if mode == 'png' else fatour.svg)(path, **kw)
