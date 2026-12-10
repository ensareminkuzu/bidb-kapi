/* ===== PARÇA KÜTÜPHANESİ: gerçek binaya uygun eleman biçimleri =====
   Gerçek bilgiler (değiştirme): ön duvar BETON, oda kapısı ALÜMİNYUM, masa AHŞAP, kapı cam + alüminyum mekanizma.
   Her parça sahne koordinatlarında çizilir; konumlar ve işlevler özgün sahneyle aynıdır (bkz. CLAUDE.md).
   Renkler CSS değişkenlerinden gelir (--wall, --alu1, --alu2, --desk-*, --acc, --x1..--x6, --sg ...). */
const B={};

/* --- duvar: her zaman beton; yalnızca yüzey işlemi değişir --- */
const wallExtras=(i,o)=>(o.serit?`<rect x="-80" y="150" width="560" height="6" fill="var(--x3)"/><rect x="-80" y="156" width="560" height="1.2" fill="var(--x1)"/>`:'')
 +(o.led?`<rect x="-80" y="247.6" width="560" height="1" fill="var(--acc)" opacity=".7"/><rect class="nl" x="-80" y="245" width="560" height="5" fill="var(--acc)" filter="url(#wl${i})" opacity="0"/><defs>${glow('wl'+i)}</defs>`:'');
B.wall={
 /* brüt beton: kalıp derzleri ve bağlantı delikleri */
 brut:(i,o={})=>`<defs>${noise('a'+i,'.85',3)}${noise('b'+i,'.018',11)}<pattern id="pj${i}" width="120" height="60" patternUnits="userSpaceOnUse"><path d="M0 .3H120M.3 0V60" stroke="#000" stroke-opacity=".1" stroke-width=".8" fill="none"/><path d="M0 1.2H120M1.2 0V60" stroke="#fff" stroke-opacity=".08" stroke-width=".5" fill="none"/>${[[15,15],[105,15],[15,45],[105,45]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="1.6" fill="#000" fill-opacity=".24"/><circle cx="${x+.4}" cy="${y+.5}" r="1.3" fill="#fff" fill-opacity=".08"/>`).join('')}</pattern></defs>${ov(W,'a'+i,.35)}${ov(W,'b'+i,.32)}<rect ${W} fill="url(#pj${i})"/>${wallExtras(i,o)}`,
 /* düz prefabrik beton panel: büyük derzler */
 panel:(i,o={})=>`<defs>${noise('a'+i,'.9',4)}${noise('b'+i,'.012',8)}<pattern id="pj${i}" width="150" height="126" patternUnits="userSpaceOnUse"><path d="M0 .6H150M.6 0V126" stroke="#000" stroke-opacity=".22" stroke-width="1.2" fill="none"/><path d="M0 1.6H150M1.6 0V126" stroke="#fff" stroke-opacity=".12" stroke-width=".6" fill="none"/></pattern></defs>${ov(W,'a'+i,.22)}${ov(W,'b'+i,.35)}<rect ${W} fill="url(#pj${i})"/>${wallExtras(i,o)}`,
 /* ahşap kalıp izli beton: yatay tahta izleri */
 kalip:(i,o={})=>`<defs>${noise('a'+i,'.6 .05',5)}${noise('b'+i,'.015',9)}<pattern id="pj${i}" width="240" height="54" patternUnits="userSpaceOnUse">${[.05,.12,.02,.09,.15,.04].map((op,k)=>`<rect y="${k*9}" width="240" height="9" fill="#000" fill-opacity="${op}"/><rect y="${k*9}" width="240" height=".5" fill="#000" fill-opacity=".18"/>`).join('')}<path d="M70 0V27M180 27V54M130 0V9" stroke="#000" stroke-opacity=".12" stroke-width=".5"/></pattern></defs><rect ${W} fill="url(#pj${i})" opacity=".7"/>${ov(W,'a'+i,.35)}${ov(W,'b'+i,.3)}${wallExtras(i,o)}`,
 /* kumlanmış beton: agrega taneleri görünür */
 kum:(i,o={})=>`<defs>${cnoise('a'+i,'.9',3,'0 0 0 0 .15 0 0 0 0 .14 0 0 0 0 .13 12 0 0 0 -7.4')}${cnoise('c'+i,'.7',7,'0 0 0 0 .95 0 0 0 0 .93 0 0 0 0 .9 12 0 0 0 -7.6')}${noise('b'+i,'.02',9)}</defs><rect ${W} filter="url(#a${i})" opacity=".4"/><rect ${W} filter="url(#c${i})" opacity=".22"/>${ov(W,'b'+i,.3)}<path d="M-80 126H480M84 -20V252" stroke="#000" stroke-opacity=".14" stroke-width=".7"/>${wallExtras(i,o)}`,
 /* modüler beton panel: yerleşke cephesindeki dikey kaplama ızgarası gibi 60×120 derzler */
 modul:(i,o={})=>`<defs>${noise('a'+i,'.9',4)}${noise('b'+i,'.014',8)}<pattern id="pj${i}" width="60" height="120" patternUnits="userSpaceOnUse"><path d="M0 .5H60M.5 0V120" stroke="#000" stroke-opacity=".2" stroke-width="1" fill="none"/><path d="M0 1.4H60M1.4 0V120" stroke="#fff" stroke-opacity=".12" stroke-width=".5" fill="none"/></pattern></defs>${ov(W,'a'+i,.2)}${ov(W,'b'+i,.32)}<rect ${W} fill="url(#pj${i})"/>${wallExtras(i,o)}`,
 /* perdahlı (düz) beton: yumuşak bulut lekeleri */
 cila:(i,o={})=>`<defs>${noise('a'+i,'.006 .01',6)}${noise('b'+i,'.035',2)}${noise('c'+i,'1',4)}</defs>${ov(W,'a'+i,.4)}${ov(W,'b'+i,.18)}${ov(W,'c'+i,.1)}<path d="M84 -20V252" stroke="#000" stroke-opacity=".08" stroke-width=".5"/>${wallExtras(i,o)}`
};

/* --- zemin --- */
B.floor={
 cila:i=>`<defs>${noise('f'+i,'.035',8)}${noise('g'+i,'.9',3)}</defs>${ov(FR,'f'+i,.4)}${ov(FR,'g'+i,.14)}`,
 terrazzo:i=>`<defs>${cnoise('t'+i,'.8',3,'0 0 0 0 .3 0 0 0 0 .3 0 0 0 0 .3 14 0 0 0 -8.8')}${cnoise('u'+i,'.6',9,'0 0 0 0 .98 0 0 0 0 .97 0 0 0 0 .95 14 0 0 0 -8.6')}${noise('g'+i,'.03',8)}</defs><rect ${FR} filter="url(#t${i})" opacity=".5"/><rect ${FR} filter="url(#u${i})" opacity=".5"/>${ov(FR,'g'+i,.15)}`,
 porselen:i=>`<defs>${noise('f'+i,'.02',8)}${noise('g'+i,'.8',3)}</defs>${ov(FR,'f'+i,.2)}${ov(FR,'g'+i,.08)}`,
 epoksi:i=>`<defs>${noise('f'+i,'.008',8)}</defs>${ov(FR,'f'+i,.18)}`,
 vinil:i=>`<defs>${noise('f'+i,'1',3)}${cnoise('t'+i,'.7',5,'0 0 0 0 .3 0 0 0 0 .32 0 0 0 0 .35 14 0 0 0 -9')}</defs>${ov(FR,'f'+i,.18)}<rect ${FR} filter="url(#t${i})" opacity=".3"/>`,
 granit:i=>`<defs>${cnoise('t'+i,'.9',3,'0 0 0 0 .08 0 0 0 0 .08 0 0 0 0 .08 12 0 0 0 -7')}${cnoise('u'+i,'.9',9,'0 0 0 0 .85 0 0 0 0 .83 0 0 0 0 .8 12 0 0 0 -7.6')}</defs><rect ${FR} filter="url(#t${i})" opacity=".5"/><rect ${FR} filter="url(#u${i})" opacity=".45"/>`
};

/* --- kapı mekanizması: alüminyum kutu (renk --alu1/--alu2) --- */
B.hdr=(i,o={})=>`<defs>${hgrad('ha'+i,'--alu1','--alu2')}${vgrad('hv'+i,'--alu2','--alu1','--alu2')}${noise('hb'+i,'.003 .9',5)}${glow('gl'+i)}</defs><rect ${HD} rx="1.2" fill="url(#ha${i})"/>${ov(HD,'hb'+i,.22)}<rect x="-10" y="3" width="450" height=".9" fill="#fff" opacity=".45"/><rect x="-10" y="21.8" width="450" height="1.2" fill="#000" opacity=".2"/><rect x="-10" y="3" width="4.5" height="20" rx="1.2" fill="var(--c-dframe)" opacity=".75"/><rect x="435.5" y="3" width="4.5" height="20" rx="1.2" fill="var(--c-dframe)" opacity=".75"/><rect x="390" y="8.5" width="24" height="6" rx="1" fill="#000" opacity=".08"/>`
 +(o.sensor?`<rect x="284" y="6.5" width="24" height="12.5" rx="2.4" fill="#2a2f35"/><rect x="287" y="9" width="18" height="7.5" rx="1.4" fill="#10151a"/><circle cx="296" cy="12.7" r="2" fill="#38424c"/><circle cx="295.5" cy="12.2" r=".6" fill="#fff" opacity=".3"/>`:'')
 +(o.sacak?`<defs><linearGradient id="sg${i}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#000" stop-opacity=".22"/><stop offset="1" stop-color="#000" stop-opacity="0"/></linearGradient></defs><rect x="-60" y="24" width="560" height="12" fill="url(#sg${i})"/><rect x="-14" y="19.5" width="458" height="4.5" rx=".6" fill="var(--alu2)"/><rect x="-14" y="19.5" width="458" height=".6" fill="#fff" opacity=".15"/>`:'')
 +(o.led?`<rect x="-6" y="21" width="442" height="1.2" fill="var(--acc)" opacity=".75"/><rect class="nl" x="-6" y="19.5" width="442" height="4" fill="var(--acc)" filter="url(#gl${i})" opacity="0"/>`:'');

/* --- kablo kanalı (okuyucudan mekanizmaya, x=-5 hattı) --- */
B.cond={
 kanal:i=>`<rect x="-8" y="23" width="6" height="93" fill="url(#hv${i})" stroke="#000" stroke-opacity=".18" stroke-width=".35"/><line x1="-5" y1="23" x2="-5" y2="116" stroke="#000" stroke-opacity=".12" stroke-width=".35"/>`,
 yuvarlak:i=>`<rect x="-6.6" y="23" width="3.2" height="93" rx="1.6" fill="url(#hv${i})" stroke="#000" stroke-opacity=".16" stroke-width=".35"/>${rp(3,k=>`<rect x="-7.8" y="${44+k*26}" width="5.6" height="2" rx=".7" fill="var(--alu2)"/>`)}`
};

/* --- kart okuyucu (merkez x=-5, LED -5,140 değişmez) ---
   GERÇEK CİHAZ = B.rdr.gercek: dikey dikdörtgen, koyu lacivert/siyah parlak ön yüz, yuvarlak köşeler,
   üstte mavi LCD ekran (yazı ve saat), ortada temassız kart simgesi, altta marka yazısı. Tüm tasarımlarda bu kullanılır. */
B.rdr={
 gercek:i=>`<defs><linearGradient id="rs${i}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2f95f5"/><stop offset="1" stop-color="#1769d1"/></linearGradient><linearGradient id="rk${i}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#1c2338"/><stop offset="1" stop-color="#0c1020"/></linearGradient></defs>
  <rect x="-16.6" y="113" width="25" height="34" rx="2.6" fill="#000" opacity=".18"/>
  <rect x="-17.5" y="112" width="25" height="34" rx="2.6" fill="url(#rk${i})" stroke="#000" stroke-opacity=".45" stroke-width=".35"/>
  <polygon points="-16.6,113 -4,113 -16.6,128" fill="#fff" opacity=".07"/>
  <rect class="nl" x="-15" y="114" width="20" height="12" rx="1" fill="#3a9cf5" filter="url(#gl${i})" opacity="0"/>
  <rect x="-13.2" y="115.4" width="16.4" height="9.4" rx=".6" fill="url(#rs${i})"/>
  <rect x="-13.2" y="115.4" width="16.4" height="1" fill="#fff" opacity=".18"/>
  <rect x="-9.4" y="117.8" width="8.8" height="2" rx=".4" fill="#fff" opacity=".95"/>
  <rect x="-11" y="121.4" width="12" height=".55" fill="#fff" opacity=".7"/><rect x="-10.4" y="122.7" width="10.8" height=".55" fill="#fff" opacity=".7"/>
  <ellipse cx="-5" cy="132.4" rx="5.6" ry="3.4" fill="none" stroke="#c6ccd8" stroke-opacity=".8" stroke-width=".45"/>
  <path d="M-8.4 131.2a1.6 1.6 0 0 1 0 2.4M-9.4 130.4a2.8 2.8 0 0 1 0 4M-10.4 129.7a4 4 0 0 1 0 5.4" fill="none" stroke="#c6ccd8" stroke-opacity=".85" stroke-width=".4" stroke-linecap="round"/>
  <rect x="-6.2" y="130.2" width="4.6" height="3.4" rx=".4" fill="none" stroke="#c6ccd8" stroke-opacity=".85" stroke-width=".4" transform="rotate(-12 -3.9 131.9)"/>
  <rect x="-8" y="143" width="6" height=".9" rx=".4" fill="#c6ccd8" opacity=".55"/>`,
 siyahcam:i=>`<rect x="-14.5" y="113" width="19" height="35" rx="3" fill="#0e0f11"/><polygon points="-13.5,114 -3,114 -13.5,131" fill="#fff" opacity=".07"/><circle cx="-5" cy="127" r="5.6" fill="none" stroke="var(--acc)" stroke-width="1"/><circle class="nl" cx="-5" cy="127" r="5.6" fill="none" stroke="var(--acc)" stroke-width="2.6" filter="url(#gl${i})" opacity="0"/><path d="M-7.2 127.6a2.2 2.2 0 0 1 4.4 0M-8.4 127.6a3.4 3.4 0 0 1 6.8 0" fill="none" stroke="#fff" stroke-opacity=".7" stroke-width=".5"/>`,
 alu:(i,o={})=>`<rect x="-14.6" y="113.6" width="19.2" height="34.4" rx="2" fill="#000" opacity=".15"/><rect x="-15" y="113" width="19.2" height="34.4" rx="2" fill="url(#ha${i})" stroke="#000" stroke-opacity=".2" stroke-width=".35"/><rect x="-12.4" y="115.6" width="14" height="${o.tus?8:14}" rx="1" fill="#15181b"/><path d="M-7.6 ${o.tus?121:124}a2.4 2.4 0 0 1 5.2 0M-6.4 ${o.tus?122:125}a1.1 1.1 0 0 1 2.8 0" fill="none" stroke="#fff" stroke-opacity=".75" stroke-width=".45"/>`+(o.tus?rp(9,k=>`<rect x="${-11.9+(k%3)*4.6}" y="${126+Math.floor(k/3)*3.2}" width="3.6" height="2.4" rx=".5" fill="#fff" fill-opacity=".85" stroke="#000" stroke-opacity=".25" stroke-width=".2"/>`):''),
 beyaz:i=>`<rect x="-13.4" y="115.8" width="18" height="32" rx="5" fill="#000" opacity=".1"/><rect x="-14" y="115" width="18" height="32" rx="5" fill="#f7f7f5" stroke="#000" stroke-opacity=".14" stroke-width=".4"/><circle cx="-5" cy="127" r="5.4" fill="none" stroke="#c9ccd0" stroke-width="1.1"/><path d="M-7 125.6a2.8 2.8 0 0 1 4 0M-6 127a1.4 1.4 0 0 1 2 0" fill="none" stroke="#9aa0a6" stroke-width=".6" stroke-linecap="round"/>`
};

/* --- masa: her zaman AHŞAP ve DOLU ÖN PANELLİ → yalnızca B.desk.panel kullan (gerçek masa). ayakli/citali/blok arşiv, kullanma --- */
const deskGrain=(i,shapes)=>`<defs>${noise('dg'+i,'.5 .025',5,1)}</defs><g filter="url(#dg${i})" opacity=".5" style="mix-blend-mode:overlay">${shapes}</g>`;
B.desk={
 panel:i=>`<rect x="${DF}" fill="var(--desk-front)"/><polygon points="${DS}" fill="var(--desk-side)"/><polygon points="${DT}" fill="var(--desk-top)"/>${deskGrain(i,`<rect x="${DF}"/><polygon points="${DS}"/><polygon points="${DT}"/>`)}<rect x="199.4" y="179.9" width="22.7" height="2.7" fill="var(--desk-edge)"/><polygon points="222.1,179.9 230.1,174.9 230.1,177.4 222.1,182.6" fill="var(--desk-edge)"/><rect x="196" y="182.6" width="26.1" height="1" fill="#000" opacity=".15"/><rect x="196" y="228.4" width="26.1" height="3.5" fill="#000" opacity=".28"/>`,
 ayakli:i=>`<rect x="196" y="176" width="40" height="40.3" fill="var(--c-bback)"/><polygon points="196,216.3 234.6,216.3 211.3,245.4 196,245.4" fill="var(--c-bfloor)"/><ellipse cx="219" cy="229" rx="13" ry="2" fill="#000" opacity=".16"/><g stroke="var(--alu2)" stroke-width="1.2" stroke-linecap="round"><line x1="214" y1="183" x2="214" y2="231"/><line x1="221" y1="183" x2="221" y2="231.5"/><line x1="228.6" y1="178.5" x2="228.6" y2="223"/></g><rect x="213" y="184" width="16" height="7" fill="var(--desk-side)" opacity=".9"/><polygon points="199.4,179.4 222.1,179.4 230.1,174.4 209.8,174.4" fill="var(--desk-top)"/><rect x="199.4" y="179.4" width="22.7" height="3.4" fill="var(--desk-edge)"/><polygon points="222.1,179.4 230.1,174.4 230.1,177.8 222.1,182.8" fill="var(--desk-edge)"/>${deskGrain(i,`<polygon points="199.4,179.4 222.1,179.4 230.1,174.4 209.8,174.4"/><rect x="199.4" y="179.4" width="22.7" height="3.4"/>`)}`,
 citali:i=>`<rect x="196" y="183" width="34.1" height="49" fill="var(--c-ndeep)"/>${rp(10,k=>`<rect x="${196.4+k*2.6}" y="183" width="1.8" height="48.9" fill="var(--desk-front)"/>`)}<polygon points="222.1,231.9 230.1,221.9 230.1,178 222.1,183" fill="var(--desk-side)"/><polygon points="${DT}" fill="var(--desk-top)"/><rect x="199.4" y="179.9" width="22.7" height="3.1" fill="var(--desk-edge)"/><polygon points="222.1,179.9 230.1,174.9 230.1,178 222.1,183" fill="var(--desk-edge)"/>${deskGrain(i,`<polygon points="${DT}"/><polygon points="222.1,231.9 230.1,221.9 230.1,178 222.1,183"/>`)}`,
 blok:i=>`<rect x="196" y="186" width="24" height="42" fill="var(--desk-side)"/><polygon points="220,228 228,218 228,182 220,186" fill="var(--desk-side)"/><polygon points="220,228 228,218 228,182 220,186" fill="#000" opacity=".25"/><rect x="196" y="228" width="26.1" height="3.9" fill="#000" opacity=".35"/><polygon points="199.4,178.4 222.1,178.4 230.1,173.4 209.8,173.4" fill="var(--desk-top)"/><rect x="199.4" y="178.4" width="22.7" height="7.6" fill="var(--desk-front)"/><polygon points="222.1,178.4 230.1,173.4 230.1,181 222.1,186" fill="var(--desk-side)"/>${deskGrain(i,`<rect x="199.4" y="178.4" width="22.7" height="7.6"/><rect x="196" y="186" width="24" height="42"/><polygon points="199.4,178.4 222.1,178.4 230.1,173.4 209.8,173.4"/>`)}`
};

/* --- oda kapısı: her zaman ALÜMİNYUM; kol özgün sahneden gelir --- */
B.room=(i,v)=>`<defs><linearGradient id="ra${i}" x1="0" y1="0" x2="1" y2="0"><stop offset="0" style="stop-color:var(--alu2)"/><stop offset=".55" style="stop-color:var(--alu1)"/><stop offset="1" style="stop-color:var(--alu2)"/></linearGradient>${noise('rb'+i,'.9 .004',5,1)}</defs><polygon points="${RD}" fill="url(#ra${i})"/><polygon points="${RD}" filter="url(#rb${i})" opacity=".22" style="mix-blend-mode:overlay"/><polygon points="${RP(361,370,.02,.98)}" fill="none" stroke="#000" stroke-opacity=".18" stroke-width=".45"/>`
 +(v==='cizgili'?[.25,.5,.75].map(f=>`<line x1="361" y1="${RY(361,f)}" x2="370" y2="${RY(370,f)}" stroke="#000" stroke-opacity=".3" stroke-width=".5"/>`).join(''):'')
 +(v==='camli'?`<polygon points="${RP(363.2,368.6,.12,.44)}" fill="#dde8ee" opacity=".9" stroke="var(--alu2)" stroke-width=".6"/><polygon points="${RP(363.8,366,.14,.3)}" fill="#fff" opacity=".35"/>`:'')
 +(v==='dikey'?`<polygon points="${RP(366.4,368.4,.06,.62)}" fill="#dde8ee" opacity=".9" stroke="var(--alu2)" stroke-width=".5"/>`:'');

/* --- acil çıkış tabelası kutusu (yeşil pano değişmez) --- */
B.exit={
 kutu:i=>`<rect x="244.4" y="86.4" width="28.2" height="12.2" rx="1.2" fill="url(#ha${i})" stroke="#000" stroke-opacity=".2" stroke-width=".35"/>`,
 ince:i=>`<rect x="244.6" y="86.6" width="27.8" height="11.8" rx=".6" fill="#fff" fill-opacity=".25" stroke="#fff" stroke-opacity=".7" stroke-width=".4"/><line x1="249" y1="86.6" x2="249" y2="84" stroke="var(--alu2)" stroke-width=".4"/><line x1="268" y1="86.6" x2="268" y2="84" stroke="var(--alu2)" stroke-width=".4"/>`
};

/* --- temsili karekod: kapıyı açmak için camdaki etiket. Okunabilir değil (yalnızca görünüm).
   21×21 modül, üç köşe bulucu kare, sabit tohumlu sözde rastgele veri; beyaz etiket, x=296 ortalı, y≈140..164 --- */
const QR=(()=>{const N=21,m=[];let r=7331;const rnd=()=>(r=(r*1103515245+12345)&0x7fffffff)/0x7fffffff;
 const fin=(x,y)=>{for(let j=0;j<7;j++)for(let k=0;k<7;k++){const e=j==0||j==6||k==0||k==6,c=j>=2&&j<=4&&k>=2&&k<=4;if(e||c)m.push([x+k,y+j])}};
 const inF=(x,y)=>(x<8&&y<8)||(x>12&&y<8)||(x<8&&y>12);
 fin(0,0);fin(14,0);fin(0,14);
 for(let y=0;y<N;y++)for(let x=0;x<N;x++){if(inF(x,y))continue;if((y==6&&x%2==0)||(x==6&&y%2==0)){m.push([x,y]);continue}if(y==6||x==6)continue;if(rnd()<.48)m.push([x,y])}
 return m})();
const qrSvg=(cx,top,u)=>{const N=21,w=N*u,x0=cx-w/2,p=2.2*u;
 return `<rect x="${(x0-p).toFixed(2)}" y="${(top-p).toFixed(2)}" width="${(w+2*p).toFixed(2)}" height="${(w+2*p).toFixed(2)}" rx="${(1.2*u).toFixed(2)}" fill="#fff" fill-opacity=".96"/><path d="${QR.map(([x,y])=>`M${(x0+x*u).toFixed(2)} ${(top+y*u).toFixed(2)}h${u}v${u}h-${u}z`).join('')}" fill="#0f1a2a"/>`};

/* --- cam kapı: çerçeve, güvenlik işareti, tabela, kol (hepsi kapıyla kayar) --- */
B.door={
 frame:(i,t)=>({
  cercevesiz:`<rect x="201" y="24" width="190" height="4.5" fill="url(#ha${i})"/><rect x="201" y="247.5" width="190" height="4.5" fill="url(#ha${i})"/>`,
  ince:`<rect x="202.3" y="25.3" width="187.4" height="225.4" fill="none" stroke="var(--alu1)" stroke-width="2.6"/><rect x="203.6" y="26.6" width="184.8" height="222.8" fill="none" stroke="#000" stroke-opacity=".18" stroke-width=".4"/>`,
  tam:`<rect x="204" y="27" width="184" height="222" fill="none" stroke="var(--alu1)" stroke-width="6"/><rect x="201" y="24" width="190" height="228" fill="none" stroke="#000" stroke-opacity=".15" stroke-width=".5"/><rect x="201" y="232" width="190" height="20" fill="url(#ha${i})"/><rect x="201" y="232" width="190" height=".8" fill="#000" opacity=".2"/>`
 })[t],
 manif:(i,t)=>({
  qr:qrSvg(296,142,1.05),
  yok:'',
  /* imza: çizgi yerine, göz hizasında başlığı tamamlayan küçük aralıklı yazı (kurum adı ve kuruluş yılı) */
  imza:`<text class="imza" style="font-size:4.3px;letter-spacing:1.7px" x="296" y="160" text-anchor="middle" font-family="'Segoe UI Variable','Segoe UI',sans-serif" font-size="4.3" font-weight="600" letter-spacing="1.7" fill="var(--sg)" opacity=".62">MARMARA ÜNİVERSİTESİ · 1883</text>`,
  nokta:`<defs><pattern id="mn${i}" width="4" height="4" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r=".9" fill="#fff" fill-opacity=".85"/></pattern></defs><rect x="201" y="156" width="190" height="4" fill="url(#mn${i})"/>`,
  serit:`<rect x="201" y="155" width="190" height="5" fill="#fff" opacity=".55"/><rect x="201" y="162.5" width="190" height="1.4" fill="#fff" opacity=".5"/>`,
  kumlama:`<defs><linearGradient id="mk${i}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".5" stop-color="#fff" stop-opacity=".5"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient></defs><rect x="201" y="146" width="190" height="24" fill="url(#mk${i})"/>`,
  kafes:`<defs><pattern id="mq${i}" width="5" height="5" patternUnits="userSpaceOnUse"><rect x="1.3" y="1.3" width="2.4" height="2.4" fill="#fff" fill-opacity=".8"/></pattern></defs><rect x="201" y="155" width="190" height="5" fill="url(#mq${i})"/><rect x="201" y="162" width="190" height=".8" fill="var(--x3)" opacity=".8"/>`,
  cizgi:`<rect x="201" y="157" width="190" height="1.8" fill="var(--x3)" opacity=".9"/>`
 })[t],
 sign:(i,t,o={})=>({
  buzlu:`<rect x="201" y="98" width="190" height="34" fill="var(--frost)" opacity=".85"/><rect x="201" y="98" width="190" height=".6" fill="#fff" opacity=".5"/><rect x="201" y="131.4" width="190" height=".6" fill="#000" opacity=".08"/>`,
  plaka:`<rect x="228" y="100" width="136" height="30" rx="1" fill="url(#ha${i})"/>${ov('x="228" y="100" width="136" height="30"','hb'+i,.25)}<rect x="228" y="100" width="136" height="30" rx="1" fill="none" stroke="#000" stroke-opacity=".18" stroke-width=".4"/>`+(o.bar?`<rect x="228" y="100" width="3.4" height="30" fill="var(--acc)"/>`:''),
  panel:`<rect x="224" y="98" width="144" height="34" rx="2" fill="var(--x1)"/><rect x="224" y="98" width="144" height="34" rx="2" fill="none" stroke="#fff" stroke-opacity=".14" stroke-width=".5"/>`+(o.line?`<rect x="224" y="128.6" width="144" height="3.4" fill="var(--x3)"/>`:''),
  isikli:`<rect class="nl" x="224" y="96" width="144" height="38" rx="4" fill="#fff" filter="url(#gl${i})" opacity="0"/><rect x="228" y="99" width="136" height="31" rx="2" fill="var(--x5)"/>${[[231,102],[361,102],[231,127],[361,127]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="1.1" fill="#b9c0c6" stroke="#7d858c" stroke-width=".3"/>`).join('')}`,
  /* kafes: yerleşke girişindeki delikli taş/metal kafesten; kenarlarda kare delikli bant, ortada düz kurum paneli */
  kafes:`<defs><pattern id="kf${i}" width="3.2" height="3.2" patternUnits="userSpaceOnUse"><rect x=".7" y=".7" width="1.8" height="1.8" fill="var(--x5)"/></pattern></defs><rect x="201" y="98" width="190" height="34" fill="url(#kf${i})" opacity=".75"/><rect x="201" y="98" width="190" height=".6" fill="var(--x5)" opacity=".8"/><rect x="201" y="131.4" width="190" height=".6" fill="var(--x5)" opacity=".8"/><rect x="230" y="99.6" width="132" height="30.8" rx="1" fill="var(--x1)"/>`+(o.line?`<rect x="230" y="127.4" width="132" height="3" fill="var(--x3)"/>`:''),
  harf:(o.line?`<rect x="270" y="131.6" width="52" height="1.2" fill="var(--x3)"/>`:'')
 })[t],
 handle:(i,t)=>({
  boru:`<rect x="376.6" y="126" width="3.4" height="2" fill="var(--x2)"/><rect x="376.6" y="212" width="3.4" height="2" fill="var(--x2)"/><rect x="379.6" y="118" width="3" height="104" rx="1.5" fill="var(--x2)"/><rect x="380.2" y="120" width=".7" height="100" fill="#fff" opacity=".25"/>`,
  yassi:`<rect x="376.4" y="136" width="2.8" height="2" fill="var(--x2)"/><rect x="376.4" y="202" width="2.8" height="2" fill="var(--x2)"/><rect x="379" y="128" width="3" height="84" rx=".6" fill="var(--x2)"/>`,
  D:`<path d="M375 150H380.5V196H375" fill="none" stroke="var(--x2)" stroke-width="2.4" stroke-linejoin="round"/>`
 })[t]
};

/* --- cam yönlendirme tabelası (ön duvarda, duvar katmanında; kapı açılınca kanat önünden geçer) ---
   o = {x, y, w, fs, lh, baslik:0|1, grup:'hepsi'|'sag'|'sol'}. Yüksekliği satır sayısından hesaplanır.
   Sağ oklu satırlar üstte, ok sağda; sol oklu satırlar altta, ok solda (yönlendirme tabelası geleneği).
   Renkler: cam = --frost, yazı/ok = --sg (gece açık renge döner). */
const YON=[['Yazılım Geliştirme','sag'],['EBYS/PBYS Destek','sol'],['Yazılım Analiz','sol'],['E-Posta/Web Destek','sol'],['Teknik Destek','sol'],
 ['Satın Alma ve Ayniyat','sol'],['İdari İşler','sol'],['Daire Başkanı','sol'],['Sekreter','sol'],['Web Yazılım','sol'],['Çay Ocağı','sol']];
B.yonSade=(i,o)=>{const fs=o.fs,lh=o.lh,pad=o.pad||fs*1.3,ff=`'Segoe UI Variable','Segoe UI',sans-serif`;
 const rows=YON.filter(r=>o.grup==='hepsi'||!o.grup||r[1]===o.grup);
 const sag=rows.filter(r=>r[1]==='sag'),sol=rows.filter(r=>r[1]==='sol');
 const tH=o.baslik?fs*2.2:0,gap=(sag.length&&sol.length)?lh*.45:0;
 const h=pad*2+tH+rows.length*lh+gap-(lh-fs*1.05);
 const {x,y,w}=o,sw=Math.max(.25,fs*.13),aw=fs*1.05;
 const arrow=(ax,cy,dir)=>dir==='sol'
   ?`<path d="M${ax+aw} ${cy}H${ax}M${ax+aw*.48} ${cy-aw*.42}L${ax} ${cy}L${ax+aw*.48} ${cy+aw*.42}" fill="none" stroke="var(--sg)" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round"/>`
   :`<path d="M${ax-aw} ${cy}H${ax}M${ax-aw*.48} ${cy-aw*.42}L${ax} ${cy}L${ax-aw*.48} ${cy+aw*.42}" fill="none" stroke="var(--sg)" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round"/>`;
 let out=`<rect x="${x+.7}" y="${y+1.1}" width="${w}" height="${h}" rx="${fs*.25}" fill="#000" opacity=".2"/>`
  +`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${fs*.25}" fill="var(--frost)" fill-opacity=".86" stroke="#fff" stroke-opacity=".75" stroke-width=".35"/>`
  +`<polygon points="${x},${y} ${x+w*.45},${y} ${x},${y+h*.55}" fill="#fff" opacity=".12"/>`
  +[[x+fs*.55,y+fs*.55],[x+w-fs*.55,y+fs*.55],[x+fs*.55,y+h-fs*.55],[x+w-fs*.55,y+h-fs*.55]].map(([cx,cy])=>`<circle cx="${cx}" cy="${cy}" r="${Math.max(.45,fs*.17)}" fill="#c9ced3" stroke="#5f656c" stroke-width=".2"/>`).join('');
 let cy=y+pad;
 if(o.baslik){out+=`<text x="${x+pad}" y="${cy+fs*.62}" font-family="${ff}" font-size="${fs*.62}" font-weight="700" letter-spacing="${fs*.12}" fill="var(--sg)" opacity=".75">BİLGİ İŞLEM DAİRE BAŞKANLIĞI</text><rect x="${x+pad}" y="${cy+fs*1.25}" width="${w-2*pad}" height="${Math.max(.25,fs*.08)}" fill="var(--sg)" opacity=".35"/>`;cy+=tH}
 const row=(r,k,base)=>{const m=base+k*lh+fs*.5;
   return r[1]==='sol'
    ?arrow(x+pad,m,'sol')+`<text x="${x+pad+aw+fs*.6}" y="${m+fs*.36}" font-family="${ff}" font-size="${fs}" font-weight="600" fill="var(--sg)">${r[0]}</text>`
    :`<text x="${x+pad}" y="${m+fs*.36}" font-family="${ff}" font-size="${fs}" font-weight="600" fill="var(--sg)">${r[0]}</text>`+arrow(x+w-pad,m,'sag')};
 sag.forEach((r,k)=>out+=row(r,k,cy));cy+=sag.length*lh;
 if(gap){out+=`<rect x="${x+pad}" y="${cy-lh*.28+gap*.3}" width="${w-2*pad}" height="${Math.max(.2,fs*.06)}" fill="var(--sg)" opacity=".28"/>`;cy+=gap}
 sol.forEach((r,k)=>out+=row(r,k,cy));
 return `<g class="yon">${out}</g>`};

/* --- cam yönlendirme panosu (parametrik; temaya göre biçim, yapı ve renk değişir) ---
   o.cam    : buzlu (şeffaf cam pay + saten buzlu iç alan) | seffaf (harfler doğrudan camda) | fume (füme koyu cam) | boyali (arkadan boyalı cam, o.renk)
   o.montaj : vida (çelik tutucular) | kiskac (üst/alt metal kıskaç) | ray (üst asma ray) | cerceve (alüminyum profil) | gizli (görünmez, havada)
   o.baslik : logo (logo + iki satır + vurgu çizgisi) | bant (renkli başlık bandı, o.bant) | yazi (aralıklı büyük harf, logosuz) | 0
   o.vurgu  : kapsul | bant | yalin  — sağa giden birimin vurgusu
   renkler  : o.yazi, o.chip, o.chipYazi, o.renk, o.bant (CSS değişkeni de olabilir); o.led gece kenar ışığı; o.ff/fw/ls/up yazı; o.rx köşe; o.ayrac 0 = ayraçsız
   Eski düz biçim: stil:'sade' (B.yonSade). */
B.yon=(i,o)=>{if(o.stil==='sade')return B.yonSade(i,o);
 const fs=o.fs,ff=o.ff||`'Segoe UI Variable','Segoe UI',sans-serif`,u=`${i}_${o.x}_${o.y}`.replace(/\./g,'');
 const cam=o.cam||'buzlu',mon=o.montaj||'vida',bas=o.baslik===undefined?'logo':o.baslik,vur=o.vurgu||'kapsul';
 const koyu=cam==='fume'||(cam==='boyali'&&o.koyu!==0);
 const tc=o.yazi||(koyu?'#f2f5f8':'var(--sg)'),chipF=o.chip||(koyu?'#ffffff':'var(--sg)'),chipT=o.chipYazi||(koyu?(o.renk||'#1b2228'):'var(--frost)');
 const acc=o.vurguRenk||(koyu?'#ffffff':'var(--acc)'),up=t=>o.up?t.toLocaleUpperCase('tr-TR'):t;
 const rows=YON.filter(r=>o.grup==='hepsi'||!o.grup||r[1]===o.grup),sag=rows.filter(r=>r[1]==='sag'),sol=rows.filter(r=>r[1]==='sol');
 const {x,y,w}=o,rx=o.rx!==undefined?o.rx:fs*.35,m=cam==='buzlu'?fs*.75:0,kap=mon==='kiskac'?fs*1.05:0,fr=mon==='cerceve'?fs*.55:0,pad=fs*1.15+fr;
 const hH=bas==='bant'?fs*3.9:bas==='yazi'?fs*2.4:bas?fs*3.1:0;
 /* o.h verilirse pano boyu sabit: satır aralığı (lh) boya sığacak şekilde hesaplanır; yoksa o.lh */
 const lh=o.h?(o.h-2*m-2*kap-pad*2-hH-fs*1.1)/((sag.length?1.25*sag.length:0)+(sag.length&&sol.length?.35:0)+sol.length-1):o.lh;
 const chip=sag.length?lh*1.25:0,gap=sag.length&&sol.length?lh*.35:0;
 const ih=pad*2+hH+sag.length*chip+gap+sol.length*lh-(lh-fs*1.1),h=ih+2*m+2*kap,ix=x+m,iy=y+m+kap,iw=w-2*m;
 const sw=Math.max(.22,fs*.1),aw=fs*.95,ls=o.ls||0;
 const arr=(ax,cy,dir,col)=>{const d=dir==='sol'?1:-1;return `<path d="M${ax+d*aw} ${cy}H${ax}M${ax+d*aw*.45} ${cy-aw*.4}L${ax} ${cy}L${ax+d*aw*.45} ${cy+aw*.4}" fill="none" stroke="${col}" stroke-width="${sw*1.15}" stroke-linecap="round" stroke-linejoin="round"/>`};
 const T=(tx,ty,t,sz,wt,col,ex='')=>`<text x="${tx}" y="${ty}" font-family="${ff}" font-size="${sz}" font-weight="${wt}" letter-spacing="${ls*sz/fs}" fill="${col}" ${ex}>${t}</text>`;
 let g=`<defs><filter id="ys${u}" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="${fs*.45}"/></filter>
  <linearGradient id="yg${u}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".38"/><stop offset=".35" stop-color="#fff" stop-opacity=".06"/><stop offset=".5" stop-color="#fff" stop-opacity=".16"/><stop offset=".62" stop-color="#fff" stop-opacity="0"/></linearGradient>
  <linearGradient id="ya${u}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" style="stop-color:var(--alu1)"/><stop offset=".55" style="stop-color:var(--alu1)"/><stop offset="1" style="stop-color:var(--alu2)"/></linearGradient>
  <radialGradient id="yt${u}" cx=".35" cy=".3" r=".75"><stop offset="0" stop-color="#ffffff"/><stop offset=".55" stop-color="#c3c8cd"/><stop offset="1" stop-color="#7d838a"/></radialGradient></defs>`;
 /* asma ray: tabelanın üstünde duvara vidalı çubuk ve iki askı */
 if(mon==='ray'){const ry=y-fs*2.6;g+=`<rect x="${x-fs*.6+.4}" y="${ry+.6}" width="${w+fs*1.2}" height="${fs*.6}" rx="${fs*.3}" fill="#000" opacity=".22" filter="url(#ys${u})"/><rect x="${x-fs*.6}" y="${ry}" width="${w+fs*1.2}" height="${fs*.6}" rx="${fs*.3}" fill="url(#ya${u})"/>`
   +[x+w*.14,x+w*.86].map(hx=>`<line x1="${hx}" y1="${ry+fs*.6}" x2="${hx}" y2="${y+fs*.4}" stroke="var(--alu2)" stroke-width="${Math.max(.2,fs*.06)}"/><rect x="${hx-fs*.35}" y="${y-fs*.15}" width="${fs*.7}" height="${fs*.9}" rx="${fs*.12}" fill="url(#ya${u})"/>`).join('')}
 /* gölge (gizli montajda daha yumuşak ve uzak) */
 const so=mon==='gizli'?1.5:1;
 g+=`<rect x="${x+fs*.55*so}" y="${y+fs*.85*so}" width="${w}" height="${h}" rx="${rx}" fill="#000" opacity="${cam==='seffaf'?.18:.3}" filter="url(#ys${u})"/>`;
 if(o.led)g+=`<rect class="nl" x="${x-.4}" y="${y-.4}" width="${w+.8}" height="${h+.8}" rx="${rx}" fill="none" stroke="${o.ledRenk||'var(--L)'}" stroke-width="${fs*.5}" filter="url(#ys${u})" opacity="0" data-k=".8"/>`;
 /* cam gövde */
 if(o.kenar!==0)g+=`<rect x="${x+.55}" y="${y+.55}" width="${w}" height="${h}" rx="${rx}" fill="#8fbfb4" opacity="${cam==='boyali'?.35:.55}"/>`;
 g+=cam==='buzlu'?`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="#eef5f6" fill-opacity=".22" stroke="#fff" stroke-opacity=".8" stroke-width=".3"/><rect x="${ix}" y="${iy}" width="${iw}" height="${ih}" rx="${rx*.6}" fill="${o.renk||'var(--frost)'}" fill-opacity=".9"/>`
   :cam==='seffaf'?`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="var(--frost)" fill-opacity=".5" stroke="#fff" stroke-opacity=".85" stroke-width=".3"/>`
   :cam==='fume'?`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${o.renk||'#1a1f24'}" fill-opacity=".86" stroke="#fff" stroke-opacity=".25" stroke-width=".3"/>`
   :`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${o.renk||'var(--x1)'}" stroke="#fff" stroke-opacity=".3" stroke-width=".3"/>`;
/* o.ton: boyalı/buzlu cama ince renk tülü (ör. taş rengi); taban --frost olduğundan gece yine koyulaşır */
 if(o.ton)g+=`<rect x="${cam==='buzlu'?ix:x}" y="${cam==='buzlu'?iy:y}" width="${cam==='buzlu'?iw:w}" height="${cam==='buzlu'?ih:h}" rx="${rx}" fill="${o.ton}" opacity="${o.tonO||.3}"/>`;
 g+=`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="url(#yg${u})" opacity="${koyu?.55:1}"/>`;
 /* montaj */
 if(mon==='vida'){const s0=Math.max(m*.5,fs*.6),sr=Math.max(.55,fs*.27);
   g+=[[x+s0,y+s0],[x+w-s0,y+s0],[x+s0,y+h-s0],[x+w-s0,y+h-s0]].map(([cx,cy])=>`<circle cx="${cx+.25}" cy="${cy+.35}" r="${sr}" fill="#000" opacity=".25"/><circle cx="${cx}" cy="${cy}" r="${sr}" fill="url(#yt${u})" stroke="#5c6269" stroke-width=".15"/><circle cx="${cx}" cy="${cy}" r="${sr*.38}" fill="none" stroke="#6d737a" stroke-opacity=".6" stroke-width=".12"/>`).join('')}
 if(mon==='kiskac')g+=[y,y+h-kap].map(ky=>`<rect x="${x-fs*.25}" y="${ky}" width="${w+fs*.5}" height="${kap}" rx="${fs*.12}" fill="url(#ya${u})"/><rect x="${x-fs*.25}" y="${ky}" width="${w+fs*.5}" height="${Math.max(.2,fs*.07)}" fill="#fff" opacity=".35"/><rect x="${x-fs*.25}" y="${ky+kap-.25}" width="${w+fs*.5}" height=".25" fill="#000" opacity=".25"/>`).join('');
 if(mon==='cerceve')g+=`<rect x="${x+fr/2}" y="${y+fr/2}" width="${w-fr}" height="${h-fr}" rx="${Math.max(0,rx-fr/2)}" fill="none" stroke="url(#ya${u})" stroke-width="${fr}"/><rect x="${x+fr}" y="${y+fr}" width="${w-2*fr}" height="${h-2*fr}" rx="${Math.max(0,rx-fr)}" fill="none" stroke="#000" stroke-opacity=".25" stroke-width=".2"/>`;
 /* başlık */
 let cy=iy+pad;const lx=ix+pad,rxx=ix+iw-pad,L=typeof LOGO!=='undefined'&&LOGO;
 if(bas==='bant'){const bh=fs*3.2,by=iy+fr,ls2=fs*2.1;
   g+=`<rect x="${ix+fr}" y="${by}" width="${iw-2*fr}" height="${bh}" rx="${Math.max(0,rx*.6-fr)}" fill="${o.bant||'var(--x1)'}"/><rect x="${ix+fr}" y="${by+bh-rx*.6}" width="${iw-2*fr}" height="${rx*.6}" fill="${o.bant||'var(--x1)'}"/>`;
   if(L)g+=`<image href="${LOGO}" x="${lx}" y="${by+(bh-ls2)/2}" width="${ls2}" height="${ls2*1.012}"/>`;
   const tx=lx+(L?ls2+fs*.6:0);
   g+=T(tx,by+bh*.45,up('Bilgi İşlem'),fs*.9,700,'#ffffff')+T(tx,by+bh*.45+fs*.98,up('Daire Başkanlığı'),fs*.9,400,'#ffffff','opacity=".85"');
   cy=by+bh+pad*.9}
 else if(bas==='yazi'){g+=T(lx,cy+fs*.7,'BİLGİ İŞLEM DAİRE BAŞKANLIĞI',fs*.62,700,tc,`opacity=".8" letter-spacing="${fs*.14}"`.replace(/letter-spacing="[^"]*" /,''))
   +`<rect x="${lx}" y="${cy+fs*1.25}" width="${rxx-lx}" height="${Math.max(.2,fs*.06)}" fill="${tc}" opacity=".35"/>`;cy+=hH}
 else if(bas){const ls2=fs*2.3;
   if(L)g+=`<image href="${LOGO}" x="${lx}" y="${cy-fs*.15}" width="${ls2}" height="${ls2*1.012}"/>`;
   const tx=lx+(L?ls2+fs*.7:0);
   g+=T(tx,cy+fs*.85,up('Bilgi İşlem'),fs*.95,700,tc)+T(tx,cy+fs*1.95,up('Daire Başkanlığı'),fs*.95,400,tc,'opacity=".85"');
   g+=`<rect x="${lx}" y="${cy+fs*2.75}" width="${fs*3.4}" height="${Math.max(.3,fs*.13)}" rx="${fs*.06}" fill="${acc}"/>`;
   cy+=hH}
 /* sağa giden birim */
 sag.forEach(r=>{const ch=lh*.98,cyy=cy+ch/2;
   if(vur==='yalin')g+=T(lx,cyy+fs*.36,up(r[0]),fs,700,tc)+arr(rxx,cyy,'sag',tc);
   else g+=`<rect x="${lx-fs*.35}" y="${cy}" width="${rxx-lx+fs*.7}" height="${ch}" rx="${vur==='kapsul'?ch/2:fs*.15}" fill="${chipF}"/>`
     +T(lx+fs*.45,cyy+fs*.36,up(r[0]),fs,600,chipT)+arr(rxx-fs*.35,cyy,'sag',chipT);
   cy+=chip});
 cy+=gap;
 sol.forEach((r,k)=>{const mid=cy+k*lh+fs*.5;
   g+=arr(lx,mid,'sol',tc)+T(lx+aw+fs*.75,mid+fs*.36,up(r[0]),fs,o.fw||500,tc);
   if(o.ayrac!==0&&k<sol.length-1)g+=`<rect x="${lx+aw+fs*.75}" y="${mid+lh/2}" width="${rxx-lx-aw-fs*.75}" height="${Math.max(.15,fs*.035)}" fill="${tc}" opacity=".16"/>`});
 /* o.geceKarart: sabit renkli (boyalı) panoyu gece hafifçe karartır; gündüz görünümü korunur */
 if(o.geceKarart)g+=`<rect class="nl" x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="#000" opacity="0" data-k="${o.geceKarart}"/>`;
 return `<g class="yon">${g}</g>`};

/* tasarım tarifinden SK girişi üretir */
const mkSK=c=>({
 wall:i=>B.wall[c.wall](i,c.wo||{})+(c.yon||(typeof YON_VARSAYILAN!=='undefined'?YON_VARSAYILAN:[])).map(o=>B.yon(i,o)).join(''),  /* YON_VARSAYILAN: bir sette tüm tasarımlara aynı tabela */ floor:i=>B.floor[c.floor](i), hdr:i=>B.hdr(i,c.ho||{}),
 cond:i=>B.cond[c.cond](i), rdr:i=>B.rdr[c.rdr](i,c.ro||{}), desk:i=>B.desk[c.desk](i),
 room:i=>B.room(i,c.room), exit:i=>B.exit[c.exit](i),
 dback:i=>B.door.sign(i,c.sign,c.so||{})+B.door.manif(i,c.manif),
 dfront:i=>B.door.frame(i,c.frame)+B.door.handle(i,c.handle),
 txt:c.txt, gs:0});
