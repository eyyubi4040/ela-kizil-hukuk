import { useCallback, useEffect, useState } from "react";
import { Outlet, useLocation } from "react-router-dom";
import { ConsultationModal } from "./ConsultationModal";
import { Footer } from "./Footer";
import { ReadingProgressBar } from "./MotionPrimitives";
import { Navbar } from "./Navbar";

export interface LayoutOutletContext {
  openConsultModal: (areaSlug?: string) => void;
}

export function Layout() {
  const [consultOpen, setConsultOpen] = useState(false);
  const [consultArea, setConsultArea] = useState<string | undefined>(undefined);
  const location = useLocation();

  const openConsultModal = useCallback((areaSlug?: string) => {
    setConsultArea(areaSlug);
    setConsultOpen(true);
  }, []);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
  }, [location.pathname]);

  return (
    <div className="flex min-h-dvh flex-col bg-[#F5F3EE] text-[#0E1611]">
      <ReadingProgressBar />
      <Navbar onOpenConsult={openConsultModal} />
      <main id="main-content" className="flex-1">
        <Outlet context={{ openConsultModal } satisfies LayoutOutletContext} />
      </main>
      <Footer />
      <ConsultationModal
        open={consultOpen}
        areaSlug={consultArea}
        onClose={() => setConsultOpen(false)}
      />
    </div>
  );
}
