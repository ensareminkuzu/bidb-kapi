/* ===== YÖNLENDİRME TABELASI senaryoları: hepsi Marmara 7 (Bilgi işlem merkezi) tarifi + farklı B.yon konumları ===== */
const T7={wall:'modul',wo:{led:1},floor:'epoksi',cond:'kanal',rdr:'gercek',desk:'panel',room:'dikey',exit:'ince',frame:'cercevesiz',manif:'qr',sign:'harf',handle:'yassi',ho:{led:1},
  txt:{ff:'"Segoe UI Variable Display","Segoe UI",sans-serif',fs:10,fw:600,ls:1.5,up:1,y:[112.5,125.5]}};
const SK={
 d1:mkSK({...T7,yon:[{x:40,y:40,w:108,fs:5.4,lh:8.6,baslik:1,grup:'hepsi'}]}),
 d2:mkSK({...T7,yon:[{x:128,y:84,w:62,fs:3.6,lh:5.4,grup:'hepsi'}]}),
 d3:mkSK({...T7,yon:[{x:395,y:52,w:41,fs:2.6,lh:4.6,grup:'hepsi'}]}),
 d4:mkSK({...T7,yon:[{x:70,y:56,w:84,fs:4.4,lh:6.9,baslik:1,grup:'sol'},{x:395,y:92,w:42,fs:3.2,lh:5,grup:'sag'}]})
};
