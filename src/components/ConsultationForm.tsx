import { motion } from "framer-motion";
import { AlertCircle, ArrowLeft, ArrowRight, Check, Lock, MessageSquare } from "lucide-react";
import { useEffect, useId, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { PRACTICE_AREAS } from "../data/practiceAreas";
import { FIRM_INFO } from "../data/siteConfig";
import { EASE_EDITORIAL } from "./MotionPrimitives";

interface ConsultationFormProps {
  initialAreaSlug?: string;
  compact?: boolean;
  onSuccessClose?: () => void;
}

type MeetingMode = "ofis" | "online" | "telefon";

const MEETING_OPTIONS: { id: MeetingMode; label: string; desc: string }[] = [
  { id: "ofis", label: "Kırşehir Ofis", desc: "Yüz yüze değerlendirme" },
  { id: "online", label: "Online Video", desc: "Şehir dışı & yurt dışı" },
  { id: "telefon", label: "Telefon Görüşmesi", desc: "Hızlı ön bilgi" },
];

export function ConsultationForm({
  initialAreaSlug,
  compact = false,
  onSuccessClose,
}: ConsultationFormProps) {
  const uid = useId();
  const [step, setStep] = useState<1 | 2>(1);
  const [areaSlug, setAreaSlug] = useState<string>(initialAreaSlug || PRACTICE_AREAS[0].slug);
  const [meetingMode, setMeetingMode] = useState<MeetingMode>("ofis");
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [summary, setSummary] = useState("");
  const [kvkkAccepted, setKvkkAccepted] = useState(false);

  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const [submitAttempted, setSubmitAttempted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  const step2HeadingRef = useRef<HTMLHeadingElement>(null);
  const nameInputRef = useRef<HTMLInputElement>(null);
  const phoneInputRef = useRef<HTMLInputElement>(null);
  const kvkkInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (initialAreaSlug) setAreaSlug(initialAreaSlug);
  }, [initialAreaSlug]);

  const selectedArea = PRACTICE_AREAS.find((a) => a.slug === areaSlug) ?? PRACTICE_AREAS[0];
  const cleanedPhone = phone.replace(/\D/g, "");

  const nameError =
    (touched.fullName || submitAttempted) && fullName.trim().length < 3
      ? "Lütfen adınızı ve soyadınızı giriniz."
      : "";
  const phoneError =
    (touched.phone || submitAttempted) && cleanedPhone.length < 10
      ? "Lütfen geçerli bir telefon numarası giriniz (örn. 05XX XXX XX XX)."
      : "";
  const emailError =
    (touched.email || submitAttempted) &&
    email.trim().length > 0 &&
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())
      ? "Lütfen geçerli bir e-posta adresi giriniz."
      : "";
  const kvkkError =
    submitAttempted && !kvkkAccepted
      ? "Devam etmek için KVKK aydınlatma metnini onaylayınız."
      : "";

  const goToStep2 = () => {
    setStep(2);
    requestAnimationFrame(() => step2HeadingRef.current?.focus());
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitAttempted(true);

    if (fullName.trim().length < 3) {
      nameInputRef.current?.focus();
      return;
    }
    if (cleanedPhone.length < 10) {
      phoneInputRef.current?.focus();
      return;
    }
    if (email.trim().length > 0 && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      return;
    }
    if (!kvkkAccepted) {
      kvkkInputRef.current?.focus();
      return;
    }

    setIsSubmitting(true);
    window.setTimeout(() => {
      setSubmittedRef(`EK-${Math.floor(100000 + Math.random() * 900000)}`);
      setIsSubmitting(false);
    }, 600);
  };

  const resetForm = () => {
    setSubmittedRef(null);
    setStep(1);
    setFullName("");
    setPhone("");
    setEmail("");
    setSummary("");
    setKvkkAccepted(false);
    setTouched({});
    setSubmitAttempted(false);
  };

  if (submittedRef) {
    const modeLabel = MEETING_OPTIONS.find((m) => m.id === meetingMode)?.label ?? "Kırşehir Ofis";
    return (
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: EASE_EDITORIAL }}
        role="status"
        aria-live="polite"
        className="border border-[#3E6A2C]/35 bg-[#EFF4EB] p-7 sm:p-9"
      >
        <div className="flex items-center gap-3 text-[11px] font-semibold tracking-[0.22em] text-[#2C4C1F] uppercase">
          <span className="flex h-6 w-6 items-center justify-center bg-[#3E6A2C] text-white">
            <Check className="h-3.5 w-3.5" aria-hidden="true" />
          </span>
          <span>Kayıt Referansı: {submittedRef}</span>
        </div>

        <h3 className="mt-5 font-serif text-3xl font-medium text-[#0E1611]">
          Ön Görüşme Talebiniz Alındı
        </h3>
        <p className="mt-3 text-sm leading-[1.8] text-[#46544B]">
          Sayın <strong className="text-[#0E1611]">{fullName}</strong>,{" "}
          <strong className="text-[#0E1611]">{selectedArea.shortTitle}</strong> kapsamında{" "}
          <strong className="text-[#0E1611]">{modeLabel}</strong> randevu talebiniz kaydedildi.
          Büromuz çalışma saatleri içinde aynı iş günü dönüş yapmaktadır.
        </p>

        <div className="mt-7 flex flex-wrap gap-3">
          <a
            href={FIRM_INFO.whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[46px] items-center gap-2 bg-[#0A120D] px-5 py-2.5 text-[11px] font-semibold tracking-[0.18em] text-[#F5F3EE] uppercase transition-colors hover:bg-[#3E6A2C]"
          >
            <MessageSquare className="h-3.5 w-3.5" aria-hidden="true" />
            WhatsApp ile İletişim
          </a>
          <button
            type="button"
            onClick={onSuccessClose ?? resetForm}
            className="inline-flex min-h-[46px] items-center border border-[#0E1611]/20 bg-white px-5 py-2.5 text-[11px] font-semibold tracking-[0.18em] text-[#0E1611] uppercase transition-colors hover:border-[#0E1611]"
          >
            {onSuccessClose ? "Kapat" : "Yeni Talep"}
          </button>
        </div>
      </motion.div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      aria-labelledby={`${uid}-form-title`}
      className="space-y-7"
    >
      {/* Architectural Step Hairline */}
      <div className="space-y-3">
        <div className="flex items-center justify-between text-[11px] font-semibold tracking-[0.22em] uppercase">
          <span id={`${uid}-form-title`} className="text-[#3E6A2C]">
            {step === 1 ? "01 / 02 — Konu & Görüşme Tercihi" : "02 / 02 — İletişim Bilgileri"}
          </span>
          <span className="text-[#6F7D74]">{step === 1 ? "İlk Adım" : "Son Adım"}</span>
        </div>
        <div className="h-[1.5px] w-full bg-[#0E1611]/10">
          <motion.div
            className="h-full bg-[#3E6A2C]"
            initial={false}
            animate={{ width: step === 1 ? "50%" : "100%" }}
            transition={{ duration: 0.4, ease: EASE_EDITORIAL }}
          />
        </div>
      </div>

      {/* Step 1 */}
      <div hidden={step !== 1} className="space-y-6">
        <div>
          <label
            htmlFor={`${uid}-area`}
            className="mb-2 block text-[11px] font-semibold tracking-[0.18em] text-[#46544B] uppercase"
          >
            Hukuki Alan
          </label>
          <select
            id={`${uid}-area`}
            name="practice_area"
            value={areaSlug}
            onChange={(e) => setAreaSlug(e.target.value)}
            className="min-h-[50px] w-full border border-[#0E1611]/20 bg-white px-4 py-3 text-[15px] text-[#0E1611] transition-colors focus:border-[#3E6A2C]"
          >
            {PRACTICE_AREAS.map((area) => (
              <option key={area.slug} value={area.slug}>
                {area.title}
              </option>
            ))}
            <option value="diger">Diğer Hukuki Danışmanlık Konuları</option>
          </select>
        </div>

        <fieldset className="space-y-3">
          <legend className="text-[11px] font-semibold tracking-[0.18em] text-[#46544B] uppercase">
            Görüşme Şekli
          </legend>
          <div className={`grid gap-3 ${compact ? "grid-cols-1" : "grid-cols-1 sm:grid-cols-3"}`}>
            {MEETING_OPTIONS.map((option) => {
              const active = meetingMode === option.id;
              return (
                <label
                  key={option.id}
                  htmlFor={`${uid}-mode-${option.id}`}
                  className={`flex min-h-[64px] cursor-pointer items-start gap-3 border p-4 transition-all ${
                    active
                      ? "border-[#3E6A2C] bg-[#EFF4EB]"
                      : "border-[#0E1611]/15 bg-white hover:border-[#0E1611]/35"
                  }`}
                >
                  <input
                    id={`${uid}-mode-${option.id}`}
                    type="radio"
                    name="meeting_mode"
                    value={option.id}
                    checked={active}
                    onChange={() => setMeetingMode(option.id)}
                    className="mt-1 h-4 w-4 accent-[#3E6A2C]"
                  />
                  <span>
                    <span className="block text-sm font-semibold text-[#0E1611]">
                      {option.label}
                    </span>
                    <span className="mt-0.5 block text-xs text-[#6F7D74]">{option.desc}</span>
                  </span>
                </label>
              );
            })}
          </div>
        </fieldset>

        <div className="pt-1">
          <button
            type="button"
            onClick={goToStep2}
            className="inline-flex min-h-[52px] w-full items-center justify-center gap-3 bg-[#0A120D] px-6 py-3.5 text-[11px] font-semibold tracking-[0.22em] text-[#F5F3EE] uppercase transition-colors hover:bg-[#3E6A2C]"
          >
            İletişim Adımına Geç
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
          <p className="mt-3.5 flex items-center justify-center gap-2 text-xs text-[#6F7D74]">
            <Lock className="h-3.5 w-3.5 text-[#B08D4F]" aria-hidden="true" />
            Avukatlık Kanunu m.36 uyarınca mutlak meslek sırrı kapsamındadır.
          </p>
        </div>
      </div>

      {/* Step 2 */}
      <div hidden={step !== 2} className="space-y-5">
        <h3
          ref={step2HeadingRef}
          tabIndex={-1}
          className="border-l-2 border-[#B08D4F] pl-3 text-xs font-semibold tracking-[0.14em] text-[#46544B] uppercase focus:outline-none"
        >
          Seçilen Alan: {selectedArea.shortTitle}
        </h3>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div>
            <label
              htmlFor={`${uid}-fullname`}
              className="mb-1.5 block text-[11px] font-semibold tracking-[0.16em] text-[#46544B] uppercase"
            >
              Ad Soyad <span aria-hidden="true" className="text-[#991B1B]">*</span>
            </label>
            <input
              ref={nameInputRef}
              id={`${uid}-fullname`}
              name="full_name"
              type="text"
              required
              minLength={3}
              autoComplete="name"
              enterKeyHint="next"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              onBlur={() => setTouched((prev) => ({ ...prev, fullName: true }))}
              aria-invalid={nameError ? "true" : "false"}
              aria-describedby={nameError ? `${uid}-fullname-err` : undefined}
              placeholder="Adınız Soyadınız"
              className="arch-input min-h-[48px] w-full border border-[#0E1611]/20 bg-white px-4 py-3 text-[15px] text-[#0E1611] placeholder:text-[#6F7D74]/70 focus:border-[#3E6A2C]"
            />
            {nameError && (
              <p id={`${uid}-fullname-err`} className="mt-1.5 flex items-center gap-1.5 text-xs text-[#991B1B]">
                <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                {nameError}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor={`${uid}-phone`}
              className="mb-1.5 block text-[11px] font-semibold tracking-[0.16em] text-[#46544B] uppercase"
            >
              Telefon <span aria-hidden="true" className="text-[#991B1B]">*</span>
            </label>
            <input
              ref={phoneInputRef}
              id={`${uid}-phone`}
              name="phone"
              type="tel"
              required
              autoComplete="tel"
              inputMode="tel"
              enterKeyHint="next"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              onBlur={() => setTouched((prev) => ({ ...prev, phone: true }))}
              aria-invalid={phoneError ? "true" : "false"}
              aria-describedby={phoneError ? `${uid}-phone-err` : undefined}
              placeholder="05XX XXX XX XX"
              className="arch-input min-h-[48px] w-full border border-[#0E1611]/20 bg-white px-4 py-3 text-[15px] text-[#0E1611] placeholder:text-[#6F7D74]/70 focus:border-[#3E6A2C]"
            />
            {phoneError && (
              <p id={`${uid}-phone-err`} className="mt-1.5 flex items-center gap-1.5 text-xs text-[#991B1B]">
                <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                {phoneError}
              </p>
            )}
          </div>
        </div>

        <div>
          <label
            htmlFor={`${uid}-email`}
            className="mb-1.5 block text-[11px] font-semibold tracking-[0.16em] text-[#46544B] uppercase"
          >
            E-posta <span className="font-normal normal-case tracking-normal text-[#6F7D74]">(İsteğe bağlı)</span>
          </label>
          <input
            id={`${uid}-email`}
            name="email"
            type="email"
            autoComplete="email"
            autoCorrect="off"
            autoCapitalize="none"
            spellCheck={false}
            enterKeyHint="next"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            onBlur={() => setTouched((prev) => ({ ...prev, email: true }))}
            aria-invalid={emailError ? "true" : "false"}
            aria-describedby={emailError ? `${uid}-email-err` : undefined}
            placeholder="ornek@alanadi.com"
            className="arch-input min-h-[48px] w-full border border-[#0E1611]/20 bg-white px-4 py-3 text-[15px] text-[#0E1611] placeholder:text-[#6F7D74]/70 focus:border-[#3E6A2C]"
          />
          {emailError && (
            <p id={`${uid}-email-err`} className="mt-1.5 flex items-center gap-1.5 text-xs text-[#991B1B]">
              <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              {emailError}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor={`${uid}-summary`}
            className="mb-1.5 block text-[11px] font-semibold tracking-[0.16em] text-[#46544B] uppercase"
          >
            Kısa Konu Özeti
          </label>
          <textarea
            id={`${uid}-summary`}
            name="summary"
            rows={3}
            value={summary}
            onChange={(e) => setSummary(e.target.value)}
            placeholder="Tebligat tarihi veya hukuki durumunuz hakkında kısaca bilgi verebilirsiniz..."
            className="w-full border border-[#0E1611]/20 bg-white px-4 py-3 text-[15px] text-[#0E1611] placeholder:text-[#6F7D74]/70 focus:border-[#3E6A2C]"
          />
        </div>

        <div>
          <div className="flex items-start gap-3">
            <input
              ref={kvkkInputRef}
              id={`${uid}-kvkk`}
              name="kvkk"
              type="checkbox"
              required
              checked={kvkkAccepted}
              onChange={(e) => setKvkkAccepted(e.target.checked)}
              aria-invalid={kvkkError ? "true" : "false"}
              aria-describedby={kvkkError ? `${uid}-kvkk-err` : undefined}
              className="mt-1 h-4 w-4 shrink-0 accent-[#3E6A2C]"
            />
            <label htmlFor={`${uid}-kvkk`} className="text-xs leading-relaxed text-[#46544B]">
              <Link
                to="/kvkk"
                className="font-semibold text-[#0E1611] underline underline-offset-4 hover:text-[#3E6A2C]"
              >
                KVKK Aydınlatma Metni
              </Link>
              ’ni okudum; iletişim bilgilerimin yalnızca randevu planlaması için işlenmesini
              onaylıyorum.
            </label>
          </div>
          {kvkkError && (
            <p id={`${uid}-kvkk-err`} className="mt-1.5 flex items-center gap-1.5 text-xs text-[#991B1B]">
              <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              {kvkkError}
            </p>
          )}
        </div>

        <div className="flex flex-col-reverse gap-3 pt-2 sm:flex-row">
          <button
            type="button"
            onClick={() => setStep(1)}
            className="inline-flex min-h-[50px] items-center justify-center gap-2 border border-[#0E1611]/20 bg-white px-5 py-3 text-[11px] font-semibold tracking-[0.18em] text-[#0E1611] uppercase transition-colors hover:border-[#0E1611]"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            Geri
          </button>
          <button
            type="submit"
            disabled={isSubmitting}
            className="inline-flex min-h-[50px] flex-1 items-center justify-center gap-2 bg-[#3E6A2C] px-6 py-3 text-[11px] font-semibold tracking-[0.22em] text-white uppercase transition-colors hover:bg-[#2C4C1F] disabled:opacity-60"
          >
            {isSubmitting ? "Kaydediliyor..." : "Randevu Talebini Gönder"}
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </form>
  );
}
