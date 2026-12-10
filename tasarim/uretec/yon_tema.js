/* Temaya göre yönlendirme panosu: her Marmara tasarımı kendi cam türü, montajı, başlığı, rengi ve ölçüsüyle.
   tasarimlar_marmara.js'ten SONRA yüklenir; her tasarımın duvar katmanına kendi panosunu ekler. Konum: sol duvar (kapı ile okuyucu arası). */
const BAHN_Y='Bahnschrift,"Segoe UI",sans-serif';
/* SABİT (kullanıcı): konum, en, boy ve yazı büyüklüğü bütün temalarda aynı; cam, montaj, başlık, vurgu, renk, yazı tipi değişir */
const YS={x:40,y:40,w:108,h:134,fs:5.4};
const YON_TEMA={
 /* 1 traverten: üst asma ray, lacivert başlık bandı, sıcak buzlu cam */
 d1:[{...YS,cam:'buzlu',montaj:'ray',baslik:'bant',vurgu:'kapsul',rx:.8}],
 /* 2 antrasit cephe: alüminyum profilli füme cam, dar ve uzun, büyük harf, beyaz şerit vurgu, gece kenar ışığı */
 d2:[{...YS,cam:'fume',montaj:'cerceve',baslik:'yazi',vurgu:'bant',ff:BAHN_Y,up:1,ls:.25,rx:.4,led:1}],
 /* 3 bej beton: arkadan boyalı taş rengi cam (gece de gündüzkü renkler: sabit bej zemin + lacivert yazı; gece hafif kararır, arkadan sıcak ışık), büyük yuvarlak köşe, görünmez montaj */
 d3:[{...YS,cam:'boyali',koyu:0,renk:'#f1e9dc',yazi:'#093b6e',chip:'#093b6e',chipYazi:'#f1e9dc',led:1,ledRenk:'#fff1d8',geceKarart:.14,montaj:'gizli',baslik:'logo',vurgu:'kapsul',rx:6}],
 /* 4 saçak gölgesi: geniş yatay şeffaf cam, üst-alt alüminyum kıskaç, sade vurgu */
 d4:[{...YS,cam:'seffaf',montaj:'kiskac',baslik:'logo',vurgu:'yalin',rx:0}],
 /* 5 perdahlı beton · lacivert: arkadan lacivert boyalı cam, beyaz yazı, çelik tutucular */
 d5:[{...YS,cam:'boyali',renk:'var(--x1)',chipYazi:'var(--x1)',montaj:'vida',baslik:'logo',vurgu:'kapsul',rx:1.2}],
 /* 6 yerleşke meydanı: şeffaf cama doğrudan harfler, büyük harf, lacivert şerit vurgu */
 d6:[{...YS,cam:'seffaf',montaj:'vida',baslik:'yazi',vurgu:'bant',ff:BAHN_Y,up:1,ls:.35,rx:.3}],
 /* 7 bilgi işlem merkezi: premium buzlu cam, çelik tutucular, logolu başlık, gece mavi kenar ışığı */
 d7:[{...YS,cam:'buzlu',montaj:'vida',baslik:'logo',vurgu:'kapsul',led:1,ledRenk:'var(--acc)'}],
 /* 8 beyaz cephe: en sade — küçük, ince yazı, şeffaf cam, görünmez montaj, ayraçsız */
 d8:[{...YS,cam:'seffaf',montaj:'gizli',baslik:'yazi',vurgu:'yalin',fw:500,ls:.15,ayrac:0,rx:.3,kenar:0}],
 /* 9 brüt beton · granit: alüminyum profilli buzlu cam, lacivert başlık bandı, şerit vurgu */
 d9:[{...YS,cam:'buzlu',montaj:'cerceve',baslik:'bant',vurgu:'bant',rx:.5}],
 /* 10 kalıp izli · şampanya: şampanya alüminyum kıskaçlı buzlu cam, keskin köşe */
 d10:[{...YS,cam:'buzlu',montaj:'kiskac',baslik:'logo',vurgu:'kapsul',rx:0}]
};
for(const k in YON_TEMA){const w0=SK[k].wall;SK[k].wall=i=>w0(i)+YON_TEMA[k].map(o=>B.yon(i,o)).join('')}
