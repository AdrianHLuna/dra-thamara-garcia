"use client";

import { useState } from "react";
import Link from "next/link";
import CardImageHeader from "./CardImageHeader";
import type { MedicalService } from "@/types/schema";

interface ServiceGroup {
  title: string;
  services: MedicalService[];
}

interface ServiceShowcaseProps {
  groups: ServiceGroup[];
  defaultId: string;
}

/**
 * Servicios del Home — corrección 2026-12-08 (feedback directo del usuario):
 * antes mostraba el catálogo completo (14) como links planos a la vista
 * dedicada. Ahora son 6 servicios curados; un clic en la lista actualiza el
 * panel de vista previa (imagen + descripción real) en vez de navegar de
 * inmediato — solo el botón "Ver ficha completa" dentro del panel navega a
 * la vista dedicada. El panel abre con la certificación propia de la
 * doctora (Ultrasonido Ginecológico) como estado inicial.
 */
export default function ServiceShowcase({ groups, defaultId }: ServiceShowcaseProps) {
  const all = groups.flatMap((g) => g.services);
  const [activeId, setActiveId] = useState(defaultId);
  const active = all.find((s) => s.id === activeId) ?? all[0];
  if (!active) return null;

  return (
    <div className="mt-8 grid gap-8 lg:grid-cols-[1.1fr_1.4fr]">
      <div
        key={active.id}
        className="animate-dossier-in overflow-hidden rounded-[2rem] border border-primary/30 bg-ink text-ink-foreground"
      >
        <CardImageHeader src={active.image} alt={active.name} aspect="16/10" />
        <div className="p-7">
          {active.id === defaultId && (
            <p className="text-xs font-semibold text-primary">Certificación propia de la doctora</p>
          )}
          <h3 className="font-heading mt-2 text-xl font-semibold">{active.name}</h3>
          <p className="mt-2 text-sm text-ink-foreground/75">{active.description}</p>
          <Link
            href={`/servicios/${active.slug}`}
            className="mt-5 inline-flex items-center gap-1.5 rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground transition-transform hover:scale-105"
          >
            Ver ficha completa →
          </Link>
        </div>
      </div>

      <div className="space-y-7">
        {groups.map((group) => (
          <div key={group.title}>
            <h3 className="font-heading text-sm font-semibold text-foreground/80">{group.title}</h3>
            <ul className="mt-3 grid gap-2 sm:grid-cols-2">
              {group.services.map((s) => {
                const isActive = s.id === active.id;
                return (
                  <li key={s.id}>
                    <button
                      type="button"
                      onClick={() => setActiveId(s.id)}
                      aria-pressed={isActive}
                      className={`flex w-full items-center justify-between rounded-xl border px-4 py-3 text-left text-sm transition-colors ${
                        isActive
                          ? "border-primary bg-primary/10 text-primary"
                          : "border-border bg-background text-foreground hover:border-primary hover:text-primary"
                      }`}
                    >
                      {s.name}
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}
