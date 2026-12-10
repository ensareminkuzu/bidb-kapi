/* ===== on tasarım dili: eleman biçimleri, dokular, gündüz/gece ışığı (konum ve işlevler aynı) ===== */
const NS='http://www.w3.org/2000/svg';
const easeM=x=>{x=Math.max(0,Math.min(1,x));return x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2};
const FL=__FL__;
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

const SK={
/* 1 · İskandinav huş */
d1:{
 wall:i=>`<defs>${noise('a'+i,'.35 .006',4)}<pattern id="p${i}" width="64" height="300" patternUnits="userSpaceOnUse"><rect width=".8" height="300" fill="#000" fill-opacity=".14"/><rect x=".8" width=".6" height="300" fill="#fff" fill-opacity=".3"/></pattern></defs>${ov(W,'a'+i,.24)}<rect ${W} fill="url(#p${i})"/>`,
 floor:i=>`<defs>${noise('f'+i,'.6 .03',3)}</defs>${ov(FR,'f'+i,.3)}`,
 hdr:i=>`<rect ${HD} rx="1.5" fill="var(--x1)"/><rect x="-10" y="3" width="450" height="1.2" fill="#fff" opacity=".7"/><rect x="-10" y="20.6" width="450" height="2.4" fill="#000" opacity=".1"/><rect x="62" y="3" width=".7" height="20" fill="#000" opacity=".1"/><rect x="368" y="3" width=".7" height="20" fill="#000" opacity=".1"/><rect x="391" y="8.5" width="22" height="6" rx="3" fill="#000" opacity=".07"/>`,
 cond:i=>`<rect x="-6.6" y="23" width="3.2" height="93" rx="1.6" fill="var(--x1)" stroke="#000" stroke-opacity=".16" stroke-width=".4"/><rect x="-5.6" y="23" width=".7" height="93" fill="#fff" opacity=".6"/>${rp(3,k=>`<rect x="-7.8" y="${44+k*26}" width="5.6" height="2.2" rx=".8" fill="var(--x6)"/>`)}`,
 rdr:i=>`<rect x="-13.4" y="115.8" width="18" height="32" rx="6" fill="#000" opacity=".1"/><rect x="-14" y="115" width="18" height="32" rx="6" fill="var(--x1)" stroke="#000" stroke-opacity=".14" stroke-width=".4"/><circle cx="-5" cy="127" r="5.4" fill="none" stroke="var(--x6)" stroke-width="1.2"/><path d="M-7 125.6a2.8 2.8 0 0 1 4 0M-6 127a1.4 1.4 0 0 1 2 0" fill="none" stroke="var(--x6)" stroke-width=".6" stroke-linecap="round"/>`,
 desk:i=>`<rect x="${DF}" fill="var(--x4)"/><polygon points="${DS}" fill="var(--x5)"/><polygon points="${DT}" fill="var(--x4)"/><rect x="199.4" y="179.9" width="22.7" height="2.7" fill="var(--x4)"/><polygon points="222.1,179.9 230.1,174.9 230.1,177.4 222.1,182.6" fill="var(--x4)"/><g stroke="var(--x5)" stroke-width=".3"><path d="M199.4 180.6H222.1M199.4 181.3H222.1M199.4 182H222.1M222.1 180.6L230.1 175.6M222.1 181.3L230.1 176.3M222.1 182L230.1 177"/></g><rect x="196" y="182.6" width="26.1" height="1.2" fill="#000" opacity=".12"/><line x1="222.1" y1="182.6" x2="222.1" y2="231.9" stroke="#000" stroke-opacity=".2" stroke-width=".6"/>`,
 room:i=>`<polygon points="${RD}" fill="var(--x3)"/>${rp(6,k=>{const x=361+k*1.8;return `<line x1="${x}" y1="${RT(x)+1}" x2="${x}" y2="${RB(x)-1}" stroke="#000" stroke-opacity=".07" stroke-width=".5"/>`})}<polygon points="371.2,86.3 369.9,87 369.9,231.9 371.2,233.5" fill="#fff" opacity=".18"/>`,
 exit:i=>exitBox('var(--x1)','rgba(0,0,0,.18)',.4,1.8),
 dback:i=>`<defs><pattern id="dt${i}" width="4" height="4" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r=".9" fill="#fff" fill-opacity=".8"/></pattern></defs><rect x="201" y="156" width="190" height="4" fill="url(#dt${i})"/>`,
 dfront:i=>`<rect x="201" y="24" width="190" height="6" fill="var(--x2)"/><rect x="201" y="247" width="190" height="5" fill="var(--x2)"/><rect x="376.6" y="126" width="3.4" height="2" fill="var(--x2)"/><rect x="376.6" y="212" width="3.4" height="2" fill="var(--x2)"/><rect x="379.6" y="118" width="3" height="104" rx="1.5" fill="var(--x2)"/>`,
 txt:{ff:'"Segoe UI Variable","Segoe UI","Helvetica Neue",sans-serif',fs:10.5,fw:600,ls:.2,y:[113,126]},gs:.3},

/* 2 · Endüstriyel loft */
d2:{
 wall:i=>`<defs><pattern id="br${i}" width="100" height="32" patternUnits="userSpaceOnUse">__BRICK__</pattern>${noise('a'+i,'.09',6)}${noise('b'+i,'.8',2)}</defs><rect ${W} fill="url(#br${i})"/>${ov(W,'a'+i,.35)}${ov(W,'b'+i,.25)}`,
 floor:i=>`<defs>${noise('f'+i,'.035',8)}${noise('g'+i,'.9',3)}</defs>${ov(FR,'f'+i,.45)}${ov(FR,'g'+i,.2)}`,
 hdr:i=>`<defs>${noise('m'+i,'.7',4)}</defs><rect ${HD} fill="var(--x1)"/>${ov(HD,'m'+i,.3)}<rect x="-10" y="3" width="450" height="2.2" fill="var(--x2)"/><rect x="-10" y="20.8" width="450" height="2.2" fill="var(--x2)"/><rect x="-10" y="5.2" width="450" height="1" fill="#000" opacity=".4"/><rect x="-10" y="19.8" width="450" height="1" fill="#000" opacity=".4"/>${rp(11,k=>`<circle cx="${8+k*36}" cy="13" r="1.4" fill="var(--x2)" stroke="#000" stroke-opacity=".5" stroke-width=".3"/><circle cx="${7.6+k*36}" cy="12.6" r=".5" fill="#fff" opacity=".18"/>`)}`,
 cond:i=>`<defs>${vgrad('pp'+i,'--x2','--x3','--x2')}</defs><rect x="-7.8" y="23" width="5.6" height="93" fill="url(#pp${i})"/>${rp(3,k=>`<rect x="-9.2" y="${42+k*26}" width="8.4" height="2.6" rx=".5" fill="var(--x3)" stroke="#000" stroke-opacity=".35" stroke-width=".3"/><circle cx="-9.6" cy="${43.3+k*26}" r=".6" fill="#000" opacity=".4"/><circle cx="-.4" cy="${43.3+k*26}" r=".6" fill="#000" opacity=".4"/>`)}<rect x="-11" y="24" width="12" height="10" rx="1" fill="var(--x6)" stroke="#000" stroke-opacity=".35" stroke-width=".4"/><circle cx="-5" cy="29" r="1.6" fill="none" stroke="#000" stroke-opacity=".35" stroke-width=".4"/>`,
 rdr:i=>`<rect x="-15" y="114" width="20" height="34" rx="1.5" fill="var(--x1)" stroke="#000" stroke-opacity=".5" stroke-width=".5"/>${[[-13,116],[3,116],[-13,146],[3,146]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r=".7" fill="var(--x3)" opacity=".7"/>`).join('')}<rect x="-11.5" y="118" width="13" height="9" rx="1" fill="#0b0b0b"/><path d="M-7.6 123.6a2.4 2.4 0 0 1 5.2 0M-6.4 124.6a1.1 1.1 0 0 1 2.8 0" fill="none" stroke="#fff" stroke-opacity=".75" stroke-width=".5"/>${rp(9,k=>`<rect x="${-10.6+(k%3)*4}" y="${129+Math.floor(k/3)*3}" width="3" height="2.2" rx=".4" fill="var(--x2)" stroke="#000" stroke-opacity=".4" stroke-width=".2"/>`)}`,
 desk:i=>`<rect x="196" y="176" width="40" height="40.3" fill="var(--c-bback)"/><polygon points="196,216.3 234.6,216.3 211.3,245.4 196,245.4" fill="var(--c-bfloor)"/><ellipse cx="219" cy="229" rx="13" ry="2.2" fill="#000" opacity=".2"/><g stroke="var(--x1)" stroke-width="1.3" stroke-linecap="round"><line x1="214" y1="183" x2="214" y2="231"/><line x1="221" y1="183" x2="221" y2="231.5"/><line x1="228.6" y1="178.5" x2="228.6" y2="223"/><line x1="214" y1="224" x2="221" y2="224" stroke-width=".8"/></g><polygon points="199.4,178.6 222.1,178.6 230.1,173.6 209.8,173.6" fill="var(--x4)"/><rect x="199.4" y="178.6" width="22.7" height="4.4" fill="var(--x5)"/><polygon points="222.1,178.6 230.1,173.6 230.1,178 222.1,183" fill="var(--x5)"/><g stroke="#000" stroke-opacity=".35" stroke-width=".3"><line x1="199.4" y1="180.8" x2="222.1" y2="180.8"/><line x1="205" y1="178.6" x2="214.6" y2="173.6"/><line x1="212" y1="178.6" x2="221" y2="173.6"/></g>`,
 room:i=>`<polygon points="${RD}" fill="var(--x1)"/><polygon points="${RP(361,370,.03,.97)}" fill="none" stroke="#000" stroke-opacity=".45" stroke-width=".5"/><polygon points="${RP(361.6,369.4,.05,.95)}" fill="#fff" opacity=".04"/>${rp(12,k=>{const f=.05+k*.082;return `<circle cx="361.6" cy="${RY(361.6,f)}" r=".45" fill="var(--x3)" opacity=".55"/><circle cx="369.6" cy="${RY(369.6,f)}" r=".55" fill="var(--x3)" opacity=".55"/>`})}`,
 exit:i=>`${exitBox('var(--x1)','#000',.4,.5)}<g stroke="var(--x2)" stroke-width=".5">${rp(6,k=>`<line x1="${246+k*5}" y1="86.4" x2="${246+k*5}" y2="98.6"/>`)}</g>`,
 dback:i=>`<g fill="none" stroke="var(--x1)"><rect x="203" y="26" width="186" height="224" stroke-width="4"/><path d="M264.3 26V250M327.7 26V250M203 62H389M203 98H389M203 132H389M203 172H389M203 212H389" stroke-width="2.2"/></g><rect x="219" y="99" width="154" height="32" fill="var(--x1)"/><rect x="219.5" y="99.5" width="153" height="31" fill="none" stroke="#fff" stroke-opacity=".1"/>${[[223,103],[369,103],[223,127],[369,127]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="1" fill="var(--x2)" stroke="#000" stroke-opacity=".4" stroke-width=".3"/>`).join('')}`,
 dfront:i=>`<rect x="374" y="140" width="3" height="66" fill="var(--x1)"/><rect x="371" y="146" width="3" height="2.2" fill="var(--x1)"/><rect x="371" y="198" width="3" height="2.2" fill="var(--x1)"/>`,
 txt:{ff:'Bahnschrift,"DIN Alternate","Arial Narrow",sans-serif',fs:9.6,fw:600,ls:1.3,up:1,y:[112.5,125.5]},gs:0},

/* 3 · Japandi */
d3:{
 wall:i=>`<defs>${noise('a'+i,'.012',4)}${noise('b'+i,'.05 .015',9)}${noise('c'+i,'.9',2)}</defs>${ov(W,'a'+i,.4)}${ov(W,'b'+i,.22)}${ov(W,'c'+i,.12)}`,
 floor:i=>`<defs>${noise('f'+i,'.5 .02',3)}</defs>${ov(FR,'f'+i,.45)}`,
 hdr:i=>`<defs>${noise('h'+i,'.004 .5',3)}</defs><rect ${HD} fill="var(--x1)"/>${ov(HD,'h'+i,.5)}<rect x="-10" y="21" width="450" height="2" fill="#000" opacity=".28"/><rect x="-10" y="3" width="450" height=".8" fill="#fff" opacity=".25"/>${rp(5,k=>`<rect x="${78+k*90}" y="3" width=".5" height="18" fill="#000" opacity=".18"/>`)}`,
 cond:i=>`<defs>${noise('c'+i,'.5 .004',7)}</defs><rect x="-8.8" y="23" width="7.6" height="93" fill="var(--x1)"/>${ov('x="-8.8" y="23" width="7.6" height="93"','c'+i,.5)}<rect x="-1.4" y="23" width=".5" height="93" fill="#000" opacity=".2"/>`,
 rdr:i=>`<defs>${noise('r'+i,'.6 .02',2)}</defs><rect x="-14" y="116" width="18" height="30" rx="1" fill="var(--x1)"/>${ov('x="-14" y="116" width="18" height="30"','r'+i,.5)}<rect x="-14" y="116" width="18" height="30" rx="1" fill="none" stroke="#000" stroke-opacity=".25" stroke-width=".4"/><circle cx="-5" cy="127" r="4.6" fill="none" stroke="var(--x2)" stroke-width=".8"/><circle cx="-5" cy="127" r="1" fill="var(--x2)"/>`,
 desk:i=>`<rect x="196" y="184" width="34.1" height="48" fill="var(--c-ndeep)"/>${rp(10,k=>`<rect x="${196.4+k*2.6}" y="184" width="1.8" height="47.9" fill="var(--x3)"/>`)}<polygon points="222.1,231.9 230.1,221.9 230.1,179 222.1,184" fill="var(--x3)"/><polygon points="222.1,231.9 230.1,221.9 230.1,179 222.1,184" fill="#000" opacity=".22"/><polygon points="${DT}" fill="var(--x4)"/><rect x="199.4" y="179.9" width="22.7" height="4.1" fill="var(--x4)"/><rect x="199.4" y="179.9" width="22.7" height="4.1" fill="#000" opacity=".1"/><polygon points="222.1,179.9 230.1,174.9 230.1,179 222.1,184" fill="var(--x4)"/><polygon points="222.1,179.9 230.1,174.9 230.1,179 222.1,184" fill="#000" opacity=".2"/>`,
 room:i=>`<polygon points="${RD}" fill="var(--x2)"/>${rp(8,k=>{const x=360.5+k*1.48;return `<line x1="${x}" y1="${RT(x)}" x2="${x}" y2="${RB(x)}" stroke="var(--x3)" stroke-width="1.05"/>`})}`,
 exit:i=>exitBox('none','var(--x6)',1.1,0),
 dback:i=>`<defs>${noise('pp'+i,'.9 .3',5)}</defs><rect x="201" y="92" width="190" height="46" fill="var(--x5)" opacity=".94"/>${ov('x="201" y="92" width="190" height="46"','pp'+i,.3)}<g stroke="var(--x6)" stroke-width=".6" opacity=".3">${rp(9,k=>`<line x1="${220+k*19}" y1="92" x2="${220+k*19}" y2="138"/>`)}<line x1="201" y1="115" x2="391" y2="115"/></g><rect x="201" y="91" width="190" height="1.6" fill="var(--x6)"/><rect x="201" y="137.4" width="190" height="1.6" fill="var(--x6)"/>`,
 dfront:i=>`<rect x="202.75" y="25.75" width="186.5" height="224.5" fill="none" stroke="var(--x6)" stroke-width="3.5"/><rect x="376" y="146" width="4" height="56" rx="1" fill="var(--x6)"/><rect x="376.8" y="148" width="1" height="52" fill="#fff" opacity=".15"/>`,
 txt:{ff:'"Yu Mincho","Hiragino Mincho ProN","Noto Serif",Georgia,serif',fs:11.5,fw:600,ls:.6,y:[112,127.5]},gs:0},

/* 4 · Mermer ve pirinç */
d4:{
 wall:i=>`<defs>${cnoise('mv'+i,'.005 .012',8,'0 0 0 0 .45 0 0 0 0 .43 0 0 0 0 .4 -7 0 0 0 1.12','turbulence')}${cnoise('mg'+i,'.009 .02',21,'0 0 0 0 .74 0 0 0 0 .6 0 0 0 0 .34 -9 0 0 0 1.04','turbulence')}${noise('mn'+i,'.02',3)}</defs>${ov(W,'mn'+i,.18)}<rect ${W} filter="url(#mv${i})" opacity=".55"/><rect ${W} filter="url(#mg${i})" opacity=".5"/><path d="M84 -20V252M-80 128H480" stroke="#000" stroke-opacity=".1" stroke-width=".5"/>`,
 floor:i=>`<defs>${cnoise('fv'+i,'.012 .03',5,'0 0 0 0 .92 0 0 0 0 .91 0 0 0 0 .9 -8 0 0 0 1.1','turbulence')}</defs><rect ${FR} filter="url(#fv${i})" opacity=".35"/>`,
 hdr:i=>`<defs>${hgrad('bg'+i,'--x1','--x2')}${vgrad('bv'+i,'--x2','--x1','--x2')}${noise('bh'+i,'.003 .9',5)}</defs><rect ${HD} fill="url(#bg${i})"/>${ov(HD,'bh'+i,.35)}<rect x="-10" y="3" width="450" height=".8" fill="#fff" opacity=".5"/><rect x="-10" y="22" width="450" height="1" fill="#000" opacity=".22"/>`,
 cond:i=>`<rect x="-6.5" y="23" width="3" height="93" fill="url(#bv${i})"/>`,
 rdr:i=>`<rect x="-15" y="115" width="20" height="32" rx="2" fill="url(#bg${i})"/><rect x="-13.6" y="116.4" width="17.2" height="29.2" rx="1.2" fill="var(--x6)"/><polygon points="-13.6,116.4 -3,116.4 -13.6,132" fill="#fff" opacity=".07"/><circle cx="-5" cy="127" r="4.6" fill="none" stroke="var(--x1)" stroke-width=".7"/>`,
 desk:i=>`<defs>${cnoise('wv'+i,'.03 .06',4,'0 0 0 0 .93 0 0 0 0 .92 0 0 0 0 .9 -9 0 0 0 1.12','turbulence',1)}</defs><rect x="${DF}" fill="var(--x4)"/><polygon points="${DS}" fill="var(--x4)"/><polygon points="${DT}" fill="var(--x4)"/><g filter="url(#wv${i})" opacity=".6"><rect x="${DF}"/><polygon points="${DS}"/><polygon points="${DT}"/></g><polygon points="${DS}" fill="#000" opacity=".35"/><polygon points="${DT}" fill="#fff" opacity=".07"/><line x1="199.4" y1="182" x2="222.1" y2="182" stroke="#fff" stroke-opacity=".25" stroke-width=".4"/>`,
 room:i=>`<defs>${noise('rw'+i,'.6 .01',5,1)}</defs><polygon points="${RD}" fill="var(--x3)"/><polygon points="${RD}" filter="url(#rw${i})" opacity=".45" style="mix-blend-mode:overlay"/><line x1="370.8" y1="86.5" x2="370.8" y2="233.2" stroke="var(--x1)" stroke-width=".9"/>`,
 exit:i=>exitBox('none','var(--x1)',1.1,.6),
 dback:i=>`<rect x="230" y="99.5" width="132" height="31" rx="1" fill="url(#bg${i})"/>${ov('x="230" y="99.5" width="132" height="31"','bh'+i,.3)}<rect x="232.5" y="102" width="127" height="26" rx=".6" fill="none" stroke="var(--x2)" stroke-width=".5"/>`,
 dfront:i=>`${[[201,24],[369,24],[201,243],[369,243]].map(([x,y])=>`<rect x="${x}" y="${y}" width="22" height="9" rx="1" fill="url(#bg${i})"/>`).join('')}<rect x="376.6" y="118" width="4" height="2.4" fill="var(--x2)"/><rect x="376.6" y="212" width="4" height="2.4" fill="var(--x2)"/><rect x="380" y="108" width="3.6" height="116" rx="1.8" fill="url(#bv${i})"/>`,
 txt:{ff:'Didot,"Bodoni MT","Bodoni 72",Georgia,serif',fs:11.2,fw:500,ls:.6,y:[112.5,125.5]},gs:.35},

/* 5 · Kamu ve klinik */
d5:{
 wall:i=>`<defs>${noise('a'+i,'1.1',5)}</defs>${ov(W,'a'+i,.12)}<rect x="-80" y="166" width="560" height="9" fill="var(--x5)"/><rect x="-80" y="166" width="560" height="1.2" fill="#fff" opacity=".5"/><rect x="-80" y="174" width="560" height="1.4" fill="#000" opacity=".15"/><rect x="-80" y="244" width="560" height="8" fill="var(--x5)" opacity=".7"/>`,
 floor:i=>`<defs>${cnoise('sp'+i,'.75',3,'0 0 0 0 .2 0 0 0 0 .22 0 0 0 0 .25 14 0 0 0 -8.2')}${cnoise('sq'+i,'.75',9,'0 0 0 0 .95 0 0 0 0 .96 0 0 0 0 .97 14 0 0 0 -8.4')}</defs><rect ${FR} filter="url(#sp${i})" opacity=".28"/><rect ${FR} filter="url(#sq${i})" opacity=".35"/>`,
 hdr:i=>`<defs>${hgrad('sa'+i,'--x1','--x4')}</defs><rect ${HD} rx="1" fill="url(#sa${i})"/><rect x="-10" y="3" width="450" height="1" fill="#fff" opacity=".6"/><rect x="-10" y="22" width="450" height="1" fill="#000" opacity=".15"/><rect x="283" y="6.5" width="26" height="13" rx="2.5" fill="#2c3238"/><rect x="286" y="9" width="20" height="8" rx="1.5" fill="#11161b"/><circle cx="296" cy="13" r="2.2" fill="#3a4550"/><circle cx="295.4" cy="12.4" r=".6" fill="#fff" opacity=".3"/>`,
 cond:i=>`<rect x="-8.5" y="23" width="7" height="93" fill="var(--x6)" stroke="#000" stroke-opacity=".16" stroke-width=".4"/><line x1="-5" y1="23" x2="-5" y2="116" stroke="#000" stroke-opacity=".12" stroke-width=".4"/><rect x="-8.5" y="23" width="1.2" height="93" fill="#fff" opacity=".5"/>`,
 rdr:i=>`<rect x="-15" y="113" width="20" height="36" rx="2.5" fill="var(--reader)" stroke="#000" stroke-opacity=".22" stroke-width=".4"/><rect x="-12.5" y="115.5" width="15" height="5" rx="1" fill="#3b444c"/><path d="M-6.6 118.6a1.6 1.6 0 0 1 3.2 0" fill="none" stroke="#fff" stroke-opacity=".8" stroke-width=".45"/>${rp(12,k=>`<rect x="${-12.4+(k%3)*4.6}" y="${122.6+Math.floor(k/3)*3.6}" width="3.6" height="2.6" rx=".6" fill="#fff" stroke="#000" stroke-opacity=".2" stroke-width=".25"/>`)}`,
 desk:i=>`<rect x="${DF}" fill="var(--x6)"/><polygon points="${DS}" fill="var(--x6)"/><polygon points="${DS}" fill="#000" opacity=".14"/><polygon points="${DT}" fill="var(--x6)"/><rect x="199.4" y="179.9" width="22.7" height="2.7" fill="#8e979e"/><polygon points="222.1,179.9 230.1,174.9 230.1,177.4 222.1,182.6" fill="#7d868d"/><rect x="196" y="226" width="26.1" height="5.9" fill="#8e979e" opacity=".5"/>`,
 room:i=>`<polygon points="${RD}" fill="var(--x3)"/><polygon points="${RP(366.6,369.4,.12,.42)}" fill="#e3edf3" stroke="var(--x4)" stroke-width=".6"/><polygon points="${RP(359.8,371.2,.86,1)}" fill="var(--x4)"/><line x1="371" y1="86.5" x2="371" y2="233.2" stroke="var(--x4)" stroke-width=".7"/>`,
 exit:i=>exitBox('#f4f5f6','#c3c8cc',.5,1),
 dback:i=>`<rect x="226" y="99" width="140" height="31" rx="3" fill="var(--x2)"/><rect x="226" y="99" width="140" height="31" rx="3" fill="none" stroke="#fff" stroke-opacity=".2" stroke-width=".5"/>`,
 dfront:i=>`<defs>${noise('k'+i,'.003 .9',5)}</defs><rect x="204" y="27" width="184" height="222" fill="none" stroke="var(--x1)" stroke-width="6"/><rect x="201" y="24" width="190" height="228" fill="none" stroke="#000" stroke-opacity=".14" stroke-width=".6"/><rect x="207" y="225" width="178" height="21" fill="var(--x4)"/>${ov('x="207" y="225" width="178" height="21"','k'+i,.4)}<path d="M375 150H380.5V196H375" fill="none" stroke="var(--x4)" stroke-width="2.4" stroke-linejoin="round"/>`,
 txt:{ff:'"Segoe UI",Arial,sans-serif',fs:11,fw:600,ls:.15,y:[112.5,125.5]},gs:0},

/* 6 · Korten ve bazalt */
d6:{
 wall:i=>`<defs>${cnoise('ca'+i,'.03',6,'0 0 0 0 .24 0 0 0 0 .09 0 0 0 0 .03 3 0 0 0 -1.2')}${cnoise('cb'+i,'.08 .006',2,'0 0 0 0 .2 0 0 0 0 .08 0 0 0 0 .03 3 0 0 0 -1.4')}${cnoise('cc'+i,'.02',14,'0 0 0 0 .85 0 0 0 0 .45 0 0 0 0 .18 3 0 0 0 -1.6')}${cnoise('cd'+i,'.5',8,'0 0 0 0 .12 0 0 0 0 .05 0 0 0 0 .02 10 0 0 0 -6.4')}${noise('cn'+i,'.9',4)}</defs><rect ${W} filter="url(#ca${i})" opacity=".8"/><rect ${W} filter="url(#cc${i})" opacity=".55"/><rect ${W} filter="url(#cb${i})" opacity=".5"/><rect ${W} filter="url(#cd${i})" opacity=".7"/>${ov(W,'cn'+i,.3)}<path d="M-26 -20V252M64 -20V252M154 -20V252M444 -20V252M-80 126H480" stroke="#000" stroke-opacity=".5" stroke-width="1.3"/><path d="M-24.8 -20V252M65.2 -20V252M155.2 -20V252M-80 127.2H480" stroke="#fff" stroke-opacity=".08" stroke-width=".6"/>`,
 floor:i=>`<defs>${noise('f'+i,'1.2',3)}${noise('g'+i,'.04',8)}</defs>${ov(FR,'f'+i,.35)}${ov(FR,'g'+i,.3)}`,
 hdr:i=>`<rect ${HD} fill="var(--x1)"/><rect x="-10" y="3" width="450" height="1.2" fill="#fff" opacity=".14"/><rect x="-10" y="12.5" width="450" height=".7" fill="#000" opacity=".3"/><rect x="-10" y="21.5" width="450" height="1.5" fill="#000" opacity=".3"/>`,
 cond:i=>`<rect x="-7.5" y="23" width="5" height="93" fill="var(--x1)"/><rect x="-7.5" y="23" width="1" height="93" fill="#fff" opacity=".12"/><rect x="-3.5" y="23" width="1" height="93" fill="#000" opacity=".25"/>`,
 rdr:i=>`<defs>${noise('ss'+i,'.004 .9',3)}</defs><rect x="-13.4" y="117.4" width="16.8" height="28.8" rx="1" fill="#000" opacity=".3"/><rect x="-13" y="117" width="16" height="28" rx=".8" fill="var(--x3)"/>${ov('x="-13" y="117" width="16" height="28"','ss'+i,.45)}<circle cx="-5" cy="126.5" r="4.6" fill="none" stroke="#000" stroke-opacity=".35" stroke-width=".7"/><circle cx="-5" cy="140" r="2.8" fill="none" stroke="#000" stroke-opacity=".3" stroke-width=".5"/>`,
 desk:i=>`<rect x="${DF}" fill="var(--x5)"/><polygon points="${DS}" fill="var(--x5)"/><polygon points="${DS}" fill="#000" opacity=".3"/><rect x="198" y="186" width="22" height="44" fill="none" stroke="#fff" stroke-opacity=".06" stroke-width=".6"/><polygon points="199.4,178.4 222.1,178.4 230.1,173.4 209.8,173.4" fill="var(--x4)"/><rect x="199.4" y="178.4" width="22.7" height="3.6" fill="var(--x4)"/><rect x="199.4" y="178.4" width="22.7" height="3.6" fill="#000" opacity=".15"/><polygon points="222.1,178.4 230.1,173.4 230.1,177 222.1,182" fill="var(--x4)"/><polygon points="222.1,178.4 230.1,173.4 230.1,177 222.1,182" fill="#000" opacity=".3"/>`,
 room:i=>`<polygon points="${RD}" fill="var(--x1)"/>${[.25,.5,.75].map(f=>`<line x1="359.8" y1="${RY(359.8,f)}" x2="371.2" y2="${RY(371.2,f)}" stroke="#000" stroke-opacity=".45" stroke-width=".6"/>`).join('')}<polygon points="371.2,86.3 370,86.9 370,232 371.2,233.5" fill="#fff" opacity=".12"/>`,
 exit:i=>exitBox('none','var(--x1)',1,0),
 dback:i=>``,
 dfront:i=>`<rect x="202.25" y="25.25" width="187.5" height="225.5" fill="none" stroke="var(--x1)" stroke-width="2.5"/><rect x="376" y="62" width="3" height="2.2" fill="var(--x1)"/><rect x="376" y="208" width="3" height="2.2" fill="var(--x1)"/><rect x="379" y="56" width="3.2" height="160" fill="var(--x1)"/>`,
 txt:{ff:'Bahnschrift,Futura,"Segoe UI",sans-serif',fs:9.8,fw:700,ls:1.8,up:1,sh:1,y:[112.5,126]},gs:0},

/* 7 · Teknoloji ofisi */
d7:{
 wall:i=>`<defs><pattern id="hx${i}" width="__HEXW__" height="__HEXH__" patternUnits="userSpaceOnUse">__HEX__</pattern>${noise('a'+i,'.7',4)}</defs><rect ${W} fill="url(#hx${i})"/>${ov(W,'a'+i,.35)}`,
 floor:i=>`<defs>${noise('f'+i,'.9',3)}${noise('g'+i,'.06',8)}</defs>${ov(FR,'f'+i,.5)}${ov(FR,'g'+i,.2)}`,
 hdr:i=>`<defs>${glow('gl'+i)}</defs><rect ${HD} fill="var(--x1)"/><rect x="-10" y="3" width="450" height=".7" fill="#fff" opacity=".12"/><rect x="-10" y="21.2" width="450" height="1.3" fill="var(--x6)" opacity=".6"/><rect class="nl" x="-10" y="20" width="450" height="4" fill="var(--x6)" filter="url(#gl${i})" opacity="0"/>`,
 cond:i=>`<rect x="-7" y="23" width="4" height="93" fill="var(--x1)"/><rect x="-7" y="23" width=".7" height="93" fill="#fff" opacity=".1"/>`,
 rdr:i=>`<rect x="-14.5" y="113" width="19" height="35" rx="3.5" fill="var(--x1)"/><polygon points="-13.5,114 -3,114 -13.5,131" fill="#fff" opacity=".07"/><circle cx="-5" cy="127" r="5.6" fill="none" stroke="var(--x6)" stroke-width="1"/><circle class="nl" cx="-5" cy="127" r="5.6" fill="none" stroke="var(--x6)" stroke-width="2.6" filter="url(#gl${i})" opacity="0"/><path d="M-7.2 127.6a2.2 2.2 0 0 1 4.4 0M-8.4 127.6a3.4 3.4 0 0 1 6.8 0" fill="none" stroke="#fff" stroke-opacity=".7" stroke-width=".5"/>`,
 desk:i=>`<rect x="${DF}" rx="1.5" fill="var(--x5)"/><rect x="${DF}" fill="#000" opacity=".05"/><polygon points="${DS}" fill="var(--x5)"/><polygon points="${DS}" fill="#000" opacity=".12"/><polygon points="${DT}" fill="var(--x5)"/><rect x="199.4" y="179.9" width="22.7" height="2.7" rx="1.3" fill="var(--x5)"/><rect x="199.4" y="182.5" width="22.7" height=".6" fill="var(--x6)" opacity=".8"/><rect class="nl" x="199" y="182" width="23" height="2.4" fill="var(--x6)" filter="url(#gl${i})" opacity="0"/>`,
 room:i=>`<polygon points="${RD}" fill="var(--x4)"/><line x1="369.6" y1="${RT(369.6)+3}" x2="369.6" y2="${RB(369.6)-3}" stroke="var(--x6)" stroke-width=".9"/><line class="nl" x1="369.6" y1="${RT(369.6)+3}" x2="369.6" y2="${RB(369.6)-3}" stroke="var(--x6)" stroke-width="2.6" filter="url(#gl${i})" opacity="0"/>`,
 exit:i=>exitBox('#141518','#000',.3,1),
 dback:i=>`<rect class="nl" x="224" y="96" width="144" height="38" rx="4" fill="#fff" filter="url(#gl${i})" opacity="0"/><rect x="228" y="99" width="136" height="31" rx="2" fill="var(--x5)"/>${[[231,102],[361,102],[231,127],[361,127]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="1.1" fill="#b9c0c6" stroke="#7d858c" stroke-width=".3"/>`).join('')}`,
 dfront:i=>`<defs><linearGradient id="mf${i}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#fff" stop-opacity=".38"/></linearGradient></defs><rect x="201" y="150" width="190" height="14" fill="url(#mf${i})"/><rect x="376.4" y="136" width="2.8" height="2" fill="var(--x1)"/><rect x="376.4" y="202" width="2.8" height="2" fill="var(--x1)"/><rect x="379" y="128" width="3" height="84" rx=".6" fill="var(--x1)"/>`,
 txt:{ff:'"Segoe UI Variable Display","Segoe UI",sans-serif',fs:10,fw:600,ls:1.5,up:1,y:[112.5,125.5]},gs:.3},

/* 8 · Akdeniz taş evi */
d8:{
 wall:i=>`<defs><pattern id="rb${i}" width="150" height="96" patternUnits="userSpaceOnUse">__RUBBLE__</pattern>${noise('a'+i,'.12',6)}${noise('b'+i,'1',2)}</defs><rect ${W} fill="url(#rb${i})"/>${ov(W,'a'+i,.4)}${ov(W,'b'+i,.25)}`,
 floor:i=>`<defs>${noise('f'+i,'.05',3)}${noise('g'+i,'1.1',8)}</defs>${ov(FR,'f'+i,.55)}${ov(FR,'g'+i,.25)}`,
 hdr:i=>`<defs>${noise('h'+i,'.004 .35',3)}</defs><rect ${HD} fill="var(--x1)"/>${ov(HD,'h'+i,.6)}<rect x="-10" y="20.5" width="450" height="2.5" fill="#000" opacity=".28"/><rect x="-10" y="3" width="450" height=".8" fill="#fff" opacity=".15"/>${rp(6,k=>`<rect x="${24+k*72}" y="10.5" width="5" height="5" fill="var(--x4)"/><rect x="${24.6+k*72}" y="11" width="1.4" height="1.4" fill="#fff" opacity=".2"/>`)}`,
 cond:i=>`<defs>${vgrad('cu'+i,'--x2','--x2','--x1')}</defs><rect x="-7.2" y="23" width="4.4" height="93" rx="2" fill="url(#cu${i})"/><rect x="-6.4" y="23" width="1" height="93" fill="#fff" opacity=".28"/>${rp(3,k=>`<rect x="-8.6" y="${42+k*26}" width="7.2" height="2" fill="var(--x4)"/>`)}`,
 rdr:i=>`<defs>${noise('p'+i,'.5',4)}</defs><rect x="-14.5" y="115.5" width="19" height="31" rx="2.5" fill="var(--reader)"/>${ov('x="-14.5" y="115.5" width="19" height="31"','p'+i,.55)}<rect x="-14.5" y="115.5" width="19" height="31" rx="2.5" fill="none" stroke="#000" stroke-opacity=".3" stroke-width=".5"/><circle cx="-5" cy="127" r="5" fill="#2a241c"/><circle cx="-5" cy="127" r="3.2" fill="none" stroke="var(--reader)" stroke-width=".6"/>${[[-12.5,118],[2.5,118],[-12.5,144],[2.5,144]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r=".7" fill="#000" opacity=".35"/>`).join('')}`,
 desk:i=>`<defs>${noise('dw'+i,'.5 .03',5,1)}</defs><rect x="${DF}" fill="var(--x3)"/><polygon points="${DS}" fill="var(--x3)"/><polygon points="${DS}" fill="#000" opacity=".3"/><g filter="url(#dw${i})" opacity=".55" style="mix-blend-mode:overlay"><rect x="${DF}"/><polygon points="${DS}"/></g><g stroke="#000" stroke-opacity=".35" stroke-width=".4"><line x1="203" y1="185" x2="203" y2="231.9"/><line x1="211" y1="185" x2="211" y2="231.9"/><line x1="217" y1="185" x2="217" y2="231.9"/></g><polygon points="199.4,177.4 222.1,177.4 230.1,172.4 209.8,172.4" fill="var(--x3)"/><polygon points="199.4,177.4 222.1,177.4 230.1,172.4 209.8,172.4" fill="#fff" opacity=".1"/><rect x="199.4" y="177.4" width="22.7" height="5.2" fill="var(--x3)"/><rect x="199.4" y="182" width="22.7" height=".6" fill="#000" opacity=".35"/><polygon points="222.1,177.4 230.1,172.4 230.1,177.6 222.1,182.6" fill="#000" opacity=".2"/>`,
 room:i=>`<defs>${noise('rw'+i,'.5 .02',5,1)}</defs><polygon points="${RD}" fill="var(--x3)"/><polygon points="${RD}" filter="url(#rw${i})" opacity=".5" style="mix-blend-mode:overlay"/>${[362.6,365.4,368.2].map(x=>`<line x1="${x}" y1="${RT(x)}" x2="${x}" y2="${RB(x)}" stroke="#000" stroke-opacity=".35" stroke-width=".45"/>`).join('')}${[.18,.8].map(f=>`<line x1="359.8" y1="${RY(359.8,f)}" x2="366" y2="${RY(366,f)}" stroke="var(--x4)" stroke-width="1.6" stroke-linecap="round"/>`).join('')}`,
 exit:i=>exitBox('none','var(--x4)',1.1,0),
 dback:i=>`<rect x="237" y="98" width="118" height="34" fill="var(--x5)"/><rect x="239.5" y="100.5" width="113" height="29" fill="none" stroke="var(--x6)" stroke-width="1.4"/><g stroke="#000" stroke-opacity=".12" stroke-width=".5"><line x1="266.5" y1="98" x2="266.5" y2="132"/><line x1="296" y1="98" x2="296" y2="132"/><line x1="325.5" y1="98" x2="325.5" y2="132"/><line x1="237" y1="115" x2="355" y2="115"/></g>${[[242.5,103.5],[349.5,103.5],[242.5,126.5],[349.5,126.5]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="1.3" fill="var(--x6)"/>`).join('')}`,
 dfront:i=>`<rect x="202.5" y="25.5" width="187" height="225" fill="none" stroke="var(--x4)" stroke-width="3"/><rect x="379" y="150" width="3" height="56" rx="1.5" fill="var(--x4)"/><circle cx="380.5" cy="150" r="2.2" fill="var(--x4)"/><circle cx="380.5" cy="206" r="2.2" fill="var(--x4)"/>`,
 txt:{ff:'"Palatino Linotype","Book Antiqua",Palatino,Georgia,serif',fs:11,fw:700,it:1,ls:.2,y:[112.6,126.4]},gs:0},

/* 9 · Klasik kütüphane */
d9:{
 wall:i=>`<defs>${noise('gp'+i,'.02',3)}${noise('gq'+i,'.6',7)}<pattern id="ws${i}" x="0" y="150" width="46" height="102" patternUnits="userSpaceOnUse"><rect width="46" height="102" fill="var(--x5)"/><rect x="5" y="10" width="36" height="84" fill="var(--x6)"/><path d="M5 94V10H41" stroke="#000" stroke-opacity=".4" fill="none" stroke-width=".8"/><path d="M41 10V94H5" stroke="#fff" stroke-opacity=".14" fill="none" stroke-width=".8"/><rect x="8.5" y="13.5" width="29" height="77" fill="none" stroke="#000" stroke-opacity=".2" stroke-width=".5"/></pattern>${noise('ww'+i,'.6 .02',5)}</defs>${ov(W,'gp'+i,.35)}${ov(W,'gq'+i,.12)}<rect x="-80" y="150" width="560" height="102" fill="url(#ws${i})"/>${ov('x="-80" y="150" width="560" height="102"','ww'+i,.35)}<rect x="-80" y="145" width="560" height="6" fill="var(--x1)"/><rect x="-80" y="145" width="560" height="1" fill="#fff" opacity=".2"/><rect x="-80" y="150.5" width="560" height="1.2" fill="#000" opacity=".35"/><rect x="-80" y="38" width="560" height="1.6" fill="var(--x2)"/>`,
 floor:i=>`<defs><pattern id="hb${i}" width="16" height="16" patternUnits="userSpaceOnUse" patternTransform="translate(296 252) scale(1 .42)"><polygon points="0,0 8,8 8,16 0,8" fill="#000" fill-opacity=".1"/><polygon points="16,0 8,8 8,16 16,8" fill="#fff" fill-opacity=".06"/><path d="M0 0L8 8L16 0M0 8L8 16L16 8M8 8V16M0 0V8M16 0V8" stroke="#000" stroke-opacity=".3" stroke-width=".5" fill="none"/></pattern>${noise('f'+i,'.5 .05',3)}</defs><rect ${FR} fill="url(#hb${i})"/>${ov(FR,'f'+i,.35)}`,
 hdr:i=>`<defs>${noise('h'+i,'.004 .45',3)}</defs><rect ${HD} fill="var(--x1)"/>${ov(HD,'h'+i,.55)}<rect x="-10" y="16.6" width="450" height="1.2" fill="var(--x2)"/><rect x="-10" y="3" width="450" height=".8" fill="#fff" opacity=".18"/><rect x="-10" y="21.5" width="450" height="1.5" fill="#000" opacity=".3"/>`,
 cond:i=>`<rect x="-8.5" y="23" width="7" height="93" fill="var(--x1)"/><rect x="-6" y="23" width="2" height="93" fill="#fff" opacity=".12"/><rect x="-2.2" y="23" width=".7" height="93" fill="#000" opacity=".3"/>`,
 rdr:i=>`<rect x="-14.5" y="115" width="19" height="32" rx="1.5" fill="var(--x2)"/><rect x="-12.6" y="117" width="15.2" height="28" rx=".8" fill="#161412"/><circle cx="-5" cy="127" r="4.4" fill="none" stroke="var(--x2)" stroke-width=".8"/><rect x="-14.5" y="115" width="19" height=".8" fill="#fff" opacity=".3"/>`,
 desk:i=>`<rect x="${DF}" fill="var(--x1)"/><rect x="198.5" y="186" width="21" height="42" fill="none" stroke="#000" stroke-opacity=".35" stroke-width=".7"/><rect x="199.2" y="186.7" width="21" height="42" fill="none" stroke="#fff" stroke-opacity=".08" stroke-width=".5"/><polygon points="${DS}" fill="var(--x1)"/><polygon points="${DS}" fill="#000" opacity=".3"/><polygon points="${DT}" fill="var(--x1)"/><polygon points="202,179.3 220.6,179.3 227.6,175.5 211,175.5" fill="var(--x4)"/><rect x="199.4" y="179.9" width="22.7" height="2.7" fill="var(--x1)"/><rect x="199.4" y="179.9" width="22.7" height=".6" fill="var(--x2)"/>`,
 room:i=>`<polygon points="${RD}" fill="var(--x3)"/>${[[.05,.45],[.52,.94]].map(([a,b])=>`<polygon points="${RP(361.6,369.4,a,b)}" fill="#000" fill-opacity=".08" stroke="#000" stroke-opacity=".3" stroke-width=".5"/><polygon points="${RP(362.4,368.6,a+.02,b-.02)}" fill="none" stroke="#fff" stroke-opacity=".15" stroke-width=".4"/>`).join('')}`,
 exit:i=>exitBox('none','var(--x2)',1.2,.6),
 dback:i=>`<line x1="258" y1="131.5" x2="334" y2="131.5" stroke="var(--sg)" stroke-width=".6"/><circle cx="296" cy="131.5" r="1.1" fill="var(--sg)"/>`,
 dfront:i=>`<rect x="202.2" y="25.2" width="187.6" height="225.6" fill="none" stroke="var(--x2)" stroke-width="2.4"/><rect x="378" y="145" width="3.5" height="56" rx="1.7" fill="var(--x2)"/><rect x="378.6" y="146" width=".9" height="54" fill="#fff" opacity=".35"/>`,
 txt:{ff:'Garamond,"EB Garamond","Times New Roman",serif',fs:10.4,fw:700,ls:.6,up:1,st:1,y:[112.5,126.5]},gs:0},

/* 10 · Biyofilik */
d10:{
 wall:i=>`<defs>${cnoise('ck'+i,'.8',9,'0 0 0 0 .25 0 0 0 0 .15 0 0 0 0 .07 9 0 0 0 -5.2')}${noise('cn'+i,'.35',2)}${cnoise('ms'+i,'.11',11,'0 0 0 0 .36 0 0 0 0 .5 0 0 0 0 .19 4 0 0 0 -1.9')}${cnoise('md'+i,'.09',12,'0 0 0 0 .06 0 0 0 0 .14 0 0 0 0 .04 -4 0 0 0 2.3')}${noise('mz'+i,'.6',4)}</defs>${ov(W,'cn'+i,.45)}<rect ${W} filter="url(#ck${i})" opacity=".55"/><rect x="34" y="42" width="152" height="190" fill="var(--x4)"/><rect x="34" y="42" width="152" height="1" fill="#fff" opacity=".2"/><rect x="38" y="46" width="144" height="182" fill="var(--x3)"/><rect x="38" y="46" width="144" height="182" filter="url(#ms${i})"/><rect x="38" y="46" width="144" height="182" filter="url(#md${i})" opacity=".8"/>${ov('x="38" y="46" width="144" height="182"','mz'+i,.45)}<rect class="nl" data-k=".55" x="38" y="46" width="144" height="182" fill="#000" opacity="0"/><rect x="38" y="46" width="144" height="3" fill="#000" opacity=".25"/>`,
 floor:i=>`<defs>${noise('f'+i,'.7 .02',3)}</defs>${ov(FR,'f'+i,.45)}`,
 hdr:i=>`<defs>${noise('h'+i,'.003 .7',3)}</defs><rect ${HD} rx="1" fill="var(--x1)"/>${ov(HD,'h'+i,.45)}<rect x="-10" y="21.2" width="450" height="1.8" fill="#000" opacity=".2"/>${rp(9,k=>`<rect x="${30+k*48}" y="3" width=".5" height="18" fill="#000" opacity=".12"/>`)}`,
 cond:i=>`<defs>${noise('c'+i,'.5 .004',7)}</defs><rect x="-8" y="23" width="6" height="93" rx="1" fill="var(--x6)"/>${ov('x="-8" y="23" width="6" height="93"','c'+i,.45)}`,
 rdr:i=>`<defs>${noise('r'+i,'.6 .02',2)}</defs><rect x="-14" y="116" width="18" height="30" rx="4" fill="var(--reader)"/>${ov('x="-14" y="116" width="18" height="30"','r'+i,.5)}<rect x="-14" y="116" width="18" height="30" rx="4" fill="none" stroke="#000" stroke-opacity=".2" stroke-width=".4"/><circle cx="-5" cy="127" r="4.6" fill="none" stroke="var(--x6)" stroke-width=".9"/><path d="M-7 129c1-3 3-4 4-4" stroke="var(--x6)" stroke-width=".7" fill="none" stroke-linecap="round"/>`,
 desk:i=>`<rect x="${DF}" fill="var(--desk-front)"/><g stroke="#000" stroke-opacity=".08" stroke-width=".4">${rp(20,k=>`<line x1="196" y1="${184+k*2.4}" x2="222.1" y2="${184+k*2.4}"/>`)}</g><polygon points="${DS}" fill="var(--desk-side)"/><polygon points="${DT}" fill="var(--desk-top)"/><rect x="199.4" y="179.9" width="22.7" height="2.7" fill="var(--desk-edge)"/><g stroke="#000" stroke-opacity=".12" stroke-width=".25">${rp(8,k=>`<line x1="${199.6+k*2.8}" y1="179.9" x2="${199.6+k*2.8}" y2="182.6"/>`)}</g>`,
 room:i=>`<defs>${noise('rw'+i,'.6 .01',5,1)}</defs><polygon points="${RD}" fill="var(--x1)"/><polygon points="${RD}" filter="url(#rw${i})" opacity=".5" style="mix-blend-mode:overlay"/><polygon points="371.2,86.3 370,86.9 370,232 371.2,233.5" fill="#fff" opacity=".18"/>`,
 exit:i=>exitBox('none','var(--x4)',1.2,1.6),
 dback:i=>`<defs>${noise('pw'+i,'.5 .03',5)}</defs><rect x="231" y="98" width="130" height="33" rx="6" fill="var(--x5)"/>${ov('x="231" y="98" width="130" height="33"','pw'+i,.4)}<rect x="233.5" y="100.5" width="125" height="28" rx="4.5" fill="none" stroke="#3a2a1a" stroke-opacity=".4" stroke-width=".5"/>`,
 dfront:i=>`<rect x="202.5" y="25.5" width="187" height="225" fill="none" stroke="var(--x4)" stroke-width="3"/><rect x="377" y="140" width="4.5" height="60" rx="2.2" fill="var(--x4)"/>`,
 txt:{ff:'"Segoe UI","Trebuchet MS",sans-serif',fs:11,fw:700,ls:.2,y:[112.6,126]},gs:0}
};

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
