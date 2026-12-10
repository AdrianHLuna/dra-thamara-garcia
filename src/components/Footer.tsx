import Link from "next/link";
import type { Route } from "next";
import { doctor, diseases, services, symptoms } from "@/data";
import Logo from "./Logo";

const MAX_LINKS = 6;

/**
 * Footer con "sitemap" de navegación (AGENTS.md §7): una columna por
 * categoría con enlace a la vista general y las entidades más relevantes.
 * Logo real grande sobre el fondo oscuro, segundo número real de WhatsApp
 * y Facebook real mencionados explícitamente (nunca se ocultan datos reales).
 */
export default function Footer() {
  const columns = [
    { title: "Enfermedades", href: "/enfermedades", items: diseases.map((d) => ({ label: d.name, href: `/enfermedades/${d.slug}` })) },
    { title: "Servicios", href: "/servicios", items: services.map((s) => ({ label: s.name, href: `/servicios/${s.slug}` })) },
    { title: "Síntomas", href: "/sintomas", items: symptoms.map((s) => ({ label: s.name, href: `/sintomas/${s.slug}` })) },
  ];

  return (
    <footer className="bg-ink text-ink-foreground">
      <div className="mx-auto max-w-6xl px-4 py-12">
        <Logo size={88} />
        <p className="mt-6 font-heading text-lg font-semibold">
          {doctor.title} {doctor.name}
        </p>
        <p className="mt-1 font-heading text-sm italic text-primary">{doctor.specialistTitle}</p>
        <address className="mt-4 not-italic text-sm text-ink-foreground/75">
          {doctor.address}, {doctor.city}, {doctor.state}
          <br />
          {doctor.schedule}
          <br />
          Tel: {doctor.phone} · WhatsApp: {doctor.whatsapp} / +528332816306
          <br />
          <a href="https://www.facebook.com/GINECOLOGA.THAMARA.TAMPICO/" target="_blank" rel="noreferrer" className="underline hover:text-primary">
            Facebook
          </a>
        </address>

        <nav aria-label="Mapa del sitio" className="mt-12 grid gap-8 border-t border-ink-foreground/15 pt-8 sm:grid-cols-3">
          {columns.map((col) => (
            <div key={col.title}>
              <Link href={col.href as Route} className="font-heading text-sm font-semibold text-ink-foreground/90 hover:text-primary">
                {col.title}
              </Link>
              <ul className="mt-3 space-y-2 text-sm text-ink-foreground/70">
                {col.items.slice(0, MAX_LINKS).map((item) => (
                  <li key={item.href}>
                    <Link href={item.href as Route} className="hover:text-primary hover:underline">
                      {item.label}
                    </Link>
                  </li>
                ))}
                {col.items.length > MAX_LINKS && (
                  <li>
                    <Link href={col.href as Route} className="underline hover:text-primary">
                      Ver todos
                    </Link>
                  </li>
                )}
              </ul>
            </div>
          ))}
        </nav>

        <p className="mt-8 max-w-2xl text-xs text-ink-foreground/50">
          El contenido de este sitio es informativo y educativo; no sustituye una consulta médica profesional.
        </p>
      </div>
    </footer>
  );
}
