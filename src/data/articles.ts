export interface LegalArticle {
  slug: string;
  title: string;
  category: string;
  readTime: string;
  date: string;
  author: string;
  excerpt: string;
  keyTakeaways: string[];
  sections: { heading: string; paragraphs: string[] }[];
}

export const LEGAL_ARTICLES: LegalArticle[] = [
  {
    slug: "kira-tespit-ve-tahliye-davalarinda-guncel-esaslar",
    title: "Kira Tespit ve Tahliye Davalarında Zorunlu Arabuluculuk ve Güncel Yargıtay Esasları",
    category: "Gayrimenkul & Kira Hukuku",
    readTime: "5 dk okuma",
    date: "14 Aralık 2026",
    author: "Av. Ela Kızıl",
    excerpt:
      "5 yılını dolduran kira sözleşmelerinde rayiç bedel tespiti, yazılı tahliye taahhütnamesinin geçerlilik şartları ve dava öncesi zorunlu arabuluculuk sürecinde dikkat edilmesi gereken kritik noktalar.",
    keyTakeaways: [
      "Kira uyuşmazlıklarında dava açılmadan önce arabuluculuğa başvurulması zorunlu dava şartıdır.",
      "5 yıllık kira süresi dolduğunda hâkim, emsal kira bedelleri ve hakkaniyet indirimini dikkate alarak yeni kira bedelini belirler.",
      "Tahliye taahhütnamesinin kira sözleşmesinin imzalandığı tarihten sonraki bir tarihte serbest iradeyle düzenlenmiş olması gerekir.",
    ],
    sections: [
      {
        heading: "Zorunlu Arabuluculuk Süreci Nasıl İşler?",
        paragraphs: [
          "7445 sayılı Kanun ile getirilen düzenleme uyarınca, ilamsız icra yoluyla tahliye hariç olmak üzere kira ilişkisinden kaynaklanan tüm uyuşmazlıklarda dava açılmadan önce arabulucuya başvurulması zorunludur. Kırşehir Adliyesi Arabuluculuk Bürosu’na yapılan başvurular ortalama üç hafta içinde sonuçlanmakta; tarafların uzlaşması halinde düzenlenen anlaşma belgesi mahkeme ilamı gücüne sahip olmaktadır.",
          "Arabuluculuk sürecinin profesyonel bir hukukçu eşliğinde yürütülmesi, hem ileride açılabilecek davada talep edilecek kalemlerin eksiksiz tutanağa geçirilmesi hem de uzlaşı şartlarının icra edilebilir olması bakımından önem taşır.",
        ],
      },
      {
        heading: "5 Yıllık Süre ve Kira Bedelinin Tespiti",
        paragraphs: [
          "Türk Borçlar Kanunu’nun 344. maddesi uyarınca, kira sözleşmesinin beşinci yılının sonunda taraflar yeni dönem kira bedelinde anlaşamazsa kira tespit davası açılabilir. Bu davada mahkeme; taşınmazın konumu, Kırşehir merkez veya ilgili ilçedeki emsal kira rayiçleri, TÜFE ortalaması ve taşınmazın fiziki durumunu bilirkişi raporuyla değerlendirir.",
          "Yeni kira bedelinin yeni dönemin başlangıcından itibaren geçerli olabilmesi için davanın yeni kira döneminden en az 30 gün önce açılmış olması veya bu süre içinde kiracıya yazılı ihtarname gönderilmiş olması gerekir.",
        ],
      },
      {
        heading: "Tahliye Taahhütnamesi ve İhtiyaç Sebebiyle Tahliye",
        paragraphs: [
          "Uygulamada en sık karşılaşılan ihtilaflardan biri, yazılı tahliye taahhütnamesine dayalı takipler ve gereksinim (ihtiyaç) nedeniyle tahliye davalarıdır. Taahhütnamenin geçerli sayılması için kiralananın tesliminden sonra düzenlenmiş olması ve belirli bir tahliye tarihini içermesi şarttır.",
          "İhtiyaç sebebiyle tahliyede ise kiraya verenin, eşinin, altsoyunun veya üstsoyunun konut ya da işyeri ihtiyacının gerçek, samimi ve zorunlu olduğunun somut delillerle ortaya konulması beklenir.",
        ],
      },
    ],
  },
  {
    slug: "anlasmali-ve-cekismeli-bosanmada-mal-paylasimi-ve-velayet",
    title: "Boşanma Sürecinde Mal Rejimi Tasfiyesi, Velayet ve Protokolde Hak Kaybını Önleme",
    category: "Aile Hukuku",
    readTime: "6 dk okuma",
    date: "28 Kasım 2026",
    author: "Av. Ela Kızıl",
    excerpt:
      "Anlaşmalı boşanma protokolünde yapılan geri dönülemez feragat hataları, edinilmiş mallara katılma alacağının hesaplanması ve mahkemelerin velayette gözettiği üstün yarar kriterleri.",
    keyTakeaways: [
      "Anlaşmalı boşanma protokolünde yer alan 'mal rejiminden doğan haklarımdan feragat ediyorum' ibaresi sonradan dava açma hakkını ortadan kaldırabilir.",
      "Evlilik içinde edinilen taşınmaz ve birikimler kural olarak yarı yarıya paylaşım (katılma alacağı) esasına tabidir.",
      "Velayet kararlarında ebeveynlerin kusurundan ziyade çocuğun bedensel, zihinsel ve sosyal gelişimindeki üstün yararı belirleyicidir.",
    ],
    sections: [
      {
        heading: "Anlaşmalı Boşanma Protokolünün Hukuki Önemi",
        paragraphs: [
          "Evliliğin en az bir yıl sürmüş olması halinde eşler, boşanmanın mali sonuçları ve çocukların durumu üzerinde tam mutabakata vararak anlaşmalı boşanma davası açabilirler. Ancak uygulamada internet üzerinden temin edilen standart protokol şablonları, telafisi güç hak kayıplarına yol açmaktadır.",
          "Özellikle nafaka artış oranlarının (TÜFE vb.) belirlenmemesi, tapu devirlerinin açıkça tanımlanmaması veya muğlak feragat ifadeleri, boşanma kararının kesinleşmesinden sonra yeni davalara ve icra sorunlarına neden olabilir.",
        ],
      },
      {
        heading: "Edinilmiş Mallara Katılma Rejimi ve İhtiyati Tedbir",
        paragraphs: [
          "2002 yılı sonrasında yapılan evliliklerde taraflar başka bir mal rejimi seçmemişse yasal olarak 'Edinilmiş Mallara Katılma Rejimi' geçerlidir. Evlilik birliği süresince çalışma karşılığı elde edilen gelirlerle alınan taşınmazlar, araçlar ve banka birikimleri tasfiyeye konu olur; miras yoluyla intikal eden veya evlilik öncesi sahip olunan kişisel mallar ise kapsam dışındadır.",
          "Çekişmeli boşanma süreçlerinde diğer eşin malvarlığını devretme riskine karşı, boşanma davasıyla eş zamanlı olarak mal rejimi tasfiyesi davası açılması ve taşınmazlara ihtiyati tedbir şerhi konulması kritik bir koruma adımıdır.",
        ],
      },
      {
        heading: "Velayette Çocuğun Üstün Yararı İlkesi",
        paragraphs: [
          "Aile mahkemeleri velayet konusunda karar verirken ebeveynler arasındaki kusur dağılımını değil, çocuğun eğitim, sağlık, bakım ve psikolojik güvenliğini esas alır. Gerekli görülen dosyalarda pedagog, psikolog ve sosyal çalışmacıdan oluşan uzman heyet tarafından Sosyal İnceleme Raporu (SİR) düzenlenir ve idrak çağındaki çocuğun görüşü dinlenir.",
        ],
      },
    ],
  },
  {
    slug: "is-sozlesmesinin-feshinde-kidem-ihbar-ve-ise-iade-haklari",
    title: "İş Sözleşmesinin Feshinde Kıdem, İhbar Tazminatı ve 30 Günlük İşe İade Süresi",
    category: "İş & Sosyal Güvenlik Hukuku",
    readTime: "4 dk okuma",
    date: "10 Kasım 2026",
    author: "Av. Ela Kızıl",
    excerpt:
      "İşten çıkarılan veya haklı nedenle sözleşmesini fesheden çalışanların dikkat etmesi gereken hak düşürücü süreler, ikale sözleşmeleri ve fazla mesai ispat araçları.",
    keyTakeaways: [
      "İşe iade talebi için fesih bildiriminin tebliğinden itibaren 1 ay içinde arabuluculuğa başvurulması zorunludur.",
      "Ücretlerin eksik veya geç ödenmesi ya da SGK primlerinin gerçek ücret üzerinden yatırılmaması işçi açısından haklı fesih sebebidir.",
      "İbraname belgelerinin geçerli olabilmesi için iş sözleşmesinin sona ermesinden en az bir ay sonra düzenlenmiş ve ödemelerin banka yoluyla yapılmış olması şarttır.",
    ],
    sections: [
      {
        heading: "Haklı Fesih ile Geçerli Fesih Arasındaki Fark",
        paragraphs: [
          "İş Kanunu sistematiğinde fesih sebeplerinin hukuki niteliği, işçinin kıdem ve ihbar tazminatına hak kazanıp kazanmayacağını doğrudan belirler. İşveren tarafından geçerli sebebe dayanılarak yapılan fesihlerde dahi işçi kıdem ve ihbar tazminatına hak kazanırken; 25/II kapsamında ahlak ve iyi niyet kurallarına aykırılık iddiasının işveren tarafından somut belgelerle ispatlanması zorunludur.",
          "İşçinin fazla mesai ücretlerinin ödenmemesi, SGK primlerinin asgari ücret üzerinden gösterilmesi veya iş sağlığı tedbirlerinin alınmaması hallerinde işçi sözleşmeyi haklı nedenle feshederek kıdem tazminatını talep edebilir.",
        ],
      },
      {
        heading: "İşe İade Davasında 1 Aylık Hak Düşürücü Süre",
        paragraphs: [
          "Otuz veya daha fazla işçi çalıştıran bir işyerinde en az altı aylık kıdemi bulunan belirsiz süreli iş sözleşmeli çalışanlar iş güvencesi kapsamındadır. Feshin geçersizliğini ileri sürmek isteyen işçinin, fesih bildiriminin kendisine tebliğ edildiği tarihten itibaren kesin olarak bir ay içinde arabulucuya başvurması gerekir. Bu sürenin kaçırılması halinde işe iade hakkı düşer.",
        ],
      },
      {
        heading: "Delil Hazırlığı ve Bordro İhtirazi Kaydı",
        paragraphs: [
          "Ücret bordrolarında fazla mesai sütunu görünmesine rağmen gerçek çalışma saatlerinin altında ödeme yapılıyorsa, bordroların 'fazlaya ilişkin haklarım saklıdır' şeklinde ihtirazi kayıt düşülerek imzalanması ilerideki ispat aşamasında önemli bir avantaj sağlar. Banka dekontları, işyeri giriş-çıkış kayıtları ve tanık beyanları hesaplamada temel delilleri oluşturur.",
        ],
      },
    ],
  },
];
