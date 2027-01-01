import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import { Link } from "react-router-dom";
import { PRACTICE_AREAS } from "../data/practiceAreas";
import { FIRM_INFO, SITE_ASSETS } from "../data/siteConfig";
import { BrandLogo } from "./BrandLogo";

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#0A120D] text-[#F5F3EE]">
      <div className="mx-auto max-w-[1380px] px-5 pb-12 pt-20 sm:px-8 lg:px-12 lg:pt-24">
        <div className="grid grid-cols-1 gap-14 pb-16 lg:grid-cols-12">
          {/* Monumental Fit-Canvas Stacked Brand Crest */}
          <div className="lg:col-span-4">
            <Link
              to="/"
              aria-label="Av. Ela Kızıl Hukuk Bürosu — Ana Sayfa"
              className="inline-block transition-opacity hover:opacity-90"
            >
              <BrandLogo variant="light" layout="stacked" size="md" />
            </Link>
            <p className="mt-7 max-w-sm text-sm leading-[1.8] text-[#F5F3EE]/65">
              Kırşehir Barosu’na kayıtlı bağımsız hukuk ve danışmanlık bürosu. Bireyler ve kurumlar
              için önleyici hukuk, stratejik dava yönetimi ve şeffaf süreç temsili.
            </p>
          </div>

          {/* Practice Index */}
          <div className="lg:col-span-3">
            <h2 className="font-sans text-[10px] font-semibold tracking-[0.26em] text-[#C9A96E] uppercase">
              Uzmanlık Alanları
            </h2>
            <ul className="mt-6 space-y-3">
              {PRACTICE_AREAS.slice(0, 6).map((area) => (
                <li key={area.slug}>
                  <Link
                    to={`/uzmanlik-alanlari/${area.slug}`}
                    className="editorial-link text-sm text-[#F5F3EE]/72 transition-colors hover:text-white"
                  >
                    {area.shortTitle}
                  </Link>
                </li>
              ))}
              <li className="pt-1">
                <Link
                  to="/uzmanlik-alanlari"
                  className="inline-flex items-center gap-1.5 text-[11px] font-semibold tracking-[0.18em] text-[#C9A96E] uppercase hover:text-[#DEC594]"
                >
                  Tüm Dizin
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </li>
            </ul>
          </div>

          {/* Navigation */}
          <div className="lg:col-span-2">
            <h2 className="font-sans text-[10px] font-semibold tracking-[0.26em] text-[#C9A96E] uppercase">
              Büro
            </h2>
            <ul className="mt-6 space-y-3">
              <li>
                <Link
                  to="/kurumsal"
                  className="editorial-link text-sm text-[#F5F3EE]/72 hover:text-white"
                >
                  Kurumsal
                </Link>
              </li>
              <li>
                <Link
                  to="/makaleler"
                  className="editorial-link text-sm text-[#F5F3EE]/72 hover:text-white"
                >
                  Hukuki Yayınlar
                </Link>
              </li>
              <li>
                <Link
                  to="/iletisim"
                  className="editorial-link text-sm text-[#F5F3EE]/72 hover:text-white"
                >
                  İletişim &amp; Randevu
                </Link>
              </li>
              <li>
                <Link
                  to="/kvkk"
                  className="editorial-link text-sm text-[#F5F3EE]/72 hover:text-white"
                >
                  KVKK &amp; Yasal Uyarı
                </Link>
              </li>
            </ul>
          </div>

          {/* Kırşehir Office Coordinates */}
          <div className="lg:col-span-3">
            <h2 className="font-sans text-[10px] font-semibold tracking-[0.26em] text-[#C9A96E] uppercase">
              Kırşehir Merkez Ofis
            </h2>
            <ul className="mt-6 space-y-4 text-sm text-[#F5F3EE]/75">
              <li className="flex items-start gap-3">
                <MapPin className="mt-1 h-4 w-4 shrink-0 text-[#C9A96E]" aria-hidden="true" />
                <span>
                  {FIRM_INFO.address}
                  <span className="mt-1 block text-xs text-[#C8DAB8]/75">
                    {FIRM_INFO.courthouseNote}
                  </span>
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-4 w-4 shrink-0 text-[#C9A96E]" aria-hidden="true" />
                <a href={FIRM_INFO.phoneHref} className="hover:text-white">
                  {FIRM_INFO.phoneDisplay}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-4 w-4 shrink-0 text-[#C9A96E]" aria-hidden="true" />
                <a href={`mailto:${FIRM_INFO.email}`} className="hover:text-white">
                  {FIRM_INFO.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* TBB & Demo Legal Footer Hairline */}
        <div className="border-t border-white/10 pt-8">
          <p className="max-w-5xl text-xs leading-[1.8] text-[#F5F3EE]/48">
            <strong>Yasal Uyarı:</strong> Bu internet sitesinde yer alan tüm bilgi ve yayınlar
            yalnızca genel bilgilendirme amacıyla hazırlanmış olup Türkiye Barolar Birliği Reklam
            Yasağı Yönetmeliği uyarınca reklam, hukuki mütalaa veya vekalet ilişkisi kurma teklifi
            niteliği taşımaz. Bu çalışma, Av. Ela Kızıl Hukuk Bürosu için hazırlanmış örnek demo
            sunumudur.
          </p>

          <div className="mt-6 flex flex-col items-start justify-between gap-4 border-t border-white/8 pt-6 text-[11px] tracking-[0.14em] text-[#F5F3EE]/55 uppercase sm:flex-row sm:items-center">
            <p>© {new Date().getFullYear()} Av. Ela Kızıl Hukuk Bürosu — Kırşehir</p>

            <a
              href="https://eycodex.com"
              target="_blank"
              rel="noopener noreferrer"
              title="EyCodex — Web Tasarım, Yazılım & Dijital Çözümler"
              className="group inline-flex items-center gap-3 border border-white/12 bg-white/[0.03] px-4 py-2 normal-case tracking-normal text-[#F5F3EE]/75 transition-all duration-300 hover:border-[#C9A96E]/60 hover:bg-white/[0.06] hover:text-white"
            >
              <span className="text-[11px] font-medium tracking-[0.08em] text-[#F5F3EE]/60 group-hover:text-[#F5F3EE]/90">
                Tasarım:
              </span>
              <img
                src={SITE_ASSETS.eycodexLogo}
                alt="EyCodex"
                width={96}
                height={22}
                loading="lazy"
                decoding="async"
                className="h-[18px] w-auto object-contain transition-transform duration-300 group-hover:scale-105"
              />
              <ArrowUpRight
                className="h-3.5 w-3.5 text-[#C9A96E] transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </a>

            <div className="flex items-center gap-6">
              <Link to="/kvkk" className="hover:text-[#DEC594]">
                KVKK Aydınlatma
              </Link>
              <span className="text-[#C9A96E]">Kırşehir Barosu</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
