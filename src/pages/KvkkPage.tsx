import { ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";
import { FIRM_INFO } from "../data/siteConfig";
import { useDocumentTitle } from "../hooks/useDocumentTitle";

export function KvkkPage() {
  useDocumentTitle("KVKK Aydınlatma Metni & Yasal Uyarı");

  return (
    <div className="bg-[#F5F3EE] pt-[84px]">
      <div className="mx-auto max-w-4xl px-5 py-16 sm:px-8 lg:py-24">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-[11px] font-semibold tracking-[0.2em] text-[#3E6A2C] uppercase hover:text-[#0E1611]"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          Ana Sayfaya Dön
        </Link>

        <div className="mt-8 border border-[#0E1611]/12 bg-white p-8 sm:p-14">
          <span className="text-[11px] font-semibold tracking-[0.24em] text-[#3E6A2C] uppercase">
            6698 Sayılı KVKK &amp; TBB Meslek Kuralları
          </span>
          <h1 className="mt-4 font-serif text-3xl font-normal text-[#0E1611] sm:text-4xl">
            Kişisel Verilerin Korunması Aydınlatma Metni ve Yasal Uyarı
          </h1>

          <div className="mt-9 space-y-7 border-t border-[#0E1611]/12 pt-8 text-sm leading-[1.85] text-[#46544B] sm:text-[15px]">
            <section>
              <h2 className="font-serif text-2xl font-medium text-[#0E1611]">
                1. Veri Sorumlusu
              </h2>
              <p className="mt-2">
                6698 sayılı Kişisel Verilerin Korunması Kanunu (“KVKK”) uyarınca, internet sitemiz
                üzerinden iletilen kişisel verileriniz veri sorumlusu sıfatıyla{" "}
                <strong className="text-[#0E1611]">{FIRM_INFO.name}</strong> ({FIRM_INFO.address})
                tarafından aşağıda açıklanan kapsamda işlenebilecektir.
              </p>
            </section>

            <section>
              <h2 className="font-serif text-2xl font-medium text-[#0E1611]">
                2. Kişisel Verilerin İşlenme Amaçları
              </h2>
              <p className="mt-2">
                İletişim ve randevu talep formları aracılığıyla paylaştığınız ad-soyad, telefon
                numarası, e-posta adresi ve hukuki konu özeti verileri; yalnızca randevu talebinize
                dönüş yapılması, hukuki ön görüşme planlaması ve 1136 sayılı Avukatlık Kanunu
                kapsamındaki yükümlülüklerin yerine getirilmesi amaçlarıyla sınırlı olarak işlenir.
              </p>
            </section>

            <section>
              <h2 className="font-serif text-2xl font-medium text-[#0E1611]">
                3. Meslek Sırrı ve Veri Güvenliği
              </h2>
              <p className="mt-2">
                Avukatlık Kanunu’nun 36. maddesi uyarınca müvekkil ve müvekkil adaylarıyla yapılan
                tüm görüşmeler kesin sır saklama yükümlülüğü altındadır. Kişisel verileriniz üçüncü
                kişilerle pazarlama veya reklam amacıyla kesinlikle paylaşılmaz.
              </p>
            </section>

            <section>
              <h2 className="font-serif text-2xl font-medium text-[#0E1611]">
                4. TBB Reklam Yasağı Yönetmeliği Bilgilendirmesi
              </h2>
              <p className="mt-2">
                Bu web sitesinde yer alan tüm içerik, makale ve rehberler yalnızca genel
                bilgilendirme niteliğindedir. Site içeriğinden faydalanılması veya iletişim formu
                aracılığıyla mesaj iletilmesi tek başına avukat–müvekkil ilişkisi kurmaz.
              </p>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}
