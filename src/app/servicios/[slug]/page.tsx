import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { doctor, diseases, services } from "@/data";
import { generateServiceSchemas } from "@/lib/schemas";
import StructuredData from "@/components/StructuredData";
import Breadcrumbs from "@/components/Breadcrumbs";
import FloatingButtons from "@/components/FloatingButtons";
import CardImageHeader from "@/components/CardImageHeader";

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

      <article className="mx-auto max-w-3xl px-4 pb-16">
        <header className="mb-6">
          <div className="mb-6 overflow-hidden rounded-2xl">
            <CardImageHeader src={service.image} alt={service.name} aspect="16/10" />
          </div>
          <h1 className="text-3xl font-bold">{service.name}</h1>
          <div className="mt-3">
          </div>
        </header>

        <section>
          <h2 className="text-xl font-semibold">¿En qué consiste {service.name.toLowerCase()}?</h2>
          <p className="mt-2 text-muted-foreground">{service.longDescription}</p>
        </section>

        {service.technicalSpecs && (
          <section className="mt-8">
            <h2 className="text-xl font-semibold">Datos Técnicos</h2>
            <dl className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
              {Object.entries(service.technicalSpecs).map(([key, value]) => (
                <div key={key} className="rounded-xl bg-muted/40 p-3">
                  <dt className="text-xs uppercase text-muted-foreground">{key}</dt>
                  <dd className="font-medium">{value}</dd>
                </div>
              ))}
            </dl>
          </section>
        )}

        <section className="mt-8">
          <h2 className="text-xl font-semibold">Beneficios</h2>
          <ul className="mt-2 list-inside list-disc text-muted-foreground">
            {service.benefits.map((b, i) => (
              <li key={i}>{b}</li>
            ))}
          </ul>
        </section>

        {service.faqs && service.faqs.length > 0 && (
          <section className="mt-8">
            <h2 className="text-xl font-semibold">Preguntas Frecuentes</h2>
            <div className="mt-4 space-y-4">
              {service.faqs.map((faq, i) => (
                <div key={i}>
                  <h3 className="font-medium">{faq.question}</h3>
                  <p className="mt-1 text-muted-foreground">{faq.answer}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        {service.priceRange && (
          <section className="mt-8 rounded-2xl bg-muted/40 p-5">
            <h2 className="text-xl font-semibold">Precio</h2>
            <p className="mt-2 text-muted-foreground">{service.priceRange}</p>
          </section>
        )}

        {relatedConditions.length > 0 && (
          <section className="mt-8">
            <h2 className="text-xl font-semibold">Relacionados</h2>
            <ul className="mt-2 space-y-1">
              {relatedConditions.map((d) => (
                <li key={d.id}>
                  <Link href={`/enfermedades/${d.slug}`} className="text-primary underline">
                    {d.name}
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )}

        <section className="mt-10 rounded-2xl bg-primary/10 p-6 text-center">
          <p className="font-medium">
            Para darte el mejor tratamiento posible, {doctor.title} {doctor.name} requiere una valoración
            previa.
          </p>
        </section>
      </article>

      <FloatingButtons context={service.name.toLowerCase()} />
    </>
  );
}
