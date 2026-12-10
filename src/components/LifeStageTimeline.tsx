"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import type { MedicalCondition } from "@/types/schema";
import EntityThumb from "./EntityThumb";

interface StageGroup {
  stage: string;
  note: string;
  diseases: MedicalCondition[];
}

interface LifeStageTimelineProps {
  groups: StageGroup[];
}

/**
 * Disposición de "Enfermedades": no es un grid de tarjetas, es una línea de
 * tiempo real por etapa de vida (Adolescencia → Vida reproductiva →
 * Embarazo → Climaterio) — la Dra. Thamara atiende mujeres a lo largo de
 * TODA la vida reproductiva, así que esta es una secuencia genuina del
 * contenido, no una numeración arbitraria. Cada etapa se revela una sola
 * vez al entrar en viewport (una sola orquestación por grupo, no un
 * fade-in por tarjeta individual). Corregido 2026-12-08: cada enfermedad
 * dentro de la etapa ahora es una tarjeta con imagen real, no una píldora
 * de solo texto — las entidades siempre llevan imagen salvo instrucción
 * explícita en contra.
 */
export default function LifeStageTimeline({ groups }: LifeStageTimelineProps) {
  return (
    <div className="relative">
      <div aria-hidden="true" className="absolute top-3 bottom-3 left-[11px] w-px bg-border sm:left-[15px]" />
      <div className="space-y-14">
        {groups.map((group, i) => (
          <StageRow key={group.stage} group={group} index={i} />
        ))}
      </div>
    </div>
  );
}

function StageRow({ group, index }: { group: StageGroup; index: number }) {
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

  return (
    <div
      ref={ref}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "translateX(0)" : "translateX(-16px)",
        transition: `opacity 700ms ease-out ${index * 90}ms, transform 700ms cubic-bezier(0.22,1,0.36,1) ${index * 90}ms`,
      }}
      className="relative pl-8 sm:pl-10"
    >
      <span
        aria-hidden="true"
        className="absolute left-0 top-1 flex h-6 w-6 items-center justify-center rounded-full border-2 border-primary bg-background text-xs font-semibold text-primary sm:h-8 sm:w-8"
      >
        {index + 1}
      </span>
      <h3 className="font-heading text-xl font-semibold text-foreground">{group.stage}</h3>
      <p className="mt-1 max-w-xl text-sm text-muted-foreground">{group.note}</p>
      <div className="mt-5 flex flex-wrap gap-4">
        {group.diseases.map((d) => (
          <Link
            key={d.id}
            href={`/enfermedades/${d.slug}`}
            className="group flex w-56 items-center gap-3 overflow-hidden rounded-2xl border border-border bg-surface p-2.5 transition-colors hover:border-primary/50"
          >
            <span className="relative h-14 w-14 shrink-0 overflow-hidden rounded-xl bg-muted">
              <EntityThumb src={d.image} alt={d.name} sizePx={56} />
            </span>
            <span className="min-w-0 text-sm font-medium text-foreground group-hover:text-primary">{d.name}</span>
          </Link>
        ))}
      </div>
    </div>
  );
}
