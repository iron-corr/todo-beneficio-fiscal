import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BreakRow } from "@/components/BreakRow";
import { ALL_BREAKS, getStateByUf, STATES } from "@/data";
import { SITE } from "@/lib/config";

export function generateStaticParams() {
  return STATES.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const st = getStateByUf(slug);
  if (!st) return { title: "Estado não encontrado" };
  return {
    title: `${st.name} (${st.uf}) — Benefícios fiscais estaduais`,
    description: `${st.summary}. Regras de IPVA, ICMS, ITCMD e notas sobre benefícios federais em ${st.name}.`,
  };
}

export default async function StateDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const st = getStateByUf(slug);
  if (!st) notFound();

  const annotatedFederal = ALL_BREAKS.filter((b) =>
    Boolean(st.federalNotes[b.slug])
  );

  return (
    <div className="w">
      <nav className="crumb">
        <Link href="/">{SITE.name}</Link>
        <span>/</span>
        <Link href="/estados">Estados</Link>
        <span>/</span>
        <span>
          {st.name} ({st.uf})
        </span>
      </nav>

      <header>
        <h1 className="det-h1">
          {st.name} ({st.uf}).
        </h1>
        <p className="lede">{st.summary}.</p>
        <div className="flags">
          <span className="flag">Região {st.region}</span>
          {st.notaFiscalProgram ? (
            <span className="flag new">{st.notaFiscalProgram}</span>
          ) : null}
          <a
            href={st.sefazUrl}
            target="_blank"
            rel="noreferrer"
            className="flag"
            style={{ textDecoration: "underline" }}
          >
            SEFAZ-{st.uf} oficial ↗
          </a>
        </div>
      </header>

      <div className="res-bar" style={{ marginTop: 24 }}>
        <div className="res-sum">
          <strong>{st.items.length}</strong> regras e incentivos estaduais mapeados para{" "}
          {st.name}.
        </div>
        <Link href={`/?uf=${st.uf.toLowerCase()}`} className="btn pri sm">
          Explorar catálogo completo com {st.uf} selecionado →
        </Link>
      </div>

      <section className="sheet plate">
        {st.items.map((item) => (
          <article key={item.id} className="ir">
            <div className="g-wrap">
              <div className="g d">
                <span className="g-dot" style={{ left: "50%" }} />
              </div>
            </div>
            <div>
              <a
                href={item.source}
                target="_blank"
                rel="noreferrer"
                className="nm"
              >
                {item.name} ↗
              </a>
              <p className="ds">{item.summary}</p>
              <div className="tags">
                <span className="hot">{st.uf}</span>
                <span>{item.kind}</span>
                <span>{item.deadline_words}</span>
                <span>{item.law}</span>
              </div>
            </div>
            <div className="val-col">
              <span className="val-lbl">Regra estadual</span>
              <span className="val-num qual">{item.worth}</span>
            </div>
          </article>
        ))}
      </section>

      {annotatedFederal.length > 0 ? (
        <section className="sec">
          <h2 className="sec-h2">
            <span>Benefícios federais com observação específica em {st.name}</span>
            <small>{annotatedFederal.length} itens</small>
          </h2>
          <div className="sheet plate">
            {annotatedFederal.map((item) => (
              <BreakRow
                key={item.slug}
                item={item}
                stateNote={st.federalNotes[item.slug]}
              />
            ))}
          </div>
        </section>
      ) : null}
    </div>
  );
}
