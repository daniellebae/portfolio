"""Draws the faint ink-wash corner paintings for each page (original, generated in code).
Run: python3 scripts/page-art.py  -> public/images/art/<motif>.svg"""
import math, random, os
OUT = os.path.join(os.path.dirname(__file__), '..', 'public', 'images', 'art')
INK, BLOOM = '#E4D59C', '#E8675B'

def bez(p0, p1, p2, p3, t):
    u = 1 - t
    return tuple(u**3*a + 3*u*u*t*b + 3*u*t*t*c + t**3*d for a, b, c, d in zip(p0, p1, p2, p3))

def stroke(p0, p1, p2, p3, w0, w1=None, n=28, taper=0.6, jitter=0.6, rnd=random):
    """a tapered brush stroke along a cubic curve, as a filled polygon"""
    w1 = w0 * 0.15 if w1 is None else w1
    pts = [bez(p0, p1, p2, p3, i / n) for i in range(n + 1)]
    left, right = [], []
    for i, (x, y) in enumerate(pts):
        t = i / n
        a, b = pts[max(i - 1, 0)], pts[min(i + 1, n)]
        dx, dy = b[0] - a[0], b[1] - a[1]; L = math.hypot(dx, dy) or 1
        nx, ny = -dy / L, dx / L
        w = (w0 + (w1 - w0) * t) * (math.sin(math.pi * min(1, t * 0.5 + 0.5 if t < 0.1 else 1)) if False else 1)
        w *= (min(1, (t + 0.08) / 0.18)) ** taper  # soft entry
        w *= 1 + rnd.uniform(-0.12, 0.12)
        j = rnd.uniform(-jitter, jitter)
        left.append((x + nx * w / 2 + j, y + ny * w / 2 + j)); right.append((x - nx * w / 2 - j, y - ny * w / 2))
    poly = left + right[::-1]
    return 'M' + ' L'.join(f'{x:.1f} {y:.1f}' for x, y in poly) + 'Z'

def svg(name, body, vb='0 0 600 600'):
    s = f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="{vb}">
<defs><filter id="b" x="-5%" y="-5%" width="110%" height="110%">
<feTurbulence type="fractalNoise" baseFrequency=".035" numOctaves="2" seed="4" result="t"/>
<feDisplacementMap in="SourceGraphic" in2="t" scale="5" result="d"/>
<feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="1" seed="9" result="g"/>
<feColorMatrix in="g" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  -2.2 0 0 0 1.75" result="m"/>
<feComposite in="d" in2="m" operator="in"/></filter></defs>
<g filter="url(#b)">{body}</g></svg>'''
    os.makedirs(OUT, exist_ok=True); open(os.path.join(OUT, name + '.svg'), 'w').write(s)

def P(d, op=1, fill=INK): return f'<path d="{d}" fill="{fill}" fill-opacity="{op}"/>'

def bamboo(r):
    out = []
    for x0, top, w, lean in [(470, 40, 16, -10), (530, 120, 13, 14), (405, 210, 10, -4)]:
        y, segs = 600, []
        while y > top:
            h = r.uniform(70, 105); y2 = max(top, y - h)
            xa, xb = x0 + lean * (600 - y) / 600, x0 + lean * (600 - y2) / 600
            out.append(P(stroke((xa, y - 4), (xa, y - h * .3), (xb, y2 + h * .3), (xb, y2 + 4), w, w * .9, taper=0.2, rnd=r), .9))
            out.append(P(stroke((xb - w * .7, y2 + 2), (xb - 2, y2 - 2), (xb + 2, y2 - 2), (xb + w * .7, y2 + 2), 3, 2, n=8, rnd=r), .9))
            segs.append((xb, y2)); y = y2 - 5
        for (x, y) in segs[1::2]:
            for _ in range(r.randint(2, 4)):
                ang = r.uniform(-2.7, -0.4) if r.random() < .5 else r.uniform(0.4 - math.pi, -math.pi + 2.4)
                L = r.uniform(70, 130); ex, ey = x + math.cos(ang) * L, y + math.sin(ang) * L * .55 + 25
                out.append(P(stroke((x, y), (x + (ex - x) * .3, y + (ey - y) * .1 - 8), (x + (ex - x) * .7, ey - 4), (ex, ey), 14, 0.5, taper=1.3, rnd=r), .8))
    return ''.join(out)

def plum(r):
    out = []
    out.append(P(stroke((620, 300), (540, 330), (500, 250), (430, 270), 22, 9, rnd=r), .95))
    out.append(P(stroke((430, 270), (380, 285), (360, 220), (300, 205), 10, 3, rnd=r), .95))
    out.append(P(stroke((500, 262), (490, 210), (520, 170), (505, 120), 8, 2, rnd=r), .95))
    out.append(P(stroke((560, 315), (545, 380), (500, 400), (470, 440), 9, 2, rnd=r), .9))
    out.append(P(stroke((420, 272), (400, 320), (360, 330), (340, 360), 6, 1.5, rnd=r), .9))
    for (x, y, s) in [(300, 205, 11), (330, 214, 9), (505, 120, 10), (512, 160, 8), (470, 440, 10), (488, 418, 8), (340, 360, 9),
                      (395, 250, 8), (455, 262, 7), (535, 300, 9), (365, 225, 7)]:
        for k in range(5):
            a = k * 2 * math.pi / 5 + r.uniform(0, .5)
            out.append(f'<circle cx="{x + math.cos(a) * s * .55:.1f}" cy="{y + math.sin(a) * s * .55:.1f}" r="{s * .5:.1f}" fill="{BLOOM}" fill-opacity=".55"/>')
        out.append(f'<circle cx="{x}" cy="{y}" r="{s * .22:.1f}" fill="{INK}"/>')
    return ''.join(out)

def mountains(r):
    out = []
    for i, (base, amp, op) in enumerate([(330, 150, .35), (420, 120, .6), (500, 90, .9)]):
        xs = list(range(140 + i * 60, 641, 20)); pts = []
        peak = r.uniform(380, 520)
        for x in xs:
            y = base - amp * math.exp(-((x - peak) / (110 + i * 30)) ** 2) - r.uniform(0, 14)
            pts.append((x, y))
        d = f'M{xs[0]} 600 ' + ' '.join(f'L{x:.0f} {y:.0f}' for x, y in pts) + ' L640 600Z'
        out.append(f'<linearGradient id="m{i}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="{INK}" stop-opacity="{op}"/><stop offset=".55" stop-color="{INK}" stop-opacity="0"/></linearGradient>')
        out.append(f'<path d="{d}" fill="url(#m{i})"/>')
        for x, y in pts[2::3]:
            out.append(P(stroke((x, y + 2), (x - 3, y + 20), (x + 2, y + 40), (x - 2, y + 60), 2.5, .5, n=10, rnd=r), op * .6))
    for x in range(330, 600, 26):  # little pines on the near ridge
        y = 520 + r.uniform(-8, 8)
        out.append(P(stroke((x, y), (x, y - 12), (x, y - 24), (x, y - 34), 3, 1, n=8, rnd=r), .9))
        for k in range(3):
            yy = y - 10 - k * 9; w = 14 - k * 4
            out.append(P(stroke((x - w, yy), (x - w / 3, yy - 3), (x + w / 3, yy - 3), (x + w, yy), 4, 2, n=8, rnd=r), .85))
    return ''.join(out)

def pine(r):
    out = [P(stroke((560, 620), (520, 470), (590, 380), (470, 220), 30, 12, taper=.2, rnd=r), .95)]
    for (x, y, dx) in [(470, 220, -170), (525, 330, -190), (548, 430, -120), (500, 260, 90)]:
        ex, ey = x + dx, y - r.uniform(10, 40)
        out.append(P(stroke((x, y), (x + dx * .3, y + 10), (x + dx * .7, ey - 10), (ex, ey), 9, 2, rnd=r), .95))
        for k in range(3):
            cx, cy = x + dx * (0.45 + k * .27), y + (ey - y) * (0.45 + k * .27) - 6
            for j in range(13):
                a = math.pi * (1.05 + j / 12 * 0.9)
                L = r.uniform(22, 34)
                out.append(P(stroke((cx, cy), (cx + math.cos(a) * L * .3, cy + math.sin(a) * L * .3), (cx + math.cos(a) * L * .7, cy + math.sin(a) * L * .7),
                                    (cx + math.cos(a) * L, cy + math.sin(a) * L), 2.6, .4, n=8, jitter=.2, rnd=r), .85))
    return ''.join(out)

def orchid(r):
    out = []
    bx, by = 520, 600
    for (ex, ey, c1, c2, w) in [(250, 430, (480, 380), (330, 330), 9), (300, 300, (520, 360), (380, 250), 8), (600, 330, (470, 420), (560, 280), 7),
                                (380, 520, (470, 500), (420, 470), 6), (640, 480, (560, 470), (620, 430), 6)]:
        out.append(P(stroke((bx, by), c1, c2, (ex, ey), w, .3, taper=.6, rnd=r), .9))
    for (x, y) in [(430, 400), (465, 360)]:
        out.append(P(stroke((bx, by - 10), (bx - 20, 520), (x + 20, y + 60), (x, y), 2, 1, n=14, rnd=r), .9))
        for k in range(5):
            a = -math.pi / 2 + (k - 2) * 0.75
            out.append(P(stroke((x, y), (x + math.cos(a) * 10, y + math.sin(a) * 10), (x + math.cos(a) * 22, y + math.sin(a) * 20), (x + math.cos(a) * 30, y + math.sin(a) * 26), 9, 1, n=10, rnd=r), .75))
        out.append(f'<circle cx="{x}" cy="{y}" r="2.6" fill="{BLOOM}" fill-opacity=".8"/>')
    return ''.join(out)

for name, fn, seed in [('bamboo', bamboo, 3), ('plum', plum, 5), ('mountains', mountains, 8), ('pine', pine, 2), ('orchid', orchid, 6)]:
    svg(name, fn(random.Random(seed)))
print('ok')

# the brush-stroke rule used between list items (stretched to any width)
def rule(seed):
    r = random.Random(seed)
    d = stroke((2, 7), (300, 4.5 + r.uniform(-1, 1)), (700, 9 + r.uniform(-1, 1)), (998, 6), 5.5, 1.2, n=60, taper=.5, jitter=.25, rnd=r)
    return f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 14" preserveAspectRatio="none">
<defs><filter id="g" x="0" y="-50%" width="100%" height="200%"><feTurbulence type="fractalNoise" baseFrequency=".6 .9" numOctaves="2" seed="{seed}" result="n"/>
<feColorMatrix in="n" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  -2.4 0 0 0 1.9" result="m"/><feComposite in="SourceGraphic" in2="m" operator="in"/></filter></defs>
<path d="{d}" fill="{INK}" filter="url(#g)"/></svg>'''
open(os.path.join(OUT, 'brush-rule.svg'), 'w').write(rule(12))
