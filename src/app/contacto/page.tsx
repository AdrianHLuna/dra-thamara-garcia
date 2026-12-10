import type { Metadata } from "next";
import Image from "next/image";
import { Clock, MapPin, MessageCircle, Phone } from "lucide-react";
import { doctor } from "@/data";
import Breadcrumbs from "@/components/Breadcrumbs";
import MapFacade from "@/components/MapFacade";

export const metadata: Metadata = {
  title: "Contacto",
  description: `Agenda tu cita con ${doctor.title} ${doctor.name} en ${doctor.city}. Dirección, horario y mapa.`,
  alternates: { canonical: "/contacto" },
};

/**
 * Contacto — construida desde cero 2026-12-08 (quedó como el esqueleto
 * crudo del scaffolding, nunca se diseñó realmente). Mapa full-width +
 * 3 tarjetas reales con ícono/jerarquía en vez de `<h2>`+`<p>` plano, más
 * una franja final de WhatsApp/Llamar con la identidad real del sitio.
 */
export default function ContactoPage() {
  const whatsappLink = `https://wa.me/${doctor.whatsapp.replace(/\D/g, "")}?text=${encodeURIComponent(
    `Hola, ${doctor.title} ${doctor.name}. Me gustaría agendar una consulta.`
  )}`;

  return (
    <main>
      <Breadcrumbs items={[{ label: "Inicio", href: "/" }, { label: "Contacto" }]} isDark={false} />

      <MapFacade address={doctor.address} whatsapp={doctor.whatsapp} />

      <div className="mx-auto max-w-6xl px-4 py-14">
        <h1 className="font-heading text-2xl font-bold text-foreground sm:text-3xl">Agenda tu consulta</h1>

        <div className="mt-8 grid gap-5 sm:grid-cols-3">
          <div className="rounded-[1.75rem] border border-border bg-surface p-6">
            <span className="flex h-11 w-11 items-center justify-center rounded-full bg-primary/10 text-primary">
              <MapPin className="h-5 w-5" aria-hidden="true" />
            </span>
            <h2 className="mt-4 font-heading font-semibold text-foreground">Dirección</h2>
            <p className="mt-1 text-sm text-muted-foreground">{doctor.address}</p>
            <a
              href={doctor.googleMapsUrl}
              target="_blank"
              rel="noreferrer"
              className="mt-3 inline-block text-sm font-semibold text-primary hover:underline"
            >
              Cómo llegar
            </a>
          </div>

          <div className="rounded-[1.75rem] border border-border bg-surface p-6">
            <span className="flex h-11 w-11 items-center justify-center rounded-full bg-primary/10 text-primary">
              <Clock className="h-5 w-5" aria-hidden="true" />
            </span>
            <h2 className="mt-4 font-heading font-semibold text-foreground">Horario</h2>
            <p className="mt-1 text-sm text-muted-foreground">{doctor.schedule}</p>
          </div>

          <div className="rounded-[1.75rem] border border-border bg-surface p-6">
            <span className="flex h-11 w-11 items-center justify-center rounded-full bg-primary/10 text-primary">
              <Phone className="h-5 w-5" aria-hidden="true" />
            </span>
            <h2 className="mt-4 font-heading font-semibold text-foreground">Contacto Directo</h2>
            <p className="mt-1 text-sm text-muted-foreground">
              Tel: {doctor.phone}
              <br />
              WhatsApp: {doctor.whatsapp} · +52 833 281 6306
              {doctor.email && (
                <>
                  <br />
                  {doctor.email}
                </>
              )}
            </p>
          </div>
        </div>

        <div className="relative mt-10 overflow-hidden rounded-[2rem] bg-ink px-6 py-8 text-ink-foreground sm:px-10 sm:py-10">
          <div className="relative grid items-center gap-8 md:grid-cols-[240px_1fr] lg:grid-cols-[260px_1fr]">
            <div className="relative mx-auto aspect-[2/3] w-full max-w-[240px] overflow-hidden rounded-2xl border border-ink-foreground/15 bg-ink shadow-lg md:mx-0 md:max-w-none">
              <Image
                src="/doctor3.jpeg"
                alt={`${doctor.title} ${doctor.name} en atención hospitalaria en el Hospital San Juan Pablo II`}
                fill
                sizes="(max-width: 768px) 240px, 260px"
                className="object-cover object-center"
              />
            </div>

            <div className="text-center md:text-left">
              <p className="font-heading text-sm italic text-primary">
                Hospital San Juan Pablo II · Consultorio 11
              </p>
              <p className="mt-2 font-heading text-2xl font-semibold sm:text-3xl">
                ¿Lista para agendar tu consulta?
              </p>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-ink-foreground/80">
                Escríbenos por WhatsApp o llama directamente al consultorio — {doctor.title} {doctor.name} te confirma
                el horario disponible.
              </p>
              <div className="mt-6 flex flex-wrap justify-center gap-3 md:justify-start">
                <a
                  href={whatsappLink}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-2 rounded-full bg-primary px-7 py-3.5 font-semibold text-primary-foreground transition-transform hover:scale-105"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  Agendar por WhatsApp
                </a>
                <a
                  href={`tel:${doctor.phone}`}
                  className="flex items-center gap-2 rounded-full border border-ink-foreground/30 px-7 py-3.5 font-semibold text-ink-foreground transition-colors hover:border-primary hover:text-primary"
                >
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  Llamar al consultorio
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
