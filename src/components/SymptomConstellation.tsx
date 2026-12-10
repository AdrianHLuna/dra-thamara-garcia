"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import type { Symptom } from "@/types/schema";

interface SymptomConstellationProps {
  symptoms: Symptom[];
}

/**
 * Disposición de "Síntomas": sin imagen por diseño, así que en vez de una
 * nube de píldoras plana se usa el motivo de "destellos" del logotipo —
 * cada síntoma es una píldora con una leve variación orgánica de tamaño y
 * desplazamiento vertical (no una fila perfectamente alineada), con un
 * pequeño destello que late junto a los 2-3 síntomas marcados como más
 * frecuentes. Reveal único por sección (no por píldora individual).
 */
export default function SymptomConstellation({ symptoms }: SymptomConstellationProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) {
      const frame = requestAnimationFrame(() => setVisible(true));
      return () => cancelAnimationFrame(frame);
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15 }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  // Desplazamiento vertical orgánico determinista (sin Math.random en SSR).
  const offsets = [2, -6, 8, -3, 5, -8, 1, 6, -5, 3];

  return (
    <div ref={ref} className="flex flex-wrap items-center justify-center gap-x-4 gap-y-7">
      {symptoms.map((s, i) => {
        const marked = i % 4 === 0;
        return (
          <Link
            key={s.id}
            href={`/sintomas/${s.slug}`}
            style={{
              transform: `translateY(${visible ? offsets[i % offsets.length] : 0}px)`,
              opacity: visible ? 1 : 0,
              transition: `opacity 600ms ease-out ${i * 60}ms, transform 600ms cubic-bezier(0.22,1,0.36,1) ${i * 60}ms`,
            }}
            className="group relative rounded-full border border-border bg-background px-5 py-2.5 text-sm font-medium text-foreground transition-colors hover:border-primary hover:text-primary"
          >
            {marked && (
              <span
                aria-hidden="true"
                className="absolute -right-1 -top-1 h-2 w-2 rounded-full bg-primary"
                style={{ animation: `sparkle-pulse ${2.4 + (i % 3) * 0.4}s ease-in-out ${i * 0.2}s infinite` }}
              />
            )}
            {s.name}
          </Link>
        );
      })}
    </div>
  );
}
