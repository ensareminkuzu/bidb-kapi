import io,sys
src,dst=sys.argv[1],sys.argv[2]
s=io.open(src,encoding='utf-8').read()
def rep(a,b):
    global s
    assert s.count(a)==1,(s.count(a),a[:80])
    s=s.replace(a,b)
K="w t m l wall ds rail acc c-back c-side c-floor c-ceil c-bback c-ndeep desk-top desk-edge desk-front desk-side grain c-dframe alu1 alu2 c-bfloor c-bceil c-ret glass frost reader L".split()
P={
'n1':"0c0e12 ece6da 8e877b 22252b 15181e f3efe6 2a2e35 f0a04b f6d8a6 ecc080 cf9550 f3cd92 b07c42 7e5630 b98552 7a5230 8a5d36 a06c3f 5a3a1e 3a3f48 5a5f68 3a3e45 a8723b e6ba7c f6d8a6 a9c1cf 0c0e12 0a0b0e f2a654",
'n2':"0a0e15 e6edf7 8b97a8 1c2330 0e131c e8f0fa 263040 7fb6ff d8e6f5 b5cbe4 7f9bbd c9daee 6d87a8 4b6180 8a8378 5c564e 67615a 79726a 3e3a36 2e3746 4a5668 2c3442 6f8aad bcd0e6 d8e6f5 b9d2e6 0a0e15 080b10 7fb6ff",
'n3':"0e0a16 f3ecff a395b8 241a33 120d1c f6eeff 2e2440 ff4fd8 e6c2ff c79af0 8f5fc4 d9b2ff 7a4aa8 52307a 8a6a8e 5a405e 674b6b 785b7d 35233a 3a2c4c 4e3e66 2e2440 7f52b0 cfa6f5 e6c2ff c9b6f0 0e0a16 0a0710 c86bff",
'n4':"120c0e f6ebe6 a3918b 2a1f21 1a1214 fbeee8 2e2224 e8826a f7d3c4 ebb39c c27f66 f2c4b1 9e5f4c 6e3f33 a8705a 7a4c3a 8a5844 9b644e 4f2c20 3e2e30 5b4547 37292b ad6c55 e8b49f f7d3c4 d9b8ad 120c0e 0d090a f08a6a",
'n5':"0e1013 eceff3 8e949c 24272c 17191c f2f4f7 2b2f35 f2f4f7 f4f6f8 dfe3e8 a9b0b8 eef1f4 8c949e 646b74 c9b59a 9a8669 a8936f b8a283 6e5c45 33373d 6a7079 40454c 9aa2ab e2e6eb f4f6f8 c8d6e0 0e1013 0b0c0e e8f0ff",
}
D=[('n1','Kehribar','Tungsten sıcaklığında, eski otel lobisi gibi altın sarısı bir koridor ışığı. Kömür siyahı duvar, kehribar vurgu. Beğendiğiniz konseptin gerçekçi hâli.','Kömür, kehribar, altın'),
   ('n2','Ay ışığı','Soğuk, mavi-beyaz bir gece aydınlatması. Lacivert gölgeler, gümüşi yansımalar; sakin ve serin bir giriş.','Gece mavisi, gümüş, buz mavisi'),
   ('n3','Neon mor','Koridor mor-eflatun bir neon ışığıyla yanıyor, vurgu rengi fuşya. Gece hayatı ve teknoloji havası, en iddialı palet.','Mürdüm, eflatun, fuşya'),
   ('n4','Bakır gül','Gün batımı tonlarında bakır ve gül kurusu bir ışık. Sıcak ama kehribardan daha yumuşak ve zarif.','Koyu kahve, bakır, gül kurusu'),
   ('n5','Nötr LED','Modern ofislerdeki 4000 K beyaz LED ışığı. Grafit duvar, beyaz vurgu; en sade ve en gerçek mekâna yakın palet.','Grafit, beyaz, açık gri')]
css='\n/* ===== sinematik gece · beş palet ===== */\n.win .theme{display:none}\n'
for k,v in P.items():
    vals=v.split(); assert len(vals)==len(K),(k,len(vals))
    css+='.win.'+k+'{'+';'.join(f'--{a}:#{b}' for a,b in zip(K,vals))+'}\n'
css+='''
.win.nx{border:0;border-radius:12px;box-shadow:0 22px 50px rgba(0,0,0,.5)}
.win.nx .tb{letter-spacing:.22em;color:color-mix(in srgb,var(--t) 50%,transparent)}
.win.nx .stage{position:relative;border-color:rgba(255,255,255,.06)}
.win.nx .scene{filter:contrast(1.06) saturate(1.06)}
.win.nx .stage::before{content:"";position:absolute;inset:0;z-index:1;pointer-events:none;background:radial-gradient(ellipse at 60% 46%,transparent 34%,rgba(0,0,0,.55) 100%)}
.win.nx .stage::after{content:"";position:absolute;inset:0;z-index:2;pointer-events:none;opacity:.16;mix-blend-mode:overlay;background:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='180' height='180'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")}
.win.nx .srow .dot{box-shadow:0 0 12px 2px currentColor}
.win.nx .bt button{white-space:nowrap}
.win.nx .bo{background:var(--acc);color:#120e0a;box-shadow:0 0 26px color-mix(in srgb,var(--acc) 40%,transparent)}
.win.nx .bo:hover:not(:disabled){filter:brightness(1.08)}
.win.nx .bc{background:transparent;color:var(--t);border:1px solid color-mix(in srgb,var(--t) 45%,transparent)}
.win.nx .bc:hover:not(:disabled){background:rgba(255,255,255,.06)}
.win.nx .bc.send:disabled{background:rgba(255,255,255,.12);color:var(--t)}.win.nx .bc.done:disabled{background:#2f9e6a;border-color:#2f9e6a;color:#fff}
.win.nx .toast{color:color-mix(in srgb,var(--L) 80%,#fff)}
.win.n3 .bo{color:#fff}
'''
rep('</style>',css+'</style>')
a=s.index('  <h1>'); b=s.index('</div></main>')
body='''  <h1>Kapı kontrolü · sinematik gece</h1>
  <p class="lead">Beğendiğiniz sinematik gece konsepti, beş farklı renk paletiyle ve daha gerçekçi ışıkla. Sahnenin bütün detayları aynı: cam kapı ve mekanizma, kart okuyucu ve kablo kanalı, girinti ve masa, oda kapısı ve kolu, T ile biten koridor, acil çıkış tabelası. Yerleşim butonlu B (760 × 600). Kapıyı açınca koridor ışığının zemine ve duvara nasıl taştığına bakın.</p>
  <div class="grp">Gerçekçilik katmanları (beşinde ortak)</div>
  <p class="lead" style="margin-top:8px">Kapı çevresinde ışık taşması (bloom) · zemine düşen ışık konisi · parlak zeminde koridorun yansıması · cam üstünde hareket eden parlama · kart okuyucu LED’inin duvara vuran ışığı · köşelere doğru kararan vinyet · hafif film greni. Işık şiddeti kapının açıklığına göre değişir.</p>
'''
for i,(c,t,d,ton) in enumerate(D,1):
    body+=f'''
  <section class="size">
    <div class="side">
      <h2>{i} · {t}</h2>
      <p>{d}</p>
      <dl><dt>Ton</dt><dd>{ton}</dd></dl>
    </div>
    <div><div class="fit" data-w="760" data-h="600"><div class="frame"><div class="win b nx {c}"></div></div></div><div class="scale"></div></div>
  </section>
'''
s=s[:a]+body+'\n'+s[b:]
rep('.lead{color:var(--mute);max-width:66ch;margin:0}','.lead{color:var(--mute);max-width:72ch;margin:0}\n.grp{margin:34px 0 0;font-size:13px;font-weight:600;letter-spacing:.12em;text-transform:uppercase;color:var(--mute)}\n.grp~.lead+.size{border-top:0}')
rep('<title>Kapı kontrolü B revizyon</title>','<title>Kapı kontrolü · sinematik gece paletleri</title>')
rep("applyTheme(saved==='dark');","applyTheme(false);")
idfix='''
/* her pencerenin SVG kimliklerini ayır: renk geçişleri kendi paletinin renklerini alsın */
wins.forEach((w,i)=>{const sc=w.querySelector('.scene');[...sc.querySelectorAll('[id]')].forEach(el=>{const o=el.id,n=o+'_'+i;el.id=n;
  sc.querySelectorAll('*').forEach(x=>{for(const at of ['fill','stroke','clip-path','filter','mask','href']){const v=x.getAttribute(at);if(v&&(v==='url(#'+o+')'||v==='#'+o))x.setAttribute(at,v.replace('#'+o,'#'+n))}})})});'''
a="const wins=[...document.querySelectorAll('.win')],doors=wins.map(makeDoor);"
rep(a,a+idfix)
js='''
/* gerçekçi gece ışığı: sahne geometrisine dokunmaz, yalnızca ışık katmanı ekler */
const NS='http://www.w3.org/2000/svg';
const FX=[];
wins.forEach((w,i)=>{
  const sc=w.querySelector('.scene'),ceil=sc.querySelector('polygon[points="206,30 386,30 330,86 262,86"]'),door=w.querySelector('.door'),fl=sc.querySelector('.xfloor'),led=w.querySelector('.led');
  const L=getComputedStyle(w).getPropertyValue('--L').trim();
  const mk=(html,ref,how)=>{const g=document.createElementNS(NS,'g');g.innerHTML=html;ref[how](g);return g};
  mk(`<defs>
    <filter id="b1_${i}" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="2.2"/></filter>
    <filter id="b2_${i}" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="12"/></filter>
    <filter id="b3_${i}" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="26"/></filter>
    <radialGradient id="sp_${i}" cx=".5" cy="0" r="1"><stop offset="0" stop-color="${L}" stop-opacity=".9"/><stop offset=".55" stop-color="${L}" stop-opacity=".25"/><stop offset="1" stop-color="${L}" stop-opacity="0"/></radialGradient>
    <linearGradient id="rf_${i}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${L}" stop-opacity=".55"/><stop offset="1" stop-color="${L}" stop-opacity="0"/></linearGradient>
    <linearGradient id="gs_${i}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".42" stop-color="#fff" stop-opacity="0"/><stop offset=".5" stop-color="#fff" stop-opacity=".16"/><stop offset=".58" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>
  </defs>`,ceil,'before');
  /* duvarda kapı çevresine taşan ışık */
  const halo=mk(`<rect x="186" y="14" width="220" height="250" fill="${L}" filter="url(#b3_${i})"/>`,ceil,'before');
  /* zemine düşen ışık konisi */
  const cone=mk(`<polygon points="206,252 386,252 500,360 92,360" fill="url(#sp_${i})"/>`,ceil,'before');
  /* parlak zeminde koridorun yansıması */
  const refl=mk(`<rect x="210" y="253" width="172" height="58" fill="url(#rf_${i})" filter="url(#b1_${i})"/><rect x="290" y="253" width="12" height="40" fill="${L}" opacity=".35" filter="url(#b1_${i})"/>`,fl,'after');
  /* koridor içi bloom */
  const bloom=mk(`<rect x="258" y="80" width="76" height="108" fill="${L}" filter="url(#b2_${i})"/>`,door,'before');
  /* cam üstünde parlama (kapıyla birlikte kayar) */
  door.insertAdjacentHTML('beforeend',`<rect x="201" y="24" width="190" height="228" fill="url(#gs_${i})" pointer-events="none"/>`);
  /* kart okuyucu LED ışığı */
  const lg=mk(`<circle cx="-5" cy="140" r="9" fill="#e5484d" filter="url(#b1_${i})" opacity=".55"/>`,led,'after'),lgc=lg.firstElementChild;
  FX.push(()=>{const m=/translate\\(([-\\d.]+)/.exec(door.getAttribute('transform')||''),p=m?Math.min(1,Math.max(0,-parseFloat(m[1])/186)):0;
    halo.setAttribute('opacity',(.22+.38*p).toFixed(3));cone.setAttribute('opacity',(.3+.6*p).toFixed(3));refl.setAttribute('opacity',(.35+.55*p).toFixed(3));bloom.setAttribute('opacity',(.3+.25*p).toFixed(3));
    lgc.setAttribute('fill',led.getAttribute('fill'))});
});
(function fxLoop(){FX.forEach(f=>f());requestAnimationFrame(fxLoop)})();
'''
rep("/* gerçek piksel boyutunu koruyup sayfaya sığdır */",js+"\n/* gerçek piksel boyutunu koruyup sayfaya sığdır */")
io.open(dst,'w',encoding='utf-8').write(s)
print('ok')
