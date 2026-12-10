"use client";

import { useEffect } from "react";

/**
 * Publica la altura real del `<header>` (sticky, ocupa espacio en el
 * flujo normal) como la variable CSS `--header-h`. Sin esto, un Hero en
 * `min-h-screen` queda `altura_header + 100vh` de alto total — regla
 * estricta AGENTS.md §5: todo Hero usa
 * `min-h-[calc(100dvh-var(--header-h,<fallback>px))]`, nunca `min-h-screen`
 * a secas, cuando el header precede al Hero en el flujo. Patrón idéntico
 * al usado en `cardiologica-arboria`.
 */
export default function HeaderHeightVar() {
  useEffect(() => {
    const header = document.querySelector("header");
    if (!header) return;

    const setVar = () => {
      document.documentElement.style.setProperty("--header-h", `${header.getBoundingClientRect().height}px`);
    };

    setVar();
    const observer = new ResizeObserver(setVar);
    observer.observe(header);
    return () => observer.disconnect();
  }, []);

  return null;
}
