import { ArrowLeft, ArrowRight, Clock } from "lucide-react";
import { Link, Navigate, useOutletContext, useParams } from "react-router-dom";
import type { LayoutOutletContext } from "../components/Layout";
import { LEGAL_ARTICLES } from "../data/articles";
import { useDocumentTitle } from "../hooks/useDocumentTitle";

export function ArticleDetailPage() {
  const { slug } = useParams();
  const { openConsultModal } = useOutletContext<LayoutOutletContext>();
  const article = LEGAL_ARTICLES.find((a) => a.slug === slug);

  useDocumentTitle(article ? article.title : "Hukuki Yayın");

  if (!article) return <Navigate to="/makaleler" replace />;

  return (
    <div className="bg-[#F5F3EE] pt-[84px]">
      <article className="mx-auto max-w-4xl px-5 py-14 sm:px-8 lg:py-20">
        <Link
          to="/makaleler"
          className="inline-flex items-center gap-2 text-[11px] font-semibold tracking-[0.2em] text-[#3E6A2C] uppercase hover:text-[#0E1611]"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          Tüm Yayınlara Dön
        </Link>

        <header className="mt-8 border-b border-[#0E1611]/15 pb-9">
          <div className="flex flex-wrap items-center gap-4 text-[11px] tracking-[0.18em] uppercase">
            <span className="font-semibold text-[#3E6A2C]">{article.category}</span>
            <span aria-hidden="true" className="text-[#0E1611]/25">
              —
            </span>
            <span className="inline-flex items-center gap-1.5 text-[#6F7D74]">
              <Clock className="h-3.5 w-3.5" aria-hidden="true" />
              {article.readTime}
            </span>
            <span className="text-[#6F7D74]">
              {article.author} • {article.date}
            </span>
          </div>

          <h1 className="mt-5 font-serif text-3xl font-normal leading-[1.15] text-[#0E1611] sm:text-4xl lg:text-5xl">
            {article.title}
          </h1>

          <p className="mt-5 text-base leading-[1.8] text-[#46544B] sm:text-lg">
            {article.excerpt}
          </p>
        </header>

        {/* Key Takeaways Architectural Note */}
        <section
          aria-label="Öne çıkan hukuki noktalar"
          className="mt-9 border-l-2 border-[#3E6A2C] bg-white p-7 sm:p-9"
        >
          <h2 className="font-sans text-[10px] font-semibold tracking-[0.24em] text-[#3E6A2C] uppercase">
            Öne Çıkan Hukuki Esaslar
          </h2>
          <ul className="mt-4 space-y-3">
            {article.keyTakeaways.map((point) => (
              <li key={point} className="flex items-start gap-3 text-sm leading-relaxed text-[#0E1611]">
                <span className="mt-2 h-px w-3.5 shrink-0 bg-[#B08D4F]" aria-hidden="true" />
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* Editorial Body */}
        <div className="mt-10 space-y-10 border border-[#0E1611]/12 bg-white p-8 sm:p-12">
          {article.sections.map((section) => (
            <section key={section.heading}>
              <h2 className="font-serif text-2xl font-medium text-[#0E1611] sm:text-3xl">
                {section.heading}
              </h2>
              <div className="mt-4 space-y-4 text-[15px] leading-[1.85] text-[#46544B] sm:text-base">
                {section.paragraphs.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
            </section>
          ))}

          <div className="border-t border-[#0E1611]/12 pt-6 text-xs leading-[1.8] text-[#6F7D74]">
            <strong>Bilgilendirme Notu:</strong> Bu yayın genel bilgilendirme amacıyla
            hazırlanmıştır. Her somut uyuşmazlık kendi delil ve süre koşullarına göre farklılık
            gösterdiğinden somut dosyanız için hukuki danışmanlık almanız önerilir.
          </div>
        </div>

        {/* Bottom Obsidian CTA */}
        <div className="mt-10 flex flex-col items-start justify-between gap-6 border border-white/10 bg-[#0A120D] p-8 text-[#F5F3EE] sm:flex-row sm:items-center sm:p-10">
          <div>
            <span className="text-[10px] font-semibold tracking-[0.24em] text-[#C9A96E] uppercase">
              Özel Değerlendirme
            </span>
            <h2 className="mt-2 font-serif text-2xl font-light text-white sm:text-3xl">
              Benzer Bir Hukuki Süreçle Karşı Karşıya mısınız?
            </h2>
          </div>
          <button
            type="button"
            onClick={() => openConsultModal()}
            className="inline-flex min-h-[50px] shrink-0 items-center gap-2.5 bg-[#C9A96E] px-6 py-3 text-[11px] font-semibold tracking-[0.2em] text-[#0A120D] uppercase transition-colors hover:bg-[#DEC594]"
          >
            Randevu Talep Et
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </article>
    </div>
  );
}
