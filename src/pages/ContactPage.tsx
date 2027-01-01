import { ArrowUpRight, Clock, Mail, MapPin, MessageSquare, Phone } from "lucide-react";
import { ConsultationForm } from "../components/ConsultationForm";
import { EditorialCurtain, Reveal } from "../components/MotionPrimitives";
import { FIRM_INFO, SITE_ASSETS } from "../data/siteConfig";
import { useDocumentTitle } from "../hooks/useDocumentTitle";

export function ContactPage() {
  useDocumentTitle("İletişim & Randevu — Kırşehir Ofis");

  return (
    <div className="bg-[#F5F3EE]">
      {/* Rich Obsidian Header */}
      <section className="relative overflow-hidden border-b border-white/10 bg-[#0A120D] pb-16 pt-36 text-[#F5F3EE] lg:pb-20 lg:pt-40">
        <img
          src={SITE_ASSETS.consultationRoom}
          alt="Av. Ela Kızıl Hukuk Bürosu Kırşehir görüşme salonu"
          width={1600}
          height={900}
          fetchPriority="high"
          className="absolute inset-0 h-full w-full object-cover opacity-32"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#0A120D]/96 via-[#0A120D]/84 to-[#0A120D]/60"
        />

        <div className="relative z-10 mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
          <div className="max-w-3xl">
            <div className="flex items-center gap-4 text-[11px] font-medium tracking-[0.26em] text-[#C9A96E] uppercase">
              <span className="h-px w-8 bg-[#C9A96E]" aria-hidden="true" />
              <span>Kırşehir Merkez Ofis</span>
            </div>
            <h1 className="mt-5 font-serif text-4xl font-light text-white sm:text-5xl lg:text-6xl">
              İletişim &amp; <span className="italic text-[#DEC594]">Ön Görüşme</span> Masası
            </h1>
            <p className="mt-5 text-[15px] leading-[1.85] text-[#F5F3EE]/78 sm:text-base">
              Kırşehir Adliyesi’ne yürüme mesafesindeki büromuzda yüz yüze görüşmek veya şehir
              dışından online hukuki danışmanlık almak için randevu talebinizi iletebilirsiniz.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-24">
        <div className="mx-auto grid max-w-[1380px] grid-cols-1 gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:px-12">
          <Reveal className="border border-[#0E1611]/12 bg-white p-8 shadow-sm sm:p-12 lg:col-span-7">
            <h2 className="font-serif text-3xl font-light text-[#0E1611]">
              Randevu Talep Formu
            </h2>
            <p className="mt-2 text-sm text-[#6F7D74]">
              Paylaşımlarınız gizli tutulur ve yalnızca ön görüşme planlaması için kullanılır.
            </p>
            <div className="mt-8">
              <ConsultationForm />
            </div>
          </Reveal>

          <div className="space-y-8 lg:col-span-5">
            <EditorialCurtain className="overflow-hidden border border-[#0E1611]/12 bg-[#0A120D] text-[#F5F3EE]">
              <img
                src={SITE_ASSETS.heroOffice}
                alt="Av. Ela Kızıl Hukuk Bürosu Kırşehir çalışma ofisi"
                width={1600}
                height={900}
                loading="lazy"
                className="aspect-[16/10] w-full object-cover opacity-85"
              />
              <div className="p-8 sm:p-9">
                <h2 className="font-serif text-2xl font-light text-white">
                  Doğrudan İletişim Kanalları
                </h2>

                <ul className="mt-6 space-y-5 border-t border-white/10 pt-6 text-sm text-[#F5F3EE]/80">
                  <li className="flex items-start gap-3.5">
                    <MapPin className="mt-1 h-4 w-4 shrink-0 text-[#C9A96E]" aria-hidden="true" />
                    <div>
                      <p className="text-white">{FIRM_INFO.address}</p>
                      <p className="mt-1 text-xs text-[#DEC594]">{FIRM_INFO.courthouseNote}</p>
                    </div>
                  </li>
                  <li className="flex items-center gap-3.5">
                    <Phone className="h-4 w-4 shrink-0 text-[#C9A96E]" aria-hidden="true" />
                    <a
                      href={FIRM_INFO.phoneHref}
                      className="font-medium text-white hover:text-[#DEC594]"
                    >
                      {FIRM_INFO.phoneDisplay}
                    </a>
                  </li>
                  <li className="flex items-center gap-3.5">
                    <Mail className="h-4 w-4 shrink-0 text-[#C9A96E]" aria-hidden="true" />
                    <a href={`mailto:${FIRM_INFO.email}`} className="hover:text-white">
                      {FIRM_INFO.email}
                    </a>
                  </li>
                  <li className="flex items-start gap-3.5">
                    <Clock className="mt-1 h-4 w-4 shrink-0 text-[#C9A96E]" aria-hidden="true" />
                    <div className="w-full space-y-1.5">
                      {FIRM_INFO.workingHours.map((wh) => (
                        <div key={wh.day} className="flex justify-between gap-2 text-xs">
                          <span className="text-white">{wh.day}</span>
                          <span className="text-[#F5F3EE]/65">{wh.hours}</span>
                        </div>
                      ))}
                    </div>
                  </li>
                </ul>

                <div className="mt-7 grid grid-cols-1 gap-3 border-t border-white/10 pt-6 sm:grid-cols-2">
                  <a
                    href={FIRM_INFO.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[46px] items-center justify-center gap-2 bg-[#C9A96E] px-4 py-2.5 text-[11px] font-semibold tracking-[0.18em] text-[#0A120D] uppercase transition-colors hover:bg-[#DEC594]"
                  >
                    <MessageSquare className="h-3.5 w-3.5" aria-hidden="true" />
                    WhatsApp
                  </a>
                  <a
                    href={FIRM_INFO.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[46px] items-center justify-center gap-2 border border-white/20 px-4 py-2.5 text-[11px] font-semibold tracking-[0.18em] text-white uppercase transition-colors hover:border-[#C9A96E]"
                  >
                    Yol Tarifi
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </EditorialCurtain>
          </div>
        </div>
      </section>
    </div>
  );
}
