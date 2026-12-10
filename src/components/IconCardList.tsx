import { CheckCircle2, AlertTriangle, type LucideIcon } from "lucide-react";

interface IconCardListProps {
  items: string[];
  tone?: "default" | "alarm";
  columns?: 1 | 2;
}

/** Convierte una lista con viñetas en un grid de tarjetas con ícono — reemplaza el <ul><li> plano del template crudo. */
export default function IconCardList({ items, tone = "default", columns = 2 }: IconCardListProps) {
  const toneClasses = tone === "alarm" ? "border-secondary/30 bg-secondary/[0.06]" : "border-border bg-surface";
  const iconColor = tone === "alarm" ? "text-secondary" : "text-primary";
  const Icon: LucideIcon = tone === "alarm" ? AlertTriangle : CheckCircle2;
  const gridClass = columns === 1 ? "grid gap-3" : "grid gap-3 sm:grid-cols-2";

  return (
    <div className={gridClass}>
      {items.map((item, i) => (
        <div key={i} className={`flex items-start gap-3 rounded-2xl border p-4 ${toneClasses}`}>
          <Icon className={`mt-0.5 h-4 w-4 shrink-0 ${iconColor}`} aria-hidden="true" />
          <p className="text-sm text-muted-foreground">{item}</p>
        </div>
      ))}
    </div>
  );
}
