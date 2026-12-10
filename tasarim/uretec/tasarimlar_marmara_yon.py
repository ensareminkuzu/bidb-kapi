# MARMARA + YÖNLENDİRME A: Marmara on tasarımın aynısı, sol duvarda cam yönlendirme panosu (senaryo A) ile.
# Renkler ve parça seçimleri tasarimlar_marmara.py/.js'ten gelir; tabela yon_A.js'te.
import os, runpy
M = runpy.run_path(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'tasarimlar_marmara.py'))
BASLIK = 'Kapı kontrolü · Marmara + yönlendirme tabelası'
H1 = 'Kapı kontrolü · Marmara on tasarım, cam yönlendirme panosuyla'
LEAD = ('Marmara on tasarımın hepsinde sol duvarda <b>cam yönlendirme panosu</b> var; her temada kendi cam türü, montajı, başlığı, rengi ve ölçüsüyle. '
        'Füme, şeffaf, buzlu ve arkadan boyalı cam; çelik tutucu, asma ray, kıskaç ya da alüminyum profil. Kapı açılınca cam kanat panonun önünden geçer. '
        '<b>Açık tema gündüz</b>, <b>koyu tema gece</b>.')
JS = ['parcalar.js', 'tasarimlar_marmara.js', 'yon_tema.js']   # yon_A.js: herkese aynı pano (eski)
LOGO = M['LOGO']
P = M['P']
