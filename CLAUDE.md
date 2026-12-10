# BİDB Kapı Kontrol — proje talimatı

Bu dosya projenin haritasıdır. Her oturumda önce burayı oku, dosyaları baştan analiz etme.
Bir revizyon bu dosyadaki bilgiyi değiştirirse (yeni dosya, yeni kural, yeni koordinat, yeni parça), aynı turda bu dosyayı da güncelle.

## 1. Amaç

.NET 10 / C# ile yazılacak bir Windows masaüstü uygulaması. Bilgi İşlem Daire Başkanlığı girişindeki sürgülü cam kapıyı uzaktan açıp kapatır.

**Kapı ve linkler**
- Linkler appsettings dosyasından okunur. Parametre almazlar, yanıt beklenmez.
- **Kapıyı aç:** önce açma linki çağrılır. 3 saniye sonra kontrol amaçlı kapatma linki çağrılır.
- Kapı kendiliğinden kapanır. **Kapıyı kapat** butonu elle kapatmak içindir.
- Link hata verirse uygulama sessiz kalır.

**Kapının fiziği**
- Tek kanatlı sürgülü cam kapı, duvarın önünde durur ve sola açılır.

**Zamanlama**
- Açılma 6 sn: önce 4 sn hızlı, sonra 2 sn yavaş.
- Açık kalma 4 sn.
- Kapanma 5 sn: önce 3,5 sn hızlı, sonra 1,5 sn yavaş.

**Tema**
- İlk açılışta Windows temasını izler, sonra kullanıcının seçimini hatırlar.
- Açık tema gündüzdür (güneş ışığı), koyu tema gecedir (lambalar). İkisi arasında yumuşak geçiş olur.

**Durum:** Şu an tasarım aşamasındayız (HTML/SVG maketler). Kullanıcı istemeden WPF/C# koduna başlama.

## 2. Gerçek mekân bilgileri (DEĞİŞTİRME)

Tasarımlar gerçek binaya sadık olmalı.

**Malzemeler**
- Ön duvar **beton**. Tasarımlar yalnızca yüzey işlemini değiştirebilir: brüt, panel, kalıp izli, kumlanmış, perdahlı.
- Oda kapısı **alüminyum**. Rengi değişebilir: doğal, siyah, şampanya, bronz eloksal. Ahşap ya da başka malzeme olamaz.
- Masa **ahşap** ve **dolu ön panelli** bir masa (parça adı `panel`; kamu tasarımlarında 1 ve 9 numaradaki gibi). İnce metal ayaklı, çıtalı ya da blok masa olmaz. Yalnızca ahşabın tonu değişebilir.
- Giriş kapısı cam. Üstünde alüminyum mekanizma kutusu var.
- Kart okuyucu: dikey dikdörtgen, koyu lacivert/siyah parlak ön yüz, yuvarlak köşeler. Üstte mavi LCD ekran (yazı ve saat), ortada temassız kart simgesi, altta marka yazısı. Parça adı `B.rdr.gercek`; marka logosu çizilmez.

**Tasarım havası**
- Kurum Bilgi İşlem Daire Başkanlığı. Hava modern, premium, sade bir kamu kurumu olmalı; uçuk konseptler olmaz.
- Neon ya da fantezi renk olmaz (örneğin mor duvar). Kullanıcı bunları reddetti.

**Sahnede her zaman bulunacak detaylar**
- Konumları ve işlevleri sabit. Biçimleri değişebilir.
- Eleman listesi:
  - cam kapı ve üstündeki mekanizma kutusu
  - kart okuyucu ve okuyucudan mekanizmaya giden kablo kanalı
  - sol duvardaki girinti ve içindeki masa
  - sağ duvardaki alüminyum oda kapısı ve kolu (kol bel hizasında, cam kapıya yakın, ucu koridorun sonuna bakar)
  - T ile biten koridor
  - acil çıkış tabelası
  - camdaki kurumsal kilit: solda saydam üniversite logosu (`tasarim/varlik/logo-saydam.png`), ince dikey ayraç, sağda iki satır "Bilgi İşlem / Daire Başkanlığı". BİDB'nin ayrı bir logosu yok; resmî sitesi (bidb.marmara.edu.tr) bu düzeni kullanıyor. Logo ile yazı ayrı ayrı durmaz. Tabelanın zemini olmaz (panel, plaka, kafes bandı yok): logo, ayraç ve lacivert yazı doğrudan camdadır (`sign:'harf'`). Gece yazı açık renge döner (`sg` gece düzeltmesi `#dfe8f3`).
  - camda, logo ve başlığın altında kapıyı açan karekod (temsili)
  - "Kapıyı aç" basılınca okuyucudan motora giden sinyal animasyonu
- Kullanıcının sözü: "kapı masa girinti koridor gibi detayları asla değiştirme".

**Kurum ve renk**
- Kurum Marmara Üniversitesi. Kurum laciverti logodan ölçüldü: `#093b6e` (Pantone 541 C'ye yakın). Resmî kimlik rehberinin renk sayfası okunamadı; kesin kodu kullanıcı doğrulayabilir.
- Yeni yerleşke mimarisi (kullanıcı fotoğrafı): antrasit metal cephe ve geniş koyu saçaklar, bej taş kaplama, siyah camlar, dikey modüler cephe ızgarası, girişte delikli kafes duvar ve basamaklı kemer, gri granit parke meydan. Bunlar ilham kaynağıdır; ön duvar yine beton kalır.

**Yerleşim:** Kullanıcı butonlu **B yerleşimini** seçti: 760×600 pencere, üstte sahne, altta durum, ipucu ve iki buton. Sahne içi kontroller (karta tıklayınca açılma gibi) reddedildi.

## 3. Çalışma düzeni

**Klasör ve doğrulama**
- Tüm maketler `tasarim/` klasöründe.
- Her sürümü yerleşik tarayıcıda aç. Konsol hatalarına bak, gündüz ve gece modunu, kapı açılmasını dene.
- Sonra claude.ai artifact olarak yayınla ve kullanıcıya Türkçe yanıt ver.

**"Kaydet" denince**
- Çalışma dosyasının `-v1` kopyasını al: başlığa "v1" ekle.
- Kopyayı ayrı bir artifact olarak yayınla. Bu sabit kopyalara bir daha dokunma.
- Yeni işi yeni bir dosyada sürdür.

**Hafıza:** Kararlar `C:\Users\ensar\.claude\projects\D--Sandbox-BIDB-Kapi\memory\kapi-tasarim-kararlari.md` dosyasında tutulur.

## 4. Dosya haritası

### Üretici (tasarim/uretec/)

Tasarım sayfaları elle yazılmaz, bu üreticiyle üretilir.

| Dosya | Görevi |
|---|---|
| `uret.py` | Üretici. `python uret.py tasarimlar_kamu.py ../kapi-kamu10.html`. Taban olarak `../kapi-sade5.html` dosyasını alır. CSS'i, renk değişkenlerini, gece renklerini, zemin derz çizgilerini ve sayfa metnini üretir. JS'i ekler. |
| `cerceve.js` | Ortak çerçeve, her sayfada aynıdır. İçeriği: yardımcılar (`noise`, `cnoise`, `ov`, `RY`, `RP` …), özgün elemanları bulup gizleme, yeni biçimleri aynı yere yerleştirme, gündüz ışığı (pencereden güneş), gece ışığı (hale, zemine düşen ışık konisi, yansıma, LED parıltısı), `.nl` sınıfı (gece görünen ışıklar), tema geçişi ve "hepsini geceye al" düğmesi. |
| `parcalar.js` | Parça kütüphanesi (`B.wall`, `B.floor`, `B.hdr`, `B.cond`, `B.rdr`, `B.desk`, `B.room`, `B.exit`, `B.door.frame/manif/sign/handle`) ve `mkSK(tarif)`. Gerçek malzeme kuralı burada kodlu. |
| `tasarimlar_marmara.js` / `tasarimlar_marmara.py` | Marmara on tasarımı (güncel çalışma seti): kurum laciverti ve yerleşke mimarisi. `python uret.py tasarimlar_marmara.py ../kapi-marmara-rev.html`. |
| `tasarimlar_yon.py` / `tasarimlar_yon.js` | Cam yönlendirme tabelası denemeleri: Marmara 7 temel, 4 senaryo (A büyük pano sol, B kompakt kapı yanı, C dar dikey sağ, D iki parça yöne göre). `python uret.py tasarimlar_yon.py ../kapi-yonlendirme.html`. Karar verilince seçilen `yon` tarifi Marmara setinin tamamına eklenecek. |
| `tasarimlar_marmara_yon.py` + `yon_tema.js` | Marmara on tasarım + temaya göre yönlendirme panosu (güncel çalışma). Renk ve parçalar `tasarimlar_marmara.*`ten gelir; `yon_tema.js` (`YON_TEMA.d1..d10`) her tasarımın duvarına kendi panosunu ekler, `tasarimlar_marmara.js`'ten sonra yüklenir. `yon_A.js` (herkese aynı pano, `YON_VARSAYILAN`) eski seçenek. `python uret.py tasarimlar_marmara_yon.py ../kapi-marmara-yon.html`. |
| `tasarimlar_kamu.js` | Kamu on tasarımının parça seçimleri (`SK.d1..d10 = mkSK({...})`). |
| `tasarimlar_kamu.py` | Aynı tasarımların ad, açıklama, gündüz renkleri, gece düzeltmeleri ve zemin derzi. Ayrıca `BASLIK`, `H1`, `LEAD`, `JS` listesi ve `LOGO` yolu. |
| `../varlik/logo.png` | Üniversite logosunun özgünü (250×253, beyaz arka plan). |
| `../varlik/logo-saydam.png` | Kullanılan logo: dış beyazı saydam (içindeki beyaz yazılar korunur). `python saydam_logo.py ../varlik/logo.png ../varlik/logo-saydam.png` ile üretilir. `uret.py` data URI olarak gömer; `cerceve.js` kilidi kurar: logo (arka plan dairesi yok) + ayraç + sola yaslı yazı, tabela bandında x=296 çevresinde ortalı; toplam genişlik 114'ü aşarsa yazı küçülür (sağdaki koyu oda kapısının önüne taşmasın); genişlik canvas ile ölçülür. |
| `eski/` | Önceki üreticilerin arşivi: `gen5.py`, `gen_gg.py`, `gen10gg.py`, `skins.js`, `skins_on.js`, `tasarimlar_on.py`. Gerçek malzeme kuralından önce yapıldılar. Yalnızca başvuru içindir. |

**Yeni tasarım seti eklemek için**
- `tasarimlar_X.py` dosyasını oluştur; `tasarimlar_kamu.py` dosyasını kopyala, renkleri ve metinleri değiştir.
- `tasarimlar_X.js` dosyasını oluştur ve `JS = ['parcalar.js', 'tasarimlar_X.js']` yap.
- Gerekirse `parcalar.js` dosyasına yeni parça ekle; bu dosyadaki parça listesini de güncelle.

**Renk değişkenleri** (`tasarimlar_*.py`, gündüz)
- Sahne: `wall` ön duvar, `cwall` koridor duvarı, `cback` koridor sonu, `cfloor` zemin, `cceil` tavan, `desk` masa ahşabı.
- Metal: `alu1`, `alu2` alüminyumun açık ve koyu tonu; `dframe` koyu çerçeve.
- Okuyucu ve ışık: `reader` okuyucu, `L` gece lamba rengi.
- Kapı: `glass` cam, `frost` buzlu bant, `ds` kapı çizgileri, `sg` tabela yazısı.
- Arayüz: `acc` vurgu ve buton, `w` arayüz zemini, `t` arayüz yazısı.
- Serbest: `x1`–`x6` (`x1` tabela paneli, `x2` kapı kolu, `x3` güvenlik çizgisi ve şerit rengi; diğerleri tasarıma göre).
- Gece renkleri `night()` ile otomatik türetilir. Elle düzeltmek gerekirse `{...}` sözlüğüne yaz; örneğin buzlu bant gece koyulaşınca `sg` açık renk olmalı.

**Parça seçenekleri** (`mkSK` tarifi)
- `wall`: brut | panel | kalip | kum | cila | modul (yerleşkedeki dikey modüler cephe ızgarası). Ek seçenek `wo:{led, serit}`. `serit` cam kapının arkasından çizgi gibi göründüğü için Marmara setinde kullanılmıyor.
- `floor`: cila | terrazzo | porselen | epoksi | vinil | granit.
- `ho` (mekanizma): `{sensor, led, sacak}` (`sacak`: yerleşke saçağı gibi koyu alt dudak ve duvara düşen gölge).
- `cond` (kablo kanalı): kanal | yuvarlak.
- `rdr` (okuyucu): **yalnızca gercek** (binadaki cihaz). `siyahcam`, `alu` ve `beyaz` arşiv için kodda duruyor; kullanma.
- `desk` (masa): **yalnızca panel** (gerçek masa). `ayakli`, `citali` ve `blok` arşiv için kodda duruyor; kullanma.
- `room` (oda kapısı): duz | cizgili | camli | dikey.
- `exit` (acil çıkış kutusu): kutu | ince.
- `yon` (cam yönlendirme tabelası, ön duvarda, duvar katmanında): dizi `[{x, y, w, fs, lh, baslik, grup:'hepsi'|'sag'|'sol'}]`. Birim listesi ve ok yönleri `YON` sabitinde (parcalar.js). Sağ oklu satırlar üstte, ok sağda; sol oklular altta, ok solda. Biçim parametrik (`B.yon`), temaya göre değişir: `cam` buzlu|seffaf|fume|boyali, `montaj` vida|kiskac|ray|cerceve|gizli, `baslik` logo|bant|yazi|0, `vurgu` kapsul|bant|yalin; renkler `renk, yazi, chip, chipYazi, bant` (CSS değişkeni olabilir: `--x1`, `--c-back`, `--sg`…), `led` gece kenar ışığı, `ff/fw/ls/up/rx/ayrac/kenar`. Eski düz biçim `stil:'sade'` (`B.yonSade`). **Sabit (kullanıcı):** konum, en, boy ve yazı büyüklüğü bütün temalarda aynı: `YS={x:40,y:40,w:108,h:134,fs:5.4}` (yon_tema.js). `h` verilince satır aralığı panoya sığacak şekilde hesaplanır. Şeffaf ve buzlu cam tonu `--frost`'tan gelir ki gece koyulaşsın ve açık yazı okunsun. Tabela zemini için `--c-back` gibi koridor renklerini kullanma: gece aydınlık kalır, yazı okunmaz. Renkli zemin gerekirse taban `--frost` + `ton` (renk tülü) kullan. Tabela duvar katmanında üretilir ama `cerceve.js` onu güneş ve gece ışık katmanlarının üstüne taşır; kapı kanadının altında kalır. Not: sol duvardaki tabela kapı açılınca kanadın (logo, karekod) arkasında kalır; kapının sağı (x≈395..437) bu yoldan etkilenmez.
- Cam kapı:
  - `frame`: cercevesiz | ince | tam
  - `manif` (güvenlik işareti yerine): **Marmara setinde yalnızca `qr`.** Kullanıcı kapıdaki çizgileri ve imzayı istemedi. `qr`: logo ve başlığın altında temsili karekod (okunamaz, yalnızca görünüm; kapı gerçekte camdaki karekodla açılıyor). 21×21 modül, beyaz etiket, x=296 ortalı, y≈140..164 (`QR`, `qrSvg` parcalar.js). yok | imza | nokta | serit | kumlama | cizgi | kafes arşivde.
  - `sign` (tabela): buzlu | plaka | panel | isikli | harf | kafes (yerleşke girişindeki delikli kafesten; desen rengi `x5`). Ek seçenek `so:{bar, line}`.
  - `handle` (kol): boru | yassi | D
- `txt` (tabela yazısı): `{ff, fs, fw, ls, y:[y1,y2], up, it, sh, st}`.

### Taban ve sayfalar (tasarim/)

- `kapi-sade5.html`: üreticinin tabanı. İçinde sahne SVG'si (`<template id="tpl">`), kapı hareket motoru (`profile()`, `at()`, `makeDoor()`), B yerleşimi ve sığdırma kodu var. **Sahne geometrisini değiştirmek gerekirse burayı düzenle.**
- `*-v1.html`, `kapi-standart-v1..v4.html` ve benzerleri sabit kopyalardır, dokunma.

## 5. Sahne koordinatları

SVG `viewBox` değeri `-36 0 476 252`. `fill()` işlevi viewBox'ı sahneyi dolduracak kadar genişletir.

| Eleman | Konum / seçici |
|---|---|
| Ön duvar | `.xwall` (dokular `-80..480 × -20..252` alanına çizilir) |
| Ön zemin | `.xfloor` (y ≥ 252) |
| Koridor tavanı | `polygon[points="206,30 386,30 330,86 262,86"]` |
| Koridor zemini | `polygon[points="206,252 386,252 330,182 262,182"]` |
| Koridor sonu | 262..330 × 86..182 |
| Kaçış noktası | (296, 139.5). Zemin derzleri bu noktaya göre hesaplanır. |
| Mekanizma kutusu | `rect x=-10 y=3 w=450 h=20` (gradyan `hdrG`). Ray: y=14..20. Motor bölgesi: 389..415 × 6..17. `.hled` mekanizmanın LED'i. |
| Kablo kanalı | x=-7.5..-2.5, y=23..117. Sinyal yolu `M-5 116V13H402`. |
| Kart okuyucu | Özgün kutu -14..4 × 116..146; gerçek cihaz -17.5..7.5 × 112..146. Algılayıcı çemberi (-5,126). `.led` (-5,140) yeşil/kırmızı. |
| Girinti | `g[clip-path]` (nicheClip). İlk 5 çocuk girintinin kendisi, sonrakiler masa. |
| Masa | Ön yüz 196..222.1 × 182..231.9. Yan yüz `222.1,231.9 230.1,221.9 230.1,177 222.1,182`. Üst yüz `199.4,179.9 222.1,179.9 230.1,174.9 209.8,174.9`. |
| Oda kapısı | `371.2,86.3 359.8,92.1 359.8,219.3 371.2,233.5` (perspektifli). Kol 361..370 × 162..168. |
| Acil çıkış | Yeşil pano 246..271 × 88..97 (`rect[fill="#179c4a"]` ve ebeveyni). |
| Kurumsal kilit | Tabela bandı içinde (y 98..132): logo çapı ≈ 24.4, merkez y=115.2; ayraç y 104..126.4; yazılar `text-anchor=start`. Konum yazı genişliğine göre hesaplanır, `g.door` içinde. |
| Cam kapı | `g.door`, 201..391 × 24..252. Hareketi `translate(-186p 0)`, TRAVEL=186. Buzlu bant `rect y=98` (98..132). İki yazı satırı y=112/126, x=296 ortalı. Kol `rect x=378`. |
| Sinyal | `.sigfx` (dalga, kuyruk, ışık başı), `.motor`, `.mring`. |

Birden çok pencere aynı sayfadayken SVG kimlikleri pencere başına `_w{i}` ekiyle ayrılır.

## 6. Yayınlanan artifactler (sabit sürümler)

| Sürüm | Link |
|---|---|
| standart v4 | https://claude.ai/artifact/33VFN1pDQsBwAFPEFefmxh |
| yerleşim v1 | https://claude.ai/artifact/1Km9NSAUAydCKZfd57VDAw |
| entegre v1 | https://claude.ai/artifact/S35dNh5eHgssiUThpYCzLK |
| dil10 v1 | https://claude.ai/artifact/DEM219UT2BTeccnpZBGpsq |
| gece5 v1 | https://claude.ai/artifact/Y1htHNGTqah6tbBYv91ufo |
| gündüz/gece v1 | https://claude.ai/artifact/XjVL6ZwKF8wd7Foxkn8TZS |
| on tasarım v1 | https://claude.ai/artifact/SrkP3t6twa6Eze9fr7a6S6 |
| kamu10 v1 (logolu, yalnızca yerel) | `tasarim/kapi-kamu10-v1.html` |
| yönlendirme v1 (4 tabela senaryosu, yalnızca yerel) | `tasarim/kapi-yonlendirme-v1.html`; kaynaklar `uretec/eski/yonlendirme-v1/` |
| marmara10 v1 (logo kilidi + karekod, yalnızca yerel) | `tasarim/kapi-marmara10-v1.html`; üretici kaynakları `uretec/eski/marmara-v1/` |

**Çalışma sayfası:** `kapi-marmara-yon.html` (Marmara on tasarım + yönlendirme panosu A; `python uret.py tasarimlar_marmara_yon.py ../kapi-marmara-yon.html`). Tabelasız Marmara çalışma kopyası: `kapi-marmara-rev.html`. (artifact olarak yayınlama). Proje herkese açık GitHub deposunda: https://github.com/ensareminkuzu/bidb-kapi (dal `main`; 2026-12-11'de kullanıcı isteğiyle açıldı). Push yalnızca kullanıcı isteyince.
Önceki kamu10 artifactı (logosuz): https://claude.ai/artifact/QREgg4hnz5ejmckp8Mc1x6
