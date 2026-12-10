"use client";

import Image from "next/image";
import { useState } from "react";
import { Stethoscope } from "lucide-react";

interface EntityThumbProps {
  src?: string;
  alt: string;
  sizePx: number;
  className?: string;
}

/**
 * Miniatura de entidad con fallback real ante 404 — las imágenes del
 * catálogo todavía no se generan (paso manual pendiente de siempre en el
 * proyecto), así que CUALQUIER imagen puede fallar a cargar. Sin este
 * fallback, `next/image` muestra el ícono roto + el `alt` como texto
 * visible en vez de un estado limpio (bug real encontrado 2026-12-08 en
 * `LifeStageTimeline`/`SymptomConstellation`/`DetailSidebar`, mismo patrón
 * que `CardImageHeader` ya resuelve para las imágenes grandes).
 */
export default function EntityThumb({ src, alt, sizePx, className = "" }: EntityThumbProps) {
  const [failed, setFailed] = useState(!src);

  if (failed) {
    return (
      <span
        className={`flex h-full w-full items-center justify-center bg-gradient-to-br from-primary/15 to-accent/15 ${className}`}
      >
        <Stethoscope className="h-5 w-5 text-primary/50" aria-hidden="true" />
      </span>
    );
  }

  return (
    <Image
      src={src as string}
      alt={alt}
      fill
      sizes={`${sizePx}px`}
      className={`object-cover ${className}`}
      onError={() => setFailed(true)}
    />
  );
}
