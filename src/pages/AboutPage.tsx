import { ArrowRight, MapPin } from "lucide-react";
import { Link, useOutletContext } from "react-router-dom";
import { BrandLogo } from "../components/BrandLogo";
import type { LayoutOutletContext } from "../components/Layout";
import {
  EditorialCurtain,
  Reveal,
  StaggerContainer,
  StaggerItem,
} from "../components/MotionPrimitives";
import { FIRM_INFO, SITE_ASSETS } from "../data/siteConfig";
import { useDocumentTitle } from "../hooks/useDocumentTitle";

const PRINCIPLES = [
  {
    num: "01",
    title: "Mutlak Meslek Sırrı",
    desc: "Müvekkillerimizle paylaşılan her bilgi ve belge 1136 sayılı Avukatlık Kanunu m.36 ve KVKK ilkeleri çerçevesinde en üst düzeyde korunur.",
  },
  {
    num: "02",
    title: "İçtihat Temelli Savunma",
    desc: "Dilekçelerimiz ve savunma kurgumuz güncel Yargıtay, Danıştay ve Anayasa Mahkemesi kararları ışığında bilimsel disiplinle hazırlanır.",
  },
  {
    num: "03",
    title: "Öngörülebilir Şeffaflık",
    desc: "Müvekkillerimiz dosyalarının hangi aşamada olduğunu tahmin etmek zorunda kalmaz; her işlem sonrası düzenli yazılı bilgilendirme alır.",
  },
  {
    num: "04",
    title: "Önleyici & Uzlaşıcı Hukuk",
    desc: "Uyuşmazlık doğmadan riskleri ortadan kaldıran sözleşmeler ve zorunlu arabuluculukta müvekkil lehine etkin müzakere.",
  },
];

export function AboutPage() {
  useDocumentTitle("Kurumsal — Büromuz Hakkında");
  const { openConsultModal } = useOutletContext<LayoutOutletContext>();

  return (
    <div className="bg-[#F5F3EE]">
      {/* Rich Obsidian Architectural Hero */}
      <section className="relative overflow-hidden border-b border-white/10 bg-[#0A120D] pb-20 pt-36 text-[#F5F3EE] lg:pb-24 lg:pt-40">
        <img
          src={SITE_ASSETS.heroOffice}
          alt="Av. Ela Kızıl Hukuk Bürosu Kırşehir ofis görünümü"
          width={1920}
          height={1080}
          fetchPriority="high"
          className="absolute inset-0 h-full w-full object-cover opacity-30"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#0A120D]/96 via-[#0A120D]/85 to-[#0A120D]/60"
        />

        <div className="relative z-10 mx-auto grid max-w-[1380px] grid-cols-1 items-center gap-14 px-5 sm:px-8 lg:grid-cols-12 lg:px-12">
          <div className="lg:col-span-7">
            <div className="flex items-center gap-4 text-[11px] font-medium tracking-[0.26em] text-[#C9A96E] uppercase">
              <span className="h-px w-8 bg-[#C9A96E]" aria-hidden="true" />
              <span>Kurumsal Profil • {FIRM_INFO.baro}</span>
            </div>
            <h1 className="mt-6 font-serif text-4xl font-light leading-[1.08] text-white sm:text-5xl lg:text-[3.75rem]">
              Kırşehir’de Modern, Disiplinli ve{" "}
              <span className="italic text-[#DEC594]">Güvene Dayalı</span> Avukatlık
            </h1>
            <p className="mt-6 max-w-2xl text-[15px] leading-[1.85] text-[#F5F3EE]/78 sm:text-base">
              Av. Ela Kızıl Hukuk Bürosu, hukukun üstünlüğü ve savunma hakkının bağımsızlığı
              ilkelerinden hareketle Kırşehir merkezde kurulmuştur. Bireysel müvekkillerimizin hak
              arama özgürlüğünü en etkin şekilde savunmak ve bölge işletmelerine kalıcı hukuki
              güvence sağlamak temel çalışma prensibimizdir.
            </p>
            <div className="mt-9 flex flex-wrap gap-4">
              <button
                type="button"
                onClick={() => openConsultModal()}
                className="inline-flex min-h-[50px] items-center gap-3 bg-[#C9A96E] px-7 py-3 text-[11px] font-semibold tracking-[0.22em] text-[#0A120D] uppercase transition-colors hover:bg-[#DEC594]"
              >
                Ön Görüşme Talep Et
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
              <Link
                to="/uzmanlik-alanlari"
                className="inline-flex min-h-[50px] items-center border border-white/25 px-6 py-3 text-[11px] font-semibold tracking-[0.2em] text-[#F5F3EE] uppercase transition-colors hover:border-[#C9A96E] hover:text-[#DEC594]"
              >
                Uzmanlık Dizini
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="relative border border-white/15 bg-[#0A120D]/60 px-10 py-14 text-center backdrop-blur-md">
              <span aria-hidden="true" className="absolute -left-px -top-px h-4 w-4 border-l border-t border-[#C9A96E]" />
              <span aria-hidden="true" className="absolute -right-px -top-px h-4 w-4 border-r border-t border-[#C9A96E]" />
              <span aria-hidden="true" className="absolute -bottom-px -left-px h-4 w-4 border-b border-l border-[#C9A96E]" />
              <span aria-hidden="true" className="absolute -bottom-px -right-px h-4 w-4 border-b border-r border-[#C9A96E]" />

              <BrandLogo variant="light" layout="stacked" size="lg" priority className="mx-auto" />
              <div className="mx-auto mt-7 h-px w-16 bg-[#C9A96E]/60" aria-hidden="true" />
              <p className="mt-5 font-serif text-lg italic text-[#C8DAB8]">
                “Titiz hazırlık, etkili savunmanın en sağlam temelidir.”
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Architectural Principles Grid */}
      <section className="py-20 lg:py-28">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
          <Reveal className="max-w-2xl">
            <span className="text-[11px] font-semibold tracking-[0.26em] text-[#3E6A2C] uppercase">
              Mesleki İlkeler
            </span>
            <h2 className="mt-4 font-serif text-4xl font-light text-[#0E1611]">
              Çalışma Kültürümüzü Belirleyen Dört Temel İlke
            </h2>
          </Reveal>

          <StaggerContainer className="mt-12 grid grid-cols-1 border-y border-[#0E1611]/15 sm:grid-cols-2 lg:grid-cols-4 lg:divide-x lg:divide-[#0E1611]/12">
            {PRINCIPLES.map((item) => (
              <StaggerItem
                key={item.num}
                className="border-b border-[#0E1611]/12 py-9 sm:px-6 lg:border-b-0 lg:px-8 first:lg:pl-0 last:lg:pr-0"
              >
                <span className="font-serif text-4xl font-light text-[#B08D4F]">{item.num}</span>
                <h3 className="mt-4 font-serif text-2xl font-medium text-[#0E1611]">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-[1.8] text-[#46544B]">{item.desc}</p>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* Regional Judicial Presence */}
      <section className="border-t border-[#0E1611]/10 bg-white py-20 lg:py-28">
        <div className="mx-auto grid max-w-[1380px] grid-cols-1 items-center gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:px-12">
          <div className="lg:col-span-6">
            <EditorialCurtain className="overflow-hidden border border-[#0E1611]/12">
              <img
                src={SITE_ASSETS.architecturalCorridor}
                alt="Av. Ela Kızıl Hukuk Bürosu mimari iç mekan"
                width={1920}
                height={1080}
                loading="lazy"
                className="aspect-[16/10] w-full object-cover"
              />
            </EditorialCurtain>
          </div>

          <Reveal delay={0.1} className="lg:col-span-6">
            <div className="flex items-center gap-2 text-[11px] font-semibold tracking-[0.24em] text-[#3E6A2C] uppercase">
              <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Hizmet Coğrafyası</span>
            </div>
            <h2 className="mt-4 font-serif text-4xl font-light leading-tight text-[#0E1611]">
              Kırşehir Merkez’den Tüm İç Anadolu ve Üst Yargı Mercilerine
            </h2>
            <p className="mt-5 text-[15px] leading-[1.85] text-[#46544B]">
              Merkez ofisimiz Kırşehir Adliyesi’ne yürüme mesafesinde yer almaktadır. Başta{" "}
              <strong className="font-semibold text-[#0E1611]">
                Kırşehir Merkez, Kaman, Mucur, Çiçekdağı, Akpınar, Boztepe ve Akçakent
              </strong>{" "}
              olmak üzere; Ankara Bölge Adliye ve Bölge İdare Mahkemeleri, Yargıtay, Danıştay ile
              çevre il adliyelerindeki dosyalarınız etkin biçimde takip edilir.
            </p>

            <div className="mt-8 grid grid-cols-2 gap-x-6 gap-y-3 border-t border-[#0E1611]/12 pt-6 text-xs font-medium tracking-[0.12em] text-[#0E1611] uppercase sm:grid-cols-4">
              {[
                "Kırşehir Merkez",
                "Kaman",
                "Mucur",
                "Çiçekdağı",
                "Akpınar",
                "Boztepe",
                "Akçakent",
                "Ankara BAM",
              ].map((place) => (
                <span key={place} className="flex items-center gap-2">
                  <span className="h-px w-3 bg-[#B08D4F]" aria-hidden="true" />
                  {place}
                </span>
              ))}
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
