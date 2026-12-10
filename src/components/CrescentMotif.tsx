"use client";

import { useEffect, useRef, useState } from "react";

interface CrescentMotifProps {
  className?: string;
  tone?: "light" | "dark";
}

/**
 * Motivo central de marca: la luna creciente del logotipo real, redibujada
 * como trazo SVG que se dibuja al entrar en viewport (`stroke-dashoffset`,
 * keyframe `crescent-draw` de globals.css) con 3 destellos que laten a
 * ritmos distintos (`sparkle-pulse`) — nunca sincronizados entre sí, para
 * que se sienta vivo. Respeta `prefers-reduced-motion` (se muestra completo
 * y estático de inmediato).
 */
export default function CrescentMotif({ className = "", tone = "light" }: CrescentMotifProps) {
  const ref = useRef<SVGSVGElement>(null);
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
      { threshold: 0.2 }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const strokeColor = tone === "light" ? "var(--color-primary)" : "var(--color-ink)";

  return (
    <svg
      ref={ref}
      viewBox="0 0 320 320"
      className={className}
      aria-hidden="true"
      style={{ ["--crescent-length" as string]: 760 }}
    >
      <path
        d="M 200 40 A 120 120 0 1 0 200 280 A 150 150 0 1 1 200 40 Z"
        fill="none"
        stroke={strokeColor}
        strokeWidth={6}
        strokeLinecap="round"
        strokeDasharray={760}
        style={{
          strokeDashoffset: visible ? 0 : 760,
          opacity: visible ? 1 : 0,
          transition: "stroke-dashoffset 1.6s cubic-bezier(0.22,1,0.36,1), opacity 0.6s ease-out",
        }}
      />
      {[
        { cx: 250, cy: 70, r: 7, delay: "0s", dur: "3.2s" },
        { cx: 275, cy: 105, r: 4.5, delay: "0.6s", dur: "2.6s" },
        { cx: 230, cy: 110, r: 4, delay: "1.1s", dur: "3.6s" },
      ].map((s, i) => (
        <circle
          key={i}
          cx={s.cx}
          cy={s.cy}
          r={s.r}
          fill={strokeColor}
          style={{
            opacity: visible ? undefined : 0,
            animation: visible ? `sparkle-pulse ${s.dur} ease-in-out ${s.delay} infinite` : undefined,
            transformOrigin: `${s.cx}px ${s.cy}px`,
          }}
        />
      ))}
    </svg>
  );
}
