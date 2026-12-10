/* ===== ÇERÇEVE: yardımcılar, eleman yerleştirme, gündüz/gece ışığı, tema geçişi =====
   Bu dosya tüm tasarım sayfalarında ortaktır. Tasarımlar __TASARIMLAR__ yerine eklenir (const SK={...}). */
const NS='http://www.w3.org/2000/svg';
const easeM=x=>{x=Math.max(0,Math.min(1,x));return x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2};
const FL=__FL__;
const LOGO='__LOGO__';  /* uret.py: tasarım dosyasında LOGO yolu varsa data URI, yoksa boş */
const rp=(n,f)=>Array.from({length:n},(_,k)=>f(k)).join('');
const W='x="-80" y="-20" width="560" height="272"';
const FR='x="-150" y="150" width="710" height="300"';
const HD='x="-10" y="3" width="450" height="20"';
const RD='371.2,86.3 359.8,92.1 359.8,219.3 371.2,233.5';
const RT=x=>92.1+(x-359.8)/11.4*(86.3-92.1), RB=x=>219.3+(x-359.8)/11.4*(233.5-219.3);
const RY=(x,f)=>(RT(x)+(RB(x)-RT(x))*f).toFixed(2);
const RP=(x0,x1,a,b)=>`${x1},${RY(x1,a)} ${x0},${RY(x0,a)} ${x0},${RY(x0,b)} ${x1},${RY(x1,b)}`;
const DF='196" y="182" width="26.1" height="49.9';
const DS='222.1,231.9 230.1,221.9 230.1,177 222.1,182', DT='199.4,179.9 222.1,179.9 230.1,174.9 209.8,174.9';
const noise=(id,f,seed,inShape)=>`<filter id="${id}" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="${f}" numOctaves="3" seed="${seed}"/><feColorMatrix type="matrix" values=".33 .33 .33 0 0 .33 .33 .33 0 0 .33 .33 .33 0 0 0 0 0 0 1"/>${inShape?'<feComposite in2="SourceAlpha" operator="in"/>':''}</filter>`;
const cnoise=(id,f,seed,mat,type='fractalNoise',inShape)=>`<filter id="${id}" x="0" y="0" width="100%" height="100%"><feTurbulence type="${type}" baseFrequency="${f}" numOctaves="4" seed="${seed}"/><feColorMatrix type="matrix" values="${mat}"/>${inShape?'<feComposite in2="SourceAlpha" operator="in"/>':''}</filter>`;
const ov=(attrs,id,op)=>`<rect ${attrs} filter="url(#${id})" opacity="${op}" style="mix-blend-mode:overlay"/>`;
const grainOn=(shape,id,f,op)=>`<defs>${noise(id,f,5,1)}</defs><g filter="url(#${id})" opacity="${op}" style="mix-blend-mode:overlay">${shape}</g>`;
const exitBox=(fill,stroke,sw,rx=1.4)=>`<rect x="244.4" y="86.4" width="28.2" height="12.2" rx="${rx}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`;
const vgrad=(id,a,b,c)=>`<linearGradient id="${id}" x1="0" y1="0" x2="1" y2="0"><stop offset="0" style="stop-color:var(${a})"/><stop offset=".45" style="stop-color:var(${b})"/><stop offset="1" style="stop-color:var(${c})"/></linearGradient>`;
const hgrad=(id,a,b)=>`<linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" style="stop-color:var(${a})"/><stop offset=".55" style="stop-color:var(${a})"/><stop offset="1" style="stop-color:var(${b})"/></linearGradient>`;
const glow=id=>`<filter id="${id}" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="2.4"/></filter>`;

/*__TASARIMLAR__*/

const wins2=[...document.querySelectorAll('.win.gx')];
const FX=[],VIS=new Map();
const io2=new IntersectionObserver(es=>es.forEach(e=>VIS.set(e.target,e.isIntersecting)),{rootMargin:'200px'});
const so=(el,v)=>{v=v.toFixed(3);if(el._o!==v){el._o=v;el.setAttribute('opacity',v)}};
const hide=el=>{if(el)el.style.visibility='hidden'};
wins2.forEach((w,i)=>{
  io2.observe(w);
  const id=[...w.classList].find(c=>/^d\d+$/.test(c)),S=SK[id];
  const sc=w.querySelector('.scene'),q=x=>sc.querySelector(x);
  /* önce özgün elemanları bul */
  const xwall=q('.xwall'),fl=q('.xfloor'),ceil=q('polygon[points="206,30 386,30 330,86 262,86"]'),cfl=q('polygon[points="206,252 386,252 330,182 262,182"]');
  const door=w.querySelector('.door'),led=w.querySelector('.led'),hled=q('.hled'),sig=q('.sigfx');
  const hdrEls=[q('rect[x="-10"][y="3"][width="450"]'),q('rect[x="-10"][y="3"][width="7"]'),q('rect[x="433"][y="3"]'),q('line[y1="18.5"]'),q('g[stroke-width=".9"]')];
  const condEls=[q('rect[x="-7.5"][y="23"]'),q('line[x1="-5"][y1="24"]'),q('rect[x="-9"][y="22"]')];
  const rg=led.parentNode,rdrEls=[rg.querySelector('rect'),rg.querySelector('circle:not(.led)')];
  const cg=q('g[clip-path]'),deskEls=[...cg.children].slice(5);
  const roomOut=q('polygon[points="369.8,89.4 361.2,93.9 361.2,217.6 369.8,230.4"]');
  const exitG=q('rect[fill="#179c4a"]').parentNode;
  const glass=door.firstElementChild,frost=door.querySelector('rect[y="98"]'),texts=[...door.querySelectorAll('text')],handle=door.querySelector('rect[x="378"]');
  const mk=(html,ref,how)=>{const g=document.createElementNS(NS,'g');g.innerHTML=html;ref[how](g);return g};
  /* ışık tanımları */
  mk(`<defs>
    <filter id="g1_${i}" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="2"/></filter>
    <filter id="g2_${i}" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="10"/></filter>
    <filter id="g3_${i}" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="24"/></filter>
    <linearGradient id="sun_${i}" gradientUnits="userSpaceOnUse" x1="-40" y1="0" x2="460" y2="0"><stop offset="0" stop-color="#fff7e6" stop-opacity=".34"/><stop offset=".55" stop-color="#fff7e6" stop-opacity="0"/><stop offset="1" stop-color="#1c140a" stop-opacity=".12"/></linearGradient>
    <linearGradient id="ao_${i}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#000" stop-opacity=".28"/><stop offset="1" stop-color="#000" stop-opacity="0"/></linearGradient>
    <linearGradient id="dw_${i}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" style="stop-color:var(--L);stop-opacity:.5"/><stop offset="1" style="stop-color:var(--L);stop-opacity:0"/></linearGradient>
    <radialGradient id="sc_${i}" cx=".5" cy="0" r="1"><stop offset="0" style="stop-color:var(--L);stop-opacity:.75"/><stop offset=".5" style="stop-color:var(--L);stop-opacity:.18"/><stop offset="1" style="stop-color:var(--L);stop-opacity:0"/></radialGradient>
    <radialGradient id="sp_${i}" cx=".5" cy="0" r="1"><stop offset="0" style="stop-color:var(--L);stop-opacity:.9"/><stop offset=".55" style="stop-color:var(--L);stop-opacity:.22"/><stop offset="1" style="stop-color:var(--L);stop-opacity:0"/></radialGradient>
    <linearGradient id="rf_${i}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" style="stop-color:var(--L);stop-opacity:.5"/><stop offset="1" style="stop-color:var(--L);stop-opacity:0"/></linearGradient>
    <linearGradient id="gs_${i}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".4" stop-color="#fff" stop-opacity="0"/><stop offset=".5" stop-color="#fff" stop-opacity=".2"/><stop offset=".6" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>
    <clipPath id="cf_${i}"><rect x="-300" y="252" width="1000" height="400"/></clipPath>
    <clipPath id="cc_${i}"><polygon points="206,252 386,252 330,182 262,182"/></clipPath>
  </defs>`,xwall,'after');
  /* duvar ve zemin dokuları */
  const wt=mk(S.wall(i+'w'),xwall,'after');
  const lineAt=`stroke="#000" stroke-opacity=".17" stroke-width=".5" fill="none"`;
  mk(`<g clip-path="url(#cf_${i})">${S.floor(i+'f')}<path d="${FL[id][0]}" ${lineAt}/></g>`,fl,'after');
  mk(`<g clip-path="url(#cc_${i})">${S.floor(i+'c')}<path d="${FL[id][1]}" ${lineAt}/></g>`,cfl,'after');
  /* eleman biçimleri: konumlar aynı */
  hdrEls.forEach(hide);mk(S.hdr(i),sig,'before');sig.before(hled);
  condEls.forEach(hide);mk(S.cond(i),rg,'before');
  rdrEls.forEach(hide);mk(S.rdr(i),led,'before');
  deskEls.forEach(hide);mk(S.desk(i),cg,'append');
  mk(S.room(i),roomOut,'before');
  mk(S.exit(i),exitG,'before');
  hide(frost);hide(handle);
  if(S.gs)glass.setAttribute('stroke-width',S.gs);else glass.setAttribute('stroke','none');
  mk(S.dback(i),texts[0],'before');
  const T=S.txt;
  texts.forEach((t,k)=>{if(T.up)t.textContent=t.textContent.toLocaleUpperCase('tr-TR');
    t.setAttribute('font-family',T.ff);t.setAttribute('font-size',T.fs);t.setAttribute('font-weight',T.fw);t.setAttribute('fill','var(--sg)');t.setAttribute('letter-spacing',T.ls);t.setAttribute('y',T.y[k]);
    if(T.it)t.setAttribute('font-style','italic');
    if(T.st){t.setAttribute('stroke','#1a120a');t.setAttribute('stroke-opacity','.9');t.setAttribute('stroke-width','.9');t.setAttribute('paint-order','stroke')}
    if(T.sh){const c=t.cloneNode(true);c.setAttribute('fill','#000');c.setAttribute('opacity','.3');c.setAttribute('transform','translate(.9 1.3)');t.before(c)}});
  /* KURUMSAL KİLİT (BİDB'nin resmî sitesindeki gibi): solda saydam üniversite logosu (arka plan dairesi yok), ince dikey ayraç, sağda iki satır birim adı.
     Hepsi tabela bandının içinde (y 98..132), x=296 çevresinde ortalanır; kapıyla birlikte kayar. Genişlik 114ü aşarsa yazı küçülür. */
  if(LOGO){
    const cv=document.createElement('canvas').getContext('2d');
    /* genişlik canvas ile ölçülür (pencere henüz çizilmemiş olsa da doğru çıkar); harf aralığı da eklenir */
    const lw=()=>Math.max(...texts.map(t=>{const fs=+t.getAttribute('font-size');cv.font=`${t.getAttribute('font-weight')||400} ${fs}px ${t.getAttribute('font-family')}`;return cv.measureText(t.textContent).width+(+t.getAttribute('letter-spacing')||0)*t.textContent.length}));
    const allT=[...door.querySelectorAll('text:not(.imza)')];allT.forEach(t=>t.setAttribute('text-anchor','start'));
    let w=lw();const R=12.2,G=5.2,MAX=114;  /* 114: sağdaki koyu oda kapısının (x≈360) önüne taşmasın */
    if(2*R+2*G+w>MAX){const f=(MAX-2*R-2*G)/w;allT.forEach(t=>t.setAttribute('font-size',(T.fs*f).toFixed(2)));w=lw()}
    const x0=296-(2*R+2*G+w)/2,cx=x0+R,dx=x0+2*R+G,tx=dx+G,cy=115.2;
    allT.forEach(t=>t.setAttribute('x',tx.toFixed(2)));
    mk(`<image href="${LOGO}" x="${cx-R}" y="${cy-R*1.012}" width="${2*R}" height="${2*R*1.012}"/><rect x="${dx-.35}" y="104" width=".7" height="22.4" fill="var(--sg)" opacity=".6"/>`,texts[0],'before');
  }
  mk(S.dfront(i),door,'append');
  /* köşe gölgeleri */
  mk(`<rect x="-600" y="252" width="1700" height="12" fill="url(#ao_${i})"/><rect x="-600" y="23" width="1700" height="9" fill="url(#ao_${i})" opacity=".6"/>`,ceil,'before');
  /* GÜNDÜZ: soldaki pencereden güneş */
  const day=mk(`<rect x="-600" y="-400" width="1700" height="652" fill="url(#sun_${i})"/>
     <g fill="#fffaf0" filter="url(#g1_${i})" opacity=".5"><polygon points="28,62 90,50 72,236 10,248"/><polygon points="98,48 160,36 142,222 80,234"/><polygon points="4,256 70,256 104,318 26,318"/><polygon points="80,256 148,256 184,318 112,318"/></g>`,ceil,'before');
  const dayC=mk(`<ellipse cx="296" cy="186" rx="36" ry="5" fill="#fffdf6" opacity=".9" filter="url(#g1_${i})"/><rect x="262" y="86" width="68" height="20" fill="#fff" opacity=".35" filter="url(#g2_${i})"/>`,door,'before');
  /* GECE: lambalar */
  const ngt=mk(`<rect x="186" y="14" width="220" height="250" style="fill:var(--L)" filter="url(#g3_${i})" class="halo"/>
     <rect x="-10" y="23" width="450" height="80" fill="url(#dw_${i})"/>
     <ellipse cx="-5" cy="24" rx="46" ry="120" fill="url(#sc_${i})" filter="url(#g1_${i})"/>
     <polygon points="206,252 386,252 500,360 92,360" fill="url(#sp_${i})" class="cone"/>`,ceil,'before');
  /* yönlendirme tabelası ışık katmanlarının üstünde dursun (güneş şeritleri yazıyı soluklaştırmasın); kapı kanadının altında kalır */
  wt.querySelectorAll('.yon').forEach(y=>ceil.before(y));
  const halo=ngt.querySelector('.halo'),cone=ngt.querySelector('.cone');
  const refl=mk(`<rect x="210" y="253" width="172" height="58" fill="url(#rf_${i})" filter="url(#g1_${i})"/>`,fl,'after');
  const ngtC=mk(`<rect x="258" y="80" width="76" height="108" style="fill:var(--L)" filter="url(#g2_${i})" opacity=".35"/><ellipse cx="296" cy="236" rx="52" ry="8" style="fill:var(--L)" opacity=".5" filter="url(#g1_${i})"/><ellipse cx="296" cy="196" rx="30" ry="4" style="fill:var(--L)" opacity=".45" filter="url(#g1_${i})"/>`,door,'before');
  door.insertAdjacentHTML('beforeend',`<rect x="201" y="24" width="190" height="228" fill="url(#gs_${i})" pointer-events="none"/>`);
  const lg=mk(`<circle cx="-5" cy="140" r="14" fill="#e5484d" filter="url(#g2_${i})"/>`,rg,'before'),lgc=lg.firstElementChild;
  const NL=[...sc.querySelectorAll('.nl')];
  const M={from:0,to:0,t0:0};w._mode=M;
  FX.push(()=>{if(VIS.get(w)===false)return;
    const n=M.from+(M.to-M.from)*easeM((performance.now()/1000-M.t0)/1.6);
    const m=/translate\(([-\d.]+)/.exec(door.getAttribute('transform')||''),p=m?Math.min(1,Math.max(0,-parseFloat(m[1])/186)):0;
    so(day,1-n);so(dayC,1-n);so(ngt,n);so(ngtC,n);
    so(halo,.2+.4*p);so(cone,.28+.6*p);so(refl,n*(.35+.55*p)+(1-n)*.12);so(wt,1-.3*n);
    NL.forEach(e=>so(e,n*(+e.dataset.k||1)));
    const lf=led.getAttribute('fill');if(lgc._f!==lf){lgc._f=lf;lgc.setAttribute('fill',lf)}so(lg,.18+.4*n)});
});
(function fxLoop(){FX.forEach(f=>f());requestAnimationFrame(fxLoop)})();
/* tema: her pencere kendi başına; açık = gündüz, koyu = gece */
const setMode=(w,dark)=>{const M=w._mode,nowN=M.from+(M.to-M.from)*easeM((performance.now()/1000-M.t0)/1.6);M.from=nowN;M.to=dark?1:0;M.t0=performance.now()/1000;
  w.classList.toggle('dark',dark);w.querySelector('.theme').setAttribute('aria-label',dark?'Gündüze geç':'Geceye geç')};
wins2.forEach(w=>w.querySelector('.theme').addEventListener('click',()=>{setMode(w,!w.classList.contains('dark'));syncAll()}));
const allBtn=document.getElementById('allToggle');
const syncAll=()=>{const allDark=wins2.every(w=>w.classList.contains('dark'));allBtn.textContent=allDark?'☀  Hepsini gündüze al':'☾  Hepsini geceye al'};
allBtn.addEventListener('click',()=>{const d=!wins2.every(w=>w.classList.contains('dark'));wins2.forEach(w=>setMode(w,d));syncAll()});
