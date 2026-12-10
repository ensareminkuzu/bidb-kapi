import io, sys, json, math, random
src, dst = sys.argv[1], sys.argv[2]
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

P = [
 ('d1', 'İskandinav huş', 'Beyaz yıkanmış huş kontrplak paneller, açık meşe parke, siyah ince detaylar. Sakin, aydınlık, sade bir kuzey ofisi.',
  'Huş panel duvar · açık meşe dar parke · beyaz toz boya',
  'Çerçevesiz cam, üstte ve altta siyah ince profil, uzun siyah boru kol · tabela: cama yapıştırılmış siyah folyo harfler ve güvenlik noktaları · beyaz yuvarlak okuyucu, beyaz yuvarlak kablo kanalı · huş kontrplak masa (katmanlı kenar) · meşe kaplama oda kapısı',
  '"Segoe UI Variable","Segoe UI",sans-serif', '4px',
  dict(wall='#e8e2d6', cwall='#f2f0eb', cback='#f7f5f0', cfloor='#d6bf98', cceil='#fafaf7', desk='#e4d3b0', dframe='#2a2a2a', alu1='#eeede9', alu2='#cfcdc8', reader='#f5f4f1', acc='#222222', w='#f6f4f0', t='#1d1c1a', L='#fff0d6', glass='#dfe9ec', frost='#f3f5f4', ds='#1c1c1c', sg='#1b1b1b', x1='#f3f2ee', x2='#1d1d1d', x3='#d6bc93', x4='#e6d5b2', x5='#b8986a', x6='#c8c3bb'),
  {}, ('planks', 9)),
 ('d2', 'Endüstriyel loft', 'Eski bir fabrikadan dönüştürülmüş ofis. Çıplak tuğla, cilalı beton, siyah çelik ve galvaniz boru.',
  'Kırmızı tuğla duvar · cilalı beton zemin (derzli) · siyah çelik',
  'Siyah çelik ızgaralı (atölye camı tipi) cam kapı · tabela: çelik plaka üzerinde beyaz şablon harfler · çelik C profil mekanizma, cıvatalı · açıkta galvaniz boru ve kelepçeler · vidalı metal kutulu tuş takımlı okuyucu · eski ahşap tablalı, çelik ayaklı masa · perçinli çelik oda kapısı',
  'Bahnschrift,"DIN Alternate","Arial Narrow",sans-serif', '0px',
  dict(wall='#8f4b33', cwall='#d3ccc1', cback='#e6e1d8', cfloor='#a19e98', cceil='#dad5cc', desk='#6e4c34', dframe='#1f1e1d', alu1='#b8bbbe', alu2='#7d8186', reader='#262524', acc='#c8551f', w='#efece7', t='#1c1b19', L='#ffd8a0', glass='#d6e1e3', frost='#d0d6d6', ds='#1d1c1b', sg='#efeae0', x1='#252321', x2='#3b3836', x3='#d0d3d5', x4='#6e4c34', x5='#4a3222', x6='#8a8f94'),
  {'sg': '#efeae0'}, ('tiles', 120)),
 ('d3', 'Japandi', 'Japon sadeliği ile İskandinav sıcaklığının buluşması. Kireç sıva, hinoki ahşap, pirinç kâğıdı.',
  'Kireç sıva duvar · füme meşe geniş parke · hinoki ahşap',
  'İnce koyu ahşap çerçeveli cam kapı · tabela: kumiko ızgaralı pirinç kâğıdı bant üstünde mürekkep yazı · ahşap kaplı mekanizma · kablo ahşap pervaz içinde · ahşap yüzlü okuyucu · çıtalı ön yüzlü hinoki masa · dikey çıtalı oda kapısı',
  '"Yu Gothic UI","Segoe UI",sans-serif', '2px',
  dict(wall='#e5dbc9', cwall='#ebe4d6', cback='#f1ebdf', cfloor='#6f5b46', cceil='#f2ede3', desk='#dcc6a2', dframe='#3a3129', alu1='#cdb38d', alu2='#a88f6b', reader='#c9ae86', acc='#3c4636', w='#f3eee5', t='#27231e', L='#ffe2b2', glass='#e4e8e2', frost='#f6f1e6', ds='#2a241e', sg='#2a241e', x1='#caae86', x2='#5e4a36', x3='#b99d74', x4='#e0caa4', x5='#f5f0e5', x6='#3a3129'),
  {'x5': '#e9dcc2', 'sg': '#2a241e'}, ('planks', 15)),
 ('d4', 'Mermer ve pirinç', 'Otel lobisi lüksü. Calacatta mermer duvar, koyu mermer zemin, fırçalanmış pirinç ve ceviz.',
  'Beyaz Calacatta mermer · koyu damarlı mermer zemin · fırçalanmış pirinç',
  'Çerçevesiz cam, köşelerde pirinç bağlantı parçaları, uzun pirinç çekme kolu · tabela: kazınmış yazılı pirinç plaka · fırçalanmış pirinç mekanizma ve ince pirinç kanal · siyah cam yüzlü, pirinç çerçeveli okuyucu · siyah Nero Marquina mermer masa · ceviz kaplama, pirinç kenarlı oda kapısı',
  'Georgia,"Times New Roman",serif', '999px',
  dict(wall='#f1eee9', cwall='#ebe6de', cback='#f3efe8', cfloor='#3a3735', cceil='#f4f1ec', desk='#1e1d1d', dframe='#2a2622', alu1='#d6bb83', alu2='#9f834c', reader='#141414', acc='#8f7040', w='#f7f4ef', t='#1f1b16', L='#ffe0ae', glass='#e2eaea', frost='#f2efe9', ds='#1e1b17', sg='#2a2016', x1='#d9be86', x2='#a2864f', x3='#5b3b27', x4='#1e1d1d', x5='#e9e5df', x6='#121212'),
  {'x1': '#b0955f', 'x2': '#7a6236', 'sg': '#1a140c'}, ('tiles', 60)),
 ('d5', 'Kamu ve klinik', 'Hastane ya da kamu binası koridoru. Hijyenik, dayanıklı, yön bulması kolay.',
  'Boyalı duvar ve PVC çarpma bandı · benekli vinil zemin · eloksal alüminyum',
  'Tam alüminyum çerçeveli cam kapı, paslanmaz tekme sacı, D tipi kol · tabela: mavi akrilik yönlendirme levhası · üstünde hareket sensörlü alüminyum mekanizma · beyaz PVC kablo kanalı · tuş takımlı gri okuyucu · beyaz kompakt laminat masa · gözetleme camlı ve tekme saclı laminat oda kapısı',
  '"Segoe UI",Arial,sans-serif', '6px',
  dict(wall='#e8ecef', cwall='#eef1f3', cback='#f5f7f8', cfloor='#c7cdd1', cceil='#f7f8f9', desk='#f3f3f1', dframe='#5c646c', alu1='#d6dade', alu2='#a8afb6', reader='#d9dde0', acc='#0b68ad', w='#f7f9fa', t='#17202a', L='#f2f6ff', glass='#dce9ef', frost='#eef3f6', ds='#1a2530', sg='#ffffff', x1='#d4d8dc', x2='#0b5a96', x3='#c5d3dd', x4='#b7bfc5', x5='#9db6c3', x6='#f2f3f1'),
  {'x2': '#0d4f84', 'sg': '#ffffff'}, ('tiles', 100)),
 ('d6', 'Korten ve bazalt', 'Çağdaş bir müze girişi. Paslanmış korten çelik paneller, koyu bazalt, bronz.',
  'Korten çelik panel duvar · bazalt taş zemin · koyu bronz eloksal',
  'İnce bronz çerçeveli cam kapı, boydan bronz çekme kolu · tabela: camdan aralıklı, gölge düşüren kesme metal harfler · bronz mekanizma ve kare kanal · paslanmaz çelik gömme okuyucu · meşe tablalı siyah çelik masa · yatay derzli bronz oda kapısı',
  'Bahnschrift,"Segoe UI",sans-serif', '0px',
  dict(wall='#8a4824', cwall='#d5cfc5', cback='#e1dcd2', cfloor='#4b4a48', cceil='#dbd6cc', desk='#7b5d3f', dframe='#2a2420', alu1='#5d4c3b', alu2='#433830', reader='#bfc3c6', acc='#a4461e', w='#f1eee9', t='#1e1a17', L='#ffd5a0', glass='#d8e1e1', frost='#e4e6e4', ds='#1f1b18', sg='#2b2520', x1='#5d4c3b', x2='#3e332a', x3='#c6cacc', x4='#7b5d3f', x5='#2b2724', x6='#6e3519'),
  {}, ('tiles', 60)),
 ('d7', 'Teknoloji ofisi', 'Bir yazılım şirketinin katı. Altıgen keçe akustik paneller, halı karo, mat siyah ve turkuaz ışık.',
  'Altıgen keçe akustik duvar · halı karo zemin · mat siyah',
  'Çerçevesiz cam, buzlu geçişli güvenlik bandı · tabela: camdan aralıklı, gece arkadan aydınlanan akrilik panel · altında LED çizgili mat siyah mekanizma · siyah cam dokunmatik okuyucu, ışıklı halka · beyaz solid yüzey masa, altında LED · ışık çizgili grafit oda kapısı',
  '"Segoe UI Variable Display","Segoe UI",sans-serif', '10px',
  dict(wall='#3a3e44', cwall='#e9ebee', cback='#f2f3f5', cfloor='#5d6167', cceil='#f4f5f6', desk='#f5f5f3', dframe='#111214', alu1='#1c1d20', alu2='#0f1012', reader='#0d0e10', acc='#0a9396', w='#f5f6f7', t='#121417', L='#eaf1ff', glass='#d9e4ea', frost='#ffffff', ds='#15171a', sg='#15171a', x1='#1c1d20', x2='#4b5058', x3='#343840', x4='#2c2f34', x5='#fbfbfa', x6='#0ab3b6'),
  {'x5': '#f4f6f8', 'x6': '#2fd4d6', 'x1': '#141517'}, ('tiles', 50)),
 ('d8', 'Akdeniz taş evi', 'Restore edilmiş eski bir taş bina. Moloz kireç taşı, el yapımı terrakota, ahşap kiriş ve bakır.',
  'Moloz kireç taşı duvar · terrakota karo zemin · ahşap kiriş, dövme demir, bakır',
  'İnce dövme demir çerçeveli cam kapı · tabela: el boyaması seramik çini levha · ahşap kiriş mekanizma, demir cıvatalı · bakır boru ve demir kelepçeler · eskitme pirinç okuyucu · masif kaba ahşap masa · demir menteşeli tahta oda kapısı',
  '"Palatino Linotype","Book Antiqua",Georgia,serif', '3px',
  dict(wall='#d6c3a1', cwall='#efe6d5', cback='#f4ecdf', cfloor='#b5633e', cceil='#f1e9d9', desk='#7a593a', dframe='#2b2723', alu1='#6b4b2e', alu2='#4c3420', reader='#ad8a55', acc='#2c5a87', w='#f6f1e7', t='#231e18', L='#ffd498', glass='#dce6e4', frost='#eef0ec', ds='#26211b', sg='#1f4f86', x1='#6b4b2e', x2='#b8723a', x3='#7a593a', x4='#34302b', x5='#f6f2e8', x6='#2c5a87'),
  {'x5': '#cfc6b4', 'x6': '#2c5a87', 'sg': '#1f4f86'}, ('tiles', 28)),
 ('d9', 'Klasik kütüphane', 'Köklü bir üniversite binası. Koyu yeşil sıva, ceviz lambri, balıksırtı parke ve pirinç.',
  'Koyu yeşil sıva ve ceviz lambri · balıksırtı meşe parke · ceviz ve pirinç',
  'Pirinç çerçeveli cam kapı · tabela: cama varak altın harfler, altında ince süs çizgisi · pirinç kakmalı ceviz mekanizma · ceviz pervaz içinde kablo · pirinç çerçeveli okuyucu · yeşil deri kaplı ceviz masa · tablalı meşe oda kapısı',
  'Garamond,"EB Garamond","Times New Roman",serif', '2px',
  dict(wall='#2e4a3b', cwall='#e7dfcd', cback='#eee7d7', cfloor='#8b5f3b', cceil='#f1ebde', desk='#5a3a24', dframe='#2a1d14', alu1='#5a3a24', alu2='#3f281a', reader='#b39858', acc='#2e4a3b', w='#f5f1e8', t='#1f1a14', L='#ffd89e', glass='#dde5e0', frost='#f0ece2', ds='#231d16', sg='#c8a14a', x1='#5a3a24', x2='#c4a358', x3='#a57a4c', x4='#2e5a3e', x5='#3e2819', x6='#6b4630'),
  {'sg': '#e0bb62'}, ('none', 0)),
 ('d10', 'Biyofilik', 'Doğayla iç içe, sürdürülebilir bir ofis. Mantar duvar, canlı yosun panel, bambu.',
  'Mantar kaplama duvar ve yosun panel · bambu parke · açık ahşap',
  'Açık ahşap çerçeveli cam kapı · tabela: lazerle kazınmış ahşap levha · bambu kaplı mekanizma · ahşap kablo kanalı · bambu yüzlü okuyucu · bambu masa · dişbudak kaplama oda kapısı',
  '"Segoe UI","Trebuchet MS",sans-serif', '999px',
  dict(wall='#b3895d', cwall='#efebe2', cback='#f5f2ea', cfloor='#caa977', cceil='#f4f1ea', desk='#d8b886', dframe='#3b3024', alu1='#cdab78', alu2='#a3824f', reader='#d3b17e', acc='#3d6a38', w='#f4f2ec', t='#1e2119', L='#ffe5ba', glass='#dde8e0', frost='#f0f1ea', ds='#22251d', sg='#3a2a1a', x1='#cdab78', x2='#6f9a45', x3='#2f5226', x4='#8a6a3e', x5='#e4ca9c', x6='#a3824f'),
  {'x5': '#b89c70'}, ('planks', 10)),
]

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
body = '''  <h1>Kapı kontrolü · on tasarım dili</h1>
  <p class="lead">Gündüz ve gece konseptinde on gerçek mekân. Her birinde cam kapı, tabela, mekanizma, kablo kanalı, kart okuyucu, masa, oda kapısı, koridor ve acil çıkış tabelası <b>aynı yerde ve aynı işlevde</b>; yalnızca biçimleri, malzemeleri ve dokuları değişiyor. <b>Açık tema gündüzdür</b> (soldaki pencereden güneş), <b>koyu tema gecedir</b> (lambalar). Pencere başlığındaki ay/güneş düğmesiyle ya da aşağıdaki düğmeyle geçin.</p>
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
rep('<title>Kapı kontrolü B revizyon</title>', '<title>Kapı kontrolü · on tasarım dili</title>')

js = io.open(sys.argv[3], encoding='utf-8').read()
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
