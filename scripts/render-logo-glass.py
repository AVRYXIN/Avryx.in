#!/usr/bin/env python3
"""Renders the Avryx logo as a clear glass tube with rainbow edges (About section background).

  python3 scripts/render-logo-glass.py light|dark [size] [supersampling]     needs numpy, scipy, pillow

Reads LOGO_LINES from src/lib/logoPaths.js and writes public/Images/about/logo-glass-<theme>.webp.
Each pixel is a ray through a hollow glass cylinder. The ray is bent a different amount for
each wavelength, which is what splits the light into colours near the edges.
"""
import re, sys
from pathlib import Path
import numpy as np
from PIL import Image
from scipy.ndimage import gaussian_filter1d
from scipy.spatial import cKDTree

ROOT = Path(__file__).resolve().parent.parent
THEME = sys.argv[1]
SIZE = int(sys.argv[2]) if len(sys.argv) > 2 else 1800
SS = int(sys.argv[3]) if len(sys.argv) > 3 else 2     # supersampling; 1 for a quick preview
THICKNESS = 0.58                    # tube width, 1 = as thick as the real logo
BOX = (102, 53, 298, 302)           # x, y, w, h in logo units: the mark plus a small margin
BORE = 0.66                         # inner radius of the tube, outer = 1
IOR = (1.36, 1.62)                  # red to violet; wider than real glass, for stronger colour
BANDS = 15

DARK = THEME == 'dark'


def sample(d):
    """SVG path (absolute M, L, C) to evenly spaced, slightly smoothed points."""
    tok = re.findall(r'[MLC]|-?[\d.]+', d)
    pts, i, cmd = [], 0, None
    while i < len(tok):
        if tok[i] in 'MLC':
            cmd = tok[i]; i += 1
        n = 6 if cmd == 'C' else 2
        v = np.array(tok[i:i + n], float).reshape(-1, 2); i += n
        if cmd == 'M':
            pts.append(v)
            continue
        p0 = pts[-1][-1]
        t = np.linspace(0, 1, 400)[1:, None]
        pts.append(p0 + (v[0] - p0) * t if cmd == 'L' else
                   (1-t)**3*p0 + 3*(1-t)**2*t*v[0] + 3*(1-t)*t*t*v[1] + t**3*v[2])
    p = np.vstack(pts)
    s = np.r_[0, np.cumsum(np.hypot(*np.diff(p, axis=0).T))]
    u = np.arange(0, s[-1], .08)
    p = np.c_[np.interp(u, s, p[:, 0]), np.interp(u, s, p[:, 1])]
    ends = p[[0, -1]].copy()
    p = gaussian_filter1d(p, 3 / .08, axis=0, mode='nearest')
    p[[0, -1]] = ends
    g = np.gradient(p, .08, axis=0)
    turn = np.abs(np.gradient(np.unwrap(np.arctan2(g[:, 1], g[:, 0])), .08))
    turn[:40] = turn[-40:] = 0
    return p, u, gaussian_filter1d(turn, 7 / .08, mode='nearest')


def smooth(a, b, x):
    t = np.clip((x - a) / (b - a), 0, 1)
    return t * t * (3 - 2 * t)


# Studio lights: direction (x, y, z), tightness, brightness
LIGHTS = [
    ((-.62, -.70, .35), 9, 1.25), ((.85, -.30, .42), 14, 1.0), ((.35, .88, .30), 10, .95),
    ((-.90, .28, -.30), 12, .9), ((.55, -.45, -.70), 16, 1.0), ((-.25, .60, -.75), 18, .9),
]


def studio(d):
    """Brightness seen in direction d (…,3): soft room, dark strips, bright softboxes."""
    x, y, z = d[..., 0], d[..., 1], d[..., 2]
    room = (.16 if DARK else .70) - (.10 if DARK else .24) * y
    strips = .5 + .5 * np.sin(5.2 * x + 3.1 * y + 2.2 * z)
    out = room * ((.35 if DARK else .52) + (.65 if DARK else .56) * smooth(.12, .62, strips))
    for v, k, b in LIGHTS:
        v = np.array(v) / np.linalg.norm(v)
        out = out + b * (.95 if DARK else .55) * np.exp(k * (d @ v - 1))
    return out


def spectrum(u):
    """Colour of band u (0 red … 1 violet)."""
    g = lambda c, w: np.exp(-((u - c) / w) ** 2)
    return np.array([g(.12, .24) + .42 * g(1.0, .16), g(.44, .22), g(.80, .22)])


U = (np.arange(BANDS) + .5) / BANDS
WEIGHT = np.array([spectrum(u) for u in U])
WEIGHT /= WEIGHT.sum(0)


def deviation(t, n):
    """Total bend of a ray hitting a hollow glass cylinder at offset t (0 centre … 1 edge)."""
    asin = lambda v: np.arcsin(np.clip(v, 0, 1))
    outer = 2 * (asin(t) - asin(t / n))
    inner = asin(t / (n * BORE))
    through = outer - 2 * (asin(t / BORE) - inner)       # crosses the hollow middle
    bounced = outer + np.pi - 2 * inner                  # reflects off the inner wall
    return np.where(t < BORE, through, np.where(t < n * BORE, bounced, outer))


def shade(t, perp, s, turn):
    """Straight colour and alpha for offsets t, outward directions perp, distance along the tube s.
    turn is how sharply the tube curves there: bends gather light and colour."""
    t = np.clip(t, 0, .9995)
    # The tube sways gently towards and away from the viewer, so light changes along it
    tilt = .42 * np.sin(s / 23 + .6) + .20 * np.sin(s / 9.5)
    axis = np.c_[-perp[:, 1], perp[:, 0]]
    view = np.c_[axis * np.sin(tilt)[:, None], -np.cos(tilt)]
    out3 = np.c_[perp, np.zeros(len(t))]

    col = np.zeros((len(t), 3))
    for u, w in zip(U, WEIGHT):
        dv = deviation(t, IOR[0] + (IOR[1] - IOR[0]) * u)[:, None]
        col += studio(view * np.cos(dv) - out3 * np.sin(dv))[:, None] * w

    # Oily film: faint colour that shifts with angle, strongest at the edge
    film = 5.5 * np.sqrt(1 - (t / 1.45) ** 2) + .55 * np.sin(s / 31)
    irid = .5 + .5 * np.cos(2 * np.pi * (film[:, None] * np.array([1, 1.17, 1.36]) + np.array([0, .33, .62])))
    edge = smooth(.45, .95, t)[:, None]
    col = col * (1 + edge * (irid - .5) * (1.5 if DARK else 1.0))

    grey = col.mean(1, keepdims=True)
    col = grey + (col - grey) * (1.6 if DARK else 2.2)
    # Lean the palette from yellow towards cyan, blue and magenta
    yellow = np.clip(np.minimum(col[:, 0], col[:, 1]) - col[:, 2], 0, None)
    col = col + yellow[:, None] * np.array([-.10, -.38, .42])
    col = col * (np.array([1.0, 1.08, 1.45]) if DARK else np.array([.96, .97, 1.07]))

    # Swirls of colour inside the bends
    side = perp[:, 0] * .8 - perp[:, 1] * .6
    bend = smooth(.012, .045, turn)
    swirl = 1.15 * t * side + s / 17 + .35 * np.sin(s / 6 + 3 * t * side)
    hue = .5 + .5 * np.cos(2 * np.pi * (swirl[:, None] + np.array([.0, .36, .68])))
    streak = smooth(.35, .95, .5 + .5 * np.sin(2 * np.pi * (.9 * t * side + s / 26)))
    burst = (bend * streak * smooth(1.0, .75, t) * (.70 if DARK else .72))[:, None]
    hue = hue * (.95 if DARK else .62) + (0 if DARK else .38)

    # Mirror reflection off the outside
    a = np.arcsin(t)
    refl = -view * np.cos(2 * a)[:, None] + out3 * np.sin(2 * a)[:, None]
    fres = .05 + .95 * (1 - np.cos(a)) ** 4
    shine = smooth(.50, 1.15, studio(refl)) * ((.16 if DARK else .34) + .5 * fres)

    # See-through in the middle, solid towards the edge, a little darker on the shaded side
    body = (.26 if DARK else .46) + (.70 if DARK else .50) * smooth(.46, .80, t)
    middle = (np.array([.20, .24, .42]) if DARK else np.array([.71, .735, .87])) * (1 + .16 * t * side)[:, None]
    k = smooth(.40, .76, t)[:, None]
    col = middle * (1 - k) + col * k
    col = col * (1 - burst) + hue * burst
    body = body + (1 - body) * burst[:, 0]
    alpha = body + (1 - body) * shine
    col = (col * (body * (1 - shine))[:, None] + shine[:, None]) / np.maximum(alpha, 1e-4)[:, None]
    return np.clip(col, 0, 1), alpha


js = (ROOT / 'src/lib/logoPaths.js').read_text()
lines = [(float(w), bool(join), d) for w, join, d in
         re.findall(r"\{ w: ([\d.]+),( join: true,)? d: '([^']+)' \}", js)]
assert len(lines) == 4, 'could not read LOGO_LINES'
W, H = SIZE * SS, round(SIZE * SS * BOX[3] / BOX[2])
px = BOX[2] / W
acc = np.zeros((H, W, 4), np.float32)     # premultiplied
offset = 0
for w, join, d in lines:
    pts, along, turn = sample(d)
    r = w / 2 * THICKNESS
    lo = np.maximum(((pts.min(0) - r - BOX[:2]) / px).astype(int) - 2, 0)
    hi = np.minimum(((pts.max(0) + r - BOX[:2]) / px).astype(int) + 3, [W, H])
    gx, gy = np.meshgrid(np.arange(lo[0], hi[0]), np.arange(lo[1], hi[1]))
    q = np.c_[gx.ravel() * px + BOX[0], gy.ravel() * px + BOX[1]]
    dist, near = cKDTree(pts).query(q, distance_upper_bound=r, workers=4)
    ok = np.isfinite(dist)
    q, dist, near, X, Y = q[ok], dist[ok], near[ok], gx.ravel()[ok], gy.ravel()[ok]
    perp = (q - pts[near]) / np.maximum(dist, 1e-6)[:, None]
    for i in range(0, len(q), 400_000):
        j = slice(i, i + 400_000)
        c, a = shade(dist[j] / r, perp[j], along[near[j]] + offset, turn[near[j]])
        if join:
            a = a * smooth(6, 40, along[near[j]])
        under = acc[Y[j], X[j]]
        acc[Y[j], X[j]] = np.c_[c * a[:, None], a] + under * (1 - a)[:, None]
    offset += 90

small = acc[:H // SS * SS].reshape(H // SS, SS, W // SS, SS, 4).mean((1, 3))
rgb = small[..., :3] / np.maximum(small[..., 3:], 1e-4)
img = Image.fromarray((np.clip(np.dstack([rgb, small[..., 3]]), 0, 1) * 255 + .5).astype(np.uint8), 'RGBA')
out = ROOT / f'public/Images/about/logo-glass-{THEME}.webp'
out.parent.mkdir(parents=True, exist_ok=True)
img.save(out, quality=86, alpha_quality=90, method=5)
print(out.relative_to(ROOT), img.size, out.stat().st_size // 1024, 'KB')
