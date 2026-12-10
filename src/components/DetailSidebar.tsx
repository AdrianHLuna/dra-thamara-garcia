import Image from "next/image";
import Link from "next/link";
import type { Route } from "next";
import { Clock, MapPin, MessageCircle, Phone } from "lucide-react";
import { doctor } from "@/data";
import EntityThumb from "./EntityThumb";

interface RelatedItem {
  name: string;
  href: Route;
  image?: string;
}

interface DetailSidebarProps {
  related?: RelatedItem[];
}

/**
 * Sidebar fijo (sticky en desktop) de las páginas de detalle — reemplaza la
 * lista de "Relacionados" subrayada y el CTA genérico del template crudo.
 * Tarjeta de contacto con Logo + WhatsApp + Llamar, tarjeta de
 * dirección/horario, y "Relacionados" como tarjetas con imagen miniatura
 * (nunca texto subrayado suelto).
 */
export default function DetailSidebar({ related = [] }: DetailSidebarProps) {
  const whatsappLink = `https://wa.me/${doctor.whatsapp.replace(/\D/g, "")}`;

  return (
    <aside className="space-y-5 lg:sticky lg:top-28">
      <div className="rounded-[1.75rem] border border-primary/25 bg-surface p-6 text-center shadow-sm">
        <div className="relative mx-auto h-20 w-20 overflow-hidden rounded-full ring-2 ring-primary/30 shadow-sm">
          <Image
            src={doctor.photo}
            alt={`${doctor.title} ${doctor.name}`}
            fill
            sizes="80px"
            className="object-cover object-top"
          />
        </div>
        <p className="mt-3 font-heading text-lg font-semibold text-foreground">
          {doctor.title} {doctor.name}
        </p>
        <p className="text-sm text-muted-foreground">{doctor.specialistTitle}</p>
        <a
          href={whatsappLink}
          target="_blank"
          rel="noreferrer"
          className="mt-5 flex items-center justify-center gap-2 rounded-full bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground transition-transform hover:scale-[1.02]"
        >
          <MessageCircle className="h-4 w-4" aria-hidden="true" />
          Agendar por WhatsApp
        </a>
        <a
          href={`tel:${doctor.phone}`}
          className="mt-3 flex items-center justify-center gap-2 rounded-full border border-primary/30 px-5 py-3 text-sm font-semibold text-primary transition-colors hover:bg-primary/5"
        >
          <Phone className="h-4 w-4" aria-hidden="true" />
          Llamar al consultorio
        </a>
      </div>

      <div className="rounded-[1.75rem] border border-border bg-background p-6">
        <div className="flex items-start gap-3">
          <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
          <p className="text-sm text-muted-foreground">{doctor.address}</p>
        </div>
        <div className="mt-4 flex items-start gap-3">
          <Clock className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
          <p className="text-sm text-muted-foreground">{doctor.schedule}</p>
        </div>
        <a
          href={doctor.googleMapsUrl}
          target="_blank"
          rel="noreferrer"
          className="mt-4 inline-block text-sm font-semibold text-primary hover:underline"
        >
          Cómo llegar
        </a>
      </div>

      {related.length > 0 && (
        <div className="rounded-[1.75rem] border border-border bg-background p-6">
          <p className="font-heading text-sm font-semibold text-foreground">Relacionados</p>
          <div className="mt-4 space-y-3">
            {related.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="group flex items-center gap-3 rounded-2xl border border-border/70 bg-surface p-2.5 transition-colors hover:border-primary/40"
              >
                <span className="relative flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-muted">
                  <EntityThumb src={item.image} alt="" sizePx={48} />
                </span>
                <span className="min-w-0 flex-1 text-sm font-medium text-foreground group-hover:text-primary">
                  {item.name}
                </span>
                <span aria-hidden="true" className="text-primary/50 transition-transform group-hover:translate-x-1">
                  →
                </span>
              </Link>
            ))}
          </div>
        </div>
      )}
    </aside>
  );
}
