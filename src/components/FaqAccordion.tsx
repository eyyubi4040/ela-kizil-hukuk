import { Plus } from "lucide-react";
import { useRef, useState } from "react";
import type { FaqItem } from "../data/faq";

interface FaqAccordionProps {
  items: FaqItem[];
  headingId?: string;
}

export function FaqAccordion({ items, headingId = "faq-heading" }: FaqAccordionProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [allExpanded, setAllExpanded] = useState(false);

  const handleToggleAll = () => {
    const next = !allExpanded;
    const nodes = containerRef.current?.querySelectorAll("details.faq-ledger");
    nodes?.forEach((node) => {
      (node as HTMLDetailsElement).open = next;
    });
    setAllExpanded(next);
  };

  const syncExpandedState = () => {
    const nodes = containerRef.current?.querySelectorAll("details.faq-ledger");
    if (!nodes || nodes.length === 0) return;
    setAllExpanded(Array.from(nodes).every((n) => (n as HTMLDetailsElement).open));
  };

  return (
    <div ref={containerRef} aria-labelledby={headingId}>
      <div className="mb-4 flex items-center justify-end">
        <button
          type="button"
          onClick={handleToggleAll}
          aria-expanded={allExpanded}
          className="editorial-link min-h-[36px] text-[11px] font-semibold tracking-[0.2em] text-[#46544B] uppercase hover:text-[#0E1611]"
        >
          {allExpanded ? "Tümünü Kapat" : "Tümünü Genişlet"}
        </button>
      </div>

      <div className="border-t border-[#0E1611]/15">
        {items.map((item, idx) => (
          <details
            key={item.id}
            open={idx === 0}
            onToggle={syncExpandedState}
            className="faq-ledger group border-b border-[#0E1611]/12 transition-colors"
          >
            <summary className="flex min-h-[72px] cursor-pointer items-center gap-5 py-5 text-left sm:gap-7">
              <span className="font-serif text-sm tracking-[0.14em] text-[#B08D4F]">
                {String(idx + 1).padStart(2, "0")}
              </span>
              <span className="flex-1 font-serif text-xl font-medium leading-snug text-[#0E1611] transition-colors group-hover:text-[#3E6A2C] sm:text-2xl">
                {item.question}
              </span>
              <span className="flex h-9 w-9 shrink-0 items-center justify-center border border-[#0E1611]/15 text-[#0E1611] transition-all duration-300 group-open:rotate-45 group-open:border-[#3E6A2C] group-open:bg-[#3E6A2C] group-open:text-white">
                <Plus className="h-4 w-4 stroke-[1.5]" aria-hidden="true" />
              </span>
            </summary>

            <div className="pb-6 pl-9 pr-4 sm:pl-12 sm:pr-12">
              <p className="text-sm leading-[1.8] text-[#46544B] sm:text-[15px]">{item.answer}</p>
            </div>
          </details>
        ))}
      </div>
    </div>
  );
}
