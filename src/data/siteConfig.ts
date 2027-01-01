const CDN_BASE = "https://storage.googleapis.com/eycodex/ela-kizil-hukuk";

export const SITE_ASSETS = {
  logoDarkWebp: `${CDN_BASE}/images/elakizil-logo-fit.webp`,
  logoDarkPng: `${CDN_BASE}/images/elakizil-logo-fit.png`,
  logoLightWebp: `${CDN_BASE}/images/elakizil-logo-fit-light.webp`,
  logoLightPng: `${CDN_BASE}/images/elakizil-logo-fit-light.png`,
  markDarkWebp: `${CDN_BASE}/images/elakizil-mark-fit.webp`,
  markLightWebp: `${CDN_BASE}/images/elakizil-mark-fit-light.webp`,
  favicon: `${CDN_BASE}/favicon.png`,
  heroOffice: `${CDN_BASE}/images/hero-office.webp`,
  aboutJustice: `${CDN_BASE}/images/about-justice.webp`,
  consultationRoom: `${CDN_BASE}/images/consultation-room.webp`,
  legalLibrary: `${CDN_BASE}/images/legal-library.webp`,
  architecturalCorridor: `${CDN_BASE}/images/architectural-corridor.webp`,
  eycodexLogo: "https://storage.googleapis.com/eycodex/eycodex-main/assets/images/eycodexlogo.webp",
} as const;

export const FIRM_INFO = {
  name: "Av. Ela Kızıl Hukuk Bürosu",
  shortName: "Av. Ela Kızıl",
  subtitle: "Hukuk & Danışmanlık Bürosu",
  baro: "Kırşehir Barosu",
  city: "Kırşehir",
  regionCoverage:
    "Kırşehir Merkez, Kaman, Mucur, Çiçekdağı, Akpınar, Boztepe, Akçakent ve İç Anadolu Bölgesi",
  address: "Ahi Evran Mahallesi, Terme Caddesi No: 24, Kat: 3, Daire: 6 — Merkez / Kırşehir",
  courthouseNote: "Kırşehir Adliyesi’ne 400 m yürüme mesafesinde",
  phoneDisplay: "+90 (386) 000 00 00",
  phoneHref: "tel:+903860000000",
  mobileDisplay: "+90 (500) 000 00 00",
  mobileHref: "tel:+905000000000",
  whatsappHref:
    "https://wa.me/905000000000?text=Merhaba%2C%20Av.%20Ela%20K%C4%B1z%C4%B1l%20Hukuk%20B%C3%BCrosu%20ile%20hukuki%20dan%C4%B1%C5%9Fmanl%C4%B1k%20randevusu%20hakk%C4%B1nda%20g%C3%B6r%C3%BC%C5%9Fmek%20istiyorum.",
  email: "iletisim@elakizilhukuk.av.tr",
  workingHours: [
    { day: "Pazartesi – Cuma", hours: "08:30 – 18:00" },
    { day: "Cumartesi", hours: "Randevu ile 10:00 – 14:00" },
    { day: "Acil Ceza & Gözaltı", hours: "7/24 Kesintisiz Destek" },
  ],
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=K%C4%B1r%C5%9Fehir+Adliyesi+Merkez+K%C4%B1r%C5%9Fehir",
} as const;
