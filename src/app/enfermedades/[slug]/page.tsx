import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { doctor, diseases, services, symptoms } from "@/data";
import { generateDiseaseSchemas } from "@/lib/schemas";
import StructuredData from "@/components/StructuredData";
import Breadcrumbs from "@/components/Breadcrumbs";
import FloatingButtons from "@/components/FloatingButtons";
import CardImageHeader from "@/components/CardImageHeader";

export const dynamicParams = false;

export function generateStaticParams() {
  return diseases.map((d) => ({ slug: d.slug }));
}

export async function generateMetadata(props: PageProps<"/enfermedades/[slug]">): Promise<Metadata> {
  const { slug } = await props.params;
  const disease = diseases.find((d) => d.slug === slug);
  if (!disease) return {};

  return {
    title: disease.seo.title,
    description: disease.seo.description,
    keywords: disease.seo.keywords,
    alternates: { canonical: `/enfermedades/${disease.slug}` },
    openGraph: {
      title: disease.seo.title,
      description: disease.seo.description,
      url: `/enfermedades/${disease.slug}`,
      type: "article",
      locale: "es_MX",
    },
  };
}

export default async function DiseasePage(props: PageProps<"/enfermedades/[slug]">) {
  const { slug } = await props.params;
  const disease = diseases.find((d) => d.slug === slug);
  if (!disease) notFound();

  const relatedServices = services.filter((s) => disease.relatedServices?.includes(s.id));
  const relatedSymptoms = symptoms.filter((s) => disease.relatedSymptoms?.includes(s.id));

  return (
    <>
      <StructuredData data={generateDiseaseSchemas(disease)} />
      <Breadcrumbs
        items={[
          { label: "Inicio", href: "/" },
          { label: "Enfermedades", href: "/enfermedades" },
          { label: disease.name },
        ]}
      />

      <article className="mx-auto max-w-3xl px-4 pb-16">
        <header className="mb-6">
          <div className="mb-6 overflow-hidden rounded-2xl">
            <CardImageHeader src={disease.image} alt={disease.name} aspect="16/10" />
          </div>
          <h1 className="text-3xl font-bold">{disease.name}</h1>
          <div className="mt-3">
          </div>
        </header>

        <section>
          <h2 className="text-xl font-semibold">¿Qué es {disease.name.toLowerCase()}?</h2>
          <p className="mt-2 text-muted-foreground">{disease.description}</p>
        </section>

        <section className="mt-8">
          <h2 className="text-xl font-semibold">Síntomas</h2>
          <ul className="mt-2 list-inside list-disc text-muted-foreground">
            {disease.symptoms.map((s, i) => (
              <li key={i}>{s}</li>
            ))}
          </ul>
        </section>

        <section className="mt-8">
          <h2 className="text-xl font-semibold">Causas</h2>
          <ul className="mt-2 list-inside list-disc text-muted-foreground">
            {disease.causes.map((c, i) => (
              <li key={i}>{c}</li>
            ))}
          </ul>
        </section>

        <section className="mt-8">
          <h2 className="text-xl font-semibold">Factores de Riesgo</h2>
          <ul className="mt-2 list-inside list-disc text-muted-foreground">
            {disease.riskFactors.map((r, i) => (
              <li key={i}>{r}</li>
            ))}
          </ul>
        </section>

        {disease.mexicoStats && (
          <section className="mt-8 rounded-2xl bg-muted/40 p-5">
            <h2 className="text-xl font-semibold">Estadísticas en México</h2>
            <p className="mt-2 text-muted-foreground">{disease.mexicoStats}</p>
          </section>
        )}

        <section className="mt-8">
          <h2 className="text-xl font-semibold">Complicaciones</h2>
          <ul className="mt-2 list-inside list-disc text-muted-foreground">
            {disease.complications.map((c, i) => (
              <li key={i}>{c}</li>
            ))}
          </ul>
        </section>

        <section className="mt-8">
          <h2 className="text-xl font-semibold">Tratamientos</h2>
          <ul className="mt-2 list-inside list-disc text-muted-foreground">
            {disease.treatments.map((t, i) => (
              <li key={i}>{t}</li>
            ))}
          </ul>
        </section>

        <section className="mt-8">
          <h2 className="text-xl font-semibold">Preguntas Frecuentes</h2>
          <div className="mt-4 space-y-4">
            {disease.faqs.map((faq, i) => (
              <div key={i}>
                <h3 className="font-medium">{faq.question}</h3>
                <p className="mt-1 text-muted-foreground">{faq.answer}</p>
              </div>
            ))}
          </div>
        </section>

        {(relatedServices.length > 0 || relatedSymptoms.length > 0) && (
          <section className="mt-8">
            <h2 className="text-xl font-semibold">Relacionados</h2>
            <ul className="mt-2 space-y-1">
              {relatedServices.map((s) => (
                <li key={s.id}>
                  <Link href={`/servicios/${s.slug}`} className="text-primary underline">
                    {s.name}
                  </Link>
                </li>
              ))}
              {relatedSymptoms.map((s) => (
                <li key={s.id}>
                  <Link href={`/sintomas/${s.slug}`} className="text-primary underline">
                    {s.name}
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )}

        {disease.sources && disease.sources.length > 0 && (
          <section className="mt-8 text-sm text-muted-foreground">
            <h2 className="font-semibold text-foreground">Fuentes</h2>
            <ul className="mt-1 list-inside list-disc">
              {disease.sources.map((src, i) => (
                <li key={i}>{src}</li>
              ))}
            </ul>
          </section>
        )}

        <section className="mt-10 rounded-2xl bg-primary/10 p-6 text-center">
          <p className="font-medium">
            {doctor.title} {doctor.name} atiende {disease.name.toLowerCase()}.
          </p>
        </section>
      </article>

      <FloatingButtons context={disease.name.toLowerCase()} />
    </>
  );
}
