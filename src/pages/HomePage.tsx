import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, ArrowUpRight, Clock, Mail, MapPin, Phone } from "lucide-react";
import { useRef } from "react";
import { Link, useOutletContext } from "react-router-dom";
import { BrandLogo } from "../components/BrandLogo";
import { ConsultationForm } from "../components/ConsultationForm";
import { FaqAccordion } from "../components/FaqAccordion";
import type { LayoutOutletContext } from "../components/Layout";
import {
  EASE_EDITORIAL,
  EditorialCurtain,
  Reveal,
  StaggerContainer,
  StaggerItem,
} from "../components/MotionPrimitives";
import { PracticeShowcase } from "../components/PracticeShowcase";
import { LEGAL_ARTICLES } from "../data/articles";
import { FAQ_ITEMS } from "../data/faq";
import { FIRM_INFO, SITE_ASSETS } from "../data/siteConfig";
import { useDocumentTitle } from "../hooks/useDocumentTitle";

const HERO_INDEX = [
  { num: "01", title: "Kırşehir Merkez & İlçeler", sub: "Adliye’ye 400 m mesafede ofis" },
  { num: "02", title: "8 Temel Uzmanlık", sub: "Ceza, Aile, Tapu, İş, Ticaret, İcra" },
  { num: "03", title: "UYAP Şeffaf Süreç", sub: "Her aşamada düzenli dosya raporu" },
  { num: "04", title: "7/24 Acil Ceza Hattı", sub: "Gözaltı ve ifade süreçlerinde destek" },
];

const DISCIPLINE_STEPS = [
  {
    num: "01",
    title: "Ön İnceleme & Süre Tespiti",
    desc: "Tebligat tarihleri, hak düşürücü süreler ve mevcut delil durumu ilk görüşmede titizlikle analiz edilir.",
  },
  {
    num: "02",
    title: "İçtihat Temelli Strateji",
    desc: "Yargıtay ve Danıştay güncel kararları ışığında uzlaşı (arabuluculuk) ve dava yol haritası netleştirilir.",
  },
  {
    num: "03",
    title: "Etkin Mahkeme Temsili",
    desc: "Dilekçeler, ihtiyati tedbirler, keşif ve duruşma safhaları Kırşehir ve üst yargı mercilerinde bizzat yürütülür.",
  },
  {
    num: "04",
    title: "Kesinleştirme & Raporlama",
    desc: "Karar sonrası tescil, tahsilat ve infaz işlemleri sonuçlanana kadar düzenli bilgilendirme sürdürülür.",
  },
];

export function HomePage() {
  useDocumentTitle("Kırşehir Avukatlık & Hukuki Danışmanlık");
  const { openConsultModal } = useOutletContext<LayoutOutletContext>();
  const heroRef = useRef<HTMLElement>(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "14%"]);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1.02, 1.09]);

  return (
    <div className="overflow-x-clip">
      {/* 1. MONUMENTAL 100SVH ARCHITECTURAL HERO */}
      <section
        ref={heroRef}
        className="relative flex min-h-[100svh] flex-col justify-between bg-[#0A120D] pt-[84px] text-[#F5F3EE]"
      >
        {/* Parallax Architectural Photography Backdrop */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <motion.img
            style={prefersReduced ? undefined : { y: bgY, scale: bgScale }}
            src={SITE_ASSETS.heroOffice}
            alt="Av. Ela Kızıl Hukuk Bürosu Kırşehir mimari çalışma ofisi"
            width={1920}
            height={1080}
            fetchPriority="high"
            loading="eager"
            decoding="sync"
            className="h-full w-full object-cover object-center opacity-55"
          />
          {/* Sculpted editorial vignette: deep legibility on left, breathing architecture on right */}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-[#0A120D]/95 via-[#0A120D]/74 to-[#0A120D]/38"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#0A120D] via-transparent to-[#0A120D]/60"
          />
        </div>

        {/* Center Architectural Stage */}
        <div className="relative z-10 mx-auto flex w-full max-w-[1380px] flex-1 items-center px-5 py-16 sm:px-8 lg:px-12 lg:py-24">
          <div className="grid w-full grid-cols-1 items-end gap-12 lg:grid-cols-12">
            {/* Editorial Headline Column */}
            <div className="lg:col-span-8">
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, ease: EASE_EDITORIAL }}
                className="flex items-center gap-4 text-[11px] font-medium tracking-[0.28em] text-[#C9A96E] uppercase"
              >
                <span className="h-px w-10 bg-[#C9A96E]" aria-hidden="true" />
                <span>Kırşehir Barosu • Hukuk &amp; Danışmanlık</span>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 22 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.75, delay: 0.1, ease: EASE_EDITORIAL }}
                className="mt-7 font-serif text-[2.9rem] font-light leading-[1.03] tracking-[-0.02em] text-[#F5F3EE] sm:text-6xl lg:text-[4.85rem]"
              >
                Hukukta Kesinlik,
                <br />
                Savunmada{" "}
                <span className="italic font-normal text-[#DEC594]">Kararlılık.</span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.75, delay: 0.2, ease: EASE_EDITORIAL }}
                className="mt-7 max-w-xl text-[15px] font-light leading-[1.85] text-[#F5F3EE]/78 sm:text-base"
              >
                Kırşehir merkezde; ceza, aile, gayrimenkul, iş, miras ve ticaret hukuku
                alanlarında güncel Yargıtay içtihatlarına dayanan, şeffaf ve stratejik avukatlık
                temsili.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.3, ease: EASE_EDITORIAL }}
                className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center"
              >
                <button
                  type="button"
                  onClick={() => openConsultModal()}
                  className="inline-flex min-h-[54px] items-center justify-center gap-3 bg-[#C9A96E] px-8 py-4 text-[11px] font-semibold tracking-[0.22em] text-[#0A120D] uppercase transition-colors hover:bg-[#DEC594]"
                >
                  Ön Görüşme Talep Et
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>

                <a
                  href="#uzmanlik-dizini"
                  className="inline-flex min-h-[54px] items-center justify-center gap-2.5 border border-white/25 bg-[#0A120D]/35 px-7 py-4 text-[11px] font-semibold tracking-[0.22em] text-[#F5F3EE] uppercase backdrop-blur-sm transition-colors hover:border-[#C9A96E] hover:text-[#DEC594]"
                >
                  Uzmanlık Dizini
                </a>
              </motion.div>
            </div>

            {/* Subtle Architectural Fit-Canvas Crest (Zero bulky card — open architectural corner lines) */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 0.28, ease: EASE_EDITORIAL }}
              className="hidden justify-end lg:col-span-4 lg:flex"
            >
              <div className="relative border border-white/15 bg-[#0A120D]/45 px-10 py-9 text-center backdrop-blur-md">
                {/* Architectural brass corner ticks */}
                <span aria-hidden="true" className="absolute -left-px -top-px h-3 w-3 border-l border-t border-[#C9A96E]" />
                <span aria-hidden="true" className="absolute -right-px -top-px h-3 w-3 border-r border-t border-[#C9A96E]" />
                <span aria-hidden="true" className="absolute -bottom-px -left-px h-3 w-3 border-b border-l border-[#C9A96E]" />
                <span aria-hidden="true" className="absolute -bottom-px -right-px h-3 w-3 border-b border-r border-[#C9A96E]" />

                <BrandLogo
                  variant="light"
                  layout="stacked"
                  size="lg"
                  priority
                  className="mx-auto"
                />
                <div className="mx-auto mt-6 h-px w-12 bg-[#C9A96E]/50" aria-hidden="true" />
                <p className="mt-4 text-[10px] font-medium tracking-[0.28em] text-[#C8DAB8]/85 uppercase">
                  Kırşehir Merkez • Adliye Yakını
                </p>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Anchored Bottom Hairline Institutional Bar */}
        <div className="relative z-10 border-t border-white/12 bg-[#0A120D]/75 backdrop-blur-md">
          <div className="mx-auto grid max-w-[1380px] grid-cols-2 divide-x divide-white/10 lg:grid-cols-4">
            {HERO_INDEX.map((item) => (
              <div key={item.num} className="px-5 py-5 sm:px-8">
                <div className="flex items-baseline gap-2.5">
                  <span className="font-serif text-xs text-[#C9A96E]">{item.num}</span>
                  <span className="text-xs font-semibold tracking-[0.06em] text-white sm:text-[13px]">
                    {item.title}
                  </span>
                </div>
                <p className="mt-1 hidden text-[11px] text-[#F5F3EE]/55 sm:block">{item.sub}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 2. EDITORIAL MANIFESTO & FIT-CANVAS BRAND SHOWCASE */}
      <section className="bg-[#F5F3EE] py-24 lg:py-32">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 items-start gap-14 lg:grid-cols-12 lg:gap-16">
            {/* Left Portrait + Original Fit-Canvas Crest */}
            <div className="lg:col-span-5">
              <EditorialCurtain className="overflow-hidden border border-[#0E1611]/10 bg-[#ECE8DF]">
                <img
                  src={SITE_ASSETS.aboutJustice}
                  alt="Adalet terazisi ve hukuk ciltleri mimari natürmort"
                  width={1200}
                  height={1600}
                  loading="lazy"
                  className="aspect-[4/5] w-full object-cover"
                />
              </EditorialCurtain>

              {/* Architectural Signature Plate with Fit-Canvas Dark Logo */}
              <Reveal
                delay={0.15}
                className="mt-6 flex items-center justify-between gap-6 border border-[#0E1611]/12 bg-white px-7 py-6"
              >
                <BrandLogo variant="dark" layout="stacked" size="sm" className="shrink-0" />
                <div className="border-l border-[#0E1611]/12 pl-6">
                  <p className="text-[10px] font-semibold tracking-[0.24em] text-[#3E6A2C] uppercase">
                    Bağımsız Savunma
                  </p>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#46544B]">
                    Kırşehir Merkez ve tüm ilçe adliyelerinde bizzat duruşma ve dosya takibi.
                  </p>
                </div>
              </Reveal>
            </div>

            {/* Right Editorial Manifesto */}
            <div className="lg:col-span-7 lg:pt-6">
              <Reveal>
                <div className="flex items-center gap-4 text-[11px] font-semibold tracking-[0.26em] text-[#3E6A2C] uppercase">
                  <span className="h-px w-8 bg-[#3E6A2C]" aria-hidden="true" />
                  <span>01 — Büro Yaklaşımımız</span>
                </div>

                <blockquote className="mt-7 font-serif text-3xl font-normal leading-[1.22] tracking-[-0.015em] text-[#0E1611] sm:text-4xl lg:text-[2.85rem]">
                  “Etkili bir hukuki temsil, yalnızca kanun metinlerini bilmek değil;{" "}
                  <span className="italic text-[#3E6A2C]">
                    her dosyanın insanî ve ticari ağırlığını titizlikle korumaktır.
                  </span>
                  ”
                </blockquote>

                <p className="mt-7 max-w-2xl text-[15px] leading-[1.85] text-[#46544B] sm:text-base">
                  Av. Ela Kızıl Hukuk Bürosu, Kırşehir’de bireysel müvekkillerin kişisel hak ve
                  özgürlüklerinin korunmasında ve bölge işletmelerinin hukuki güvenliğinin tesis
                  edilmesinde önleyici hukuk ve stratejik dava yönetimini bir arada yürütür.
                </p>
              </Reveal>

              {/* Hairline-Ruled 2x2 Architectural Commitments */}
              <StaggerContainer className="mt-12 grid grid-cols-1 border-t border-[#0E1611]/12 sm:grid-cols-2">
                {[
                  {
                    code: "I.",
                    title: "Önleyici Hukuk Mimarisi",
                    desc: "Sözleşme, protokol ve ihtar aşamasında uyuşmazlıkları doğmadan önleyen titiz kurgu.",
                  },
                  {
                    code: "II.",
                    title: "Yerel & Üst Yargı Hâkimiyeti",
                    desc: "Kırşehir Adliyesi ile Ankara BAM, Yargıtay ve Danıştay nezdinde kesintisiz takip.",
                  },
                  {
                    code: "III.",
                    title: "Şeffaf Dosya Disiplini",
                    desc: "Karmaşık terimler yerine her duruşma ve ara karar sonrası anlaşılır yazılı özetler.",
                  },
                  {
                    code: "IV.",
                    title: "Mutlak Meslek Sırrı",
                    desc: "1136 sayılı Avukatlık Kanunu ve KVKK kapsamında en üst düzey veri ve belge gizliliği.",
                  },
                ].map((pillar, i) => (
                  <StaggerItem
                    key={pillar.code}
                    className={`border-b border-[#0E1611]/12 py-7 ${
                      i % 2 === 0 ? "sm:border-r sm:pr-8" : "sm:pl-8"
                    }`}
                  >
                    <span className="font-serif text-lg italic text-[#B08D4F]">{pillar.code}</span>
                    <h3 className="mt-2 font-serif text-2xl font-medium text-[#0E1611]">
                      {pillar.title}
                    </h3>
                    <p className="mt-2 text-xs leading-[1.75] text-[#46544B] sm:text-sm">
                      {pillar.desc}
                    </p>
                  </StaggerItem>
                ))}
              </StaggerContainer>

              <Reveal delay={0.1} className="mt-10 flex flex-wrap items-center gap-8">
                <Link
                  to="/kurumsal"
                  className="inline-flex min-h-[48px] items-center gap-3 bg-[#0A120D] px-7 py-3 text-[11px] font-semibold tracking-[0.22em] text-[#F5F3EE] uppercase transition-colors hover:bg-[#3E6A2C]"
                >
                  Kurumsal Profil
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
                <button
                  type="button"
                  onClick={() => openConsultModal()}
                  className="editorial-link text-[11px] font-semibold tracking-[0.22em] text-[#0E1611] uppercase hover:text-[#3E6A2C]"
                >
                  Ön Görüşme Planla
                </button>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* 3. INTERACTIVE ARCHITECTURAL PRACTICE INDEX & DOSSIER (OBSIDIAN) */}
      <section
        id="uzmanlik-dizini"
        className="obsidian-surface border-y border-white/10 py-24 text-[#F5F3EE] lg:py-32"
      >
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
          <Reveal className="mb-14 grid grid-cols-1 items-end gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="flex items-center gap-4 text-[11px] font-medium tracking-[0.26em] text-[#C9A96E] uppercase">
                <span className="h-px w-8 bg-[#C9A96E]" aria-hidden="true" />
                <span>02 — Çalışma Alanları &amp; Süreç Rehberi</span>
              </div>
              <h2 className="mt-5 font-serif text-4xl font-light leading-[1.1] text-white sm:text-5xl">
                Uzmanlık Alanlarımızı ve{" "}
                <span className="italic text-[#DEC594]">Dosya Yol Haritanızı</span> İnceleyin
              </h2>
            </div>
            <div className="lg:col-span-5">
              <p className="text-sm leading-[1.8] text-[#F5F3EE]/68">
                Aşağıdaki dizinden ilgili hukuk alanını seçerek temsil kapsamını, kritik yasal
                süreleri ve ilk görüşme belge kontrol listesini anında görüntüleyebilirsiniz.
              </p>
            </div>
          </Reveal>

          <PracticeShowcase onOpenConsult={openConsultModal} />
        </div>
      </section>

      {/* 4. FULL-BLEED ARCHITECTURAL INTERLUDE & 4-STAGE LEGAL DISCIPLINE */}
      <section className="bg-[#F5F3EE] py-24 lg:py-32">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
          <Reveal className="grid grid-cols-1 items-end gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="flex items-center gap-4 text-[11px] font-semibold tracking-[0.26em] text-[#3E6A2C] uppercase">
                <span className="h-px w-8 bg-[#3E6A2C]" aria-hidden="true" />
                <span>03 — Çalışma Metodolojisi</span>
              </div>
              <h2 className="mt-5 font-serif text-4xl font-light leading-[1.12] text-[#0E1611] sm:text-5xl">
                İlk Görüşmeden Kesin Karara{" "}
                <span className="italic text-[#3E6A2C]">Öngörülebilir</span> Süreç Yönetimi
              </h2>
            </div>
            <div className="lg:col-span-5">
              <p className="text-sm leading-[1.8] text-[#46544B]">
                Hukuki süreçlerde belirsizliği ortadan kaldırmak için her dosyayı dört aşamalı
                ölçülebilir bir takip disiplini içinde yönetiyoruz.
              </p>
            </div>
          </Reveal>

          {/* Hairline-Ruled 4-Column Horizontal Process */}
          <StaggerContainer className="mt-14 grid grid-cols-1 border-y border-[#0E1611]/15 sm:grid-cols-2 lg:grid-cols-4 lg:divide-x lg:divide-[#0E1611]/12">
            {DISCIPLINE_STEPS.map((step) => (
              <StaggerItem
                key={step.num}
                className="flex flex-col justify-between border-b border-[#0E1611]/12 py-9 sm:px-6 lg:border-b-0 lg:px-8 first:lg:pl-0 last:lg:pr-0"
              >
                <div>
                  <span className="font-serif text-5xl font-light text-[#B08D4F]">
                    {step.num}
                  </span>
                  <h3 className="mt-5 font-serif text-2xl font-medium text-[#0E1611]">
                    {step.title}
                  </h3>
                  <p className="mt-3 text-sm leading-[1.8] text-[#46544B]">{step.desc}</p>
                </div>
                <div className="mt-8 h-px w-8 bg-[#3E6A2C]/45" aria-hidden="true" />
              </StaggerItem>
            ))}
          </StaggerContainer>

          {/* Monumental Architectural Corridor Interlude */}
          <EditorialCurtain className="relative mt-16 overflow-hidden border border-[#0E1611]/12 bg-[#0A120D]">
            <img
              src={SITE_ASSETS.architecturalCorridor}
              alt="Traverten kemerler ve koyu yeşil ahşap detaylarla modern hukuk ofisi galerisi"
              width={1920}
              height={1080}
              loading="lazy"
              className="aspect-[16/9] max-h-[540px] w-full object-cover opacity-90"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-[#0A120D]/85 via-[#0A120D]/15 to-transparent"
            />
            <div className="absolute inset-x-0 bottom-0 flex flex-col items-start justify-between gap-6 p-6 sm:flex-row sm:items-end sm:p-10 lg:p-12">
              <div className="max-w-xl">
                <p className="text-[10px] font-semibold tracking-[0.26em] text-[#C9A96E] uppercase">
                  Kırşehir Merkez &amp; Çevre İller
                </p>
                <p className="mt-2 font-serif text-2xl font-light text-white sm:text-3xl">
                  Kırşehir Adliyesi’ne yürüme mesafesinde, gizlilik ve ciddiyet odaklı danışmanlık.
                </p>
              </div>
              <button
                type="button"
                onClick={() => openConsultModal()}
                className="inline-flex min-h-[48px] shrink-0 items-center gap-2.5 bg-[#F5F3EE] px-6 py-3 text-[11px] font-semibold tracking-[0.2em] text-[#0A120D] uppercase transition-colors hover:bg-[#C9A96E]"
              >
                Görüşme Talep Et
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          </EditorialCurtain>
        </div>
      </section>

      {/* 5. EDITORIAL LEGAL JOURNAL (HUKUKİ YAYINLAR) */}
      <section className="border-y border-[#0E1611]/10 bg-white py-24 lg:py-32">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
          <Reveal className="flex flex-col justify-between gap-6 border-b border-[#0E1611]/15 pb-8 sm:flex-row sm:items-end">
            <div>
              <div className="flex items-center gap-4 text-[11px] font-semibold tracking-[0.26em] text-[#3E6A2C] uppercase">
                <span className="h-px w-8 bg-[#3E6A2C]" aria-hidden="true" />
                <span>04 — Hukuki Yayınlar &amp; İçtihat Notları</span>
              </div>
              <h2 className="mt-4 font-serif text-4xl font-light text-[#0E1611] sm:text-5xl">
                Güncel <span className="italic text-[#3E6A2C]">Hukuki</span> Değerlendirmeler
              </h2>
            </div>

            <Link
              to="/makaleler"
              className="editorial-link text-[11px] font-semibold tracking-[0.22em] text-[#0E1611] uppercase hover:text-[#3E6A2C]"
            >
              Tüm Yayınları Gör
            </Link>
          </Reveal>

          {/* Magazine 3-Column Hairline Grid */}
          <StaggerContainer className="grid grid-cols-1 divide-y divide-[#0E1611]/12 lg:grid-cols-3 lg:divide-x lg:divide-y-0">
            {LEGAL_ARTICLES.map((article, idx) => (
              <StaggerItem key={article.slug}>
                <article className="group flex h-full flex-col justify-between py-10 lg:px-8 first:lg:pl-0 last:lg:pr-0">
                  <div>
                    <div className="flex items-center justify-between text-[11px] tracking-[0.18em] uppercase">
                      <span className="font-semibold text-[#3E6A2C]">{article.category}</span>
                      <span className="text-[#6F7D74]">{article.readTime}</span>
                    </div>

                    <h3 className="mt-5 font-serif text-2xl font-medium leading-[1.25] text-[#0E1611] transition-colors group-hover:text-[#3E6A2C] sm:text-[1.7rem]">
                      <Link to={`/makaleler/${article.slug}`}>{article.title}</Link>
                    </h3>

                    <p className="mt-4 text-sm leading-[1.8] text-[#46544B]">{article.excerpt}</p>
                  </div>

                  <div className="mt-8 flex items-center justify-between border-t border-[#0E1611]/10 pt-5 text-xs">
                    <span className="text-[#6F7D74]">
                      No. 0{idx + 1} • {article.date}
                    </span>
                    <Link
                      to={`/makaleler/${article.slug}`}
                      className="inline-flex items-center gap-1.5 text-[11px] font-semibold tracking-[0.18em] text-[#0E1611] uppercase transition-colors group-hover:text-[#3E6A2C]"
                    >
                      İncele
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* 6. ARCHITECTURAL FAQ LEDGER */}
      <section className="bg-[#F5F3EE] py-24 lg:py-32">
        <div className="mx-auto grid max-w-[1380px] grid-cols-1 gap-14 px-5 sm:px-8 lg:grid-cols-12 lg:px-12">
          <Reveal className="lg:col-span-4">
            <div className="sticky top-28">
              <div className="flex items-center gap-4 text-[11px] font-semibold tracking-[0.26em] text-[#3E6A2C] uppercase">
                <span className="h-px w-8 bg-[#3E6A2C]" aria-hidden="true" />
                <span>05 — Sıkça Sorulanlar</span>
              </div>
              <h2
                id="faq-heading"
                className="mt-5 font-serif text-4xl font-light leading-[1.12] text-[#0E1611]"
              >
                Müvekkil Süreçleri Hakkında{" "}
                <span className="italic text-[#3E6A2C]">Net Yanıtlar</span>
              </h2>
              <p className="mt-5 text-sm leading-[1.8] text-[#46544B]">
                Danışmanlık esasları, vekaletname düzenleme, dosya bilgilendirme ve şehir dışı
                dava takibi hakkında temel bilgiler.
              </p>

              <div className="mt-8 border-t border-[#0E1611]/12 pt-6">
                <p className="text-xs text-[#6F7D74]">Somut dosyanıza özel değerlendirme için:</p>
                <button
                  type="button"
                  onClick={() => openConsultModal()}
                  className="mt-4 inline-flex min-h-[46px] items-center gap-2.5 border border-[#0E1611] px-5 py-2.5 text-[11px] font-semibold tracking-[0.2em] text-[#0E1611] uppercase transition-colors hover:bg-[#0A120D] hover:text-[#F5F3EE]"
                >
                  Sorunuzu İletin
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-8">
            <FaqAccordion items={FAQ_ITEMS} headingId="faq-heading" />
          </Reveal>
        </div>
      </section>

      {/* 7. PRIVATE CLIENT DESK — KIRŞEHİR OFFICE & APPOINTMENT */}
      <section className="border-t border-[#0E1611]/12 bg-white">
        <div className="mx-auto grid max-w-[1380px] grid-cols-1 lg:grid-cols-12">
          {/* Left Obsidian Private Office Panel */}
          <div className="flex flex-col justify-between bg-[#0A120D] text-[#F5F3EE] lg:col-span-5">
            <div className="overflow-hidden border-b border-white/10">
              <img
                src={SITE_ASSETS.consultationRoom}
                alt="Av. Ela Kızıl Hukuk Bürosu Kırşehir müvekkil görüşme salonu"
                width={1600}
                height={900}
                loading="lazy"
                className="aspect-[16/10] w-full object-cover opacity-85"
              />
            </div>

            <div className="flex flex-1 flex-col justify-between p-8 sm:p-10 lg:p-12">
              <div>
                <div className="flex items-center gap-4 text-[11px] font-medium tracking-[0.26em] text-[#C9A96E] uppercase">
                  <span className="h-px w-8 bg-[#C9A96E]" aria-hidden="true" />
                  <span>06 — Kırşehir Ofis</span>
                </div>
                <h2 className="mt-5 font-serif text-3xl font-light text-white sm:text-4xl">
                  Özel Müvekkil Masası
                </h2>

                <dl className="mt-8 space-y-5 border-t border-white/10 pt-7 text-sm">
                  <div className="flex items-start gap-3.5">
                    <MapPin className="mt-1 h-4 w-4 shrink-0 text-[#C9A96E]" aria-hidden="true" />
                    <div>
                      <dt className="text-[10px] font-semibold tracking-[0.22em] text-[#C8DAB8] uppercase">
                        Adres
                      </dt>
                      <dd className="mt-1 text-[#F5F3EE]/85">{FIRM_INFO.address}</dd>
                      <dd className="mt-1 text-xs text-[#DEC594]">{FIRM_INFO.courthouseNote}</dd>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <Phone className="mt-1 h-4 w-4 shrink-0 text-[#C9A96E]" aria-hidden="true" />
                    <div>
                      <dt className="text-[10px] font-semibold tracking-[0.22em] text-[#C8DAB8] uppercase">
                        Büro Hattı
                      </dt>
                      <dd className="mt-1">
                        <a
                          href={FIRM_INFO.phoneHref}
                          className="font-medium text-white hover:text-[#DEC594]"
                        >
                          {FIRM_INFO.phoneDisplay}
                        </a>
                      </dd>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <Mail className="mt-1 h-4 w-4 shrink-0 text-[#C9A96E]" aria-hidden="true" />
                    <div>
                      <dt className="text-[10px] font-semibold tracking-[0.22em] text-[#C8DAB8] uppercase">
                        E-posta
                      </dt>
                      <dd className="mt-1">
                        <a
                          href={`mailto:${FIRM_INFO.email}`}
                          className="text-[#F5F3EE]/85 hover:text-white"
                        >
                          {FIRM_INFO.email}
                        </a>
                      </dd>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <Clock className="mt-1 h-4 w-4 shrink-0 text-[#C9A96E]" aria-hidden="true" />
                    <div>
                      <dt className="text-[10px] font-semibold tracking-[0.22em] text-[#C8DAB8] uppercase">
                        Çalışma Saatleri
                      </dt>
                      <dd className="mt-1 text-xs leading-relaxed text-[#F5F3EE]/75">
                        Pazartesi – Cuma: 08:30 – 18:00 • Acil Ceza: 7/24
                      </dd>
                    </div>
                  </div>
                </dl>
              </div>

              <div className="mt-8 flex flex-wrap gap-6 border-t border-white/10 pt-6">
                <a
                  href={FIRM_INFO.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="editorial-link text-[11px] font-semibold tracking-[0.2em] text-[#C9A96E] uppercase"
                >
                  Yol Tarifi Al
                </a>
                <Link
                  to="/iletisim"
                  className="editorial-link text-[11px] font-semibold tracking-[0.2em] text-[#F5F3EE]/80 uppercase hover:text-white"
                >
                  İletişim Sayfası
                </Link>
              </div>
            </div>
          </div>

          {/* Right Consultation Desk Form */}
          <div className="bg-[#F5F3EE] p-8 sm:p-12 lg:col-span-7 lg:p-16">
            <Reveal>
              <span className="text-[11px] font-semibold tracking-[0.24em] text-[#3E6A2C] uppercase">
                Doğrudan Randevu Talebi
              </span>
              <h3 className="mt-3 font-serif text-3xl font-light text-[#0E1611] sm:text-4xl">
                Hukuki Sürecinizi Birlikte Değerlendirelim
              </h3>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#46544B]">
                Kırşehir merkez ofisimizde yüz yüze veya online görüntülü görüşme planlamak için
                iki kısa adımı tamamlayabilirsiniz.
              </p>

              <div className="mt-9">
                <ConsultationForm />
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </div>
  );
}
