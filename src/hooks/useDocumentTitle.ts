import { useEffect } from "react";

export function useDocumentTitle(title: string) {
  useEffect(() => {
    document.title = `${title} | Av. Ela Kızıl Hukuk Bürosu — Kırşehir`;
  }, [title]);
}
