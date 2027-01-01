import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, ArrowUpRight, Check, Clock, MapPin } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router-dom";
import { PRACTICE_AREAS } from "../data/practiceAreas";
import { EASE_EDITORIAL } from "./MotionPrimitives";

interface PracticeShowcaseProps {
  onOpenConsult: (areaSlug: string) => void;
}

/**
 * Monumental Architectural Practice Index + Live Editorial Dossier.
 * Replaces generic SaaS Bento boxes with an Awwwards-grade interactive ledger.
 */
export function PracticeShowcase({ onOpenConsult }: PracticeShowcaseProps) {
  const [activeSlug, setActiveSlug] = useState(PRACTICE_AREAS[0].slug);
  const [checkedDocs, setCheckedDocs] = useState<Record<string, boolean>>({});

  const activeArea =
    PRACTICE_AREAS.find((item) => item.slug === activeSlug) ?? PRACTICE_AREAS[0];
  const activeIdx = PRACTICE_AREAS.findIndex((item) => item.slug === activeArea.slug);

  const toggleDoc = (key: string) => {
    setCheckedDocs((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
      {/* Left: Hairline-Ruled Architectural Numbered Index */}
      <div className="lg:col-span-5" role="tablist" aria-label="Uzmanlık alanları dizini">
        <div className="border-t border-white/15">
          {PRACTICE_AREAS.map((area, idx) => {
            const selected = area.slug === activeArea.slug;
            const num = String(idx + 1).padStart(2, "0");
            return (
              <button
                key={area.slug}
                type="button"
                role="tab"
                id={`practice-tab-${area.slug}`}
                aria-selected={selected}
                aria-controls={`practice-dossier-${area.slug}`}
                onClick={() => setActiveSlug(area.slug)}
                onMouseEnter={() => setActiveSlug(area.slug)}
                className={`group relative flex min-h-[68px] w-full items-center justify-between border-b border-white/12 py-4 text-left transition-all duration-300 ${
                  selected ? "pl-5 text-white" : "pl-0 text-[#F5F3EE]/60 hover:pl-3 hover:text-white"
                }`}
              >
                {/* Brass architectural active hairline */}
                <span
                  aria-hidden="true"
                  className={`absolute bottom-0 left-0 top-0 w-[2px] bg-[#C9A96E] transition-transform duration-300 ${
                    selected ? "scale-y-100" : "scale-y-0"
                  }`}
                />

                <span className="flex items-baseline gap-5">
                  <span
                    className={`font-serif text-sm tracking-[0.14em] transition-colors ${
                      selected ? "text-[#C9A96E]" : "text-white/35 group-hover:text-[#C9A96E]/75"
                    }`}
                  >
                    {num}
                  </span>
                  <span className="font-serif text-2xl font-normal tracking-tight sm:text-[1.7rem]">
                    {area.shortTitle}
                  </span>
                </span>

                <span className="flex items-center gap-3">
                  <span className="hidden text-[10px] tracking-[0.2em] text-white/40 uppercase sm:inline">
                    {area.category}
                  </span>
                  <ArrowRight
                    className={`h-4 w-4 transition-all duration-300 ${
                      selected
                        ? "translate-x-0 text-[#C9A96E] opacity-100"
                        : "-translate-x-2 text-white/40 opacity-0 group-hover:translate-x-0 group-hover:opacity-100"
                    }`}
                    aria-hidden="true"
                  />
                </span>
              </button>
            );
          })}
        </div>

        <div className="mt-8 flex items-center justify-between text-xs text-[#F5F3EE]/60">
          <span>
            Toplam {PRACTICE_AREAS.length} temel hukuk alanında dava ve önleyici danışmanlık
          </span>
          <Link
            to="/uzmanlik-alanlari"
            className="editorial-link shrink-0 text-[11px] font-semibold tracking-[0.18em] text-[#C9A96E] uppercase"
          >
            Tüm Dizin
          </Link>
        </div>
      </div>

      {/* Right: Sticky Editorial Dossier Stage */}
      <div className="lg:col-span-7">
        <div className="sticky top-28 border border-white/12 bg-[#111C15]/90 p-7 sm:p-10 lg:p-12">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeArea.slug}
              id={`practice-dossier-${activeArea.slug}`}
              role="tabpanel"
              aria-labelledby={`practice-tab-${activeArea.slug}`}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.32, ease: EASE_EDITORIAL }}
            >
              {/* Dossier Header Meta */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-5">
                <div className="flex items-center gap-3 text-[11px] font-medium tracking-[0.22em] text-[#C9A96E] uppercase">
                  <span>DOSYA {String(activeIdx + 1).padStart(2, "0")} / 08</span>
                  <span aria-hidden="true" className="text-white/25">
                    —
                  </span>
                  <span className="text-[#C8DAB8]">{activeArea.category}</span>
                </div>
                <span className="inline-flex items-center gap-1.5 text-xs text-[#DEC594]">
                  <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                  {activeArea.typicalTimeline}
                </span>
              </div>

              <h3 className="mt-7 font-serif text-3xl font-normal leading-[1.15] text-white sm:text-4xl">
                {activeArea.title}
              </h3>

              <p className="mt-4 text-sm leading-[1.8] text-[#F5F3EE]/78 sm:text-[15px]">
                {activeArea.description}
              </p>

              {/* Services & Document Checklist Split */}
              <div className="mt-8 grid grid-cols-1 gap-8 border-t border-white/10 pt-7 md:grid-cols-2">
                <div>
                  <h4 className="font-sans text-[10px] font-semibold tracking-[0.24em] text-[#C9A96E] uppercase">
                    Temsil &amp; Dava Kapsamı
                  </h4>
                  <ul className="mt-4 space-y-2.5">
                    {activeArea.keyServices.slice(0, 5).map((service) => (
                      <li
                        key={service}
                        className="flex items-start gap-2.5 text-xs leading-relaxed text-[#F5F3EE]/82"
                      >
                        <span
                          className="mt-2 h-px w-3 shrink-0 bg-[#C9A96E]"
                          aria-hidden="true"
                        />
                        <span>{service}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="font-sans text-[10px] font-semibold tracking-[0.24em] text-[#C9A96E] uppercase">
                    İlk Görüşme Hazırlık Listesi
                  </h4>
                  <p className="mt-2 text-[11px] leading-relaxed text-[#F5F3EE]/55">
                    Elinizdeki belgeleri işaretleyebilirsiniz (eksik evraklar UYAP üzerinden
                    temin edilebilir):
                  </p>
                  <div className="mt-3 space-y-2">
                    {activeArea.requiredDocs.map((doc, dIdx) => {
                      const key = `${activeArea.slug}-${dIdx}`;
                      const checked = !!checkedDocs[key];
                      return (
                        <button
                          key={key}
                          type="button"
                          role="checkbox"
                          aria-checked={checked}
                          onClick={() => toggleDoc(key)}
                          className={`flex min-h-[42px] w-full items-start gap-3 border px-3 py-2.5 text-left text-xs leading-relaxed transition-colors ${
                            checked
                              ? "border-[#C9A96E]/60 bg-[#C9A96E]/10 text-white"
                              : "border-white/10 bg-white/[0.02] text-[#F5F3EE]/75 hover:border-white/25"
                          }`}
                        >
                          <span
                            className={`mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center border ${
                              checked
                                ? "border-[#C9A96E] bg-[#C9A96E] text-[#0A120D]"
                                : "border-white/30"
                            }`}
                          >
                            {checked && <Check className="h-3 w-3 stroke-[2.5]" aria-hidden="true" />}
                          </span>
                          <span>{doc}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Kırşehir Local Judicial Note */}
              <div className="mt-7 flex items-start gap-3 border-l-2 border-[#C9A96E] bg-white/[0.03] px-4 py-3 text-xs leading-relaxed text-[#C8DAB8]/90">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#C9A96E]" aria-hidden="true" />
                <span>{activeArea.kirsehirNote}</span>
              </div>

              {/* Sharp Architectural Actions */}
              <div className="mt-8 flex flex-col gap-3 border-t border-white/10 pt-7 sm:flex-row sm:items-center sm:justify-between">
                <button
                  type="button"
                  onClick={() => onOpenConsult(activeArea.slug)}
                  className="inline-flex min-h-[48px] items-center justify-center gap-2.5 bg-[#C9A96E] px-6 py-3 text-[11px] font-semibold tracking-[0.2em] text-[#0A120D] uppercase transition-colors hover:bg-[#DEC594]"
                >
                  {activeArea.shortTitle} İçin Görüşme Planla
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>

                <Link
                  to={`/uzmanlik-alanlari/${activeArea.slug}`}
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 border border-white/20 px-5 py-3 text-[11px] font-semibold tracking-[0.18em] text-[#F5F3EE] uppercase transition-colors hover:border-[#C9A96E] hover:text-[#DEC594]"
                >
                  Tüm Süreci İncele
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
