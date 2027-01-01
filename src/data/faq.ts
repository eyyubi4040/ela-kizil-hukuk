export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  category: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: "danismanlik-ucreti",
    category: "Ücret & Randevu",
    question: "Hukuki ön görüşme ve danışmanlık süreci nasıl işliyor?",
    answer:
      "Avukatlık Kanunu ve Türkiye Barolar Birliği Avukatlık Asgari Ücret Tarifesi (AAÜT) uyarınca sözlü ve yazılı hukuki danışmanlık hizmetleri ücretlidir. İlk görüşmede mevcut belgeleriniz incelenir, hak düşürücü süreler tespit edilir ve izleyebileceğiniz hukuki yol haritası şeffaf biçimde paylaşılır. Kırşehir ofisimizde yüz yüze veya şehir dışından online görüntülü görüşme randevusu oluşturabilirsiniz.",
  },
  {
    id: "vekaletname-nasil-cikarilir",
    category: "Süreç",
    question: "Avukatlık vekaletnamesi nasıl ve hangi bilgilerle çıkarılır?",
    answer:
      "Herhangi bir noterliğe nüfus cüzdanınızla (boşanma, tanıma-tenfiz ve gayrimenkul satışı yetkisi gerektiren hallerde 2 adet güncel vesikalık fotoğraf ile) başvurarak vekaletname düzenleyebilirsiniz. Ön görüşmemizin ardından dosya türüne uygun özel yetki metni ve büromuzun baro sicil bilgileri tarafınıza yazılı olarak iletilir.",
  },
  {
    id: "kirsehir-disi-davalar",
    category: "Yetki Alanı",
    question: "Yalnızca Kırşehir merkezdeki davalara mı bakıyorsunuz?",
    answer:
      "Merkez ofisimiz Kırşehir Adliyesi’ne yürüme mesafesinde yer almakla birlikte; Kaman, Mucur, Çiçekdağı, Akpınar, Boztepe ve Akçakent ilçelerinin yanı sıra Ankara, Nevşehir, Aksaray, Kırıkkale ve Yozgat başta olmak üzere Türkiye genelindeki mahkemelerde ve üst yargı mercilerinde (Bölge Adliye Mahkemeleri, Yargıtay, Danıştay) hukuki temsil hizmeti sunmaktayız.",
  },
  {
    id: "dosya-takibi-bilgilendirme",
    category: "Şeffaflık",
    question: "Dava ve icra dosyamın güncel durumunu nasıl takip edebilirim?",
    answer:
      "Büromuzda her müvekkil dosyası UYAP entegrasyonu ile düzenli olarak izlenir. Duruşma günleri, ara kararlar, bilirkişi raporları ve tebligat gelişmeleri düzenli özet raporlarla tarafınıza iletilir; böylece dosyanızın her aşamasından zamanında haberdar olursunuz.",
  },
  {
    id: "gizlilik-ve-kvkk",
    category: "Gizlilik",
    question: "Görüşmede paylaştığım belge ve bilgiler gizli tutuluyor mu?",
    answer:
      "Evet. 1136 sayılı Avukatlık Kanunu’nun 36. maddesi uyarınca avukatlar, görevleri dolayısıyla öğrendikleri hususları kesin bir meslek sırrı kapsamında saklamakla yükümlüdür. Ön görüşme sonrasında vekalet ilişkisi kurulmasa dahi paylaştığınız tüm bilgi ve evraklar 6698 sayılı KVKK ve meslek sırrı ilkeleri altında korunur.",
  },
  {
    id: "acil-ceza-destegi",
    category: "Ceza Hukuku",
    question: "Gözaltı veya acil ifade çağrısı durumunda mesai dışı ulaşabilir miyim?",
    answer:
      "Ceza soruşturmalarında ilk ifade ve gözaltı saatleri telafisi güç sonuçlar doğurabilir. Acil gözaltı, arama veya sulh ceza hakimliği sevk durumlarında Kırşehir ve çevre ilçeler için acil destek hattımız üzerinden mesai saatleri dışında da doğrudan iletişim kurabilirsiniz.",
  },
];
