import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { doctor, diseases, symptoms } from "@/data";
import { generateSymptomSchemas } from "@/lib/schemas";
import StructuredData from "@/components/StructuredData";
import Breadcrumbs from "@/components/Breadcrumbs";
import AlarmSignsSection from "@/components/AlarmSignsSection";
import FloatingButtons from "@/components/FloatingButtons";
import CardImageHeader from "@/components/CardImageHeader";

export const dynamicParams = false;

export function generateStaticParams() {
  return symptoms.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata(props: PageProps<"/sintomas/[slug]">): Promise<Metadata> {
  const { slug } = await props.params;
  const symptom = symptoms.find((s) => s.slug === slug);
  if (!symptom) return {};

  return {
    title: symptom.seo.title,
    description: symptom.seo.description,
    keywords: symptom.seo.keywords,
    alternates: { canonical: `/sintomas/${symptom.slug}` },
    openGraph: {
      title: symptom.seo.title,
      description: symptom.seo.description,
      url: `/sintomas/${symptom.slug}`,
      type: "article",
      locale: "es_MX",
    },
  };
}

export default async function SymptomPage(props: PageProps<"/sintomas/[slug]">) {
  const { slug } = await props.params;
  const symptom = symptoms.find((s) => s.slug === slug);
  if (!symptom) notFound();

  const relatedConditions = diseases.filter((d) => symptom.relatedConditions.includes(d.id));

  return (
    <>
      <StructuredData data={generateSymptomSchemas(symptom)} />
      <Breadcrumbs
        items={[
          { label: "Inicio", href: "/" },
          { label: "Síntomas", href: "/sintomas" },
          { label: symptom.name },
        ]}
      />

      <article className="mx-auto max-w-3xl px-4 pb-16">
        <header className="mb-6">
          <div className="mb-6 overflow-hidden rounded-2xl">
            <CardImageHeader src={symptom.image} alt={symptom.name} aspect="16/10" />
          </div>
          <h1 className="text-3xl font-bold">{symptom.name}</h1>
          <div className="mt-3">
          </div>
        </header>

        <section>
          <h2 className="text-xl font-semibold">¿Qué es {symptom.name.toLowerCase()}?</h2>
          <p className="mt-2 text-muted-foreground">{symptom.description}</p>
        </section>

        <AlarmSignsSection signs={symptom.alarmSigns} />

        <section className="mt-8">
          <h2 className="text-xl font-semibold">Causas Posibles</h2>
          <ul className="mt-2 list-inside list-disc text-muted-foreground">
            {symptom.causes.map((c, i) => (
              <li key={i}>{c}</li>
            ))}
          </ul>
        </section>

        <section className="mt-8">
          <h2 className="text-xl font-semibold">¿Por qué consultar?</h2>
          <p className="mt-2 text-muted-foreground">{symptom.whyConsult}</p>
        </section>

        {symptom.faqs && symptom.faqs.length > 0 && (
          <section className="mt-8">
            <h2 className="text-xl font-semibold">Preguntas Frecuentes</h2>
            <div className="mt-4 space-y-4">
              {symptom.faqs.map((faq, i) => (
                <div key={i}>
                  <h3 className="font-medium">{faq.question}</h3>
                  <p className="mt-1 text-muted-foreground">{faq.answer}</p>
                </div>
              ))}
            </div>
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
            {doctor.title} {doctor.name} atiende {symptom.name.toLowerCase()} en consulta programada (no
            urgente).
          </p>
        </section>
      </article>

      <FloatingButtons context={symptom.name.toLowerCase()} />
    </>
  );
}
