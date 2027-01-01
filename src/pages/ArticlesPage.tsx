import { motion } from "framer-motion";
import { ArrowUpRight, BookOpen, Clock, Search } from "lucide-react";
import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { EASE_EDITORIAL } from "../components/MotionPrimitives";
import { LEGAL_ARTICLES } from "../data/articles";
import { SITE_ASSETS } from "../data/siteConfig";
import { useDocumentTitle } from "../hooks/useDocumentTitle";

export function ArticlesPage() {
  useDocumentTitle("Hukuki Yayınlar & İçtihat Notları");
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLocaleLowerCase("tr-TR");
    if (!q) return LEGAL_ARTICLES;
    return LEGAL_ARTICLES.filter(
      (a) =>
        a.title.toLocaleLowerCase("tr-TR").includes(q) ||
        a.category.toLocaleLowerCase("tr-TR").includes(q) ||
        a.excerpt.toLocaleLowerCase("tr-TR").includes(q)
    );
  }, [query]);

  return (
    <div className="bg-[#F5F3EE]">
      <section className="relative overflow-hidden border-b border-white/10 bg-[#0A120D] pb-16 pt-36 text-[#F5F3EE] lg:pb-20 lg:pt-40">
        <img
          src={SITE_ASSETS.legalLibrary}
          alt="Hukuk kütüphanesi ve çalışma köşesi"
          width={1600}
          height={900}
          fetchPriority="high"
          className="absolute inset-0 h-full w-full object-cover opacity-32"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#0A120D]/96 via-[#0A120D]/82 to-[#0A120D]/55"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#0A120D] via-transparent to-[#0A120D]/55"
        />

        <div className="relative z-10 mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
          <div className="max-w-3xl">
            <div className="flex items-center gap-4 text-[11px] font-medium tracking-[0.26em] text-[#C9A96E] uppercase">
              <span className="h-px w-8 bg-[#C9A96E]" aria-hidden="true" />
              <span>Hukuki Yayınlar &amp; Kütüphane</span>
            </div>
            <h1 className="mt-5 font-serif text-4xl font-light leading-[1.08] text-white sm:text-5xl lg:text-6xl">
              Güncel Makaleler &amp; <span className="italic text-[#DEC594]">İçtihat</span>{" "}
              Değerlendirmeleri
            </h1>
            <p className="mt-5 text-[15px] leading-[1.85] text-[#F5F3EE]/78 sm:text-base">
              Yargıtay güncel kararları ve yürürlükteki mevzuat ışığında kira, boşanma, iş, miras
              ve ceza hukuku alanlarında bilgilendirici rehberler.
            </p>

            <search className="mt-8 max-w-md">
              <label htmlFor="article-search" className="visually-hidden">
                Yayınlarda ara
              </label>
              <div className="relative">
                <Search
                  className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#C9A96E]"
                  aria-hidden="true"
                />
                <input
                  id="article-search"
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Konu veya anahtar kelime ara..."
                  autoCorrect="off"
                  className="min-h-[48px] w-full border border-white/20 bg-white/8 py-2.5 pl-11 pr-4 text-sm text-white placeholder:text-[#F5F3EE]/55 backdrop-blur-md focus:border-[#C9A96E] focus:bg-white/12"
                />
              </div>
            </search>
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-24">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
          {filtered.length === 0 ? (
            <div className="border border-[#0E1611]/12 bg-white p-14 text-center">
              <p className="font-serif text-3xl font-light text-[#0E1611]">
                Aramanızla eşleşen yayın bulunamadı.
              </p>
              <button
                type="button"
                onClick={() => setQuery("")}
                className="mt-6 min-h-[46px] bg-[#0A120D] px-6 py-2.5 text-[11px] font-semibold tracking-[0.2em] text-[#F5F3EE] uppercase"
              >
                Tüm Yayınları Göster
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-7 lg:grid-cols-3">
              {filtered.map((article, idx) => (
                <motion.article
                  key={article.slug}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, ease: EASE_EDITORIAL }}
                  className="group flex h-full flex-col justify-between overflow-hidden border border-[#0E1611]/12 bg-white shadow-[0_12px_34px_rgba(10,18,13,0.04)] transition-all duration-300 hover:-translate-y-1 hover:border-[#3E6A2C]/45 hover:shadow-[0_22px_50px_rgba(10,18,13,0.08)]"
                >
                  <div
                    aria-hidden="true"
                    className="h-[3px] w-full bg-gradient-to-r from-[#0A120D] via-[#3E6A2C] to-[#C9A96E]"
                  />

                  <div className="flex flex-1 flex-col justify-between p-8">
                    <div>
                      <div className="flex items-center justify-between text-[11px] tracking-[0.18em] uppercase">
                        <span className="inline-flex items-center gap-1.5 font-semibold text-[#3E6A2C]">
                          <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                          {article.category}
                        </span>
                        <span className="inline-flex items-center gap-1 text-[#6F7D74]">
                          <Clock className="h-3 w-3" aria-hidden="true" />
                          {article.readTime}
                        </span>
                      </div>

                      <h2 className="mt-5 font-serif text-2xl font-medium leading-[1.28] text-[#0E1611] transition-colors group-hover:text-[#3E6A2C] sm:text-[1.7rem]">
                        <Link to={`/makaleler/${article.slug}`}>{article.title}</Link>
                      </h2>

                      <p className="mt-4 text-sm leading-[1.8] text-[#46544B]">
                        {article.excerpt}
                      </p>

                      <div className="mt-6 border-l-2 border-[#B08D4F] bg-[#F5F3EE] px-4 py-3 text-xs leading-relaxed text-[#1D2922]">
                        {article.keyTakeaways[0]}
                      </div>
                    </div>

                    <div className="mt-8 flex items-center justify-between border-t border-[#0E1611]/10 pt-5 text-xs">
                      <span className="text-[#6F7D74]">
                        No. 0{idx + 1} • {article.date}
                      </span>
                      <Link
                        to={`/makaleler/${article.slug}`}
                        className="inline-flex items-center gap-1.5 text-[11px] font-semibold tracking-[0.18em] text-[#0E1611] uppercase group-hover:text-[#3E6A2C]"
                      >
                        Devamını Oku
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </Link>
                    </div>
                  </div>
                </motion.article>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
