import type { Metadata } from "next";
import type { Route } from "next";
import { notFound } from "next/navigation";
import { Clock3, HeartPulse, ShieldCheck, Stethoscope } from "lucide-react";
import { doctor, diseases, services } from "@/data";
import { generateServiceSchemas } from "@/lib/schemas";
import StructuredData from "@/components/StructuredData";
import Breadcrumbs from "@/components/Breadcrumbs";
import FloatingButtons from "@/components/FloatingButtons";
import CardImageHeader from "@/components/CardImageHeader";
import DetailSidebar from "@/components/DetailSidebar";
import IconCardList from "@/components/IconCardList";
import FaqAccordion from "@/components/FaqAccordion";
import EntityCta from "@/components/EntityCta";

export const dynamicParams = false;

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata(props: PageProps<"/servicios/[slug]">): Promise<Metadata> {
  const { slug } = await props.params;
  const service = services.find((s) => s.slug === slug);
  if (!service) return {};

  return {
    title: service.seo.title,
    description: service.seo.description,
    keywords: service.seo.keywords,
    alternates: { canonical: `/servicios/${service.slug}` },
    openGraph: {
      title: service.seo.title,
      description: service.seo.description,
      url: `/servicios/${service.slug}`,
      type: "article",
      locale: "es_MX",
    },
  };
}

export default async function ServicePage(props: PageProps<"/servicios/[slug]">) {
  const { slug } = await props.params;
  const service = services.find((s) => s.slug === slug);
  if (!service) notFound();

  const relatedConditions = diseases.filter((d) => service.relatedConditions?.includes(d.id));
  const related = relatedConditions.map((d) => ({
    name: d.name,
    href: `/enfermedades/${d.slug}` as Route,
    image: d.image,
  }));

  const quickFacts = [
    service.duration && { icon: Clock3, label: "Duración", value: service.duration },
    service.recoveryTime && { icon: HeartPulse, label: "Recuperación", value: service.recoveryTime },
    service.anesthesiaType && { icon: ShieldCheck, label: "Anestesia", value: service.anesthesiaType },
    { icon: Stethoscope, label: "Tipo", value: service.isPainful ? "Con molestia esperada" : "Sin dolor relevante" },
  ].filter(Boolean) as { icon: typeof Clock3; label: string; value: string }[];

  return (
    <>
      <StructuredData data={generateServiceSchemas(service)} />
      <Breadcrumbs
        items={[
          { label: "Inicio", href: "/" },
          { label: "Servicios", href: "/servicios" },
          { label: service.name },
        ]}
      />

      <div className="mx-auto grid max-w-6xl gap-10 px-4 pb-20 lg:grid-cols-[1fr_320px]">
        <article>
          <header className="mb-6">
            <CardImageHeader src={service.image} alt={service.name} aspect="16/10" />
            <h1 className="font-heading mt-6 text-3xl font-bold text-foreground">{service.name}</h1>
          </header>

          {quickFacts.length > 0 && (
            <div className="flex flex-wrap gap-3">
              {quickFacts.map((fact) => (
                <div
                  key={fact.label}
                  className="flex items-center gap-2 rounded-2xl border border-border bg-surface px-4 py-2.5"
                >
                  <fact.icon className="h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                  <span className="text-xs text-muted-foreground">
                    <span className="block font-semibold text-foreground">{fact.value}</span>
                    {fact.label}
                  </span>
                </div>
              ))}
            </div>
          )}

          <section className="mt-8">
            <h2 className="font-heading text-xl font-semibold text-foreground">
              ¿En qué consiste {service.name.toLowerCase()}?
            </h2>
            <p className="mt-3 text-muted-foreground">{service.longDescription}</p>
          </section>

          {service.technicalSpecs && (
            <section className="mt-10 rounded-2xl border border-primary/15 bg-surface p-6">
              <h2 className="font-heading text-lg font-semibold text-foreground">Datos Técnicos</h2>
              <dl className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {Object.entries(service.technicalSpecs).map(([key, value]) => (
                  <div key={key} className="rounded-xl bg-background p-3">
                    <dt className="text-xs uppercase tracking-wide text-muted-foreground">{key}</dt>
                    <dd className="mt-0.5 font-medium text-foreground">{value}</dd>
                  </div>
                ))}
              </dl>
            </section>
          )}

          <section className="mt-10">
            <h2 className="font-heading text-xl font-semibold text-foreground">Beneficios</h2>
            <div className="mt-4">
              <IconCardList items={service.benefits} />
            </div>
          </section>

          {service.postOpRecommendations.length > 0 && (
            <section className="mt-10">
              <h2 className="font-heading text-xl font-semibold text-foreground">Recomendaciones Posteriores</h2>
              <div className="mt-4">
                <IconCardList items={service.postOpRecommendations} />
              </div>
            </section>
          )}

          {service.faqs && service.faqs.length > 0 && (
            <section className="mt-10">
              <h2 className="font-heading text-xl font-semibold text-foreground">Preguntas Frecuentes</h2>
              <div className="mt-4">
                <FaqAccordion faqs={service.faqs} />
              </div>
            </section>
          )}

          {service.priceRange && (
            <section className="mt-10 rounded-2xl border border-primary/20 bg-primary/[0.06] p-6">
              <h2 className="font-heading text-lg font-semibold text-foreground">Precio</h2>
              <p className="mt-2 font-heading text-2xl font-bold text-primary">{service.priceRange}</p>
            </section>
          )}

          <EntityCta
            message={`Para darte el mejor tratamiento posible, ${doctor.title} ${doctor.name} requiere una valoración previa.`}
          />
        </article>

        <DetailSidebar related={related} />
      </div>

      <FloatingButtons context={service.name.toLowerCase()} />
    </>
  );
}
