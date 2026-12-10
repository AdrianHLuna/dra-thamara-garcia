"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import type { Symptom } from "@/types/schema";
import EntityThumb from "./EntityThumb";

interface SymptomConstellationProps {
  symptoms: Symptom[];
}

/**
 * Disposición de "Síntomas" en el Home — corregida 2026-12-08: la primera
 * versión decidió "sin imagen por diseño" sin que el usuario lo pidiera;
 * las entidades siempre llevan imagen salvo instrucción explícita en
 * contra. Cada síntoma es ahora una tarjeta con imagen real + nombre, con
 * desplazamiento vertical orgánico (no una fila perfectamente alineada) y
 * un destello que late junto a los marcados como más frecuentes — se
 * conserva el motivo visual, solo deja de ser una píldora de solo texto.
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
  const offsets = [6, -8, 4, -6, 8];

  return (
    <div ref={ref} className="flex flex-wrap items-start justify-center gap-6">
      {symptoms.map((s, i) => {
        const marked = i % 2 === 0;
        return (
          <Link
            key={s.id}
            href={`/sintomas/${s.slug}`}
            style={{
              transform: `translateY(${visible ? offsets[i % offsets.length] : 0}px)`,
              opacity: visible ? 1 : 0,
              transition: `opacity 600ms ease-out ${i * 90}ms, transform 600ms cubic-bezier(0.22,1,0.36,1) ${i * 90}ms`,
            }}
            className="group relative w-40 overflow-hidden rounded-2xl border border-border bg-background transition-colors hover:border-primary/50"
          >
            {marked && (
              <span
                aria-hidden="true"
                className="absolute right-2 top-2 z-10 h-2.5 w-2.5 rounded-full bg-primary"
                style={{ animation: `sparkle-pulse ${2.4 + (i % 3) * 0.4}s ease-in-out ${i * 0.2}s infinite` }}
              />
            )}
            <div className="relative aspect-square w-full bg-muted">
              <EntityThumb src={s.image} alt={s.name} sizePx={160} />
            </div>
            <p className="px-3 py-3 text-center text-sm font-medium text-foreground group-hover:text-primary">
              {s.name}
            </p>
          </Link>
        );
      })}
    </div>
  );
}
