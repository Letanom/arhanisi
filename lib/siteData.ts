export type Service = {
  slug: string;
  icon: string;
  title: string;
  description: string;
  highlights: string[];
};

export const WHATSAPP_OFFER_URL =
  "https://wa.me/905436315484?text=Merhaba%20Arhan%20Isı%20%26%20Sistemleri,%20teklif%20almak%20istiyorum";

export const services: Service[] = [
  {
    slug: "dogalgaz-tesisati",
    icon: "🔥",
    title: "Doğalgaz Projelendirme ve Tesisat",
    description:
      "Doğalgaz sistemlerinin güvenli ve verimli çalışabilmesi için doğru projelendirme ve uygulama büyük önem taşır. Arhan Isı olarak konut, iş yeri ve ticari alanlar için doğalgaz tesisat projelerinin hazırlanması, ilgili kurum onaylarının alınması ve uygulama süreçlerinin tamamını profesyonel şekilde yürütmekteyiz.",
    highlights: [
      "Yetkili mühendislik hizmetleri kapsamında doğalgaz proje çizimi",
      "Gaz hattı planlaması ve cihaz yerleşimi",
      "Gaz dağıtım hattı montajı",
      "Test, devreye alma ve gaz kaçak kontrolleri",
    ],
  },
  {
    slug: "yangin-tesisati",
    icon: "🚒",
    title: "Yangın Tesisatı Sistemleri",
    description:
      "Yangın tesisatları, binalarda yangın riskine karşı hızlı müdahale ve güvenli tahliye için hayati öneme sahiptir. Arhan Isı olarak yangın dolabı hatları, sprinkler altyapıları, yangın pompaları ve hidrant sistemlerinin projelendirme, montaj ve bakım hizmetlerini sağlamaktayız.",
    highlights: [
      "Ulusal yangın yönetmelikleri ve standartlara uygunluk",
      "Sprinkler altyapıları ve yangın dolabı hatları",
      "Yangın pompaları ve hidrant sistemleri kurulumu",
      "Doğru basınç değerleri için test ve devreye alma",
    ],
  },
  {
    slug: "isitma-sistemleri",
    icon: "🔥",
    title: "Isıtma Sistemleri",
    description:
      "Yaşam alanlarında konforlu ve ekonomik bir ısınma sağlamak için doğru tasarlanmış ısıtma sistemleri büyük önem taşır. Arhan Isı olarak merkezi ısıtma sistemleri, kombi tesisatları, radyatör montajı ve yerden ısıtma sistemlerinin projelendirme ve uygulama hizmetlerini sunmaktayız.",
    highlights: [
      "Merkezi ısıtma ve kombi tesisatları",
      "Radyatör montajı ve yerden ısıtma uygulamaları",
      "Isı kaybı hesaplarına uygun kapasite seçimi",
      "Enerji verimliliği yüksek uygun sistem tasarımı",
    ],
  },
  {
    slug: "mekanik-tesisat",
    icon: "⚙️",
    title: "Mekanik Tesisat Uygulamaları",
    description:
      "Mekanik tesisat; ısıtma, soğutma, havalandırma ve sıhhi tesisat sistemlerinin bütününü kapsayan teknik bir altyapıdır. Arhan Isı olarak konut, villa, iş merkezi ve ticari projelerde modern mekanik tesisat çözümleri sunuyoruz.",
    highlights: [
      "Isıtma, soğutma ve havalandırma sistemleri",
      "Sıhhi tesisat çözümleri",
      "Teknik standartlara uygun ekipman seçimi",
      "Uzun ömürlü, güvenli ve verimli sistemler",
    ],
  },
  {
    slug: "tesisat-yenileme",
    icon: "🔧",
    title: "Tesisat Yenileme ve Tadilat Hizmetleri",
    description:
      "Eski veya verimsiz tesisat sistemleri zamanla hem enerji kaybına hem de güvenlik risklerine neden olabilir. Arhan Isı, mevcut tesisatların yenilenmesi, modern sistemlere dönüştürülmesi ve projeye uygun şekilde revize edilmesi konusunda profesyonel hizmet sunmaktadır.",
    highlights: [
      "Mevcut tesisatların yenilenmesi ve modernizasyonu",
      "Detaylı altyapı kontrolleri ve revizyon",
      "Enerji kaybı ve güvenlik risklerinin giderilmesi",
      "Sistemlerin güvenli şekilde tekrar devreye alınması",
    ],
  },
  {
    slug: "sogutma-klima",
    icon: "❄️",
    title: "Soğutma ve Klima Sistemleri",
    description:
      "İç mekanlarda konforlu bir yaşam ve çalışma ortamı sağlamak için doğru planlanmış soğutma sistemleri büyük önem taşır. Arhan Isı olarak konut, iş yeri ve ticari alanlarda klima ve soğutma sistemlerinin keşif, projelendirme, montaj ve devreye alma hizmetlerini sunmaktayız.",
    highlights: [
      "Split klima, multi klima ve ticari klima sistemleri",
      "Mekanın ihtiyacına uygun kapasitede sistem seçimi",
      "Uzman ekipler tarafından standartlara uygun montaj",
      "Verimli çalışma için periyodik bakım ve servis",
    ],
  },
];

export const stats = [
  {
    label: "Yıllık Deneyim",
    value: "30+",
    note: "",
  },
  {
    label: "Tamamlanan Proje",
    value: "350+",
    note: "",
  },
  {
    label: "Anahtar Teslim Uygulama",
    value: "Proje + Uygulama",
    note: "Tek elden",
  },
  {
    label: "Müşteri Memnuniyeti",
    value: "%100",
    note: "",
  },
];

export type Project = {
  title: string;
  category: string;
  location: string;
  scope: string;
};

export const projects: Project[] = [
  {
    title: "Konut Projesi – Yerden Isıtma & Doğalgaz",
    category: "Konut",
    location: "İstanbul / Bakırköy (Ataköy)",
    scope: "Keşif, projelendirme, uygulama, test & teslim",
  },
  {
    title: "Ticari Proje – VRF & Havalandırma",
    category: "Ticari",
    location: "İstanbul / Beşiktaş",
    scope: "VRF kurulumu, kanal imalatı, dengeleme",
  },
  {
    title: "Endüstriyel Tesis – Mekanik Hatlar",
    category: "Endüstriyel",
    location: "İstanbul / Zeytinburnu",
    scope: "Endüstriyel borulama, ekipman montajı",
  },
  {
    title: "Kamu Projesi – Yangın Tesisatı",
    category: "Kamu",
    location: "İstanbul / Bakırköy",
    scope: "Sprinkler, yangın dolabı, test & devreye alma",
  },
  {
    title: "Otel Projesi – Sıhhi Tesisat",
    category: "Ticari",
    location: "İstanbul / Bakırköy (Ataköy)",
    scope: "Temiz/atık su, ıslak hacim altyapıları",
  },
  {
    title: "Depo/Lojistik – Havalandırma Çözümleri",
    category: "Endüstriyel",
    location: "İstanbul / Zeytinburnu",
    scope: "Taze hava, egzoz, otomasyon altyapısı",
  },
  {
    title: "Site Yönetimi – Kazan Dairesi Revizyon",
    category: "Konut",
    location: "İstanbul / Adalar (Büyükada)",
    scope: "Kazan dairesi yenileme, verimlilik iyileştirme",
  },
  {
    title: "Ofis Katları – Radyatör Sistemleri",
    category: "Ticari",
    location: "İstanbul / Beşiktaş",
    scope: "Hat çekimi, radyatör montajı, dengeleme",
  },
  {
    title: "Fabrika – Yangın Pompa Grubu",
    category: "Endüstriyel",
    location: "İstanbul / Zeytinburnu",
    scope: "Pompa grubu, kolektör, devreye alma",
  },
  {
    title: "Ada Projesi – Doğalgaz & Isıtma Altyapısı",
    category: "Konut",
    location: "İstanbul / Adalar (Kınalıada)",
    scope: "Keşif, iç tesisat uygulaması, test & devreye alma",
  },
  {
    title: "Yazlık Proje – Sıhhi Tesisat Yenileme",
    category: "Konut",
    location: "İstanbul / Adalar (Burgazada)",
    scope: "Temiz/atık su hatları, ıslak hacim altyapıları",
  },
];

export const partners = [
  "Vaillant",
  "Viessmann",
  "Buderus",
  "Eca",
  "Bosch",
  "Termo Teknik",
];

export const references = [
  "ULUDAĞ İÇECEK OFİS MEKANİK TESİSAT - GALATAPORT",
  "KARAGÖZYAN OKULU - ŞİŞLİ - ABİDE-İ HÜRRİYET CD.",
  "KINALIADA SU SPORLARI KULÜBÜ (İBRAHİM BEY - MANUEL BEY)",
  "HERMAN BALYAN (NARÇİÇEĞİ İNŞAATI)",
  "ZEKİ İPEKÇİ APARTMANI 2 BLOK",
  "KARAGÖZYAN KAMPI (KINALIADA)",
  "SURP TAKAVOR ERMENİ KİLİSESİ (MODA) GARO BALYAN",
  "DADYAN YENİ OKUL BİNASI (MEKANİK TESİSAT) MESUT BEY",
  "CETAŞ KUYUMCULUK - CEZO TAŞ",
  "BAĞ KUYUMCULUK - EFRİM BAĞ",
  "MİDAS KUYUMCULUK",
  "SARAY ALÜMİNYUM - PARSEH SARAYLI",
  "MUDURNU TAVUKÇULUK",
  "ÇEMBERLİTAŞ HAMAMI",
  "BEYAZ ADAM KİTAPEVİ - NAZAR BİNATLI",
  "HIRANT DİNK VAKFI - ŞİŞLİ - NAZAR BİNATLI",
  "MERT TEKNİK A.Ş - ARMAN MİNASYAN",
  "SURP ASDVADZADZİN ERMENİ KİLİSESİ RESTORASYON - 2019",
  "KINALIADA SURP KRİKOR LUSAROVİÇ KİLİSESİ - LEVON ŞADYAN",
  "ETYEN MAHÇUPYAN - BURGAZADA",
  "KADİM MEKTEBİ OKULLARI VAKFI - SAİT SUSİN",
  "ÇOBANOĞLU HIRDAVAT - ARMAN ÇOBANOĞLU",
  "KAPTAN MUZO - KINALIADA",
  "RİTA VERJİN DOĞRAMACIYAN - KINALIADA",
  "ARPİ BAĞCIYAN - KINALIADA",
  "ALİS KESTEK - KINALIADA",
  "HAGOP MISIRLIYAN - KINALIADA",
  "BALIKÇI RUNİ - KINALIADA",
  "MANNİK CAMCİYAN - KINALIADA",
  "NİKO KALFAPULOS - KINALIADA",
  "LİYA SERAP - KINALIADA",
  "TALİN GÖRENER - KINALIADA",
  "AYŞE - LADEN ACARLI - KINALIADA",
  "KORAY ACARLI - KINALIADA",
  "HİLDA KİRİŞÇİYAN - KINALIADA",
  "ARMAN TEMİZEL - KINALIADA",
  "SELLA YARICI - KINALIADA",
  "YORGO KUZULİDİS - KINALIADA",
  "ALİN YILDIZ - KINALIADA",
  "KARUN KAVUN - KINALIADA",
];

export const referencesNote = "DAHA İSİMLERİNİ SIĞDIRAMADIĞIMIZ DEĞERLİ MÜŞTERİLERİMİZ.";

export const faqs = [
  {
    q: "Keşif ücretsiz mi?",
    a: "Proje kapsamına göre değişebilir. Genellikle ilk görüşme ve ön değerlendirme ile hızlı bir yönlendirme sağlıyoruz.",
  },
  {
    q: "Teklif ne kadar sürede hazırlanır?",
    a: "Keşif ve ihtiyaç netleştiğinde çoğu iş için 24–72 saat içinde teklif paylaşabiliriz (proje büyüklüğüne bağlıdır).",
  },
  {
    q: "Projelendirme + uygulama + bakım hizmetiniz var mı?",
    a: "Evet. Tek elden projelendirme, uygulama ve periyodik bakım süreçlerini yönetiyoruz.",
  },
  {
    q: "Yönetmelik ve standartlara uyum nasıl sağlanıyor?",
    a: "Uygulamalarımızı ilgili yönetmeliklere uygun şekilde planlıyor; test, devreye alma ve gerekli kontrolleri tamamlıyoruz.",
  },
  {
    q: "Garanti / bakım süreci nasıl ilerliyor?",
    a: "Uygulama sonrası sistem kontrolleri ve bakım planı ile işletme sürecinde de destek sağlıyoruz.",
  },
];

export const companyDescription = `Arhan Isı Ticaret Taahhüt olarak, 30 yılı aşkın süredir ısıtma, soğutma ve mekanik tesisat alanında güvenilir ve kaliteli hizmet sunmaktayız. Nesilden nesile aktarılan tecrübemiz, güçlü teknik altyapımız ve müşteri memnuniyetini esas alan yaklaşımımız ile sektörde sağlam bir yer edinmiş bulunuyoruz.

Faaliyetlerimizi; merkezi ısıtma sistemleri, doğalgaz tesisatı, kombi ve radyatör kurulumları, mekanik tesisat çözümleri, proje taahhüt işleri ve anahtar teslim uygulamalar kapsamında sürdürmekteyiz. Her projede kalite standartlarına uygun, uzun ömürlü ve verimli çözümler üretmeyi hedefliyoruz.

Uzman kadromuz, gelişen teknolojiyi yakından takip ederek hem bireysel hem de kurumsal müşterilerimize modern, ekonomik ve sürdürülebilir sistemler sunmaktadır. Kurulduğumuz günden bu yana dürüstlük, güven ve kalite ilkelerinden ödün vermeden hizmet vermeye devam etmekteyiz.

Arhan Isı olarak amacımız; müşterilerimize güvenli, konforlu ve verimli yaşam alanları sağlamak ve sektördeki öncü konumumuzu her geçen gün daha ileriye taşımaktır.`;
