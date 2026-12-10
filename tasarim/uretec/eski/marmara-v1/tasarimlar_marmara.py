# MARMARA on tasarım: Marmara Üniversitesi kurumsal laciverti + yeni yerleşkenin mimarisi.
# Satır biçimi tasarimlar_kamu.py ile aynı. Parça seçimleri tasarimlar_marmara.js içinde.
# Kurum laciverti logodan ölçüldü: #093b6e (Pantone 541 C'ye yakın). Diğer tonlar yerleşke fotoğrafından:
#   antrasit metal cephe/saçak, bej traverten taş, siyah cam, gri granit parke. Gerçek malzemeler sabit.
BASLIK = 'Kapı kontrolü · Marmara tasarımları'
H1 = 'Kapı kontrolü · Marmara Üniversitesi renkleri ve yeni yerleşke mimarisiyle on tasarım'
LEAD = ('Kurum rengi logodaki <b>Marmara laciverti</b> (#093b6e). Diğer tonlar yeni yerleşkeden: antrasit metal cephe ve geniş saçaklar, '
        'bej taş kaplama, siyah camlar, gri granit parke meydan. '
        'Gerçek malzemeler aynı: ön duvar <b>beton</b>, oda kapısı <b>alüminyum</b>, masa <b>dolu ön panelli ahşap</b>, kart okuyucu binadaki cihaz. '
        '<b>Açık tema gündüz</b>, <b>koyu tema gece</b>; başlıktaki ay/güneş düğmesiyle ya da aşağıdaki düğmeyle geçin.')
JS = ['parcalar.js', 'tasarimlar_marmara.js']
LOGO = '../varlik/logo-saydam.png'   # saydam logo (saydam_logo.py ile üretildi)
SEGOE = '"Segoe UI Variable","Segoe UI",sans-serif'
BAHN = 'Bahnschrift,"Segoe UI",sans-serif'
MN = '#093b6e'      # Marmara laciverti (logo)
MN2 = '#0d4a8a'     # açık lacivert (gece vurgusu için)
ANT = '#34383d'     # yerleşkedeki antrasit metal

P = [
 ('d1', 'Traverten beton · lacivert', 'Yerleşkenin bej taş cephesi, betona çevrilmiş hâli. Kumlanmış sıcak beton, granit parke zemin, antrasit saçak, camda logo ve lacivert başlık.',
  'Kumlanmış sıcak beton · granit parke · antrasit ve doğal alüminyum · meşe masa',
  'Saçaklı mekanizma kutusu · ince çerçeveli cam, boru kol · tabela: cama logo, ayraç ve lacivert yazı, altında kapıyı açan karekod · düz alüminyum oda kapısı',
  SEGOE, '6px',
  dict(wall='#c9bfae', cwall='#ece7df', cback='#f3efe9', cfloor='#a7a9aa', cceil='#f4f2ee', desk='#c79f72', dframe=ANT, alu1='#d9dcdf', alu2='#8f959b', reader='#111214', acc=MN, w='#f6f4f0', t='#16202c', L='#fff0d8', glass='#d9e4ea', frost='#eef1f3', ds='#16202c', sg=MN, x1=MN, x2=ANT, x3=MN, x4='#b9c0c6', x5='#d9dde1', x6='#8a9097'),
  {'x1': '#0b3f76', 'sg': '#dfe8f3'}, ('tiles', 40)),
 ('d2', 'Antrasit cephe', 'Yerleşkenin koyu metal cephesi. Antrasit modüler beton panel, açık granit zemin, tam çerçeveli kapı, camda logo, başlık ve karekod.',
  'Antrasit modüler beton · granit parke · antrasit eloksal alüminyum · füme meşe masa',
  'Saçaklı mekanizma · tam çerçeveli cam kapı, D kol · tabela: cama logo, ayraç ve lacivert yazı, altında kapıyı açan karekod · dikey camlı oda kapısı',
  BAHN, '2px',
  dict(wall='#5b5f64', cwall='#e5e5e3', cback='#efefed', cfloor='#b6b8b9', cceil='#f3f3f2', desk='#7d6046', dframe='#202225', alu1='#4a4e53', alu2='#24272a', reader='#0d0e10', acc=MN, w='#f4f4f3', t='#141619', L='#fff0d8', glass='#d6e0e6', frost='#eef1f3', ds='#141619', sg=MN, x1=MN, x2='#1e2023', x3='#c9d3dd', x4='#3a3d41', x5='#e8eaec', x6='#8a9097'),
  {'sg': '#dfe8f3'}, ('tiles', 40)),
 ('d3', 'Bej beton panel', 'Yerleşkenin bej taş tonları. Bej beton paneller, porselen karo, camda logo, başlık ve karekod.',
  'Bej prefabrik beton panel · porselen karo · doğal alüminyum · dişbudak masa',
  'Çerçevesiz cam · tabela: cama logo, ayraç ve lacivert yazı, altında kapıyı açan karekod · yatay derzli oda kapısı',
  SEGOE, '4px',
  dict(wall='#cdc4b6', cwall='#ede9e2', cback='#f4f1ec', cfloor='#d3cfc8', cceil='#f6f4f0', desk='#d6bd98', dframe='#4a4e52', alu1='#e0e2e4', alu2='#a9aeb3', reader='#111214', acc=MN, w='#f7f5f2', t='#16202c', L='#fff0d8', glass='#dae5ea', frost='#eef1f3', ds='#16202c', sg=MN, x1=MN, x2='#3b3f44', x3=MN, x4='#bcc2c8', x5='#a3abb4', x6='#8a9097'),
  {'sg': '#dfe8f3', 'x5': '#9aa3ad'}, ('tiles', 80)),
 ('d4', 'Saçak gölgesi', 'Geniş saçakların duvara düşürdüğü gölge. Açık brüt beton, cilalı beton zemin, camda logo, başlık ve karekod.',
  'Açık brüt beton · cilalı beton zemin · doğal alüminyum · meşe masa',
  'Saçaklı mekanizma · ince çerçeve, boru kol · tabela: cama logo, ayraç ve lacivert yazı, altında kapıyı açan karekod · gözetleme camlı oda kapısı',
  SEGOE, '8px',
  dict(wall='#c3c1bc', cwall='#ebeae6', cback='#f2f1ee', cfloor='#b2b0ab', cceil='#f4f3f0', desk='#c9a57a', dframe='#3a3d42', alu1='#e1e4e7', alu2='#9aa1a8', reader='#111214', acc=MN, w='#f6f6f4', t='#16202c', L='#fff1dc', glass='#dbe6ea', frost='#eef1f2', ds='#16202c', sg=MN, x1=MN, x2='#2a2d31', x3=MN, x4='#b9c0c6', x5='#d9dde1', x6='#8a9097'),
  {'sg': '#dfe8f3', 'alu1': '#b9bec3', 'alu2': '#878e95'}, ('tiles', 120)),
 ('d5', 'Perdahlı beton · lacivert', 'Resmî ve kolay okunur. Açık perdahlı beton, vinil zemin, tam çerçeveli kapı.',
  'Açık perdahlı beton · vinil zemin · doğal alüminyum · ceviz masa',
  'Tam çerçeveli cam, D kol, hareket sensörü · tabela: cama logo, ayraç ve lacivert yazı, altında kapıyı açan karekod · düz alüminyum oda kapısı',
  '"Segoe UI",Arial,sans-serif', '4px',
  dict(wall='#d3d2ce', cwall='#ededeb', cback='#f4f4f2', cfloor='#b9bcbf', cceil='#f7f7f6', desk='#8f6a4a', dframe='#3e4652', alu1='#dde1e5', alu2='#a8b0b8', reader='#111214', acc=MN, w='#f6f7f8', t='#141c27', L='#f8f6ff', glass='#dbe6ec', frost='#eef2f5', ds='#18212c', sg=MN, x1=MN, x2='#3b4148', x3=MN, x4='#bcc3ca', x5='#dde1e5', x6='#8a939c'),
  {'sg': '#dfe8f3', 'x3': MN2}, ('tiles', 100)),
 ('d6', 'Yerleşke meydanı', 'Fıskiyeli meydanın gri granit parkesi ve antrasit cephe çizgileri. Modüler beton, cama gölgeli lacivert harfler.',
  'Gri modüler beton · granit parke · antrasit alüminyum · meşe masa',
  'Saçaklı mekanizma · çerçevesiz cam, boru kol · tabela: cama logo, ayraç ve lacivert yazı, altında kapıyı açan karekod · yatay derzli oda kapısı',
  BAHN, '0px',
  dict(wall='#a9aaa8', cwall='#e7e7e5', cback='#f0f0ee', cfloor='#9fa2a4', cceil='#f3f3f2', desk='#c39a6c', dframe=ANT, alu1='#cfd3d6', alu2='#7f868d', reader='#111214', acc=MN, w='#f5f5f4', t='#141a22', L='#fff0d8', glass='#dbe5ea', frost='#eef1f3', ds=MN, sg=MN, x1=MN, x2=ANT, x3=MN, x4='#b9c0c6', x5='#d9dde1', x6='#8a9097'),
  {'sg': '#dfe8f3', 'ds': '#dfe8f3', 'x3': '#8fb0d6'}, ('tiles', 36)),
 ('d7', 'Bilgi işlem merkezi', 'Teknik ve sakin. Antrasit modüler beton, epoksi zemin, mekanizmada ve duvar dibinde lacivert-mavi LED, camda logo, başlık ve karekod.',
  'Antrasit modüler beton · epoksi zemin · siyah eloksal alüminyum · ceviz masa',
  'Çerçevesiz cam, yassı kol · tabela: cama logo, ayraç ve lacivert yazı, altında kapıyı açan karekod · dikey camlı oda kapısı',
  '"Segoe UI Variable Display","Segoe UI",sans-serif', '6px',
  dict(wall='#6e7177', cwall='#e2e4e7', cback='#eceef1', cfloor='#7a7f86', cceil='#f1f2f4', desk='#6b4a33', dframe='#15171a', alu1='#33373c', alu2='#17191c', reader='#0d0e10', acc='#1c5aa6', w='#f4f5f7', t='#12151a', L='#e8f0ff', glass='#d6e1e8', frost='#ffffff', ds='#15181d', sg=MN, x1='#2e3135', x2='#1b1d20', x3='#1c5aa6', x4='#2a2d31', x5='#fbfbfa', x6='#1c5aa6'),
  {'x5': '#f3f6fa', 'acc': '#4f8bff', 'sg': '#dfe8f3'}, ('tiles', 60)),
 ('d8', 'Beyaz cephe · lacivert harf', 'En sade hâli. Açık perdahlı beton, terrazzo zemin, cama aralıklı lacivert harfler ve karekod.',
  'Beyaz perdahlı beton · terrazzo zemin · doğal alüminyum · açık meşe masa',
  'Çerçevesiz cam, yassı kol · tabela: cama logo, ayraç ve lacivert yazı, altında kapıyı açan karekod · dikey camlı oda kapısı',
  SEGOE, '999px',
  dict(wall='#e2e1dd', cwall='#f1f0ed', cback='#f7f6f4', cfloor='#e0ddd6', cceil='#faf9f7', desk='#dcc4a0', dframe='#5a5e63', alu1='#e6e8ea', alu2='#b8bdc2', reader='#111214', acc=MN, w='#fafaf8', t='#16202c', L='#fff3e2', glass='#e1eaed', frost='#f6f7f6', ds=MN, sg=MN, x1=MN, x2='#50555c', x3=MN, x4='#c5cacf', x5='#e6e8ea', x6='#9aa0a6'),
  {'sg': '#dfe8f3', 'ds': '#dfe8f3'}, ('tiles', 80)),
 ('d9', 'Brüt beton · granit', 'Yalın kampüs dili. Brüt beton, granit parke, saçaklı mekanizma, camda logo, başlık ve karekod.',
  'Brüt beton · granit parke · doğal alüminyum · meşe masa',
  'Saçaklı mekanizma · ince çerçeve, D kol · tabela: cama logo, ayraç ve lacivert yazı, altında kapıyı açan karekod · gözetleme camlı oda kapısı',
  '"Segoe UI",Arial,sans-serif', '4px',
  dict(wall='#bdbbb6', cwall='#ebeae6', cback='#f2f1ee', cfloor='#a5a7a8', cceil='#f4f3f0', desk='#c9a57a', dframe=ANT, alu1='#dde1e5', alu2='#a1a8af', reader='#111214', acc=MN, w='#f6f6f4', t='#16202c', L='#fff1dc', glass='#dbe6ea', frost='#eef1f2', ds='#16202c', sg=MN, x1=MN, x2=ANT, x3=MN, x4='#bcc3ca', x5='#a3abb4', x6='#8a939c'),
  {'sg': '#dfe8f3', 'x3': MN2, 'x5': '#9aa3ad'}, ('tiles', 40)),
 ('d10', 'Kalıp izli · şampanya', 'Saygın ve sıcak. Ahşap kalıp izli beton, büyük porselen karo, şampanya alüminyum, camda logo, başlık ve karekod.',
  'Ahşap kalıp izli beton · porselen karo · şampanya eloksal alüminyum · meşe masa',
  'Saçaklı mekanizma · tam çerçeveli cam, boru kol · tabela: cama logo, ayraç ve lacivert yazı, altında kapıyı açan karekod · düz şampanya alüminyum oda kapısı',
  SEGOE, '10px',
  dict(wall='#b6afa5', cwall='#ebe7e0', cback='#f2efe9', cfloor='#cbc4b9', cceil='#f5f3ef', desk='#c49a68', dframe='#4a4236', alu1='#ddd1b8', alu2='#a89a7c', reader='#111214', acc=MN, w='#f6f4f0', t='#16202c', L='#fff0d8', glass='#dbe6ea', frost='#eef1f3', ds=MN, sg=MN, x1=MN, x2='#8f8264', x3=MN, x4='#b9c0c6', x5='#d9dde1', x6='#8a9097'),
  {'alu1': '#b0a387', 'alu2': '#857759', 'x2': '#8f8264', 'sg': '#dfe8f3'}, ('tiles', 60)),
]
