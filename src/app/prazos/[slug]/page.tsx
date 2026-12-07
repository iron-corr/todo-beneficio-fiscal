import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AgentBand } from "@/components/AgentBand";
import { BreakRow } from "@/components/BreakRow";
import { SaveAllButton } from "@/components/SaveAllButton";
import {
  DEADLINE_BUCKETS,
  getBreaksByDeadline,
  getDeadlineMeta,
  type DeadlineBucket,
} from "@/data";
import { SITE } from "@/lib/config";
import { daysUntil } from "@/lib/format";

export function generateStaticParams() {
  return DEADLINE_BUCKETS.map((d) => ({ slug: d.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const meta = getDeadlineMeta(slug as DeadlineBucket);
  if (!meta) return { title: "Prazo não encontrado" };
  return {
    title: `Prazo: ${meta.label}`,
    description: `Benefícios fiscais brasileiros que ${meta.description}.`,
  };
}

export default async function DeadlinePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const meta = getDeadlineMeta(slug as DeadlineBucket);
  if (!meta) notFound();

  const items = getBreaksByDeadline(meta.slug).sort(
    (a, b) => (b.up_to ?? -1) - (a.up_to ?? -1)
  );
  const daysLeft = meta.isoDate ? daysUntil(meta.isoDate) : null;

  const employerItems = items.filter((i) => i.done_by === "empregador");
  const selfAndAdvisorItems = items.filter((i) => i.done_by !== "empregador");

  return (
    <>
      <div className="w">
        <nav className="crumb">
          <Link href="/">{SITE.name}</Link>
          <span>/</span>
          <span>Prazos</span>
          <span>/</span>
          <span>{meta.shortLabel}</span>
        </nav>

        <header>
          <h1 className="det-h1">{meta.label}.</h1>
          <p className="lede">
            <strong>{items.length} benefícios</strong> {meta.description}.
            {meta.slug === "31-dez"
              ? " Atenção ao último dia útil bancário de dezembro: transferências de PGBL e destinações de IR precisam ser compensadas dentro do ano-calendário."
              : ""}
          </p>
          {meta.urgent && daysLeft !== null ? (
            <div className="flags">
              <span className="flag hot">Faltam {daysLeft} dias para o encerramento</span>
            </div>
          ) : null}
        </header>

        <div className="res-bar" style={{ marginTop: 24 }}>
          <div className="res-sum">
            Salve todos para exportar lembretes de calendário (.ics) em Minha Lista.
          </div>
          <div className="res-acts">
            <SaveAllButton
              slugs={items.map((i) => i.slug)}
              label={`Salvar todos os ${items.length} na minha lista`}
            />
            <Link href={`/?prazo=${meta.slug}`} className="btn sm">
              Ver na escala →
            </Link>
          </div>
        </div>

        {meta.slug === "31-dez" && employerItems.length > 0 ? (
          <>
            <h2 className="sec-h2" style={{ marginTop: 26 }}>
              <span>Via folha / RH: o último fechamento de folha é o prazo real</span>
              <small>{employerItems.length} itens</small>
            </h2>
            <section className="sheet plate">
              {employerItems.map((item) => (
                <BreakRow key={item.slug} item={item} />
              ))}
            </section>

            <h2 className="sec-h2" style={{ marginTop: 34 }}>
              <span>Feito por você ou com seu contador até o último dia útil bancário</span>
              <small>{selfAndAdvisorItems.length} itens</small>
            </h2>
            <section className="sheet plate">
              {selfAndAdvisorItems.map((item) => (
                <BreakRow key={item.slug} item={item} />
              ))}
            </section>
          </>
        ) : (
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
        )}
      </div>

      <AgentBand items={items} filterSummary={`prazo: ${meta.label}`} />
    </>
  );
}
