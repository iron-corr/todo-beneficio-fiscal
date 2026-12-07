import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AgentBand } from "@/components/AgentBand";
import { BreakRow } from "@/components/BreakRow";
import { SaveAllButton } from "@/components/SaveAllButton";
import { getBreaksByPersona, getPersonaMeta, PERSONAS, type PersonaSlug } from "@/data";
import { SITE } from "@/lib/config";

export function generateStaticParams() {
  return PERSONAS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const meta = getPersonaMeta(slug as PersonaSlug);
  if (!meta) return { title: "Perfil não encontrado" };
  return {
    title: `Benefícios fiscais para ${meta.name}`,
    description: meta.description,
  };
}

export default async function PersonaPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const meta = getPersonaMeta(slug as PersonaSlug);
  if (!meta) notFound();

  const items = getBreaksByPersona(meta.slug).sort(
    (a, b) => (b.up_to ?? -1) - (a.up_to ?? -1)
  );

  return (
    <>
      <div className="w">
        <nav className="crumb">
          <Link href="/">{SITE.name}</Link>
          <span>/</span>
          <span>Quem é você</span>
          <span>/</span>
          <span>{meta.name}</span>
        </nav>

        <header>
          <h1 className="det-h1">Para {meta.name}.</h1>
          <p className="lede">{meta.description}</p>
        </header>

        <div className="res-bar" style={{ marginTop: 24 }}>
          <div className="res-sum">
            <strong>{items.length}</strong> benefícios aplicáveis ao perfil{" "}
            <strong>{meta.name}</strong> em {SITE.year}.
          </div>
          <div className="res-acts">
            <SaveAllButton
              slugs={items.map((i) => i.slug)}
              label={`Salvar todos os ${items.length} na minha lista`}
            />
            <Link href={`/?quem=${meta.slug}`} className="btn sm">
              Abrir na escala →
            </Link>
          </div>
        </div>

        <section className="sheet plate">
          <div className="head">
            <span>Na escala</span>
            <span>Benefício</span>
            <span className="r">Até, por ano</span>
          </div>
          {items.map((item) => (
            <BreakRow key={item.slug} item={item} />
          ))}
        </section>
      </div>

      <AgentBand items={items} filterSummary={`perfil: ${meta.name}`} />
    </>
  );
}
