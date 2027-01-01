import { motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  CalendarClock,
  Clock,
  MapPin,
  Phone,
  Search,
  ShieldCheck,
} from "lucide-react";
import { useMemo, useState } from "react";
import { Link, useOutletContext } from "react-router-dom";
import { PracticeIcon } from "../components/Icons";
import type { LayoutOutletContext } from "../components/Layout";
import { EASE_EDITORIAL, Reveal } from "../components/MotionPrimitives";
import { PRACTICE_AREAS, type PracticeArea } from "../data/practiceAreas";
import { FIRM_INFO, SITE_ASSETS } from "../data/siteConfig";
import { useDocumentTitle } from "../hooks/useDocumentTitle";

const CATEGORIES: Array<"Tümü" | PracticeArea["category"]> = [
  "Tümü",
  "Özel Hukuk",
  "Kamu Hukuku",
  "Ticari & Mali",
];

export function PracticeAreasPage() {
  useDocumentTitle("Uzmanlık Alanları");
  const { openConsultModal } = useOutletContext<LayoutOutletContext>();
  const [selectedCategory, setSelectedCategory] =
    useState<(typeof CATEGORIES)[number]>("Tümü");
  const [query, setQuery] = useState("");

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = { Tümü: PRACTICE_AREAS.length };
    for (const area of PRACTICE_AREAS) {
      counts[area.category] = (counts[area.category] ?? 0) + 1;
    }
    return counts;
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLocaleLowerCase("tr-TR");
    return PRACTICE_AREAS.filter((area) => {
      const catMatch = selectedCategory === "Tümü" || area.category === selectedCategory;
      if (!catMatch) return false;
      if (!q) return true;
      return (
        area.title.toLocaleLowerCase("tr-TR").includes(q) ||
        area.summary.toLocaleLowerCase("tr-TR").includes(q) ||
        area.description.toLocaleLowerCase("tr-TR").includes(q) ||
        area.keyServices.some((s) => s.toLocaleLowerCase("tr-TR").includes(q))
      );
    });
  }, [selectedCategory, query]);

  return (
    <div className="bg-[#F5F3EE]">
      {/* Rich Obsidian Architectural Hero */}
      <section className="relative overflow-hidden border-b border-white/10 bg-[#0A120D] pb-14 pt-36 text-[#F5F3EE] lg:pb-20 lg:pt-40">
        <img
          src={SITE_ASSETS.architecturalCorridor}
          alt="Av. Ela Kızıl Hukuk Bürosu mimari çalışma alanı"
          width={1920}
          height={1080}
          fetchPriority="high"
          className="absolute inset-0 h-full w-full object-cover opacity-32"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#0A120D]/96 via-[#0A120D]/84 to-[#0A120D]/62"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#0A120D] via-transparent to-[#0A120D]/55"
        />

        <div className="relative z-10 mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 items-end gap-10 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <div className="flex items-center gap-4 text-[11px] font-medium tracking-[0.26em] text-[#C9A96E] uppercase">
                <span className="h-px w-8 bg-[#C9A96E]" aria-hidden="true" />
                <span>Av. Ela Kızıl Hukuk Bürosu • Kırşehir</span>
              </div>
              <h1 className="mt-5 font-serif text-4xl font-light leading-[1.06] text-white sm:text-5xl lg:text-6xl">
                Uzmanlık &amp; <span className="italic text-[#DEC594]">Hukuki Temsil</span>{" "}
                Alanlarımız
              </h1>
              <p className="mt-5 max-w-2xl text-[15px] leading-[1.85] text-[#F5F3EE]/78 sm:text-base">
                Ceza yargılamasından aile ve gayrimenkul uyuşmazlıklarına, şirketler hukukundan
                icra ve idare davalarına kadar her dosya kendi usul disiplini ve güncel Yargıtay
                içtihatlarıyla yürütülür.
              </p>
            </div>

            {/* Hero Right Scope Summary */}
            <div className="grid grid-cols-2 gap-px border border-white/15 bg-white/15 lg:col-span-4">
              <div className="bg-[#0A120D]/85 p-5 backdrop-blur-md">
                <span className="font-serif text-3xl font-light text-[#DEC594]">08</span>
                <p className="mt-1 text-[11px] tracking-[0.14em] text-[#F5F3EE]/70 uppercase">
                  Ana Hukuk Birimi
                </p>
              </div>
              <div className="bg-[#0A120D]/85 p-5 backdrop-blur-md">
                <span className="font-serif text-3xl font-light text-[#DEC594]">48+</span>
                <p className="mt-1 text-[11px] tracking-[0.14em] text-[#F5F3EE]/70 uppercase">
                  Dava &amp; Danışmanlık
                </p>
              </div>
              <div className="bg-[#0A120D]/85 p-5 backdrop-blur-md">
                <span className="font-serif text-3xl font-light text-[#DEC594]">7/24</span>
                <p className="mt-1 text-[11px] tracking-[0.14em] text-[#F5F3EE]/70 uppercase">
                  Acil Ceza Desteği
                </p>
              </div>
              <div className="bg-[#0A120D]/85 p-5 backdrop-blur-md">
                <span className="font-serif text-3xl font-light text-[#DEC594]">UYAP</span>
                <p className="mt-1 text-[11px] tracking-[0.14em] text-[#F5F3EE]/70 uppercase">
                  Şeffaf Süreç Takibi
                </p>
              </div>
            </div>
          </div>

          {/* Integrated Architectural Filter & Search Bar */}
          <search className="mt-12 flex flex-col gap-5 border-t border-white/15 pt-7 md:flex-row md:items-center md:justify-between">
            <div
              className="flex flex-wrap gap-2 sm:gap-3"
              role="group"
              aria-label="Hukuk kategorisi filtresi"
            >
              {CATEGORIES.map((cat) => {
                const active = selectedCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setSelectedCategory(cat)}
                    aria-pressed={active}
                    className={`inline-flex min-h-[44px] items-center gap-2 border px-4 py-2 text-[11px] font-semibold tracking-[0.18em] uppercase transition-all ${
                      active
                        ? "border-[#C9A96E] bg-[#C9A96E] text-[#0A120D]"
                        : "border-white/18 bg-white/[0.04] text-[#F5F3EE]/80 hover:border-[#C9A96E]/60 hover:text-white"
                    }`}
                  >
                    <span>{cat}</span>
                    <span
                      className={`text-[10px] ${
                        active ? "text-[#0A120D]/75" : "text-[#C9A96E]"
                      }`}
                    >
                      ({categoryCounts[cat] ?? 0})
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="relative w-full md:max-w-sm">
              <label htmlFor="practice-search" className="visually-hidden">
                Uzmanlık alanında ara
              </label>
              <Search
                className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#C9A96E]"
                aria-hidden="true"
              />
              <input
                id="practice-search"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Örn. boşanma, kira, kıdem, çek, ceza..."
                autoCorrect="off"
                className="min-h-[46px] w-full border border-white/20 bg-white/[0.06] py-2.5 pl-11 pr-4 text-sm text-white placeholder:text-[#F5F3EE]/50 backdrop-blur-md transition-colors focus:border-[#C9A96E] focus:bg-white/10"
              />
            </div>
          </search>
        </div>
      </section>

      {/* Rich Visual Practice Cards Grid (Immediate mount animation — NEVER hidden on filter change) */}
      <section className="py-16 lg:py-24">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
          <div className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-[#0E1611]/12 pb-5">
            <p className="text-xs font-medium tracking-[0.16em] text-[#46544B] uppercase">
              Gösterilen Birim:{" "}
              <strong className="text-[#0E1611]">
                {filtered.length} / {PRACTICE_AREAS.length}
              </strong>
              {selectedCategory !== "Tümü" && (
                <span className="ml-2 text-[#3E6A2C]">• {selectedCategory}</span>
              )}
            </p>
            {(selectedCategory !== "Tümü" || query.trim() !== "") && (
              <button
                type="button"
                onClick={() => {
                  setSelectedCategory("Tümü");
                  setQuery("");
                }}
                className="editorial-link text-[11px] font-semibold tracking-[0.18em] text-[#3E6A2C] uppercase"
              >
                Tüm Alanları Göster
              </button>
            )}
          </div>

          {filtered.length === 0 ? (
            <div className="border border-[#0E1611]/12 bg-white p-14 text-center">
              <p className="font-serif text-3xl font-light text-[#0E1611]">
                Aramanızla eşleşen uzmanlık alanı bulunamadı.
              </p>
              <p className="mt-2 text-sm text-[#46544B]">
                Farklı bir anahtar kelime deneyebilir veya özel durumunuz için doğrudan ön görüşme
                talep edebilirsiniz.
              </p>
              <div className="mt-6 flex flex-wrap justify-center gap-3">
                <button
                  type="button"
                  onClick={() => {
                    setQuery("");
                    setSelectedCategory("Tümü");
                  }}
                  className="min-h-[46px] bg-[#0A120D] px-6 py-2.5 text-[11px] font-semibold tracking-[0.2em] text-[#F5F3EE] uppercase"
                >
                  Filtreleri Temizle
                </button>
                <button
                  type="button"
                  onClick={() => openConsultModal()}
                  className="min-h-[46px] border border-[#0E1611]/20 bg-[#F5F3EE] px-6 py-2.5 text-[11px] font-semibold tracking-[0.2em] text-[#0E1611] uppercase"
                >
                  Ön Görüşme Talep Et
                </button>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-7 md:grid-cols-2">
              {filtered.map((area) => {
                const globalIndex = PRACTICE_AREAS.findIndex((p) => p.slug === area.slug);
                return (
                  <motion.article
                    key={area.slug}
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, ease: EASE_EDITORIAL }}
                    className="group relative flex h-full flex-col justify-between overflow-hidden border border-[#0E1611]/12 bg-white shadow-[0_12px_36px_rgba(10,18,13,0.04)] transition-all duration-300 hover:-translate-y-1 hover:border-[#3E6A2C]/45 hover:shadow-[0_24px_56px_rgba(10,18,13,0.09)]"
                  >
                    {/* Top Forest Architectural Accent Bar */}
                    <div
                      aria-hidden="true"
                      className="h-[3px] w-full bg-gradient-to-r from-[#0A120D] via-[#3E6A2C] to-[#C9A96E] opacity-80 transition-opacity group-hover:opacity-100"
                    />

                    <div className="flex flex-1 flex-col justify-between p-7 sm:p-9">
                      <div>
                        {/* Header Row: Icon Crest + Number + Category */}
                        <div className="flex items-start justify-between gap-4">
                          <div className="flex items-center gap-4">
                            <span className="flex h-12 w-12 shrink-0 items-center justify-center border border-[#3E6A2C]/25 bg-[#0A120D] text-[#DEC594] transition-colors duration-300 group-hover:bg-[#3E6A2C] group-hover:text-white">
                              <PracticeIcon name={area.iconName} className="h-5 w-5" />
                            </span>
                            <div>
                              <span className="block font-serif text-sm tracking-[0.16em] text-[#B08D4F]">
                                BİRİM {String(globalIndex + 1).padStart(2, "0")}
                              </span>
                              <span className="text-[11px] font-semibold tracking-[0.18em] text-[#3E6A2C] uppercase">
                                {area.category}
                              </span>
                            </div>
                          </div>

                          <Link
                            to={`/uzmanlik-alanlari/${area.slug}`}
                            aria-label={`${area.title} detay sayfası`}
                            className="flex h-10 w-10 items-center justify-center border border-[#0E1611]/12 text-[#0E1611] transition-all group-hover:border-[#3E6A2C] group-hover:bg-[#3E6A2C] group-hover:text-white"
                          >
                            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                          </Link>
                        </div>

                        {/* Title & Description */}
                        <h2 className="mt-6 font-serif text-2xl font-medium leading-[1.2] text-[#0E1611] transition-colors group-hover:text-[#3E6A2C] sm:text-[1.85rem]">
                          <Link to={`/uzmanlik-alanlari/${area.slug}`}>{area.title}</Link>
                        </h2>

                        <p className="mt-3 text-sm leading-[1.8] text-[#46544B]">
                          {area.description}
                        </p>

                        {/* Statutory Timeline Highlight Strip */}
                        <div className="mt-5 flex items-start gap-2.5 border-l-2 border-[#B08D4F] bg-[#F5F3EE] px-4 py-3 text-xs leading-relaxed text-[#1D2922]">
                          <Clock
                            className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#B08D4F]"
                            aria-hidden="true"
                          />
                          <span>
                            <strong className="font-semibold">Süre &amp; Usul Notu:</strong>{" "}
                            {area.typicalTimeline}
                          </span>
                        </div>

                        {/* Structured Key Services (4 items in crisp 2-col or stacked ledger) */}
                        <div className="mt-6 border-t border-[#0E1611]/10 pt-5">
                          <h3 className="font-sans text-[10px] font-semibold tracking-[0.22em] text-[#6F7D74] uppercase">
                            Başlıca Dava &amp; Danışmanlık Kalemleri
                          </h3>
                          <ul className="mt-3.5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                            {area.keyServices.slice(0, 4).map((service) => (
                              <li
                                key={service}
                                className="flex items-start gap-2 text-xs leading-relaxed text-[#1D2922]"
                              >
                                <span
                                  className="mt-2 h-px w-2.5 shrink-0 bg-[#3E6A2C]"
                                  aria-hidden="true"
                                />
                                <span>{service}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>

                      {/* Card Footer: Kırşehir Note + Dual CTAs */}
                      <div className="mt-7 border-t border-[#0E1611]/10 pt-5">
                        <p className="mb-4 flex items-start gap-2 text-[11px] leading-relaxed text-[#46544B]">
                          <MapPin
                            className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#3E6A2C]"
                            aria-hidden="true"
                          />
                          <span>{area.kirsehirNote}</span>
                        </p>

                        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                          <Link
                            to={`/uzmanlik-alanlari/${area.slug}`}
                            className="inline-flex min-h-[44px] items-center justify-center gap-2 bg-[#0A120D] px-5 py-2.5 text-[11px] font-semibold tracking-[0.18em] text-[#F5F3EE] uppercase transition-colors hover:bg-[#3E6A2C]"
                          >
                            Süreç &amp; Belgeleri Gör
                            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                          </Link>

                          <button
                            type="button"
                            onClick={() => openConsultModal(area.slug)}
                            className="inline-flex min-h-[44px] items-center justify-center gap-2 border border-[#0E1611]/20 px-4 py-2.5 text-[11px] font-semibold tracking-[0.18em] text-[#0E1611] uppercase transition-colors hover:border-[#3E6A2C] hover:text-[#3E6A2C]"
                          >
                            <CalendarClock className="h-3.5 w-3.5" aria-hidden="true" />
                            Ön Görüşme Al
                          </button>
                        </div>
                      </div>
                    </div>
                  </motion.article>
                );
              })}
            </div>
          )}

          {/* Bottom High-Impact Obsidian Consultation Strip */}
          <Reveal className="mt-16 overflow-hidden border border-white/10 bg-[#0A120D] text-[#F5F3EE]">
            <div className="grid grid-cols-1 items-center lg:grid-cols-12">
              <div className="p-8 sm:p-12 lg:col-span-7">
                <div className="flex items-center gap-3 text-[11px] font-semibold tracking-[0.24em] text-[#C9A96E] uppercase">
                  <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                  <span>Kırşehir Merkez &amp; Çevre İller</span>
                </div>
                <h2 className="mt-4 font-serif text-3xl font-light leading-tight text-white sm:text-4xl">
                  Hangi Hukuk Birimine Girdiğinden Emin Değil misiniz?
                </h2>
                <p className="mt-3 max-w-xl text-sm leading-[1.8] text-[#F5F3EE]/75">
                  Birden fazla hukuk dalını ilgilendiren karmaşık uyuşmazlıklarda (örn. ticari
                  alacak + ceza şikayeti veya miras + tapu iptali) dosyanızı bütüncül stratejiyle
                  analiz ediyoruz.
                </p>
                <div className="mt-7 flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={() => openConsultModal()}
                    className="inline-flex min-h-[50px] items-center gap-2.5 bg-[#C9A96E] px-7 py-3 text-[11px] font-semibold tracking-[0.2em] text-[#0A120D] uppercase transition-colors hover:bg-[#DEC594]"
                  >
                    Ön Görüşme Planla
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                  <a
                    href={FIRM_INFO.phoneHref}
                    className="inline-flex min-h-[50px] items-center gap-2 border border-white/20 px-6 py-3 text-xs font-medium text-white transition-colors hover:border-[#C9A96E]"
                  >
                    <Phone className="h-3.5 w-3.5 text-[#C9A96E]" aria-hidden="true" />
                    {FIRM_INFO.phoneDisplay}
                  </a>
                </div>
              </div>

              <div className="h-full lg:col-span-5">
                <img
                  src={SITE_ASSETS.consultationRoom}
                  alt="Av. Ela Kızıl Hukuk Bürosu Kırşehir görüşme salonu"
                  width={1600}
                  height={900}
                  loading="lazy"
                  className="aspect-[16/10] h-full w-full object-cover opacity-85 lg:aspect-auto"
                />
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
