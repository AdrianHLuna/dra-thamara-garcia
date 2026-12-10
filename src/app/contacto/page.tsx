import type { Metadata } from "next";
import { doctor } from "@/data";
import Breadcrumbs from "@/components/Breadcrumbs";
import MapFacade from "@/components/MapFacade";

export const metadata: Metadata = {
  title: "Contacto",
  description: `Agenda tu cita con ${doctor.title} ${doctor.name} en ${doctor.city}. Dirección, horario y mapa.`,
  alternates: { canonical: "/contacto" },
};

// PLANTILLA — mapa full-width con dock flotante, un patrón entre varios
// posibles (AGENTS.md §7). El mapa debe estar SIEMPRE visible en pantalla,
// pero con facade: nunca el iframe en la carga inicial (§8.2).
export default function ContactoPage() {
  return (
    <main>
      <Breadcrumbs items={[{ label: "Inicio", href: "/" }, { label: "Contacto" }]} isDark={false} />

      <MapFacade address={doctor.address} whatsapp={doctor.whatsapp} />

      <div className="mx-auto grid max-w-6xl gap-6 px-4 py-12 sm:grid-cols-3">
        <div>
          <h2 className="font-semibold">Dirección</h2>
          <p className="mt-1 text-sm text-muted-foreground">{doctor.address}</p>
        </div>
        <div>
          <h2 className="font-semibold">Horario</h2>
          <p className="mt-1 text-sm text-muted-foreground">{doctor.schedule}</p>
        </div>
        <div>
          <h2 className="font-semibold">Contacto Directo</h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Tel: {doctor.phone}
            <br />
            {doctor.email}
          </p>
        </div>
      </div>
    </main>
  );
}
