import Link from "next/link";
import type { Route } from "next";
import { doctor } from "@/data";
import { formatCredentials } from "@/lib/credentials";
import Logo from "./Logo";
import MobileMenu from "./MobileMenu";

const navItems: { label: string; href: Route }[] = [
  { label: "Inicio", href: "/" },
  { label: "Enfermedades", href: "/enfermedades" },
  { label: "Servicios", href: "/servicios" },
  { label: "Síntomas", href: "/sintomas" },
  { label: "Contacto", href: "/contacto" },
];

/**
 * Header — corregido 2026-12-08: la primera versión repetía el esqueleto
 * logo-izq/nav-centro/CTA-der ya usado por Franco y Manuel (tercera
 * repetición real, ver `registro-disenos.md`). Composición nueva: NAV
 * inline a la IZQUIERDA, logo+nombre CENTRADOS (grid de 3 columnas
 * `1fr auto 1fr`, no absoluto como María Argelia), botón de WhatsApp +
 * hamburguesa a la DERECHA — franja de credenciales (COFEPRIS siempre
 * visible) sin cambios.
 */
export default function Header() {
  const whatsappLink = `https://wa.me/${doctor.whatsapp.replace(/\D/g, "")}`;

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/95 backdrop-blur">
      <div className="hidden bg-ink px-4 py-1.5 text-center text-xs text-ink-foreground/85 md:block">
        {formatCredentials(doctor)}
      </div>
      <div className="mx-auto grid max-w-6xl grid-cols-[1fr_auto_1fr] items-center gap-4 px-4 py-2.5">
        <nav aria-label="Principal" className="hidden items-center gap-6 md:flex">
          {navItems.slice(1).map((item) => (
            <Link key={item.href} href={item.href} className="whitespace-nowrap text-sm text-foreground/80 transition-colors hover:text-primary">
              {item.label}
            </Link>
          ))}
        </nav>

        <Link
          href="/"
          className="col-start-2 flex min-w-0 shrink-0 items-center gap-3 justify-self-center"
          aria-label={`${doctor.title} ${doctor.name}`}
        >
          <Logo size={56} />
          <span className="hidden min-w-0 leading-tight sm:block">
            <span className="block truncate font-heading text-base font-semibold text-foreground">
              {doctor.title} {doctor.name}
            </span>
            <span className="block truncate font-heading text-sm italic text-primary">{doctor.specialistTitle}</span>
          </span>
        </Link>

        <div className="col-start-3 flex shrink-0 items-center justify-end gap-2">
          <a
            href={whatsappLink}
            target="_blank"
            rel="noreferrer"
            aria-label="Agendar por WhatsApp"
            className="hidden h-11 w-11 items-center justify-center rounded-full bg-primary text-primary-foreground transition-transform hover:scale-105 md:flex"
          >
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden="true">
              <path d="M17.472 14.382c-.297-.149-1.758-.868-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
              <path d="M12.04 0C5.46 0 .12 5.34.12 11.92c0 2.1.55 4.15 1.6 5.96L0 24l6.26-1.64a11.86 11.86 0 0 0 5.78 1.47h.005c6.58 0 11.92-5.34 11.92-11.92C23.965 5.34 18.62 0 12.04 0zm0 21.75h-.005a9.82 9.82 0 0 1-5.005-1.37l-.36-.213-3.71.97.99-3.615-.235-.372a9.8 9.8 0 0 1-1.5-5.238c0-5.44 4.43-9.87 9.875-9.87 2.638 0 5.117 1.03 6.982 2.896a9.81 9.81 0 0 1 2.888 6.982c0 5.44-4.43 9.83-9.87 9.83z" />
            </svg>
          </a>
          <MobileMenu items={navItems} />
        </div>
      </div>
    </header>
  );
}
