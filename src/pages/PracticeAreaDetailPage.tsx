import { ArrowLeft, ArrowRight, Clock, MapPin, Phone } from "lucide-react";
import { Link, Navigate, useOutletContext, useParams } from "react-router-dom";
import type { LayoutOutletContext } from "../components/Layout";
import { Reveal } from "../components/MotionPrimitives";
import { PRACTICE_AREAS } from "../data/practiceAreas";
import { FIRM_INFO } from "../data/siteConfig";
import { useDocumentTitle } from "../hooks/useDocumentTitle";

export function PracticeAreaDetailPage() {
  const { slug } = useParams();
  const { openConsultModal } = useOutletContext<LayoutOutletContext>();

  const area = PRACTICE_AREAS.find((item) => item.slug === slug);
  useDocumentTitle(area ? area.title : "Uzmanlık Alanı");

  if (!area) return <Navigate to="/uzmanlik-alanlari" replace />;

  const relatedAreas = PRACTICE_AREAS.filter((item) => item.slug !== area.slug).slice(0, 4);

  return (
    <div className="bg-[#F5F3EE] pt-[84px]">
      <section className="obsidian-surface border-b border-white/10 py-16 text-[#F5F3EE] lg:py-24">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
          <Link
            to="/uzmanlik-alanlari"
            className="inline-flex items-center gap-2 text-[11px] font-semibold tracking-[0.2em] text-[#C9A96E] uppercase hover:text-white"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            Uzmanlık Dizini
          </Link>

          <div className="mt-8 flex flex-wrap items-center gap-5 text-[11px] tracking-[0.2em] uppercase">
            <span className="text-[#C8DAB8]">{area.category}</span>
            <span aria-hidden="true" className="text-white/25">
              —
            </span>
            <span className="inline-flex items-center gap-1.5 text-[#DEC594]">
              <Clock className="h-3.5 w-3.5" aria-hidden="true" />
              {area.typicalTimeline}
            </span>
          </div>

          <h1 className="mt-5 max-w-4xl font-serif text-4xl font-light leading-[1.08] text-white sm:text-5xl lg:text-6xl">
            {area.title}
          </h1>
          <p className="mt-5 max-w-3xl text-[15px] leading-[1.85] text-[#F5F3EE]/78 sm:text-base">
            {area.tagline}
          </p>
        </div>
      </section>

      <section className="py-16 lg:py-24">
        <div className="mx-auto grid max-w-[1380px] grid-cols-1 gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:px-12">
          <div className="space-y-12 lg:col-span-8">
            <Reveal className="border border-[#0E1611]/12 bg-white p-8 sm:p-11">
              <span className="text-[11px] font-semibold tracking-[0.24em] text-[#3E6A2C] uppercase">
                01 — Hukuki Kapsam
              </span>
              <h2 className="mt-3 font-serif text-3xl font-normal text-[#0E1611]">
                Temsil ve Dava Yaklaşımımız
              </h2>
              <p className="mt-4 text-[15px] leading-[1.85] text-[#46544B]">{area.description}</p>

              <h3 className="mt-9 border-t border-[#0E1611]/10 pt-7 font-serif text-2xl font-medium text-[#0E1611]">
                Başlıca Hizmet Kalemleri
              </h3>
              <ul className="mt-5 grid grid-cols-1 gap-x-8 gap-y-3.5 sm:grid-cols-2">
                {area.keyServices.map((service) => (
                  <li
                    key={service}
                    className="flex items-start gap-3 border-b border-[#0E1611]/8 pb-3 text-sm text-[#1D2922]"
                  >
                    <span className="mt-2 h-px w-3 shrink-0 bg-[#3E6A2C]" aria-hidden="true" />
                    <span>{service}</span>
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal className="border border-[#0E1611]/12 bg-white p-8 sm:p-11">
              <span className="text-[11px] font-semibold tracking-[0.24em] text-[#3E6A2C] uppercase">
                02 — Süreç Disiplini
              </span>
              <h2 className="mt-3 font-serif text-3xl font-normal text-[#0E1611]">
                Dört Aşamada Dosya Yol Haritası
              </h2>
              <ol className="mt-7 divide-y divide-[#0E1611]/10 border-t border-[#0E1611]/10">
                {area.roadmap.map((step, idx) => (
                  <li key={step.step} className="flex items-start gap-6 py-5">
                    <span className="font-serif text-2xl font-light text-[#B08D4F]">
                      0{idx + 1}
                    </span>
                    <div>
                      <h3 className="font-serif text-xl font-medium text-[#0E1611]">
                        {step.step}
                      </h3>
                      <p className="mt-1 text-sm leading-[1.75] text-[#46544B]">{step.detail}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </Reveal>

            <Reveal className="border border-[#0E1611]/12 bg-white p-8 sm:p-11">
              <span className="text-[11px] font-semibold tracking-[0.24em] text-[#3E6A2C] uppercase">
                03 — İlk Görüşme Hazırlığı
              </span>
              <h2 className="mt-3 font-serif text-3xl font-normal text-[#0E1611]">
                Ön Değerlendirme İçin Önerilen Belgeler
              </h2>
              <ul className="mt-5 space-y-3">
                {area.requiredDocs.map((doc) => (
                  <li key={doc} className="flex items-start gap-3 text-sm text-[#46544B]">
                    <span className="mt-2 h-px w-3.5 shrink-0 bg-[#B08D4F]" aria-hidden="true" />
                    <span>{doc}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-7 flex items-start gap-3 border-l-2 border-[#3E6A2C] bg-[#F5F3EE] px-5 py-4 text-sm text-[#1D2922]">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#3E6A2C]" aria-hidden="true" />
                <span>
                  <strong className="font-semibold">Kırşehir Uygulama Notu:</strong>{" "}
                  {area.kirsehirNote}
                </span>
              </div>
            </Reveal>
          </div>

          <aside className="space-y-8 lg:col-span-4">
            <div className="sticky top-28 space-y-8">
              <div className="border border-white/10 bg-[#0A120D] p-8 text-[#F5F3EE]">
                <span className="text-[10px] font-semibold tracking-[0.24em] text-[#C9A96E] uppercase">
                  Özel Müvekkil Masası
                </span>
                <h2 className="mt-3 font-serif text-3xl font-light text-white">
                  {area.shortTitle} İçin Ön Görüşme
                </h2>
                <p className="mt-3 text-sm leading-[1.8] text-[#F5F3EE]/72">
                  Hak düşürücü süreleri kaçırmadan dosyanızı Kırşehir ofisimizde veya online olarak
                  değerlendirelim.
                </p>

                <div className="mt-7 space-y-3">
                  <button
                    type="button"
                    onClick={() => openConsultModal(area.slug)}
                    className="inline-flex min-h-[50px] w-full items-center justify-center gap-2 bg-[#C9A96E] px-5 py-3 text-[11px] font-semibold tracking-[0.2em] text-[#0A120D] uppercase transition-colors hover:bg-[#DEC594]"
                  >
                    Randevu Talep Et
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                  <a
                    href={FIRM_INFO.phoneHref}
                    className="inline-flex min-h-[50px] w-full items-center justify-center gap-2 border border-white/20 px-5 py-3 text-xs font-medium text-white transition-colors hover:border-[#C9A96E]"
                  >
                    <Phone className="h-3.5 w-3.5 text-[#C9A96E]" aria-hidden="true" />
                    {FIRM_INFO.phoneDisplay}
                  </a>
                </div>
              </div>

              <div className="border border-[#0E1611]/12 bg-white p-7">
                <h3 className="font-sans text-[10px] font-semibold tracking-[0.24em] text-[#3E6A2C] uppercase">
                  Diğer Uzmanlık Alanları
                </h3>
                <ul className="mt-4 divide-y divide-[#0E1611]/10">
                  {relatedAreas.map((rel) => (
                    <li key={rel.slug}>
                      <Link
                        to={`/uzmanlik-alanlari/${rel.slug}`}
                        className="flex min-h-[48px] items-center justify-between text-sm font-medium text-[#0E1611] transition-colors hover:text-[#3E6A2C]"
                      >
                        <span>{rel.shortTitle}</span>
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
}
