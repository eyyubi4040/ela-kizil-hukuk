import { AnimatePresence, motion } from "framer-motion";
import { Menu, Phone, X } from "lucide-react";
import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { FIRM_INFO } from "../data/siteConfig";
import { BrandLogo } from "./BrandLogo";
import { EASE_EDITORIAL } from "./MotionPrimitives";

interface NavbarProps {
  onOpenConsult: (areaSlug?: string) => void;
}

const NAV_ITEMS = [
  { to: "/", label: "Ana Sayfa", end: true },
  { to: "/kurumsal", label: "Kurumsal", end: false },
  { to: "/uzmanlik-alanlari", label: "Uzmanlıklar", end: false },
  { to: "/makaleler", label: "Yayınlar", end: false },
  { to: "/iletisim", label: "İletişim", end: false },
];

export function Navbar({ onOpenConsult }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  const isDarkHeroRoute =
    location.pathname === "/" ||
    location.pathname === "/kurumsal" ||
    location.pathname === "/uzmanlik-alanlari" ||
    location.pathname.startsWith("/uzmanlik-alanlari/") ||
    location.pathname === "/makaleler" ||
    location.pathname === "/iletisim";
  const useDarkSurface = isDarkHeroRoute && !scrolled && !mobileOpen;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-all duration-500 ${
        useDarkSurface
          ? "border-b border-white/10 bg-[#0A120D]/40 backdrop-blur-md"
          : "border-b border-[#0E1611]/10 bg-[#F5F3EE]/95 backdrop-blur-lg"
      }`}
    >
      <a
        href="#main-content"
        className="visually-hidden fixed left-4 top-4 z-50 bg-[#0A120D] px-4 py-2 text-xs font-semibold tracking-widest text-[#F5F3EE] uppercase"
      >
        Ana içeriğe atla
      </a>

      <div className="mx-auto flex h-[84px] max-w-[1380px] items-center justify-between px-5 sm:px-8 lg:px-12">
        <Link
          to="/"
          aria-label="Av. Ela Kızıl Hukuk Bürosu — Ana Sayfa"
          className="transition-opacity hover:opacity-85"
        >
          <BrandLogo variant={useDarkSurface ? "light" : "dark"} layout="horizontal" priority />
        </Link>

        {/* Architectural Uppercase Micro-Nav */}
        <nav aria-label="Ana gezinme" className="hidden items-center gap-9 lg:flex">
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) =>
                `relative py-2 text-[11px] font-medium tracking-[0.22em] uppercase transition-colors ${
                  useDarkSurface
                    ? isActive
                      ? "text-[#DEC594]"
                      : "text-[#F5F3EE]/78 hover:text-white"
                    : isActive
                      ? "text-[#2C4C1F] font-semibold"
                      : "text-[#1D2922]/75 hover:text-[#0E1611]"
                }`
              }
            >
              {({ isActive }) => (
                <>
                  {item.label}
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-hairline"
                      transition={{ duration: 0.35, ease: EASE_EDITORIAL }}
                      className={`absolute inset-x-0 -bottom-[29px] h-[1.5px] ${
                        useDarkSurface ? "bg-[#C9A96E]" : "bg-[#3E6A2C]"
                      }`}
                    />
                  )}
                </>
              )}
            </NavLink>
          ))}
        </nav>

        {/* Direct Phone + Architectural CTA */}
        <div className="hidden items-center gap-6 lg:flex">
          <a
            href={FIRM_INFO.phoneHref}
            className={`inline-flex items-center gap-2 text-xs font-medium tracking-[0.06em] transition-colors ${
              useDarkSurface
                ? "text-[#F5F3EE]/80 hover:text-[#DEC594]"
                : "text-[#1D2922]/85 hover:text-[#3E6A2C]"
            }`}
          >
            <Phone className="h-3.5 w-3.5 text-[#B08D4F]" aria-hidden="true" />
            <span>{FIRM_INFO.phoneDisplay}</span>
          </a>

          <button
            type="button"
            onClick={() => onOpenConsult()}
            className={`min-h-[44px] border px-5 py-2.5 text-[11px] font-semibold tracking-[0.2em] uppercase transition-all duration-300 ${
              useDarkSurface
                ? "border-[#C9A96E]/70 bg-[#C9A96E]/10 text-[#F5F3EE] hover:bg-[#C9A96E] hover:text-[#0A120D]"
                : "border-[#0E1611] bg-[#0E1611] text-[#F5F3EE] hover:border-[#3E6A2C] hover:bg-[#3E6A2C]"
            }`}
          >
            Randevu Talep Et
          </button>
        </div>

        {/* Mobile Toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-nav-panel"
          aria-label={mobileOpen ? "Menüyü kapat" : "Menüyü aç"}
          className={`inline-flex h-11 w-11 items-center justify-center border transition-colors lg:hidden ${
            useDarkSurface
              ? "border-white/20 text-[#F5F3EE]"
              : "border-[#0E1611]/15 text-[#0E1611]"
          }`}
        >
          {mobileOpen ? (
            <X className="h-5 w-5" aria-hidden="true" />
          ) : (
            <Menu className="h-5 w-5" aria-hidden="true" />
          )}
        </button>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-nav-panel"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: EASE_EDITORIAL }}
            className="overflow-hidden border-t border-[#0E1611]/10 bg-[#F5F3EE] lg:hidden"
          >
            <nav aria-label="Mobil gezinme" className="divide-y divide-[#0E1611]/8 px-6 pb-8 pt-2">
              {NAV_ITEMS.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.end}
                  className={({ isActive }) =>
                    `flex min-h-[54px] items-center justify-between text-xs font-semibold tracking-[0.2em] uppercase ${
                      isActive ? "text-[#3E6A2C]" : "text-[#0E1611]"
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              ))}
              <div className="grid grid-cols-1 gap-3 pt-6 sm:grid-cols-2">
                <a
                  href={FIRM_INFO.phoneHref}
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 border border-[#0E1611]/20 text-xs font-semibold tracking-[0.14em] text-[#0E1611] uppercase"
                >
                  <Phone className="h-3.5 w-3.5 text-[#3E6A2C]" aria-hidden="true" />
                  {FIRM_INFO.phoneDisplay}
                </a>
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onOpenConsult();
                  }}
                  className="inline-flex min-h-[48px] items-center justify-center bg-[#0A120D] text-xs font-semibold tracking-[0.18em] text-[#F5F3EE] uppercase"
                >
                  Randevu Talep Et
                </button>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
