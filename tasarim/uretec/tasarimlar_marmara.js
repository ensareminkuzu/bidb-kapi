/* Kapıda güvenlik çizgisi yok (kullanıcı gereksiz buldu): manif 'qr' (logo ve başlığın altında temsili karekod; kapı gerçekte karekodla açılıyor). Duvar şeridi de kaldırıldı.
   Tabela: kullanıcı isteğiyle hepsi zeminsiz (sign:'harf'): logo + ayraç + yazı doğrudan camda. */
/* ===== MARMARA: Marmara Üniversitesi kurumsal laciverti + yeni yerleşke mimarisi (renkler tasarimlar_marmara.py içinde) =====
   Yerleşkeden alınanlar: geniş koyu saçaklar (ho.sacak), dikey modüler cephe ızgarası (wall:'modul'),
   girişteki delikli kafes (sign/manif:'kafes'), granit parke meydan (granit zemin + sık derz), antrasit metal + bej taş tonları. */
const T_SEGOE='"Segoe UI Variable","Segoe UI",sans-serif';
const T_BAHN='Bahnschrift,"Segoe UI",sans-serif';
const SK={
 d1:mkSK({wall:'kum',floor:'granit',cond:'kanal',rdr:'gercek',desk:'panel',room:'duz',exit:'kutu',frame:'ince',manif:'qr',sign:'harf',handle:'boru',ho:{sacak:1},
   txt:{ff:T_SEGOE,fs:11,fw:600,ls:.2,y:[112.6,125.8]}}),
 d2:mkSK({wall:'modul',floor:'granit',cond:'kanal',rdr:'gercek',desk:'panel',room:'dikey',exit:'ince',frame:'tam',manif:'qr',sign:'harf',handle:'D',ho:{sacak:1},
   txt:{ff:T_BAHN,fs:10.2,fw:600,ls:1.2,up:1,y:[111.8,124.6]}}),
 d3:mkSK({wall:'panel',floor:'porselen',cond:'kanal',rdr:'gercek',desk:'panel',room:'cizgili',exit:'kutu',frame:'cercevesiz',manif:'qr',sign:'harf',handle:'yassi',
   txt:{ff:T_SEGOE,fs:10.8,fw:600,ls:.3,y:[112.6,125.6]}}),
 d4:mkSK({wall:'brut',floor:'cila',cond:'yuvarlak',rdr:'gercek',desk:'panel',room:'camli',exit:'ince',frame:'ince',manif:'qr',sign:'harf',handle:'boru',ho:{sacak:1},
   txt:{ff:T_SEGOE,fs:10.8,fw:600,ls:.3,y:[112.4,125.4]}}),
 d5:mkSK({wall:'cila',floor:'vinil',cond:'kanal',rdr:'gercek',desk:'panel',room:'duz',exit:'kutu',frame:'tam',manif:'qr',sign:'harf',handle:'D',ho:{sensor:1},
   txt:{ff:'"Segoe UI",Arial,sans-serif',fs:10.8,fw:700,ls:.15,y:[112.4,125.4]}}),
 d6:mkSK({wall:'modul',floor:'granit',cond:'kanal',rdr:'gercek',desk:'panel',room:'cizgili',exit:'ince',frame:'cercevesiz',manif:'qr',sign:'harf',handle:'boru',ho:{sacak:1},
   txt:{ff:T_BAHN,fs:10,fw:700,ls:1.6,up:1,sh:1,y:[112.4,125.8]}}),
 d7:mkSK({wall:'modul',wo:{led:1},floor:'epoksi',cond:'kanal',rdr:'gercek',desk:'panel',room:'dikey',exit:'ince',frame:'cercevesiz',manif:'qr',sign:'harf',handle:'yassi',ho:{led:1},
   txt:{ff:'"Segoe UI Variable Display","Segoe UI",sans-serif',fs:10,fw:600,ls:1.5,up:1,y:[112.5,125.5]}}),
 d8:mkSK({wall:'cila',floor:'terrazzo',cond:'yuvarlak',rdr:'gercek',desk:'panel',room:'dikey',exit:'ince',frame:'cercevesiz',manif:'qr',sign:'harf',handle:'yassi',
   txt:{ff:T_SEGOE,fs:10.4,fw:500,ls:1.4,up:1,y:[112.4,125.6]}}),
 d9:mkSK({wall:'brut',floor:'granit',cond:'kanal',rdr:'gercek',desk:'panel',room:'camli',exit:'kutu',frame:'ince',manif:'qr',sign:'harf',handle:'D',ho:{sacak:1},
   txt:{ff:'"Segoe UI",Arial,sans-serif',fs:10.6,fw:700,ls:.15,y:[111.8,124.4]}}),
 d10:mkSK({wall:'kalip',floor:'porselen',cond:'kanal',rdr:'gercek',desk:'panel',room:'duz',exit:'kutu',frame:'tam',manif:'qr',sign:'harf',handle:'boru',ho:{sacak:1},
   txt:{ff:T_SEGOE,fs:10.8,fw:600,ls:.3,y:[112.4,125.4]}})
};
