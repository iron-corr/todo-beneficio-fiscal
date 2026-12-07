import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { DetailSidebar } from "@/components/DetailSidebar";
import { MiniGauge } from "@/components/MiniGauge";
import { ProviderTable } from "@/components/ProviderTable";
import {
  ALL_BREAKS,
  DONE_BY_LABELS,
  getBreakBySlug,
  getBreakRank,
  getTopicMeta,
  KIND_LABELS,
  PERSONAS,
  resolveLawMarkdownRefs,
} from "@/data";
import { SITE } from "@/lib/config";
import { daysUntil, formatBRL } from "@/lib/format";

export function generateStaticParams() {
  return ALL_BREAKS.map((b) => ({ slug: b.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const item = getBreakBySlug(slug);
  if (!item) return { title: "Benefício não encontrado" };
  return {
    title: item.name,
    description: `${item.summary} ${item.answer}`,
  };
}

export default async function BenefitDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const item = getBreakBySlug(slug);
  if (!item) notFound();

  const topicMeta = getTopicMeta(item.topic);
  const rank = getBreakRank(item.slug);
  const daysLeft = item.deadline ? daysUntil(item.deadline) : null;
  const personaList = item.for
    .map((p) => PERSONAS.find((x) => x.slug === p))
    .filter((x): x is NonNullable<typeof x> => Boolean(x));

  const relatedItems = item.related
    .map((r) => getBreakBySlug(r))
    .filter((x): x is NonNullable<typeof x> => Boolean(x));

  const lawMdRefs = resolveLawMarkdownRefs(item.law);

  return (
    <div className="w">
      {/* Breadcrumb */}
      <nav className="crumb" aria-label="Navegação estrutural">
        <Link href="/">{SITE.name}</Link>
        <span>/</span>
        {topicMeta ? (
          <>
            <Link href={`/temas/${topicMeta.slug}`}>{topicMeta.name}</Link>
            <span>/</span>
          </>
        ) : null}
        <span>{item.short_name}</span>
      </nav>

      {/* Header */}
      <header>
        <h1 className="det-h1">{item.name}</h1>
        <p className="lede">{item.summary}</p>
        <p className="answer-line">{item.answer}</p>

        <div className="flags">
          {item.deadline_bucket === "31-dez" ? (
            <span className="flag hot">
              Fecha em 31 de dezembro
              {daysLeft !== null ? ` · em ${daysLeft} dias` : ""}
            </span>
          ) : null}
          {item.new_in_2025_law ? (
            <span className="flag new">Novidade na lei 2025–2026</span>
          ) : null}
          {item.status === "ended" ? (
            <span className="flag">Encerrado</span>
          ) : null}
          <span className="flag">{KIND_LABELS[item.kind]}</span>
        </div>
      </header>

      {/* Datasheet Plate */}
      <section className="datasheet plate" aria-label="Ficha técnica">
        <div className="dial">
          <div>
            <div className="dial-lbl">
              {item.status === "ended" ? "Status" : "Economia estimada / ano"}
            </div>
            <div className="dial-num">
              {item.status === "ended"
                ? "Encerrado"
                : item.up_to
                  ? formatBRL(item.up_to)
                  : item.worth}
            </div>
            <p className="dial-note">
              {item.worked_on}.
              {rank
                ? ` Posição ${rank.rank} de ${rank.total} benefícios com valor estimado.`
                : ""}
            </p>
          </div>
          <MiniGauge upTo={item.up_to} ended={item.status === "ended"} />
        </div>

        <dl className="facts">
          <div className="fact">
            <dt>Tipo</dt>
            <dd>{KIND_LABELS[item.kind]}</dd>
          </div>
          <div className="fact">
            <dt>Quem faz</dt>
            <dd>
              {item.providers && item.providers.length > 0 ? (
                <a href="#onde-fazer">{DONE_BY_LABELS[item.done_by]}</a>
              ) : (
                DONE_BY_LABELS[item.done_by]
              )}
            </dd>
          </div>
          <div className="fact">
            <dt>Prazo</dt>
            <dd>
              <Link href={`/prazos/${item.deadline_bucket}`}>
                {item.deadline_words}
              </Link>
            </dd>
          </div>
          <div className="fact">
            <dt>Para quem</dt>
            <dd>
              {personaList.map((p, idx) => (
                <span key={p.slug}>
                  <Link href={`/para/${p.slug}`}>{p.name}</Link>
                  {idx < personaList.length - 1 ? ", " : ""}
                </span>
              ))}
            </dd>
          </div>
          <div className="fact">
            <dt>Base legal</dt>
            <dd>
              <a href={item.law_url} target="_blank" rel="noreferrer">
                {item.law} ↗
              </a>
              {lawMdRefs.length > 0 ? (
                <div style={{ marginTop: 6, fontSize: 12.5, fontWeight: 500, color: "var(--muted)" }}>
                  Texto em Markdown:{" "}
                  {lawMdRefs.map((ref, idx) => (
                    <span key={ref.repoPath}>
                      <a
                        href={ref.blobUrl}
                        target="_blank"
                        rel="noreferrer"
                        style={{ color: "var(--acc-text)" }}
                      >
                        {ref.label} ↗
                      </a>
                      {idx < lawMdRefs.length - 1 ? " · " : ""}
                    </span>
                  ))}
                </div>
              ) : null}
            </dd>
          </div>
          <div className="fact">
            <dt>Fonte oficial</dt>
            <dd>
              <a href={item.source} target="_blank" rel="noreferrer">
                {item.source_label} ↗
              </a>
            </dd>
          </div>
        </dl>
      </section>

      {/* 2027 Callout */}
      {item.in_2027 ? (
        <div className="next-yr">
          <strong>Em 2027.</strong>
          {item.in_2027.line}{" "}
          <a href={item.in_2027.source} target="_blank" rel="noreferrer">
            {item.in_2027.cite} ↗
          </a>
        </div>
      ) : null}

      {/* 2-Column Body */}
      <div className="cols">
        <div className="main-col">
          <h2>Como fazer</h2>
          <ol className="steps">
            {item.steps.map((s) => (
              <li key={s.step}>
                <div>
                  <strong>{s.step}</strong>
                  <p>{s.detail}</p>
                </div>
              </li>
            ))}
          </ol>

          {item.providers && item.providers.length > 0 ? (
            <ProviderTable providers={item.providers} />
          ) : null}

          <h2>O que você precisa</h2>
          <ul className="chk-list">
            {item.need.map((n) => (
              <li key={n}>{n}</li>
            ))}
          </ul>

          <h2>Cuidado com</h2>
          <ul className="warn-list">
            {item.watch_out_for.map((w) => (
              <li key={w}>{w}</li>
            ))}
          </ul>

          <h2>Perguntas rápidas</h2>
          <div className="faq">
            <details open>
              <summary>Quanto vale em {SITE.year}?</summary>
              <div className="faq-body">{item.answer}</div>
            </details>
            <details>
              <summary>Qual é o prazo?</summary>
              <div className="faq-body">{item.deadline_words}.</div>
            </details>
            {item.in_2027 ? (
              <details>
                <summary>O que muda em 2027?</summary>
                <div className="faq-body">
                  {item.in_2027.line} ({item.in_2027.cite}).
                </div>
              </details>
            ) : null}
            <details>
              <summary>Para quem é este benefício?</summary>
              <div className="faq-body">{item.who}</div>
            </details>
            <details>
              <summary>Quem precisa executar?</summary>
              <div className="faq-body">{DONE_BY_LABELS[item.done_by]}.</div>
            </details>
            <details>
              <summary>Onde está previsto na lei?</summary>
              <div className="faq-body">
                {item.law} —{" "}
                <a
                  href={item.law_url}
                  target="_blank"
                  rel="noreferrer"
                  style={{ textDecoration: "underline" }}
                >
                  consultar texto legal ↗
                </a>
                .
              </div>
            </details>
          </div>

          {relatedItems.length > 0 ? (
            <>
              <h2>Benefícios relacionados</h2>
              <div className="rel-grid">
                {relatedItems.map((rel) => (
                  <Link
                    key={rel.slug}
                    href={`/beneficios/${rel.slug}`}
                    className="rel-card plate"
                  >
                    <strong>{rel.short_name}</strong>
                    <span>
                      {rel.up_to ? `Até ${formatBRL(rel.up_to)}/ano` : rel.worth} ·{" "}
                      {rel.deadline_words}
                    </span>
                  </Link>
                ))}
              </div>
            </>
          ) : null}
        </div>

        <DetailSidebar item={item} />
      </div>
    </div>
  );
}
