import { X } from "lucide-react";
import { useEffect, useRef } from "react";
import { BrandLogo } from "./BrandLogo";
import { ConsultationForm } from "./ConsultationForm";

interface ConsultationModalProps {
  open: boolean;
  areaSlug?: string;
  onClose: () => void;
}

export function ConsultationModal({ open, areaSlug, onClose }: ConsultationModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    else if (!open && dialog.open) dialog.close();
  }, [open]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const handleClose = () => onClose();
    let pressedOutside = false;
    const isOutside = (e: PointerEvent) => {
      const r = dialog.getBoundingClientRect();
      return (
        e.clientX < r.left ||
        e.clientX > r.right ||
        e.clientY < r.top ||
        e.clientY > r.bottom
      );
    };
    const onPointerDown = (e: PointerEvent) => {
      pressedOutside = isOutside(e);
    };
    const onPointerUp = (e: PointerEvent) => {
      if (pressedOutside && isOutside(e)) dialog.close();
    };

    dialog.addEventListener("close", handleClose);
    dialog.addEventListener("pointerdown", onPointerDown);
    dialog.addEventListener("pointerup", onPointerUp);
    return () => {
      dialog.removeEventListener("close", handleClose);
      dialog.removeEventListener("pointerdown", onPointerDown);
      dialog.removeEventListener("pointerup", onPointerUp);
    };
  }, [onClose]);

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="consult-modal-title"
      {...({ closedby: "any" } as Record<string, string>)}
      className="m-auto w-[min(94vw,640px)] max-h-[90dvh] overflow-y-auto border border-[#0E1611]/15 bg-[#F5F3EE] p-0 text-[#0E1611] shadow-[0_40px_100px_rgba(0,0,0,0.45)]"
    >
      <div className="sticky top-0 z-10 flex items-center justify-between border-b border-[#0E1611]/10 bg-[#F5F3EE]/96 px-6 py-4 backdrop-blur-md sm:px-8">
        <BrandLogo variant="dark" layout="horizontal" className="origin-left scale-90" />
        <button
          type="button"
          onClick={() => dialogRef.current?.close()}
          aria-label="Randevu penceresini kapat"
          className="flex h-10 w-10 items-center justify-center border border-[#0E1611]/15 text-[#0E1611] transition-colors hover:border-[#0E1611] hover:bg-[#0A120D] hover:text-[#F5F3EE]"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>

      <div className="p-6 sm:p-10">
        <span className="text-[11px] font-semibold tracking-[0.22em] text-[#B08D4F] uppercase">
          Özel Müvekkil Masası — Kırşehir
        </span>
        <h1
          id="consult-modal-title"
          className="mt-2 font-serif text-3xl font-normal tracking-tight text-[#0E1611] sm:text-4xl"
        >
          Hukuki Ön Görüşme &amp; Randevu
        </h1>
        <p className="mt-2.5 text-sm leading-relaxed text-[#46544B]">
          Kırşehir merkez ofisimizde yüz yüze veya online görüşme planlamak için kısa adımları
          tamamlayabilirsiniz.
        </p>

        <div className="mt-7">
          <ConsultationForm
            initialAreaSlug={areaSlug}
            compact
            onSuccessClose={() => dialogRef.current?.close()}
          />
        </div>
      </div>
    </dialog>
  );
}
