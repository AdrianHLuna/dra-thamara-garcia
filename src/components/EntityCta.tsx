import CrescentMotif from "./CrescentMotif";

interface EntityCtaProps {
  message: string;
}

/**
 * CTA individual de cada página de detalle — reemplaza la caja genérica
 * `bg-primary/10` del template crudo con la identidad real del sitio: fondo
 * vino profundo (`--ink`) y el motivo "Luna Creciente" como watermark de
 * fondo, igual que en el Hero y el CTA final del Home.
 */
export default function EntityCta({ message }: EntityCtaProps) {
  return (
    <section className="relative mt-12 overflow-hidden rounded-[2rem] bg-ink px-6 py-10 text-center text-ink-foreground sm:px-10">
      <div aria-hidden="true" className="pointer-events-none absolute -right-10 -top-10 w-48 opacity-20">
        <CrescentMotif tone="light" />
      </div>
      <p className="relative font-heading text-lg font-medium sm:text-xl">{message}</p>
    </section>
  );
}
