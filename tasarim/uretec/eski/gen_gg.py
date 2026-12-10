import io,sys,json
src,dst=sys.argv[1],sys.argv[2]
s=io.open(src,encoding='utf-8').read()
def rep(a,b):
    global s
    assert s.count(a)==1,(s.count(a),a[:90])
    s=s.replace(a,b)
K="w t m l wall ds rail acc on c-back c-side c-floor c-ceil c-bback c-ndeep desk-top desk-edge desk-front desk-side grain c-dframe alu1 alu2 c-bfloor c-bceil c-ret glass frost reader L".split()
# gündüz / gece paletleri (her satır K sırasında)
P={
'e1':("f7f4ef 1f1c18 776f64 e6dfd4 e9e0d2 2a2622 6b6359 8a6a43 ffffff f6f1e8 e7dccb d9ccb8 faf7f2 c9bba5 a8987f d8b98f b08a5e ba966a c9a67a 8f6a42 8a8f95 d9dcdf a7adb3 cfc1ab efe8dd f4eee4 d4e6ee ffffff 2a2622 fff3dc",
      "141210 efe8de 958b7e 2a2622 2b2620 f2ece2 3a352e c9a26b 141210 e9d2ad d6b98e a88a62 ecd7b4 8a7356 5f4f3b a07a52 6e5236 7c5c3c 8e6a46 4a3520 3e3b37 6d6a66 45423e 8f7552 dcc39d e9d2ad 9fb3bd 141210 0b0a09 ffcf8a"),
'e2':("f2f2f1 1b1d20 6c7075 dfe0e2 c9c8c4 1d2024 55595f 2f3338 ffffff eeedea d9d8d4 b4b2ad f5f5f3 9d9b96 7f7d78 7a5a40 54392a 5f4331 6d4d38 3c281c 5b6067 d3d6da 9ea4ab a8a6a1 e4e3e0 ecebe8 d0e2ea ffffff 1d2024 f4f7fa",
      "111213 ebecee 8d9196 25272a 26272a eceef0 33363a e8e9eb 111213 dcd6cb c3bcb0 8f8a82 e2ddd4 6e6a63 4c4944 5c4331 3a2a1e 432f22 4f392a 271a12 393c40 5f646a 3b3f44 7d7871 d3cdc2 dcd6cb 9eb0b9 111213 09090a ffe2b8"),
'e3':("ffffff 15181d 6b7280 e5e7eb f2f3f4 1f2430 4b5563 2563eb ffffff f8f9fa e9ecef cfd3d8 fbfcfc bcc3cb 9aa3ad e3d2b8 c2a982 cdb591 d8c4a3 a88d64 7f8891 e0e4e8 aab2ba c5cad0 eceef1 f7f8f9 d6e8f2 ffffff 1f2430 f3f8ff",
      "0f1115 e9ecf1 8b929c 22262d 23262b eef1f5 323741 6d9bf2 0f1115 e4e8ee c9d0d9 8b939e eef1f5 6d7580 4b525b a8977c 77684f 84745a 968568 4f4433 383d45 616872 3d434b 7c8590 d7dde4 e4e8ee a3b8c6 0f1115 0a0b0d e9f1ff"),
'e4':("faf8f5 1e1b18 73695f e7e1d8 b88a5c 241f1b 4a4038 6b4a2b ffffff f4f0ea e6ded2 7a7d81 faf8f4 c8bba8 a69680 d6b48a a98157 b48c61 c49d70 7f5a35 3f3a35 d6d8da a2a7ac 707377 ece6dc f2ede6 d3e4ea ffffff 241f1b fff1d6",
      "13110f f0e9e1 978c80 2b2621 4a3424 f3ede5 2e2620 d4a068 13110f ead6b6 d3ba93 4a4c50 eedcbd 8f7a5c 64543e 9e7a50 6b4f31 78593a 8a6844 47321c 2d2925 5c5955 3a3734 424448 dcc7a4 ead6b6 9caeb6 13110f 0a0908 ffc987"),
'e5':("f5f4f2 17181a 6a6c70 e2e1de 4a4d52 17181a 2f3236 b8562f ffffff efeae2 e0d9cd d8d3cb f7f5f1 bdb3a3 9c917f c9b08c a28860 ad936b bba17a 7e6747 3b3f44 d9dcdf a5abb1 cdc7be e9e4db efeae2 d2e3ea ffffff 0e0f10 fff6e6",
      "0e0f11 eceae6 8e8c88 24252a 1f2124 f1efea 26282c e07a52 0e0f11 e6d7bc cdbb9b 9a917f eadcc2 7e735f 564e40 948062 655641 70604a 827056 3f3426 2c2f33 55595e 35383c 877f6f d9cab0 e6d7bc 9aacb5 0e0f11 08090a ffd39a"),
}
D=[('e1','traverten','Traverten ve meşe','Bej traverten kaplı duvar, açık renk taş zemin, meşe masa ve bronz vurgu. Klasik ve sıcak bir kamu binası girişi.','Gündüz: pencereden giren sabah güneşi duvarda pencere izi bırakır.<br>Gece: sıcak beyaz (3000 K) lambalar, mekanizma altından duvara vuran ışık.'),
   ('e2','beton','Brüt beton','Kalıp izli ve bağlantı delikli brüt beton duvar, cilalı beton zemin, ceviz masa. Çağdaş mimari bir fakülte binası gibi.','Gündüz: yumuşak, nötr gün ışığı; beton dokusu belirginleşir.<br>Gece: sıcak spot ışıkları, betonun soğukluğuyla zıtlık.'),
   ('e3','boya','Kurumsal beyaz','Beyaz boyalı duvar, gri terrazzo zemin, açık meşe masa ve mavi vurgu. Modern bir ofis katı.','Gündüz: bol ve parlak gün ışığı.<br>Gece: ofislerdeki nötr beyaz (4000 K) LED aydınlatma.'),
   ('e4','ahsap','Ahşap panel','Giriş duvarı dikey meşe çıtalarla kaplı, zemin koyu arduvaz taşı, koridor kırık beyaz. Sıcak ve davetkâr bir giriş.','Gündüz: ahşabın damarlarını öne çıkaran güneş ışığı.<br>Gece: ahşabı altın tonuna çeviren sıcak lambalar.'),
   ('e5','tas','Antrasit taş','Antrasit doğal taş bloklarla kaplı duvar, açık terrazzo zemin, kireç taşı koridor, kiremit rengi vurgu. Güçlü ve kalıcı bir kurum girişi.','Gündüz: koyu taşın üstünde belirgin güneş lekesi.<br>Gece: koyu taşın içinden parlayan, sıcak ışıklı koridor.')]
reg=''.join(f'@property --{k}{{syntax:"<color>";inherits:true;initial-value:#000}}\n' for k in K)
trans=', '.join(f'--{k} 1.6s cubic-bezier(.65,0,.35,1)' for k in K)
css='\n/* ===== gündüz / gece: beş bina ===== */\n'+reg
for k,(dy,nt) in P.items():
    for cls,v in ((f'.win.{k}',dy),(f'.win.{k}.dark',nt)):
        vals=v.split(); assert len(vals)==len(K),(k,len(vals))
        css+=cls+'{'+';'.join(f'--{a}:#{b}' for a,b in zip(K,vals))+'}\n'
css+='''
.win.gx{transition:'''+trans+''';border:0;border-radius:12px;box-shadow:0 22px 50px rgba(20,18,15,.22)}
.win.gx.dark{box-shadow:0 22px 50px rgba(0,0,0,.5)}
.win.gx .scene *{transition:none}
.win.gx .tb{letter-spacing:.16em}
.win.gx .stage{position:relative;border-color:color-mix(in srgb,var(--t) 8%,transparent)}
.win.gx .stage::before{content:"";position:absolute;inset:0;z-index:1;pointer-events:none;background:radial-gradient(ellipse at 58% 46%,transparent 42%,rgba(20,15,8,.16) 100%);transition:opacity 1.6s}
.win.gx.dark .stage::before{background:radial-gradient(ellipse at 60% 46%,transparent 32%,rgba(0,0,0,.58) 100%)}
.win.gx .stage::after{content:"";position:absolute;inset:0;z-index:2;pointer-events:none;opacity:.05;mix-blend-mode:overlay;transition:opacity 1.6s;background:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='180' height='180'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")}
.win.gx.dark .stage::after{opacity:.16}
.win.gx .srow .dot{transition:background .3s}
.win.gx.dark .srow .dot{box-shadow:0 0 12px 2px currentColor}
.win.gx .bt button{white-space:nowrap}
.win.gx .bo{background:var(--acc);color:var(--on);box-shadow:0 8px 22px color-mix(in srgb,var(--acc) 30%,transparent)}
.win.gx .bo:hover:not(:disabled){filter:brightness(1.08)}
.win.gx .bc{background:transparent;color:var(--t);border:1.5px solid color-mix(in srgb,var(--t) 70%,transparent)}
.win.gx .bc:hover:not(:disabled){background:color-mix(in srgb,var(--t) 6%,transparent)}
.win.gx .bc.send:disabled{background:var(--t);color:var(--w)}.win.gx .bc.done:disabled{background:#2f9e6a;border-color:#2f9e6a;color:#fff}
.win.gx .toast{color:color-mix(in srgb,var(--acc) 85%,var(--t))}
.gtog{display:inline-flex;align-items:center;gap:10px;margin-top:22px;padding:10px 18px;border-radius:999px;border:1px solid var(--line);background:#fff;color:var(--ink);font:500 15px "Segoe UI Variable","Segoe UI",Inter,sans-serif;cursor:pointer}
.gtog:hover{background:#f6f7f8}
'''
rep('</style>',css+'</style>')
a=s.index('  <h1>'); b=s.index('</div></main>')
body='''  <h1>Kapı kontrolü · gündüz ve gece</h1>
  <p class="lead">Beş gerçek bina konsepti; her biri iki modlu. <b>Açık tema gündüzdür</b>: ışık lambadan değil, sahnenin solundaki pencereden giren güneşten gelir. <b>Koyu tema gecedir</b>: lambalar yanar, koridor ışığı kapıdan taşar. Her pencerenin başlığındaki ay/güneş düğmesiyle ya da aşağıdaki düğmeyle geçin; renkler, ışık ve gölgeler 1,6 saniyede yumuşakça değişir. Sahne detaylarının hepsi aynı; yalnızca malzeme, doku, ışık ve arayüz farklı.</p>
  <button class="gtog" type="button" id="allToggle">☾  Hepsini geceye al</button>
'''
for i,(c,tex,t,d,light) in enumerate(D,1):
    body+=f'''
  <section class="size">
    <div class="side">
      <h2>{i} · {t}</h2>
      <p>{d}</p>
      <dl><dt>Işık</dt><dd>{light}</dd></dl>
    </div>
    <div><div class="fit" data-w="760" data-h="600"><div class="frame"><div class="win b gx {c}" data-tex="{tex}"></div></div></div><div class="scale"></div></div>
  </section>
'''
s=s[:a]+body+'\n'+s[b:]
rep('<title>Kapı kontrolü B revizyon</title>','<title>Kapı kontrolü · gündüz ve gece</title>')
# tema: pencere başına
old_theme_start=s.index("/* tema: düğme üç pencereyi birden değiştirir */")
old_theme_end=s.index("/* gerçek piksel boyutunu koruyup sayfaya sığdır */")
# perspektif çizgileri (python'da hesaplanır)
VPx,VPy=296,139.5
def fl_front():
    d=[]
    for k in range(-16,26):
        x=206+k*22.5
        x2=VPx+(x-VPx)*((700-VPy)/(252-VPy))
        d.append(f'M{x:.1f} 252L{x2:.1f} 700')
    for m in (1.25,1.667,2.5,5):
        y=VPy+112.5*m
        d.append(f'M-600 {y:.1f}H1100')
    return ''.join(d)
def fl_cor():
    d=[]
    t=(252-182)/(252-VPy)
    for k in range(1,8):
        x=206+k*22.5; x2=x+(VPx-x)*t
        d.append(f'M{x:.1f} 252L{x2:.1f} 182')
    for k in range(1,7):
        sc=1/(1+.25*k); y=VPy+112.5*sc
        d.append(f'M{VPx-90*sc:.1f} {y:.1f}H{VPx+90*sc:.1f}')
    return ''.join(d)
FLF=fl_front(); FLC=fl_cor()
js=r'''
/* ===== gündüz / gece ışığı, dokular ve yumuşak geçiş (sahne geometrisine dokunmaz) ===== */
const NS='http://www.w3.org/2000/svg';
const ease=x=>{x=Math.max(0,Math.min(1,x));return x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2};
const FLF="__FLF__",FLC="__FLC__";
const noise=(id,f,seed)=>`<filter id="${id}" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="${f}" numOctaves="3" seed="${seed}"/><feColorMatrix type="matrix" values=".33 .33 .33 0 0 .33 .33 .33 0 0 .33 .33 .33 0 0 0 0 0 0 1"/></filter>`;
const WALL={
  traverten:i=>`<defs>${noise('nw'+i,'.004 .16',7)}<pattern id="pj${i}" width="120" height="60" patternUnits="userSpaceOnUse"><path d="M0 .3H120M.3 0V60" stroke="var(--t)" stroke-opacity=".09" stroke-width=".7" fill="none"/></pattern></defs>
    <rect x="-600" y="-400" width="1700" height="652" filter="url(#nw${i})" opacity=".42" style="mix-blend-mode:overlay"/><rect x="-600" y="-400" width="1700" height="652" fill="url(#pj${i})"/>`,
  beton:i=>`<defs>${noise('nw'+i,'.85',3)}${noise('nb'+i,'.018',11)}<pattern id="pj${i}" width="160" height="80" patternUnits="userSpaceOnUse"><path d="M0 .3H160M.3 0V80" stroke="#000" stroke-opacity=".09" stroke-width=".8" fill="none"/><g fill="#000" fill-opacity=".2"><circle cx="20" cy="20" r="1.6"/><circle cx="140" cy="20" r="1.6"/><circle cx="20" cy="60" r="1.6"/><circle cx="140" cy="60" r="1.6"/></g></pattern></defs>
    <rect x="-600" y="-400" width="1700" height="652" filter="url(#nw${i})" opacity=".35" style="mix-blend-mode:overlay"/><rect x="-600" y="-400" width="1700" height="652" filter="url(#nb${i})" opacity=".3" style="mix-blend-mode:overlay"/><rect x="-600" y="-400" width="1700" height="652" fill="url(#pj${i})"/>`,
  boya:i=>`<defs>${noise('nw'+i,'1.1',5)}</defs><rect x="-600" y="-400" width="1700" height="652" filter="url(#nw${i})" opacity=".1" style="mix-blend-mode:overlay"/>`,
  ahsap:i=>`<defs>${noise('nw'+i,'.9 .012',9)}<pattern id="pj${i}" width="9" height="40" patternUnits="userSpaceOnUse"><rect x="0" y="0" width="1.1" height="40" fill="#000" fill-opacity=".38"/><rect x="1.1" y="0" width=".7" height="40" fill="#fff" fill-opacity=".12"/></pattern></defs>
    <rect x="-600" y="-400" width="1700" height="652" filter="url(#nw${i})" opacity=".55" style="mix-blend-mode:overlay"/><rect x="-600" y="-400" width="1700" height="652" fill="url(#pj${i})"/>`,
  tas:i=>`<defs>${noise('nw'+i,'.55',4)}${noise('nb'+i,'.035',13)}<pattern id="pj${i}" width="96" height="40" patternUnits="userSpaceOnUse"><path d="M0 .4H96M0 20.4H96M.4 0V20M48.4 20V40" stroke="#000" stroke-opacity=".45" stroke-width=".9" fill="none"/><path d="M0 1.2H96M0 21.2H96" stroke="#fff" stroke-opacity=".08" stroke-width=".6"/></pattern></defs>
    <rect x="-600" y="-400" width="1700" height="652" filter="url(#nw${i})" opacity=".4" style="mix-blend-mode:overlay"/><rect x="-600" y="-400" width="1700" height="652" filter="url(#nb${i})" opacity=".35" style="mix-blend-mode:overlay"/><rect x="-600" y="-400" width="1700" height="652" fill="url(#pj${i})"/>`
};
const FLOORN={traverten:'.02 .3',beton:'.04',boya:'1.6',ahsap:'.6',tas:'1.4'};
const wins2=[...document.querySelectorAll('.win.gx')];
const FX=[];
wins2.forEach((w,i)=>{
  const sc=w.querySelector('.scene'),xwall=sc.querySelector('.xwall'),fl=sc.querySelector('.xfloor'),ceil=sc.querySelector('polygon[points="206,30 386,30 330,86 262,86"]'),cfl=sc.querySelector('polygon[points="206,252 386,252 330,182 262,182"]'),door=w.querySelector('.door'),led=w.querySelector('.led');
  const tex=w.dataset.tex;
  const mk=(html,ref,how)=>{const g=document.createElementNS(NS,'g');g.innerHTML=html;ref[how](g);return g};
  /* filtreler ve geçişler */
  mk(`<defs>
    <filter id="g1_${i}" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="2"/></filter>
    <filter id="g2_${i}" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="10"/></filter>
    <filter id="g3_${i}" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="24"/></filter>
    <linearGradient id="sun_${i}" gradientUnits="userSpaceOnUse" x1="-40" y1="0" x2="460" y2="0"><stop offset="0" stop-color="#fff7e6" stop-opacity=".38"/><stop offset=".55" stop-color="#fff7e6" stop-opacity="0"/><stop offset="1" stop-color="#1c140a" stop-opacity=".12"/></linearGradient>
    <linearGradient id="ao_${i}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#000" stop-opacity=".28"/><stop offset="1" stop-color="#000" stop-opacity="0"/></linearGradient>
    <linearGradient id="dw_${i}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="var(--L)" stop-opacity=".55"/><stop offset="1" stop-color="var(--L)" stop-opacity="0"/></linearGradient>
    <radialGradient id="sc_${i}" cx=".5" cy="0" r="1"><stop offset="0" stop-color="var(--L)" stop-opacity=".75"/><stop offset=".5" stop-color="var(--L)" stop-opacity=".18"/><stop offset="1" stop-color="var(--L)" stop-opacity="0"/></radialGradient>
    <radialGradient id="sp_${i}" cx=".5" cy="0" r="1"><stop offset="0" stop-color="var(--L)" stop-opacity=".9"/><stop offset=".55" stop-color="var(--L)" stop-opacity=".22"/><stop offset="1" stop-color="var(--L)" stop-opacity="0"/></radialGradient>
    <linearGradient id="rf_${i}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="var(--L)" stop-opacity=".5"/><stop offset="1" stop-color="var(--L)" stop-opacity="0"/></linearGradient>
    <linearGradient id="gs_${i}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".4" stop-color="#fff" stop-opacity="0"/><stop offset=".5" stop-color="#fff" stop-opacity=".2"/><stop offset=".6" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>
    ${noise('nf'+i,FLOORN[tex],21)}
  </defs>`,xwall,'after');
  /* duvar dokusu */
  const wt=mk(WALL[tex](i),xwall,'after');
  /* zemin dokusu ve derz çizgileri */
  const ft=mk(`<rect x="-600" y="252" width="1700" height="420" filter="url(#nf${i})" opacity=".3" style="mix-blend-mode:overlay"/><path d="${FLF}" stroke="var(--t)" stroke-opacity=".13" stroke-width=".6" fill="none"/>`,fl,'after');
  mk(`<path d="${FLC}" stroke="var(--t)" stroke-opacity=".1" stroke-width=".5" fill="none"/>`,cfl,'after');
  /* her iki modda: köşe gölgeleri (ambient occlusion) */
  mk(`<rect x="-600" y="252" width="1700" height="12" fill="url(#ao_${i})"/><rect x="-600" y="23" width="1700" height="9" fill="url(#ao_${i})" opacity=".6"/>`,ceil,'before');
  /* GÜNDÜZ: soldaki pencereden giren güneş */
  const day=mk(`<rect x="-600" y="-400" width="1700" height="652" fill="url(#sun_${i})"/>
     <g fill="#fffaf0" filter="url(#g1_${i})" opacity=".55"><polygon points="28,62 90,50 72,236 10,248"/><polygon points="98,48 160,36 142,222 80,234"/><polygon points="4,256 70,256 104,318 26,318"/><polygon points="80,256 148,256 184,318 112,318"/></g>`,ceil,'before');
  const dayC=mk(`<ellipse cx="296" cy="186" rx="36" ry="5" fill="#fffdf6" opacity=".9" filter="url(#g1_${i})"/><rect x="262" y="86" width="68" height="20" fill="#fff" opacity=".35" filter="url(#g2_${i})"/>`,door,'before');
  /* GECE: lambalar */
  const ngt=mk(`<rect x="186" y="14" width="220" height="250" fill="var(--L)" filter="url(#g3_${i})" class="halo"/>
     <rect x="-10" y="23" width="450" height="80" fill="url(#dw_${i})"/>
     <ellipse cx="-5" cy="24" rx="46" ry="120" fill="url(#sc_${i})" filter="url(#g1_${i})"/>
     <polygon points="206,252 386,252 500,360 92,360" fill="url(#sp_${i})" class="cone"/>`,ceil,'before');
  const halo=ngt.querySelector('.halo'),cone=ngt.querySelector('.cone');
  const refl=mk(`<rect x="210" y="253" width="172" height="58" fill="url(#rf_${i})" filter="url(#g1_${i})"/>`,fl,'after');
  const ngtC=mk(`<rect x="258" y="80" width="76" height="108" fill="var(--L)" filter="url(#g2_${i})" opacity=".35"/><ellipse cx="296" cy="236" rx="52" ry="8" fill="var(--L)" opacity=".5" filter="url(#g1_${i})"/><ellipse cx="296" cy="196" rx="30" ry="4" fill="var(--L)" opacity=".45" filter="url(#g1_${i})"/>`,door,'before');
  /* cam parlaması (kapıyla kayar) ve okuyucu LED ışığı */
  door.insertAdjacentHTML('beforeend',`<rect x="201" y="24" width="190" height="228" fill="url(#gs_${i})" pointer-events="none"/>`);
  const lg=mk(`<circle cx="-5" cy="140" r="15" fill="#e5484d" filter="url(#g2_${i})"/>`,led.parentNode,'before'),lgc=lg.firstElementChild;
  const M={from:0,to:0,t0:0};w._mode=M;
  FX.push(()=>{const n=M.from+(M.to-M.from)*ease((performance.now()/1000-M.t0)/1.6);
    const m=/translate\(([-\d.]+)/.exec(door.getAttribute('transform')||''),p=m?Math.min(1,Math.max(0,-parseFloat(m[1])/186)):0;
    day.setAttribute('opacity',(1-n).toFixed(3));dayC.setAttribute('opacity',(1-n).toFixed(3));
    ngt.setAttribute('opacity',n.toFixed(3));ngtC.setAttribute('opacity',n.toFixed(3));
    halo.setAttribute('opacity',(.2+.4*p).toFixed(3));cone.setAttribute('opacity',(.28+.6*p).toFixed(3));
    refl.setAttribute('opacity',(n*(.35+.55*p)+(1-n)*.12).toFixed(3));
    wt.setAttribute('opacity',(1-.35*n).toFixed(3));
    lgc.setAttribute('fill',led.getAttribute('fill'));lg.setAttribute('opacity',(.18+.4*n).toFixed(3))});
});
(function fxLoop(){FX.forEach(f=>f());requestAnimationFrame(fxLoop)})();
/* tema: her pencere kendi başına; açık = gündüz, koyu = gece */
const setMode=(w,dark)=>{const M=w._mode,nowN=M.from+(M.to-M.from)*ease((performance.now()/1000-M.t0)/1.6);M.from=nowN;M.to=dark?1:0;M.t0=performance.now()/1000;
  w.classList.toggle('dark',dark);w.querySelector('.theme').setAttribute('aria-label',dark?'Gündüze geç':'Geceye geç')};
wins2.forEach(w=>w.querySelector('.theme').addEventListener('click',()=>{setMode(w,!w.classList.contains('dark'));syncAll()}));
const allBtn=document.getElementById('allToggle');
const syncAll=()=>{const allDark=wins2.every(w=>w.classList.contains('dark'));allBtn.textContent=allDark?'☀  Hepsini gündüze al':'☾  Hepsini geceye al'};
allBtn.addEventListener('click',()=>{const d=!wins2.every(w=>w.classList.contains('dark'));wins2.forEach(w=>setMode(w,d));syncAll()});
'''.replace('__FLF__',FLF).replace('__FLC__',FLC)
s=s[:old_theme_start]+js+'\n'+s[old_theme_end:]
idfix='''
/* her pencerenin SVG kimliklerini ayır */
wins.forEach((w,i)=>{const sc=w.querySelector('.scene');[...sc.querySelectorAll('[id]')].forEach(el=>{const o=el.id,n=o+'_w'+i;el.id=n;
  sc.querySelectorAll('*').forEach(x=>{for(const at of ['fill','stroke','clip-path','filter','mask','href']){const v=x.getAttribute(at);if(v&&(v==='url(#'+o+')'||v==='#'+o))x.setAttribute(at,v.replace('#'+o,'#'+n))}})})});'''
a="const wins=[...document.querySelectorAll('.win')],doors=wins.map(makeDoor);"
rep(a,a+idfix)
io.open(dst,'w',encoding='utf-8').write(s)
print('ok',len(s))
