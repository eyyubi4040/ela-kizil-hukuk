import { SITE_ASSETS } from "../data/siteConfig";

interface BrandLogoProps {
  variant?: "dark" | "light";
  layout?: "horizontal" | "stacked";
  size?: "sm" | "md" | "lg";
  className?: string;
  priority?: boolean;
}

const STACKED_SIZES = {
  sm: {
    mark: "h-12",
    title: "mt-2.5 text-[1.1rem] tracking-[0.14em] -mr-[0.14em]",
    sub: "mt-1.5 text-[0.52rem] tracking-[0.36em] -mr-[0.36em]",
  },
  md: {
    mark: "h-20",
    title: "mt-3.5 text-[1.45rem] tracking-[0.15em] -mr-[0.15em]",
    sub: "mt-2 text-[0.6rem] tracking-[0.4em] -mr-[0.4em]",
  },
  lg: {
    mark: "h-24 sm:h-28",
    title: "mt-4 text-[1.6rem] sm:text-[1.8rem] tracking-[0.15em] -mr-[0.15em]",
    sub: "mt-2 text-[0.64rem] tracking-[0.42em] -mr-[0.42em]",
  },
} as const;

export function BrandLogo({
  variant = "dark",
  layout = "horizontal",
  size = "md",
  className = "",
  priority = false,
}: BrandLogoProps) {
  const markSrc = variant === "light" ? SITE_ASSETS.markLightWebp : SITE_ASSETS.markDarkWebp;
  const titleColor = variant === "light" ? "text-[#F5F3EE]" : "text-[#0E1611]";
  const subColor = variant === "light" ? "text-[#C9A96E]" : "text-[#46544B]";

  if (layout === "stacked") {
    const scale = STACKED_SIZES[size];
    return (
      <span
        className={`inline-flex flex-col items-center text-center select-none ${className}`}
      >
        <img
          src={markSrc}
          alt="Av. Ela Kızıl Hukuk Bürosu Amblemi"
          width={956}
          height={750}
          loading={priority ? "eager" : "lazy"}
          decoding="async"
          className={`${scale.mark} w-auto object-contain`}
        />
        <span className={`font-serif font-normal leading-none ${scale.title} ${titleColor}`}>
          Av. ELA KIZIL
        </span>
        <span className={`font-medium leading-none uppercase ${scale.sub} ${subColor}`}>
          HUKUK BÜROSU
        </span>
      </span>
    );
  }

  return (
    <span className={`inline-flex items-center gap-3.5 select-none ${className}`}>
      <img
        src={markSrc}
        alt=""
        aria-hidden="true"
        width={956}
        height={750}
        loading={priority ? "eager" : "lazy"}
        decoding="async"
        className="h-10 w-auto shrink-0 object-contain"
      />
      <span className="flex flex-col items-center text-center leading-none">
        <span
          className={`font-serif text-[1.24rem] sm:text-[1.36rem] font-normal tracking-[0.16em] -mr-[0.16em] ${titleColor}`}
        >
          Av. ELA KIZIL
        </span>
        <span
          className={`mt-1.5 text-[0.6rem] font-medium tracking-[0.38em] -mr-[0.38em] uppercase ${subColor}`}
        >
          HUKUK BÜROSU
        </span>
      </span>
    </span>
  );
}
