# YÖNLENDİRME TABELASI denemeleri: Marmara 7 (Bilgi işlem merkezi) temel alınır, yalnızca cam yönlendirme tabelasının
# konumu ve boyutu değişir. Karar verilince seçilen tabela diğer dokuz tasarıma uygulanacak.
# Parça: B.yon (parcalar.js). Senaryolar: tasarimlar_yon.js.
import os, runpy
M = runpy.run_path(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'tasarimlar_marmara.py'))
d7 = [p for p in M['P'] if p[0] == 'd7'][0]
BASLIK = 'Kapı kontrolü · Yönlendirme tabelası seçenekleri'
H1 = 'Kapı kontrolü · Cam yönlendirme tabelası için dört senaryo'
LEAD = ('Temel: Marmara 7 · <b>Bilgi işlem merkezi</b>. Dördünde de aynı cam tabela var; değişen <b>konum, boyut ve yazı büyüklüğü</b>. '
        'Tabela ön duvarda, kapı açılınca cam kanat önünden geçer. Sağ oklu birim (Yazılım Geliştirme) üstte ve oku sağda, '
        'sol oklu birimler altta ve okları solda. <b>Açık tema gündüz</b>, <b>koyu tema gece</b>.')
JS = ['parcalar.js', 'tasarimlar_yon.js']
LOGO = M['LOGO']
_, _, _, mat, els, ff, rad, day, no, fl = d7
P = [
 ('d1', 'A · Büyük pano, sol duvar', 'Kart okuyucu ile kapı arasında, göz hizasından biraz yukarıda geniş cam pano. Başlıklı, bütün birimler rahat okunur.', mat, 'Cam pano yaklaşık 108×118 birim · yazı 5.4 · başlık: Bilgi İşlem Daire Başkanlığı', ff, rad, day, no, fl),
 ('d2', 'B · Kompakt, kapının yanında', 'Kapının hemen solunda, göz hizasında küçük cam levha. Başlıksız, yazılar küçük; yakından okunur.', mat, 'Cam levha yaklaşık 62×66 birim · yazı 3.6 · başlıksız · kapı kasasına yakın', ff, rad, day, no, fl),
 ('d3', 'C · Dar dikey şerit, kapının sağı', 'Kapının sağındaki dar duvarda ince uzun cam şerit. En az yer kaplar; yazılar ancak yakından okunur.', mat, 'Cam şerit yaklaşık 41×62 birim · yazı 2.6 · başlıksız · kapının sağı', ff, rad, day, no, fl),
 ('d4', 'D · İki parça: yöne göre ayrılmış', 'Sağa giden tek birim kapının sağında küçük levhada, sola gidenler sol duvarda başlıklı orta boy panoda. Ok yönü ile tabelanın yeri uyumlu.', mat, 'Sol duvar: yaklaşık 84×86 birim, yazı 4.4, başlıklı · sağ duvar: yaklaşık 42×12 birim, yazı 3.2', ff, rad, day, no, fl),
]
