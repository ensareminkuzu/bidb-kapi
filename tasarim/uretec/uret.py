"""Tasarım sayfası üretici.
Kullanım:  python uret.py <tasarim_dosyasi.py> <cikti.html>
Örnek:     python uret.py tasarimlar_kamu.py ../kapi-kamu10.html
Taban sayfa: ../kapi-sade5.html (sahne SVG'si, kapı motoru, yerleşim B). Ayrıntı: ../../CLAUDE.md
"""
import io, sys, json, math, random, os, runpy
HERE = os.path.dirname(os.path.abspath(__file__))
cfg = runpy.run_path(sys.argv[1]); dst = sys.argv[2]
src = os.path.join(HERE, '..', 'kapi-sade5.html')
P = cfg['P']
s = io.open(src, encoding='utf-8').read()
def rep(a, b):
    global s
    assert s.count(a) == 1, (s.count(a), a[:90])
    s = s.replace(a, b)

# ---------- renk yardımcıları ----------
def h2r(h): h = h.lstrip('#'); return [int(h[i:i+2], 16) for i in (0, 2, 4)]
def r2h(c): return '#' + ''.join('%02x' % max(0, min(255, round(v))) for v in c)
def mix(a, b, t): A, B = h2r(a), h2r(b); return r2h([A[k]*(1-t)+B[k]*t for k in range(3)])
def mul(a, b): A, B = h2r(a), h2r(b); return r2h([A[k]*B[k]/255 for k in range(3)])
def lum(a): A = h2r(a); return (0.2126*A[0]+0.7152*A[1]+0.0722*A[2])/255
def sh(c, t): return mix(c, '#000000', t)

K = "w t m l wall ds rail acc on c-back c-side c-floor c-ceil c-bback c-ndeep desk-top desk-edge desk-front desk-side grain c-dframe alu1 alu2 c-bfloor c-bceil c-ret glass frost reader L x1 x2 x3 x4 x5 x6 sg".split()

def derive(d):
    o = {}
    o['w'] = d['w']; o['t'] = d['t']
    o['m'] = mix(d['t'], d['w'], .45); o['l'] = mix(d['t'], d['w'], .86)
    o['wall'] = d['wall']; o['ds'] = d['ds']; o['rail'] = mix(d['dframe'], d['wall'], .25)
    o['acc'] = d['acc']; o['on'] = '#16130f' if lum(d['acc']) > .55 else '#ffffff'
    o['c-back'] = d['cback']; o['c-side'] = d['cwall']; o['c-floor'] = d['cfloor']; o['c-ceil'] = d['cceil']
    o['c-bback'] = sh(d['cback'], .07); o['c-ndeep'] = sh(d['cwall'], .2)
    o['desk-top'] = d['desk']; o['desk-edge'] = sh(d['desk'], .28); o['desk-front'] = sh(d['desk'], .1)
    o['desk-side'] = sh(d['desk'], .22); o['grain'] = sh(d['desk'], .4)
    o['c-dframe'] = d['dframe']; o['alu1'] = d['alu1']; o['alu2'] = d['alu2']
    o['c-bfloor'] = sh(d['cfloor'], .08); o['c-bceil'] = sh(d['cceil'], .06); o['c-ret'] = sh(d['cwall'], .28)
    o['glass'] = d['glass']; o['frost'] = d['frost']; o['reader'] = d['reader']; o['L'] = d['L']
    for k in 'x1 x2 x3 x4 x5 x6 sg'.split(): o[k] = d[k]
    return o

def night(o, no):
    L = o['L']; n = dict(o)
    n['w'] = mix(o['w'], '#0c0c0d', .93); n['t'] = mix('#efede9', o['acc'], .05)
    n['m'] = mix(n['t'], n['w'], .45); n['l'] = mix(n['t'], n['w'], .84)
    acc = o['acc']
    n['acc'] = mix(acc, '#ffffff', .2) if lum(acc) > .12 else mix('#efebe4', acc, .1)
    n['on'] = '#16130f' if lum(n['acc']) > .55 else '#ffffff'
    for k in ['wall', 'rail']: n[k] = mix(o[k], '#060504', .74)
    for k in ['x1', 'x2', 'x3', 'x4', 'x5', 'x6', 'alu1', 'alu2', 'reader']: n[k] = mix(o[k], '#060504', .6)
    n['c-dframe'] = mix(o['c-dframe'], '#000000', .55)
    for k in ['c-back', 'c-side', 'c-floor', 'c-ceil', 'c-bback', 'c-bfloor', 'c-bceil']:
        n[k] = sh(mul(o[k], L), .1)
    for k in ['desk-top', 'desk-edge', 'desk-front', 'desk-side', 'grain']:
        n[k] = sh(mul(o[k], L), .32)
    n['c-ndeep'] = sh(mul(o['c-ndeep'], L), .5); n['c-ret'] = sh(mul(o['c-ret'], L), .35)
    n['ds'] = '#f1eee9'; n['glass'] = sh(L, .55); n['frost'] = sh(o['wall'], .78)
    n.update(no)
    return n

# ---------- zemin perspektif çizgileri ----------
VPx, VPy, H0 = 296, 139.5, 112.5
Z0 = 300.0
def yx(x0, y): return VPx + (x0 - VPx) * (y - VPy) / H0
def ym(inv): return VPy + H0 / inv
def floor_lines(kind, sz):
    if kind == 'none': return ['', '']
    F, C = [], []
    rng = random.Random(7)
    xs = [VPx + j * sz + (sz / 2 if kind == 'planks' else 0) for j in range(-40, 41)]
    fx = [x for x in xs if -500 < x < 1100]
    for x0 in fx: F.append(f'M{x0:.1f} 252L{yx(x0, 560):.1f} 560')
    cx = [x for x in xs if 206 < x < 386]
    for x0 in cx: C.append(f'M{x0:.1f} 252L{yx(x0, 182):.1f} 182')
    if kind == 'tiles':
        k = 1
        while True:
            inv = 1 - k * sz / Z0
            if inv < .3: break
            F.append(f'M-600 {ym(inv):.1f}H1200'); k += 1
        k = 1
        while True:
            inv = 1 + k * sz / Z0
            if inv > 2.64: break
            y = ym(inv); C.append(f'M{yx(206, y):.1f} {y:.1f}H{yx(386, y):.1f}'); k += 1
    else:
        L = 110
        allx = sorted(set(fx) | set(cx))
        for a, b in zip(allx, allx[1:]):
            off = rng.uniform(0, L)
            for j in range(-3, 6):
                d = off + j * L
                inv = 1 + d / Z0
                if inv <= .3: continue
                y = ym(inv)
                if y > 252 and y < 560: F.append(f'M{yx(a, y):.1f} {y:.1f}L{yx(b, y):.1f} {y:.1f}')
                elif 182 < y < 252 and 206 <= a and b <= 386: C.append(f'M{yx(a, y):.1f} {y:.1f}L{yx(b, y):.1f} {y:.1f}')
    return [''.join(F), ''.join(C)]

# ---------- desen karoları ----------
R = random.Random(11)
def shade_attr():
    c = R.choice(['#000', '#fff', '#000'])
    return f'fill="{c}" fill-opacity="{R.uniform(.02, .2):.2f}"'
br = ['<rect width="100" height="32" fill="#ddd5c8" fill-opacity=".6"/>']
for r in range(4):
    off = 0 if r % 2 == 0 else 12.5
    for k in range(-1, 5):
        x = off + k * 25
        br.append(f'<rect x="{x+.6:.1f}" y="{r*8+.6:.1f}" width="23.8" height="6.8" fill="var(--wall)"/><rect x="{x+.6:.1f}" y="{r*8+.6:.1f}" width="23.8" height="6.8" {shade_attr()}/><rect x="{x+.6:.1f}" y="{r*8+6.8:.1f}" width="23.8" height=".6" fill="#000" fill-opacity=".18"/>')
BRICK = ''.join(br)

rb = ['<rect width="150" height="96" fill="#fff" fill-opacity=".42"/>']
y = 0
while y < 96:
    hh = R.choice([18, 21, 24, 27])
    if 96 - y - hh < 15: hh = 96 - y
    x = 0
    while x < 150:
        ww = R.randint(22, 42)
        if 150 - x - ww < 16: ww = 150 - x
        g = 1.4
        pts = []
        for (px, py) in [(x+g, y+g), (x+ww/2, y+g), (x+ww-g, y+g), (x+ww-g, y+hh/2), (x+ww-g, y+hh-g), (x+ww/2, y+hh-g), (x+g, y+hh-g), (x+g, y+hh/2)]:
            pts.append(f'{px+R.uniform(-1.3,1.3):.1f},{py+R.uniform(-1.3,1.3):.1f}')
        p = ' '.join(pts)
        rb.append(f'<polygon points="{p}" fill="var(--wall)" stroke="#000" stroke-opacity=".22" stroke-width=".6"/><polygon points="{p}" {shade_attr()}/>')
        x += ww
    y += hh
RUBBLE = ''.join(rb)

r0 = 11; hw = math.sqrt(3) * r0; TW = 3 * r0
def hexp(cx, cy, r):
    return ' '.join(f'{cx + r*math.cos(math.pi/3*k):.2f},{cy + r*math.sin(math.pi/3*k):.2f}' for k in range(6))
hx = [f'<rect width="{TW}" height="{hw:.2f}" fill="#000" fill-opacity=".6"/>']
for (cx, cy, c) in [(0, 0, 'x3'), (TW, 0, 'x3'), (0, hw, 'x3'), (TW, hw, 'x3'), (1.5*r0, hw/2, 'x2')]:
    hx.append(f'<polygon points="{hexp(cx, cy, r0-.7)}" fill="var(--{c})"/>')
HEX = ''.join(hx)
HEXW, HEXH = TW, round(hw, 2)

# ---------- CSS ----------
reg = ''.join(f'@property --{k}{{syntax:"<color>";inherits:true;initial-value:#000}}\n' for k in K)
trans = ', '.join(f'--{k} 1.6s cubic-bezier(.65,0,.35,1)' for k in K)
css = '\n/* ===== on tasarım dili: gündüz / gece ===== */\n' + reg
FL = {}
for (cid, name, desc, mat, els, ff, rad, day, no, fl) in P:
    dd = derive(day); nn = night(dd, no)
    css += f'.win.{cid}{{' + ';'.join(f'--{k}:{dd[k]}' for k in K) + f';--ff:{ff};--rad:{rad}}}\n'
    css += f'.win.{cid}.dark{{' + ';'.join(f'--{k}:{nn[k]}' for k in K) + '}\n'
    FL[cid] = floor_lines(*fl)
css += '''
.win.gx{transition:''' + trans + ''';border:0;border-radius:12px;box-shadow:0 22px 50px rgba(20,18,15,.22)}
.win.gx.dark{box-shadow:0 22px 50px rgba(0,0,0,.5)}
.win.gx .scene *{transition:none}
.win.gx .tb{letter-spacing:.16em;font-family:var(--ff)}
.win.gx .srow{font-family:var(--ff)}
.win.gx .stage{position:relative;border-color:color-mix(in srgb,var(--t) 8%,transparent)}
.win.gx .stage::before{content:"";position:absolute;inset:0;z-index:1;pointer-events:none;background:radial-gradient(ellipse at 58% 46%,transparent 42%,rgba(20,15,8,.16) 100%)}
.win.gx.dark .stage::before{background:radial-gradient(ellipse at 60% 46%,transparent 32%,rgba(0,0,0,.58) 100%)}
.win.gx .stage::after{content:"";position:absolute;inset:0;z-index:2;pointer-events:none;opacity:.05;mix-blend-mode:overlay;transition:opacity 1.6s;background:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='180' height='180'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")}
.win.gx.dark .stage::after{opacity:.15}
.win.gx.dark .srow .dot{box-shadow:0 0 12px 2px currentColor}
.win.gx .bt button{white-space:nowrap;border-radius:var(--rad);font-family:var(--ff)}
.win.gx .bo{background:var(--acc);color:var(--on);box-shadow:0 8px 22px color-mix(in srgb,var(--acc) 30%,transparent)}
.win.gx .bo:hover:not(:disabled){filter:brightness(1.08)}
.win.gx .bc{background:transparent;color:var(--t);border:1.5px solid color-mix(in srgb,var(--t) 70%,transparent)}
.win.gx .bc:hover:not(:disabled){background:color-mix(in srgb,var(--t) 6%,transparent)}
.win.gx .bc.send:disabled{background:var(--t);color:var(--w)}.win.gx .bc.done:disabled{background:#2f9e6a;border-color:#2f9e6a;color:#fff}
.win.gx .toast{color:color-mix(in srgb,var(--acc) 80%,var(--t))}
.gtog{display:inline-flex;align-items:center;gap:10px;margin-top:22px;padding:10px 18px;border-radius:999px;border:1px solid var(--line);background:#fff;color:var(--ink);font:500 15px "Segoe UI Variable","Segoe UI",Inter,sans-serif;cursor:pointer}
.gtog:hover{background:#f6f7f8}
'''
rep('</style>', css + '</style>')

# ---------- gövde ----------
a = s.index('  <h1>'); b = s.index('</div></main>')
body = f'''  <h1>{cfg['H1']}</h1>
  <p class="lead">{cfg['LEAD']}</p>
  <button class="gtog" type="button" id="allToggle">☾  Hepsini geceye al</button>
'''
for n, (cid, name, desc, mat, els, ff, rad, day, no, fl) in enumerate(P, 1):
    body += f'''
  <section class="size">
    <div class="side">
      <h2>{n} · {name}</h2>
      <p>{desc}</p>
      <dl><dt>Malzeme</dt><dd>{mat}</dd><dt>Elemanlar</dt><dd>{els}</dd></dl>
    </div>
    <div><div class="fit" data-w="760" data-h="600"><div class="frame"><div class="win b gx {cid}"></div></div></div><div class="scale"></div></div>
  </section>
'''
s = s[:a] + body + '\n' + s[b:]
rep('<title>Kapı kontrolü B revizyon</title>', f"<title>{cfg['BASLIK']}</title>")

js = io.open(os.path.join(HERE, 'cerceve.js'), encoding='utf-8').read()
parts = ''.join(io.open(os.path.join(HERE, f), encoding='utf-8').read() + '\n' for f in cfg['JS'])
js = js.replace('/*__TASARIMLAR__*/', parts)
import base64
logo = cfg.get('LOGO')
js = js.replace('__LOGO__', ('data:image/png;base64,' + base64.b64encode(open(os.path.join(HERE, logo), 'rb').read()).decode()) if logo else '')
js = (js.replace('__FL__', json.dumps(FL)).replace('__BRICK__', BRICK).replace('__RUBBLE__', RUBBLE)
        .replace('__HEX__', HEX).replace('__HEXW__', str(HEXW)).replace('__HEXH__', str(HEXH)))
t0 = s.index("/* tema: düğme üç pencereyi birden değiştirir */")
t1 = s.index("/* gerçek piksel boyutunu koruyup sayfaya sığdır */")
s = s[:t0] + js + '\n' + s[t1:]
idfix = '''
/* her pencerenin SVG kimliklerini ayır */
wins.forEach((w,i)=>{const sc=w.querySelector('.scene');[...sc.querySelectorAll('[id]')].forEach(el=>{const o=el.id,n=o+'_w'+i;el.id=n;
  sc.querySelectorAll('*').forEach(x=>{for(const at of ['fill','stroke','clip-path','filter','mask','href']){const v=x.getAttribute(at);if(v&&(v==='url(#'+o+')'||v==='#'+o))x.setAttribute(at,v.replace('#'+o,'#'+n))}})})});'''
a = "const wins=[...document.querySelectorAll('.win')],doors=wins.map(makeDoor);"
rep(a, a + idfix)
io.open(dst, 'w', encoding='utf-8').write(s)
print('ok', len(s))
