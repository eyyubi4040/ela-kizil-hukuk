export interface PracticeArea {
  slug: string;
  title: string;
  shortTitle: string;
  category: "Özel Hukuk" | "Kamu Hukuku" | "Ticari & Mali";
  tagline: string;
  summary: string;
  description: string;
  iconName:
    | "Scale"
    | "ShieldAlert"
    | "HeartHandshake"
    | "Landmark"
    | "Briefcase"
    | "ScrollText"
    | "Building2"
    | "FileCheck2";
  featured?: boolean;
  typicalTimeline: string;
  keyServices: string[];
  roadmap: { step: string; detail: string }[];
  requiredDocs: string[];
  kirsehirNote: string;
}

export const PRACTICE_AREAS: PracticeArea[] = [
  {
    slug: "ceza-hukuku",
    title: "Ceza Hukuku & Ağır Ceza Savunması",
    shortTitle: "Ceza Hukuku",
    category: "Kamu Hukuku",
    tagline: "Soruşturma aşamasından Yargıtay denetimine kadar titiz savunma",
    summary:
      "Gözaltı, ifade, tutukluluğa itiraz, asliye ceza ve ağır ceza mahkemelerinde şüpheli, sanık veya müşteki vekilliği.",
    description:
      "Ceza yargılaması, kişi özgürlüğünü ve lekelenmeme hakkını doğrudan etkileyen en hassas hukuk alanıdır. Büromuz, Kırşehir Cumhuriyet Başsavcılığı nezdindeki soruşturma aşamasından itibaren kolluk ifadelerine katılım, tutuklama ve adli kontrol kararlarına itiraz, Kırşehir Ağır Ceza ve Asliye Ceza Mahkemelerinde etkin savunma ile istinaf ve temyiz süreçlerini titizlikle yürütür.",
    iconName: "ShieldAlert",
    featured: true,
    typicalTimeline: "Soruşturmada ilk 24 saat kritik • Kovuşturma dosya kapsamına göre planlanır",
    keyServices: [
      "Gözaltı ve savcılık ifade süreçlerinde müdafilik",
      "Tutuklama ve adli kontrol kararlarına ivedi itiraz",
      "Kırşehir Ağır Ceza ve Asliye Ceza Mahkemesi savunmaları",
      "Müşteki / katılan vekilliği ve suç duyurusu hazırlanması",
      "İstinaf (Ankara BAM) ve Yargıtay temyiz başvuruları",
      "İnfaz hukuku, denetimli serbestlik ve adli sicil kaydı silme",
    ],
    roadmap: [
      { step: "Acil Dosya İncelemesi", detail: "Soruşturma veya kovuşturma evraklarının UYAP üzerinden ivedilikle temini ve delil tespiti." },
      { step: "Savunma Stratejisi", detail: "Yargıtay Ceza Genel Kurulu içtihatları ışığında hukuki savunma hattının belirlenmesi." },
      { step: "Etkin Duruşma Temsili", detail: "Tanık sorgusu, bilirkişi itirazları ve esas hakkında savunmanın sunulması." },
      { step: "Kanun Yolları Takibi", detail: "Gerekli hallerde istinaf, temyiz ve Anayasa Mahkemesi bireysel başvuru süreçleri." },
    ],
    requiredDocs: [
      "Kimlik belgesi ve varsa çağrı kağıdı / tebligat",
      "Soruşturma veya esas dosya numarası (UYAP bilgisi)",
      "Varsa olay tutanakları, mesaj kayıtları veya tanık bilgileri",
    ],
    kirsehirNote:
      "Kırşehir Merkez ve ilçe jandarma/emniyet birimlerinde acil ifade ve sulh ceza hakimliği sorguları için hızlı erişim sağlanmaktadır.",
  },
  {
    slug: "aile-ve-bosanma-hukuku",
    title: "Aile, Boşanma ve Velayet Hukuku",
    shortTitle: "Aile & Boşanma",
    category: "Özel Hukuk",
    tagline: "Hassas aile süreçlerinde gizlilik, hakkaniyet ve çözüm odaklı temsil",
    summary:
      "Anlaşmalı ve çekişmeli boşanma, velayet, nafaka, mal rejimi tasfiyesi ve 6284 sayılı Kanun koruma tedbirleri.",
    description:
      "Aile hukukundan doğan uyuşmazlıklar, hukuki tekniğin yanı sıra yüksek empati ve mahremiyet gerektirir. Anlaşmalı boşanma protokollerinin hak kaybı doğurmayacak biçimde hazırlanmasından çekişmeli boşanma davalarına, çocukların üstün yararı gözetilerek velayet ve kişisel ilişki düzenlemelerinden edinilmiş mallara katılma alacağına kadar tüm süreçler şeffaf biçimde yönetilir.",
    iconName: "HeartHandshake",
    featured: true,
    typicalTimeline: "Anlaşmalı boşanma: 1–3 hafta • Çekişmeli süreçler delil aşamasına bağlıdır",
    keyServices: [
      "Anlaşmalı boşanma protokolü hazırlama ve tek celsede sonuçlandırma",
      "Çekişmeli boşanma, maddi ve manevi tazminat davaları",
      "Velayet, velayetin değiştirilmesi ve kişisel ilişki tesisi",
      "Tedbir, iştirak ve yoksulluk nafakası ile nafaka artırım davaları",
      "Mal rejiminin tasfiyesi (katılma ve katkı payı alacağı)",
      "6284 sayılı Kanun kapsamında koruma ve uzaklaştırma kararları",
    ],
    roadmap: [
      { step: "Gizli Ön Değerlendirme", detail: "Evlilik birliğindeki hukuki durumun, mal varlığı ve çocukların menfaatlerinin analizi." },
      { step: "Protokol veya Dava Dilekçesi", detail: "Uzlaşı zemini varsa eksiksiz protokol; çekişmeli ise güçlü delil setiyle dava açılışı." },
      { step: "Tedbir & Delil Aşaması", detail: "Geçici velayet, tedbir nafakası ve mal kaçırmayı önleyici ihtiyati tedbir talepleri." },
      { step: "Karar & Kesinleştirme", detail: "Nüfus kayıtlarının güncellenmesi ve nafaka/tazminat haklarının güvenceye alınması." },
    ],
    requiredDocs: [
      "Nüfus kayıt örneği (e-Devlet üzerinden alınabilir)",
      "Mal varlığına ilişkin tapu, araç veya banka bilgileri (varsa)",
      "Anlaşmalı boşanmada tarafların üzerinde mutabık kaldığı temel şartlar",
    ],
    kirsehirNote:
      "Kırşehir Aile Mahkemesi uygulamaları ve pedagojik sosyal inceleme raporu süreçleri yakından takip edilmektedir.",
  },
  {
    slug: "gayrimenkul-ve-tapu-hukuku",
    title: "Gayrimenkul, Tapu ve Kira Hukuku",
    shortTitle: "Gayrimenkul & Tapu",
    category: "Özel Hukuk",
    tagline: "Taşınmaz mülkiyetinizin ve kira ilişkilerinizin kapsamlı hukuki güvencesi",
    summary:
      "Tapu iptal ve tescil, ortaklığın giderilmesi (izale-i şuyu), kamulaştırma, kira tespiti ve tahliye davaları.",
    description:
      "Kırşehir ve çevresinde tarım arazileri, konut ve ticari taşınmazlardan kaynaklanan mülkiyet uyuşmazlıkları yüksek ekonomik değer taşır. Muris muvazaası veya yolsuz tescil kaynaklı tapu iptal davaları, ortaklığın giderilmesi (izale-i şuyu), kat karşılığı inşaat sözleşmeleri, kamulaştırmasız el atma ve güncel Yargıtay kararları çerçevesinde kira tespit ile tahliye davalarında kapsamlı temsil sunuyoruz.",
    iconName: "Landmark",
    featured: true,
    typicalTimeline: "Zorunlu arabuluculuk (kira/ortaklık): 3–4 hafta • Tapu davaları keşif sürecine bağlıdır",
    keyServices: [
      "Tapu iptali ve tescil davaları (muris muvazaası, yolsuz tescil)",
      "Ortaklığın giderilmesi (izale-i şuyu) ve zorunlu arabuluculuk temsili",
      "Kira bedelinin tespiti, uyarlama ve tahliye davaları",
      "Önalım (şufa) hakkı ve ecrimisil (haksız işgal tazminatı) davaları",
      "Kat karşılığı inşaat ve gayrimenkul satış vaadi sözleşmeleri",
      "Kamulaştırma bedel tespiti ve kamulaştırmasız el atma davaları",
    ],
    roadmap: [
      { step: "Tapu & İmar İncelemesi", detail: "Taşınmazın takyidatlı tapu kaydı, kadastro paftası ve imar durumunun kontrolü." },
      { step: "Arabuluculuk Süreci", detail: "Kira ve ortaklığın giderilmesi uyuşmazlıklarında zorunlu arabuluculuk görüşmelerinin yönetimi." },
      { step: "Keşif & Bilirkişi Takibi", detail: "Mahallinde keşif ve uzman bilirkişi raporlarının teknik ve hukuki denetimi." },
      { step: "Tescil & İnfaz", detail: "Mahkeme kararının Tapu Müdürlüğü nezdinde tescili veya tahliye işlemlerinin tamamlanması." },
    ],
    requiredDocs: [
      "Güncel tapu senedi veya ada/parsel bilgisi",
      "Kira sözleşmesi, tahliye taahhütnamesi veya ihtarnameler (kira uyuşmazlıklarında)",
      "Varsa mirasçılık belgesi, imar çapı veya noter sözleşmeleri",
    ],
    kirsehirNote:
      "Kırşehir Merkez ile Kaman, Mucur ve Çiçekdağı ilçelerindeki tarım arazileri ve imarlı parsellerde yerel keşif süreçleri bizzat takip edilir.",
  },
  {
    slug: "is-ve-sosyal-guvenlik-hukuku",
    title: "İş ve Sosyal Güvenlik Hukuku",
    shortTitle: "İş Hukuku",
    category: "Özel Hukuk",
    tagline: "İşçi alacakları, işe iade ve işveren uyuşmazlıklarında dengeli hukuk",
    summary:
      "Kıdem ve ihbar tazminatı, fazla mesai alacakları, işe iade, iş kazası tazminatı ve kurumsal işveren danışmanlığı.",
    description:
      "Çalışma hayatında hak kayıplarının önüne geçmek için hem işçi hem de işveren tarafında güncel Yargıtay 9. Hukuk Dairesi içtihatlarına hâkim bir yaklaşım şarttır. Zorunlu arabuluculuk başvurularından kıdem, ihbar, fazla mesai, yıllık izin alacaklarına, işe iade davalarından iş kazası ve meslek hastalığı tazminatlarına kadar tüm süreçler eksiksiz hesaplama ve delil yönetimiyle yürütülür.",
    iconName: "Briefcase",
    typicalTimeline: "İşe iade hak düşürücü süre: Fesih tebliğinden itibaren 1 ay (Arabuluculuk)",
    keyServices: [
      "Kıdem, ihbar tazminatı, fazla mesai ve UBGT alacak davaları",
      "İşe iade davaları ve arabuluculuk süreç temsili",
      "İş kazası ve meslek hastalığından doğan maddi-manevi tazminat",
      "Hizmet tespiti ve SGK prim uyuşmazlıkları",
      "İşverenler için iş sözleşmesi, disiplin yönetmeliği ve fesih danışmanlığı",
      "KVKK uyumlu insan kaynakları ve özlük dosyası denetimi",
    ],
    roadmap: [
      { step: "Hak & Süre Hesaplaması", detail: "SGK hizmet dökümü ve bordrolar üzerinden alacak kalemlerinin ön tespiti." },
      { step: "Zorunlu Arabuluculuk", detail: "Yasal dava şartı olan arabuluculuk görüşmelerinde etkin müzakere." },
      { step: "Dava & Bilirkişi Denetimi", detail: "Tanık dinletilmesi, aktüerya ve hesap bilirkişisi raporlarının itiraz/kontrolü." },
      { step: "Tahsilat & Sonuçlandırma", detail: "Kesinleşen alacakların ivedi tahsili ve süreç kapanışı." },
    ],
    requiredDocs: [
      "e-Devlet SGK tescil ve hizmet dökümü (barkodlu)",
      "Varsa iş sözleşmesi, ücret bordroları, banka hesap hareketleri",
      "Fesih bildirimi, ihtarname veya iş kazası tutanakları",
    ],
    kirsehirNote:
      "Kırşehir OSB’deki işletmelere önleyici iş hukuku danışmanlığı ve çalışanlara hak odaklı dava takibi sunulmaktadır.",
  },
  {
    slug: "miras-hukuku",
    title: "Miras Hukuku & Tereke Yönetimi",
    shortTitle: "Miras Hukuku",
    category: "Özel Hukuk",
    tagline: "Kuşaklar arası malvarlığı intikalinde adil ve çatışmasız çözümler",
    summary:
      "Veraset ilamı, vasiyetname düzenleme, tenkis, muris muvazaası, mirastan mal kaçırma ve mirasın reddi davaları.",
    description:
      "Miras paylaşımları, hem aile bağlarını hem de önemli malvarlıklarını ilgilendiren uzun vadeli sonuçlar doğurur. Vasiyetname ve ölünceye kadar bakma sözleşmelerinin geçerli şekilde kurgulanması, saklı pay ihlallerine karşı tenkis davaları, muvazaalı devirlerin iptali ve borca batık terekelerde mirasın reddi işlemlerinde hızlı ve güvenilir hukuki destek sağlıyoruz.",
    iconName: "ScrollText",
    typicalTimeline: "Mirasın reddi süresi: Ölümün öğrenilmesinden itibaren 3 ay",
    keyServices: [
      "Mirasçılık belgesi (veraset ilamı) alınması ve tereke tespiti",
      "Vasiyetname, miras sözleşmesi ve taksim sözleşmesi hazırlanması",
      "Saklı pay ihlaline dayalı tenkis davaları",
      "Muris muvazaası nedeniyle tapu iptal ve tescil davaları",
      "Mirasın gerçek ve hükmen reddi davaları",
      "Miras ortaklığının giderilmesi ve denkleştirme davaları",
    ],
    roadmap: [
      { step: "Tereke & Mirasçı Analizi", detail: "Mirasçılık oranlarının, aktif-pasif malvarlığının ve geçmiş devirlerin araştırılması." },
      { step: "Koruyucu Tedbirler", detail: "Tereke mallarının devrini önlemeye yönelik tapu şerhi ve tedbir başvuruları." },
      { step: "Uzlaşı veya Dava Yolu", detail: "Mirasçılar arası taksim sözleşmesi veya hak kaybı halinde tenkis/iptal davası." },
      { step: "İntikal İşlemleri", detail: "Veraset ve intikal vergisi sonrası tapu/banka intikallerinin sonuçlandırılması." },
    ],
    requiredDocs: [
      "Mirasçılık belgesi (veraset ilamı) veya nüfus kayıt örneği",
      "Mirasbırakana ait taşınmaz, araç ve banka kayıtları",
      "Varsa vasiyetname, tapu devir tarihleri veya resmi senetler",
    ],
    kirsehirNote:
      "Kırşehir ve ilçelerindeki çok hissedarlı aile taşınmazlarında hem uzlaşı hem de dava süreçleri titizlikle yönetilir.",
  },
  {
    slug: "ticaret-ve-sirketler-hukuku",
    title: "Ticaret ve Şirketler Hukuku",
    shortTitle: "Ticaret & Şirketler",
    category: "Ticari & Mali",
    tagline: "Kırşehir iş dünyası ve girişimleri için önleyici kurumsal hukuk",
    summary:
      "Şirket kuruluşu, ticari sözleşmeler, ortaklık uyuşmazlıkları, kıymetli evrak (çek-senet) ve sürekli şirket danışmanlığı.",
    description:
      "Ticari faaliyetlerde risklerin henüz uyuşmazlığa dönüşmeden önlenmesi, şirketlerin sürdürülebilir büyümesi için kritik önem taşır. Anonim ve limited şirketlere sürekli hukuki danışmanlık, tedarik ve bayilik sözleşmelerinin hazırlanması, ortaklar arası uyuşmazlıklar, haksız rekabet ve ticari alacak davalarında Kırşehir’deki işletmelerin stratejik çözüm ortağı olarak hizmet veriyoruz.",
    iconName: "Building2",
    typicalTimeline: "Sözleşme inceleme: 24–72 saat • Ticari arabuluculuk: 6 hafta",
    keyServices: [
      "Limited ve anonim şirketler için aylık önleyici hukuk danışmanlığı",
      "Ticari satım, distribütörlük, franchise ve gizlilik sözleşmeleri",
      "Çek, bono ve kıymetli evrak hukuku uyuşmazlıkları",
      "Genel kurul kararlarının iptali ve ortaklıktan çıkma/çıkarılma",
      "Haksız rekabet ve ticari itibarın korunması davaları",
      "Ticari davalarda zorunlu arabuluculuk temsili",
    ],
    roadmap: [
      { step: "Kurumsal Risk Taraması", detail: "Mevcut sözleşmelerin, tahsilat yapısının ve ticari yükümlülüklerin incelenmesi." },
      { step: "Sözleşme Mimarisi", detail: "İşletmeye özel, tahsilatı ve gizliliği koruyan sözleşme standartlarının kurulması." },
      { step: "Uyuşmazlık & Arabuluculuk", detail: "Ticari alacak ve sözleşme ihlallerinde hızlı müzakere ve dava yönetimi." },
      { step: "Sürekli Mevzuat Uyumu", detail: "TTK ve KVKK güncellemelerine göre düzenli hukuki bilgilendirme." },
    ],
    requiredDocs: [
      "Ticaret sicil gazetesi, imza sirküleri ve vergi levhası",
      "Uyuşmazlığa konu sözleşme, fatura, irsaliye ve cari hesap ekstreleri",
      "Varsa çek/senet örnekleri ve noter ihtarnameleri",
    ],
    kirsehirNote:
      "Kırşehir Ticaret ve Sanayi Odası üyesi KOBİ’ler ve aile şirketleri için yapılandırılmış aylık danışmanlık modelleri sunulur.",
  },
  {
    slug: "icra-ve-iflas-hukuku",
    title: "İcra ve İflas Hukuku",
    shortTitle: "İcra & İflas",
    category: "Ticari & Mali",
    tagline: "Alacak tahsilatı ve haksız takiplere karşı hızlı hukuki koruma",
    summary:
      "İlamsız ve ilamlı icra takipleri, kambiyo takibi, itirazın iptali, menfi tespit, istirdat ve haciz işlemleri.",
    description:
      "Alacakların zamanında ve etkin tahsili kadar, haksız veya hukuka aykırı icra takiplerine karşı borçlunun yasal haklarının korunması da yüksek uzmanlık gerektirir. İcra müdürlükleri nezdinde takip başlatma, ihtiyati haciz, itirazın iptali ve kaldırılması, menfi tespit, tasarrufun iptali ve ipoteğin paraya çevrilmesi süreçleri dijital takip sistematiğiyle yürütülür.",
    iconName: "Scale",
    typicalTimeline: "Ödeme emrine itiraz süresi: Tebliğden itibaren 7 gün (Kambiyoda 5 gün)",
    keyServices: [
      "Fatura, sözleşme, çek ve senede dayalı icra takipleri",
      "İhtiyati haciz talepleri ve hızlı malvarlığı sorgulaması",
      "İtirazın iptali, itirazın kaldırılması ve icra inkar tazminatı",
      "Menfi tespit (borçlu olunmadığının tespiti) ve istirdat davaları",
      "İstihkak ve tasarrufun iptali davaları",
      "İpoteğin ve rehnin paraya çevrilmesi yoluyla takip",
    ],
    roadmap: [
      { step: "Belge & Süre Kontrolü", detail: "Kambiyo senedi veya cari alacağın zamanaşımı ve şekil şartlarının denetimi." },
      { step: "Takip veya İtiraz", detail: "Aynı gün içinde UYAP üzerinden takip açılışı veya yasal itiraz dilekçesinin sunumu." },
      { step: "Haciz & Teminat Yönetimi", detail: "Yasal sınırlar içinde etkin tahsilat veya haksız hacizlerin kaldırılması." },
      { step: "İcra Mahkemesi & Sulh", detail: "İcra hukuk davalarının takibi ve taksitlendirme/sulh protokolleri." },
    ],
    requiredDocs: [
      "Alacağa dayanak fatura, sözleşme, çek/bono aslı veya mahkeme ilamı",
      "Borçlu/alacaklı kimlik, vergi veya mersis bilgileri",
      "Gelen icra ödeme emri ve tebligat zarfı (itiraz süreçlerinde)",
    ],
    kirsehirNote:
      "Kırşehir İcra Dairesi ve İcra Hukuk Mahkemesi nezdinde düzenli fiziki ve UYAP dosya takibi yapılmaktadır.",
  },
  {
    slug: "idare-ve-vergi-hukuku",
    title: "İdare ve Vergi Hukuku",
    shortTitle: "İdare & Vergi",
    category: "Kamu Hukuku",
    tagline: "İdari işlemlere karşı iptal, tam yargı ve kamu görevlisi hakları",
    summary:
      "İdari işlemlerin iptali, yürütmenin durdurulması, tam yargı tazminat davaları, memur disiplin ve imar uyuşmazlıkları.",
    description:
      "Bireylerin ve şirketlerin kamu idaresi ile yaşadığı uyuşmazlıklarda hak düşürücü süreler oldukça kısadır. İmar planı ve yapı tatil tutanaklarına itiraz, kamu görevlilerinin disiplin cezaları ile atama-nakil davaları, idari para cezalarının iptali, hizmet kusuruna dayalı tam yargı davaları ve vergi tarhiyatlarına karşı iptal süreçlerinde teknik idare hukuku desteği sunuyoruz.",
    iconName: "FileCheck2",
    typicalTimeline: "İdari dava açma süresi: Tebliğden itibaren kural olarak 60 gün (Vergide 30 gün)",
    keyServices: [
      "Yürütmenin durdurulması istemli idari işlem iptal davaları",
      "Kamu görevlileri disiplin cezası, atama ve özlük hakları davaları",
      "Belediye encümen kararları, yıkım ve imar planı iptal davaları",
      "İdarenin hizmet kusurundan doğan tam yargı (tazminat) davaları",
      "İdari para cezalarına itiraz ve iptal başvuruları",
      "Vergi ceza ihbarnamelerine karşı vergi mahkemesi davaları",
    ],
    roadmap: [
      { step: "Süre & Yetki İncelemesi", detail: "Tebliğ tarihine göre dava açma süresinin ve görevli idare mahkemesinin tespiti." },
      { step: "Yürütmeyi Durdurma Talebi", detail: "Telafisi güç zararları önlemek adına gerekçeli YD isteminin hazırlanması." },
      { step: "İdari Savunmaya Cevap", detail: "İdarenin sunduğu işlem dosyasının hukuka aykırılık yönünden analizi." },
      { step: "Bölge İdare & Danıştay", detail: "Ankara Bölge İdare Mahkemesi ve Danıştay kanun yolu takibi." },
    ],
    requiredDocs: [
      "İptali istenen idari karar, tutanak veya ceza ihbarnamesi",
      "Tebliğ tarihini gösteren zarf veya e-Tebligat belgesi",
      "Varsa idareye daha önce yapılmış başvuru dilekçeleri",
    ],
    kirsehirNote:
      "Kırşehir kaynaklı idari uyuşmazlıklarda yetkili İdare Mahkemeleri ve Ankara Bölge İdare Mahkemesi nezdinde etkin temsil sağlanır.",
  },
];
