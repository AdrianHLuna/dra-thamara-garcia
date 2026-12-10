import Image from "next/image";
import Link from "next/link";
import { doctor, diseases, services, symptoms } from "@/data";
import { generateHomeSchemas } from "@/lib/schemas";
import StructuredData from "@/components/StructuredData";
import CrescentMotif from "@/components/CrescentMotif";
import LifeStageTimeline from "@/components/LifeStageTimeline";
import SymptomConstellation from "@/components/SymptomConstellation";
import ServiceShowcase from "@/components/ServiceShowcase";
import { Banknote, CreditCard, MessageCircle, Phone } from "lucide-react";

const paymentIcons: Record<string, typeof Banknote> = {
  Efectivo: Banknote,
  Transferencia: CreditCard,
};

const diseaseById = new Map(diseases.map((d) => [d.id, d]));
const stageGroups = [
  {
    stage: "Adolescencia y anticoncepción",
    note: "Orientación anticonceptiva y primeros padecimientos ginecológicos frecuentes en esta etapa.",
    diseases: ["d-trastorno-menstrual", "d-sop", "d-vph-verrugas"],
  },
  {
    stage: "Vida reproductiva",
    note: "Control ginecológico general: infecciones, miomas, quistes y endometriosis.",
    diseases: ["d-cervicovaginitis", "d-miomatosis-uterina", "d-quiste-ovario", "d-endometriosis", "d-incontinencia-urinaria"],
  },
  {
    stage: "Embarazo",
    note: "Seguimiento obstétrico y condiciones que requieren vigilancia estrecha durante la gestación.",
    diseases: ["d-embarazo-alto-riesgo", "d-diabetes-gestacional", "d-amenaza-parto-pretermino"],
  },
  {
    stage: "Climaterio",
    note: "Acompañamiento en la transición hormonal hacia la menopausia.",
    diseases: ["d-climaterio"],
  },
].map((g) => ({ ...g, diseases: g.diseases.map((id) => diseaseById.get(id)!).filter(Boolean) }));

// Home: solo 6 servicios curados (no el catálogo completo de 14) — uno por
// categoría de más, cubriendo las 3 áreas reales de su práctica.
const serviceById = new Map(services.map((s) => [s.id, s]));
const homeServiceGroups = [
  { title: "Detección y Prevención", ids: ["sv-ultrasonido-ginecologico", "sv-check-up-ginecologico"] },
  { title: "Planificación Familiar", ids: ["sv-asesoria-planificacion-familiar", "sv-colocacion-diu"] },
  { title: "Embarazo y Parto", ids: ["sv-control-prenatal", "sv-atencion-del-parto"] },
].map((g) => ({ title: g.title, services: g.ids.map((id) => serviceById.get(id)!).filter(Boolean) }));
const featuredServiceId = "sv-ultrasonido-ginecologico";

// Home muestra solo los 5 síntomas más frecuentes como motivo de consulta
// (el catálogo completo de 10 vive en /sintomas) — selección por criterio
// clínico real, no los primeros 5 del arreglo sin razón.
const symptomById = new Map(symptoms.map((s) => [s.id, s]));
const homeSymptomIds = [
  "sy-dolor-abdomen-inferior",
  "sy-dolor-menstrual-intenso",
  "sy-secrecion-vaginal-anormal",
  "sy-incremento-cantidad-menstrual",
  "sy-nodulacion-mama",
];
const homeSymptoms = homeSymptomIds.map((id) => symptomById.get(id)!).filter(Boolean);

export default function Home() {
  const whatsappLink = `https://wa.me/${doctor.whatsapp.replace(/\D/g, "")}?text=${encodeURIComponent(
    `Hola, ${doctor.title} ${doctor.name}. Me gustaría agendar una consulta.`
  )}`;

  return (
    <>
      <StructuredData data={generateHomeSchemas()} />

      <section className="relative flex min-h-[calc(100dvh-var(--header-h,112px))] flex-col overflow-hidden bg-ink text-ink-foreground">
        <div aria-hidden="true" className="pointer-events-none absolute -right-16 top-1/2 w-[clamp(280px,42vw,520px)] -translate-y-1/2 opacity-35 sm:-right-10">
          <CrescentMotif tone="light" />
        </div>
        <div className="relative z-10 mx-auto grid w-full max-w-6xl flex-1 items-center gap-12 px-4 py-14 lg:grid-cols-[1.1fr_0.9fr] lg:py-20">
          <div>
            <p className="font-heading max-w-lg text-lg italic text-primary">{doctor.specialistTitle}</p>
            <h1 className="font-heading mt-3 max-w-xl text-4xl font-semibold leading-[1.08] sm:text-5xl">
              {doctor.title} {doctor.name}
            </h1>
            <p className="mt-6 max-w-md text-base leading-relaxed text-ink-foreground/80">
              Acompaño a mis pacientes en cada etapa de su salud ginecológica y obstétrica, en {doctor.city}, {doctor.state}, con más de 30 años de experiencia clínica.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <a
                href={whatsappLink}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 rounded-full bg-primary px-7 py-4 font-semibold text-primary-foreground shadow-lg transition-transform hover:scale-105"
              >
                <MessageCircle className="h-5 w-5" aria-hidden="true" />
                Agendar por WhatsApp
              </a>
              <a
                href={`tel:${doctor.phone}`}
                className="flex items-center gap-2 rounded-full border border-ink-foreground/30 px-7 py-4 font-semibold text-ink-foreground transition-colors hover:border-primary hover:text-primary"
              >
                <Phone className="h-5 w-5" aria-hidden="true" />
                Llamar al consultorio
              </a>
            </div>
          </div>

          <div className="mx-auto w-full max-w-[360px] lg:max-w-[420px]">
            <div className="relative aspect-[3/4] overflow-hidden rounded-[2rem] border border-ink-foreground/15 bg-ink shadow-2xl">
              <Image
                src="/hero.jpeg"
                alt={`${doctor.title} ${doctor.name}, ${doctor.specialistTitle} en su consultorio en ${doctor.city}`}
                fill
                preload
                sizes="(max-width: 1024px) 90vw, 420px"
                className="object-cover object-top"
              />
            </div>
          </div>
        </div>
      </section>

      {doctor.stats && doctor.stats.length > 0 && (
        <section className="border-y border-border bg-surface px-4 py-10">
          <div className="mx-auto grid max-w-4xl grid-cols-1 gap-6 text-center sm:grid-cols-3">
            {doctor.stats.map((stat, i) => (
              <div key={i}>
                <p className="font-heading text-3xl font-semibold text-primary">{stat.value}</p>
                <p className="mt-1 text-sm text-muted-foreground">{stat.label}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      <section aria-labelledby="about-heading" className="px-4 py-20">
        <div className="mx-auto grid max-w-6xl items-center gap-10 lg:grid-cols-[0.82fr_1.18fr] lg:gap-14">
          <figure className="mx-auto w-full max-w-[380px] overflow-hidden rounded-[2rem] border border-border bg-surface shadow-sm lg:max-w-none">
            <div className="relative aspect-[3/4] w-full overflow-hidden bg-muted">
              <Image
                src="/aboutme.jpeg"
                alt={`${doctor.title} ${doctor.name} realizando valoración con ultrasonido ginecológico`}
                fill
                sizes="(max-width: 1024px) 90vw, 440px"
                className="object-cover object-top"
              />
            </div>
            <figcaption className="px-5 py-3.5 text-center text-xs text-muted-foreground">
              Valoración clínica y ultrasonido en consultorio · {doctor.city}, {doctor.state}
            </figcaption>
          </figure>

          <div>
            <h2 id="about-heading" className="font-heading text-2xl font-semibold text-foreground sm:text-3xl">
              Sobre {doctor.title} {doctor.name}
            </h2>
            <p className="mt-5 text-base leading-relaxed text-muted-foreground">{doctor.bio}</p>
            <p className="font-heading mt-6 border-l-2 border-primary pl-5 text-lg italic text-foreground/80">{doctor.philosophy}</p>

            {doctor.certifications.length > 0 && (
              <div className="mt-10 grid gap-4 border-t border-border pt-8 sm:grid-cols-2">
                {doctor.certifications.map((cert, i) => (
                  <div key={i} className="rounded-2xl border border-border bg-surface p-5">
                    <p className="text-sm font-semibold text-foreground">{cert.name}</p>
                    <p className="mt-1 text-xs text-muted-foreground">{cert.institution}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>

      <section aria-labelledby="diseases-heading" className="bg-surface px-4 py-20">
        <div className="mx-auto max-w-4xl">
          <div className="flex items-end justify-between gap-4">
            <h2 id="diseases-heading" className="font-heading text-2xl font-semibold text-foreground sm:text-3xl">
              Enfermedades que Atendemos
            </h2>
            <Link href="/enfermedades" className="shrink-0 text-sm font-semibold text-primary hover:underline">
              Ver todas
            </Link>
          </div>
          <p className="mt-2 max-w-xl text-sm text-muted-foreground">
            La salud ginecológica cambia en cada etapa de la vida — así está organizada esta consulta.
          </p>
          <div className="mt-10">
            <LifeStageTimeline groups={stageGroups} />
          </div>
        </div>
      </section>

      <section aria-labelledby="services-heading" className="px-4 py-20">
        <div className="mx-auto max-w-6xl">
          <div className="flex items-end justify-between gap-4">
            <h2 id="services-heading" className="font-heading text-2xl font-semibold text-foreground sm:text-3xl">
              Servicios y Estudios
            </h2>
            <Link href="/servicios" className="shrink-0 text-sm font-semibold text-primary hover:underline">
              Ver todos
            </Link>
          </div>
          <ServiceShowcase groups={homeServiceGroups} defaultId={featuredServiceId} />
        </div>
      </section>

      <section aria-labelledby="symptoms-heading" className="bg-ink px-4 py-20 text-ink-foreground">
        <div className="mx-auto max-w-5xl text-center">
          <h2 id="symptoms-heading" className="font-heading text-2xl font-semibold sm:text-3xl">
            Síntomas que Evaluamos
          </h2>
          <p className="mx-auto mt-2 max-w-md text-sm text-ink-foreground/70">
            Si notas alguno de estos cambios, una valoración a tiempo hace la diferencia.
          </p>
          <div className="mt-10">
            <SymptomConstellation symptoms={homeSymptoms} />
          </div>
        </div>
      </section>

      <section aria-labelledby="practice-heading" className="bg-surface px-4 py-20">
        <div className="mx-auto max-w-6xl">
          <div className="max-w-2xl">
            <h2 id="practice-heading" className="font-heading text-2xl font-semibold text-foreground sm:text-3xl">
              En consulta y en quirófano
            </h2>
            <p className="mt-2 text-sm text-muted-foreground">
              Seguimiento con ultrasonido en consultorio y respaldo quirúrgico y obstétrico en el Hospital San Juan Pablo II.
            </p>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-12">
            <figure className="flex flex-col overflow-hidden rounded-[2rem] border border-border bg-background md:col-span-7">
              <div className="relative aspect-[3/2] w-full overflow-hidden bg-muted md:aspect-auto md:h-[380px] lg:h-[430px]">
                <Image
                  src="/doctor1.jpeg"
                  alt={`${doctor.title} ${doctor.name} realizando ultrasonido obstétrico en consultorio`}
                  fill
                  sizes="(max-width: 768px) 100vw, 58vw"
                  className="object-cover object-center"
                />
              </div>
              <figcaption className="p-5 sm:p-6">
                <p className="font-heading text-base font-semibold text-foreground">
                  Ultrasonido ginecológico y obstétrico
                </p>
                <p className="mt-1 text-sm text-muted-foreground">
                  Valoración diagnóstica y seguimiento prenatal con equipo de ultrasonido integrado en la consulta.
                </p>
              </figcaption>
            </figure>

            <figure className="flex flex-col overflow-hidden rounded-[2rem] border border-border bg-background md:col-span-5">
              <div className="relative aspect-square w-full overflow-hidden bg-muted md:aspect-auto md:h-[380px] lg:h-[430px]">
                <Image
                  src="/doctor2.jpeg"
                  alt={`${doctor.title} ${doctor.name} junto a su equipo médico en quirófano del Hospital San Juan Pablo II`}
                  fill
                  sizes="(max-width: 768px) 100vw, 42vw"
                  className="object-cover object-center"
                />
              </div>
              <figcaption className="p-5 sm:p-6">
                <p className="font-heading text-base font-semibold text-foreground">
                  Equipo quirúrgico en Hospital San Juan Pablo II
                </p>
                <p className="mt-1 text-sm text-muted-foreground">
                  Atención de partos, cesáreas y cirugía ginecológica con equipo multidisciplinario en {doctor.city}.
                </p>
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      <section aria-labelledby="price-heading" className="px-4 py-20">
        <div className="mx-auto max-w-4xl">
          <h2 id="price-heading" className="font-heading text-center text-2xl font-semibold text-foreground sm:text-3xl">
            Costo de Consulta
          </h2>
          <div className="mt-10 grid gap-6 sm:grid-cols-2">
            <div className="rounded-[2rem] border border-border bg-surface p-8 text-center">
              <p className="text-xs font-semibold text-muted-foreground">Primera vez</p>
              <p className="font-heading mt-2 text-4xl font-semibold text-primary">${doctor.consultationPrice.toLocaleString("es-MX")} MXN</p>
            </div>
            <div className="rounded-[2rem] border border-border bg-surface p-8 text-center">
              <p className="text-xs font-semibold text-muted-foreground">Consulta de seguimiento</p>
              <p className="font-heading mt-2 text-4xl font-semibold text-primary">$800 MXN</p>
            </div>
          </div>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            {doctor.paymentMethods.map((method) => {
              const Icon = paymentIcons[method] ?? Banknote;
              return (
                <span key={method} className="flex items-center gap-2 rounded-full border border-border px-4 py-2 text-sm font-medium text-foreground">
                  <Icon className="h-4 w-4 text-primary" aria-hidden="true" />
                  {method}
                </span>
              );
            })}
            <span className="text-sm text-muted-foreground">
              ¿Cuentas con seguro médico? Pregunta directamente si tu póliza aplica.
            </span>
          </div>

          {/* Paquetes reales con precio propio — destacados en bloque
              propio (antes era una sola línea de texto al final, feedback
              directo del usuario: debían resaltar dentro de la sección). */}
          <div className="mt-10 rounded-[2rem] border border-primary/25 bg-primary/5 p-6 sm:p-8">
            <p className="text-center text-xs font-semibold uppercase tracking-wide text-primary">
              Paquetes y Estudios con Precio Propio
            </p>
            <div className="mt-5 grid gap-4 sm:grid-cols-3">
              <Link
                href="/servicios/check-up-ginecologico"
                className="rounded-2xl border border-border bg-background p-5 text-center transition-colors hover:border-primary"
              >
                <p className="text-sm font-semibold text-foreground">Check Up Ginecológico</p>
                <p className="font-heading mt-2 text-2xl font-semibold text-primary">$2,300 MXN</p>
              </Link>
              <Link
                href="/servicios/toma-de-papanicolaou"
                className="rounded-2xl border border-border bg-background p-5 text-center transition-colors hover:border-primary"
              >
                <p className="text-sm font-semibold text-foreground">Toma de Papanicolaou</p>
                <p className="font-heading mt-2 text-2xl font-semibold text-primary">$1,700 MXN</p>
              </Link>
              <Link
                href="/servicios/paquete-de-honorarios-de-atencion-obstetrica"
                className="rounded-2xl border border-border bg-background p-5 text-center transition-colors hover:border-primary"
              >
                <p className="text-sm font-semibold text-foreground">Paquete de Atención Obstétrica</p>
                <p className="font-heading mt-2 text-2xl font-semibold text-primary">$18,000 MXN</p>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="cta-heading" className="relative overflow-hidden bg-surface px-4 py-24 text-center">
        <div aria-hidden="true" className="pointer-events-none absolute -left-24 top-1/2 w-72 -translate-y-1/2 opacity-[0.12]">
          <CrescentMotif tone="dark" />
        </div>
        <div className="relative mx-auto max-w-2xl">
          <h2 id="cta-heading" className="font-heading text-2xl font-semibold text-foreground sm:text-3xl">
            Agenda tu consulta
          </h2>
          <p className="mt-3 text-muted-foreground">
            {doctor.title} {doctor.name} te acompaña en ginecología y obstetricia en {doctor.city}, {doctor.state}.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <a
              href={whatsappLink}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-primary px-8 py-4 font-semibold text-primary-foreground shadow-lg transition-transform hover:scale-105"
            >
              <MessageCircle className="h-5 w-5" aria-hidden="true" />
              Agendar por WhatsApp
            </a>
            <a
              href={`tel:${doctor.phone}`}
              className="inline-flex items-center gap-2 rounded-full border border-primary/30 px-8 py-4 font-semibold text-primary"
            >
              <Phone className="h-5 w-5" aria-hidden="true" />
              Llamar al consultorio
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
