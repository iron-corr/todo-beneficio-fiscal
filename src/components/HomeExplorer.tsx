"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useCallback, useEffect, useMemo, useState } from "react";
import {
  ALL_BREAKS,
  DEADLINE_BUCKETS,
  DONE_BY_SHORT,
  FAQ_ITEMS,
  getStateByUf,
  KIND_LABELS,
  OPEN_BREAKS,
  PERSONAS,
  QUANTIFIED_OPEN_BREAKS,
  STATES,
  TAX_MYTHS,
  TOPICS,
  type BreakKind,
  type DeadlineBucket,
  type DoneBy,
  type PersonaSlug,
  type TopicSlug,
} from "@/data";
import { SITE } from "@/lib/config";
import { daysUntil, formatBRL, normalizeText } from "@/lib/format";
import { AgentBand } from "./AgentBand";
import { BreakRow } from "./BreakRow";
import { LogScaleChart } from "./LogScaleChart";
import { useSavedList } from "./SavedListContext";

type SortKey = "worth" | "deadline" | "az" | "law";
type WorthBand = "any" | "50k+" | "10k-50k" | "under-10k" | "depends";

const DEADLINE_ORDER: Record<DeadlineBucket, number> = {
  "31-dez": 1,
  "31-jan": 2,
  mensal: 3,
  "31-mai": 4,
  "180-dias": 5,
  "qualquer-dia": 6,
};

export function HomeExplorer() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { notify } = useSavedList();

  const [query, setQuery] = useState(() => searchParams.get("q") || "");
  const [uf, setUf] = useState(() => (searchParams.get("uf") || "").toUpperCase());
  const [sortBy, setSortBy] = useState<SortKey>(
    () => (searchParams.get("ordem") as SortKey) || "worth"
  );
  const [topic, setTopic] = useState<TopicSlug | "all">(
    () => (searchParams.get("tema") as TopicSlug) || "all"
  );
  const [persona, setPersona] = useState<PersonaSlug | null>(
    () => (searchParams.get("quem") as PersonaSlug) || null
  );
  const [deadline, setDeadline] = useState<DeadlineBucket | "all">(
    () => (searchParams.get("prazo") as DeadlineBucket) || "all"
  );
  const [kind, setKind] = useState<BreakKind | "any">("any");
  const [doneBy, setDoneBy] = useState<DoneBy | "any">("any");
  const [worthBand, setWorthBand] = useState<WorthBand>("any");
  const [onlyNewLaw, setOnlyNewLaw] = useState(false);
  const [hideEnded, setHideEnded] = useState(true);
  const [moreOpen, setMoreOpen] = useState(false);
  const [selectedSlug, setSelectedSlug] = useState<string | null>(null);
  const [showAllMyths, setShowAllMyths] = useState(false);

  // Sync core facets to URL query string
  useEffect(() => {
    const params = new URLSearchParams();
    if (query.trim()) params.set("q", query.trim());
    if (uf) params.set("uf", uf.toLowerCase());
    if (persona) params.set("quem", persona);
    if (topic !== "all") params.set("tema", topic);
    if (deadline !== "all") params.set("prazo", deadline);
    if (sortBy !== "worth") params.set("ordem", sortBy);
    const qs = params.toString();
    const target = qs ? `/?${qs}` : "/";
    router.replace(target, { scroll: false });
  }, [query, uf, persona, topic, deadline, sortBy, router]);

  const activeState = useMemo(() => (uf ? getStateByUf(uf) : undefined), [uf]);

  const extraFilterCount = useMemo(() => {
    let n = 0;
    if (kind !== "any") n++;
    if (doneBy !== "any") n++;
    if (worthBand !== "any") n++;
    if (onlyNewLaw) n++;
    if (!hideEnded) n++;
    return n;
  }, [kind, doneBy, worthBand, onlyNewLaw, hideEnded]);

  const hasAnyFilter =
    Boolean(query.trim()) ||
    Boolean(uf) ||
    Boolean(persona) ||
    topic !== "all" ||
    deadline !== "all" ||
    extraFilterCount > 0;

  // Base filtered set (excluding topic, so topic tabs show accurate counts)
  const baseFiltered = useMemo(() => {
    const qNorm = normalizeText(query.trim());
    return ALL_BREAKS.filter((b) => {
      if (hideEnded && b.status === "ended") return false;
      if (persona && !b.for.includes(persona)) return false;
      if (deadline !== "all" && b.deadline_bucket !== deadline) return false;
      if (kind !== "any" && b.kind !== kind) return false;
      if (doneBy !== "any" && b.done_by !== doneBy) return false;
      if (onlyNewLaw && !b.new_in_2025_law) return false;

      if (worthBand !== "any") {
        if (worthBand === "depends" && b.up_to !== null) return false;
        if (worthBand === "50k+" && (b.up_to === null || b.up_to < 50_000)) return false;
        if (
          worthBand === "10k-50k" &&
          (b.up_to === null || b.up_to < 10_000 || b.up_to >= 50_000)
        ) {
          return false;
        }
        if (worthBand === "under-10k" && (b.up_to === null || b.up_to >= 10_000)) {
          return false;
        }
      }

      if (qNorm) {
        const hay = normalizeText(
          `${b.name} ${b.short_name} ${b.summary} ${b.law} ${b.who} ${b.slug}`
        );
        if (!hay.includes(qNorm)) return false;
      }

      return true;
    });
  }, [query, hideEnded, persona, deadline, kind, doneBy, onlyNewLaw, worthBand]);

  const filtered = useMemo(() => {
    const list =
      topic === "all" ? baseFiltered : baseFiltered.filter((b) => b.topic === topic);

    return [...list].sort((a, b) => {
      if (a.status !== b.status) return a.status === "open" ? -1 : 1;
      if (sortBy === "worth") {
        return (b.up_to ?? -1) - (a.up_to ?? -1) || a.name.localeCompare(b.name, "pt-BR");
      }
      if (sortBy === "deadline") {
        return (
          DEADLINE_ORDER[a.deadline_bucket] - DEADLINE_ORDER[b.deadline_bucket] ||
          (b.up_to ?? -1) - (a.up_to ?? -1)
        );
      }
      if (sortBy === "law") {
        return a.law.localeCompare(b.law, "pt-BR");
      }
      return a.name.localeCompare(b.name, "pt-BR");
    });
  }, [baseFiltered, topic, sortBy]);

  const matchingQuantified = useMemo(
    () => filtered.filter((b) => b.status === "open" && b.up_to !== null && b.up_to > 0),
    [filtered]
  );

  const topicCounts = useMemo(() => {
    const map: Record<string, number> = { all: baseFiltered.length };
    for (const t of TOPICS) {
      map[t.slug] = baseFiltered.filter((b) => b.topic === t.slug).length;
    }
    return map;
  }, [baseFiltered]);

  const deadlineCounts = useMemo(() => {
    const counts: Record<string, number> = { all: OPEN_BREAKS.length };
    for (const d of DEADLINE_BUCKETS) {
      counts[d.slug] = OPEN_BREAKS.filter((b) => b.deadline_bucket === d.slug).length;
    }
    return counts;
  }, []);

  const daysToDec31 = daysUntil("2026-12-31");

  const clearFilters = useCallback(() => {
    setQuery("");
    setUf("");
    setPersona(null);
    setTopic("all");
    setDeadline("all");
    setKind("any");
    setDoneBy("any");
    setWorthBand("any");
    setOnlyNewLaw(false);
    setHideEnded(true);
    setSortBy("worth");
    setSelectedSlug(null);
  }, []);

  const handleScaleSelect = useCallback((slug: string) => {
    setSelectedSlug(slug);
    const el = document.getElementById(`item-${slug}`);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  }, []);

  const filterSummary = useMemo(() => {
    const parts: string[] = [];
    if (persona) {
      const p = PERSONAS.find((x) => x.slug === persona);
      if (p) parts.push(`perfil: ${p.name}`);
    }
    if (activeState) parts.push(`estado: ${activeState.name} (${activeState.uf})`);
    if (topic !== "all") {
      const t = TOPICS.find((x) => x.slug === topic);
      if (t) parts.push(`tema: ${t.name}`);
    }
    if (deadline !== "all") {
      const d = DEADLINE_BUCKETS.find((x) => x.slug === deadline);
      if (d) parts.push(`prazo: ${d.label}`);
    }
    if (onlyNewLaw) parts.push("novidade 2025–2026");
    if (query.trim()) parts.push(`busca: "${query.trim()}"`);
    return parts.join("; ");
  }, [persona, activeState, topic, deadline, onlyNewLaw, query]);

  const copyListForAgent = async () => {
    const lines = [
      `Lista de benefícios fiscais brasileiros (${SITE.year}) — ${filtered.length} itens`,
      filterSummary ? `Filtros: ${filterSummary}` : "",
      "",
      ...filtered.map(
        (b) =>
          `- ${b.name} | ${b.up_to ? `até ${formatBRL(b.up_to)}/ano` : b.worth} | ${b.deadline_words} | ${b.law}`
      ),
    ]
      .filter(Boolean)
      .join("\n");
    try {
      await navigator.clipboard.writeText(lines);
      notify(`${filtered.length} benefícios copiados para sua IA`);
    } catch {
      notify("Não foi possível copiar automaticamente");
    }
  };

  const sortLabel =
    sortBy === "worth"
      ? "maior economia primeiro"
      : sortBy === "deadline"
        ? "prazo mais próximo"
        : sortBy === "law"
          ? "por legislação"
          : "de A a Z";

  const visibleMyths = showAllMyths ? TAX_MYTHS : TAX_MYTHS.slice(0, 6);

  return (
    <>
      <div className="w">
        {/* Hero */}
        <section className="hero">
          <h1>Cada benefício fiscal na lei brasileira.</h1>
          <p className="lede">
            <strong>{OPEN_BREAKS.length} benefícios federais abertos</strong> para o
            ano-calendário {SITE.year} (PF, investimentos, MEI, Simples, Lucro Real e
            Reforma Tributária), regras de todos os <strong>27 estados (UFs)</strong> e{" "}
            <strong>{deadlineCounts["31-dez"]} prazos fechando em 31 de dezembro</strong>
            {daysToDec31 !== null ? ` (em ${daysToDec31} dias)` : ""}.
          </p>

          {/* Interactive Logarithmic Scale */}
          <LogScaleChart
            matchingQuantified={matchingQuantified}
            totalQuantified={QUANTIFIED_OPEN_BREAKS.length}
            selectedSlug={selectedSlug}
            onSelect={handleScaleSelect}
          />

          {/* 7-Column Deadline Rail */}
          <div className="rail" role="group" aria-label="Filtrar por prazo fiscal">
            <button
              type="button"
              className="rail-btn"
              aria-pressed={deadline === "all"}
              onClick={() => setDeadline("all")}
            >
              <span className="rail-date">Hoje</span>
              <span className="rail-cnt">{deadlineCounts.all}</span>
              <span className="rail-desc">benefícios abertos</span>
            </button>

            {DEADLINE_BUCKETS.map((bucket) => {
              const active = deadline === bucket.slug;
              return (
                <button
                  key={bucket.slug}
                  type="button"
                  className="rail-btn"
                  aria-pressed={active}
                  onClick={() =>
                    setDeadline(active ? "all" : bucket.slug)
                  }
                >
                  <span className="rail-date">{bucket.shortLabel}</span>
                  <span className="rail-cnt">{deadlineCounts[bucket.slug] ?? 0}</span>
                  <span className="rail-desc">
                    {bucket.slug === "31-dez" && daysToDec31 !== null ? (
                      <>
                        fecham{" "}
                        <span className="rail-urgent">em {daysToDec31} dias</span>
                      </>
                    ) : (
                      bucket.description
                    )}
                  </span>
                </button>
              );
            })}
          </div>
        </section>
      </div>

      {/* Sticky Filter Toolbar */}
      <div className="fx-wrap">
        <div className="w">
          <div className="fx">
            <input
              type="search"
              className="inp"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Buscar: PGBL, Fator R, R$ 5 mil, LCI, 180 dias, Lei do Bem, MEI..."
              aria-label="Buscar benefício fiscal"
            />

            <select
              className="sel"
              value={uf}
              onChange={(e) => setUf(e.target.value)}
              aria-label="Selecionar estado (UF)"
            >
              <option value="">Apenas Federal (Brasil)</option>
              {STATES.map((s) => (
                <option key={s.uf} value={s.uf}>
                  {s.name} ({s.uf})
                </option>
              ))}
            </select>

            <select
              className="sel"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortKey)}
              aria-label="Ordenar lista"
            >
              <option value="worth">Maior economia primeiro</option>
              <option value="deadline">Prazo mais próximo</option>
              <option value="az">Ordem alfabética (A–Z)</option>
              <option value="law">Por legislação</option>
            </select>

            <button
              type="button"
              className="btn"
              aria-expanded={moreOpen}
              onClick={() => setMoreOpen((v) => !v)}
            >
              <span>Mais filtros</span>
              {extraFilterCount > 0 ? (
                <span className="badge-acc">({extraFilterCount})</span>
              ) : null}
            </button>
          </div>

          {/* 5-Column Expandable Filter Panel */}
          {moreOpen ? (
            <div className="panel plate" role="region" aria-label="Filtros avançados">
              <div className="panel-col">
                <h3>Tipo</h3>
                <div className="panel-opts">
                  <button
                    type="button"
                    className="popt"
                    aria-pressed={kind === "any"}
                    onClick={() => setKind("any")}
                  >
                    <span>Qualquer</span>
                    <span className="dot" />
                  </button>
                  {(Object.keys(KIND_LABELS) as BreakKind[]).map((k) => (
                    <button
                      key={k}
                      type="button"
                      className="popt"
                      aria-pressed={kind === k}
                      onClick={() => setKind(kind === k ? "any" : k)}
                    >
                      <span>{KIND_LABELS[k]}</span>
                      <span className="dot" />
                    </button>
                  ))}
                </div>
              </div>

              <div className="panel-col">
                <h3>Quem faz</h3>
                <div className="panel-opts">
                  <button
                    type="button"
                    className="popt"
                    aria-pressed={doneBy === "any"}
                    onClick={() => setDoneBy("any")}
                  >
                    <span>Qualquer</span>
                    <span className="dot" />
                  </button>
                  {(Object.keys(DONE_BY_SHORT) as DoneBy[]).map((d) => (
                    <button
                      key={d}
                      type="button"
                      className="popt"
                      aria-pressed={doneBy === d}
                      onClick={() => setDoneBy(doneBy === d ? "any" : d)}
                    >
                      <span>{DONE_BY_SHORT[d]}</span>
                      <span className="dot" />
                    </button>
                  ))}
                </div>
              </div>

              <div className="panel-col">
                <h3>Prazo</h3>
                <div className="panel-opts">
                  <button
                    type="button"
                    className="popt"
                    aria-pressed={deadline === "all"}
                    onClick={() => setDeadline("all")}
                  >
                    <span>Qualquer</span>
                    <span className="dot" />
                  </button>
                  {DEADLINE_BUCKETS.map((b) => (
                    <button
                      key={b.slug}
                      type="button"
                      className="popt"
                      aria-pressed={deadline === b.slug}
                      onClick={() =>
                        setDeadline(deadline === b.slug ? "all" : b.slug)
                      }
                    >
                      <span>{b.label}</span>
                      <span className="dot" />
                    </button>
                  ))}
                </div>
              </div>

              <div className="panel-col">
                <h3>Economia até</h3>
                <div className="panel-opts">
                  {(
                    [
                      ["any", "Qualquer valor"],
                      ["50k+", "R$ 50.000+"],
                      ["10k-50k", "R$ 10.000 a R$ 50.000"],
                      ["under-10k", "Até R$ 10.000"],
                      ["depends", "Depende / % fixa"],
                    ] as const
                  ).map(([val, lbl]) => (
                    <button
                      key={val}
                      type="button"
                      className="popt"
                      aria-pressed={worthBand === val}
                      onClick={() => setWorthBand(val)}
                    >
                      <span>{lbl}</span>
                      <span className="dot" />
                    </button>
                  ))}
                </div>
              </div>

              <div className="panel-col">
                <h3>Mostrar</h3>
                <div className="panel-opts">
                  <button
                    type="button"
                    className="popt"
                    aria-pressed={onlyNewLaw}
                    onClick={() => setOnlyNewLaw((v) => !v)}
                  >
                    <span>Novidades 2025–2026</span>
                    <span className="dot" />
                  </button>
                  <button
                    type="button"
                    className="popt"
                    aria-pressed={hideEnded}
                    onClick={() => setHideEnded((v) => !v)}
                  >
                    <span>Ocultar encerrados</span>
                    <span className="dot" />
                  </button>
                </div>
              </div>
            </div>
          ) : null}
        </div>
      </div>

      <div className="w">
        {/* Persona Filter Grid ("Quem é você") */}
        <section className="who-sec" aria-label="Filtrar por perfil">
          <p className="sec-lbl">Quem é você</p>
          <div className="who">
            {PERSONAS.map((p) => {
              const active = persona === p.slug;
              return (
                <button
                  key={p.slug}
                  type="button"
                  className="key"
                  aria-pressed={active}
                  onClick={() => setPersona(active ? null : p.slug)}
                >
                  <i aria-hidden="true" />
                  <span>{p.name}</span>
                </button>
              );
            })}
          </div>
        </section>

        {/* Topic Tabs */}
        <div className="topics" role="tablist" aria-label="Temas tributários">
          <button
            type="button"
            role="tab"
            className="tab"
            aria-selected={topic === "all"}
            onClick={() => setTopic("all")}
          >
            Todos <span className="tc">({topicCounts.all})</span>
          </button>
          {TOPICS.map((t) => (
            <button
              key={t.slug}
              type="button"
              role="tab"
              className="tab"
              aria-selected={topic === t.slug}
              onClick={() => setTopic(t.slug)}
            >
              {t.name} <span className="tc">({topicCounts[t.slug] ?? 0})</span>
            </button>
          ))}
        </div>

        {/* Selected State (UF) Section */}
        {activeState ? (
          <section className="state-block" style={{ marginTop: 22 }}>
            <div className="sheet plate">
              <div className="state-banner">
                <div>
                  <h2>
                    {activeState.name} ({activeState.uf}) — {activeState.items.length}{" "}
                    regras estaduais
                  </h2>
                  <p>{activeState.summary}</p>
                </div>
                <Link
                  href={`/estados/${activeState.slug}`}
                  className="btn sm"
                >
                  Ver página de {activeState.uf} →
                </Link>
              </div>
              {activeState.items.map((stItem) => (
                <article key={stItem.id} className="ir">
                  <div className="g-wrap">
                    <div className="g d">
                      <span className="g-dot" style={{ left: "50%" }} />
                    </div>
                  </div>
                  <div>
                    <a
                      href={stItem.source}
                      target="_blank"
                      rel="noreferrer"
                      className="nm"
                    >
                      {stItem.name} ↗
                    </a>
                    <p className="ds">{stItem.summary}</p>
                    <div className="tags">
                      <span className="hot">{activeState.uf}</span>
                      <span>{stItem.kind}</span>
                      <span>{stItem.deadline_words}</span>
                      <span>{stItem.law}</span>
                    </div>
                  </div>
                  <div className="val-col">
                    <span className="val-lbl">Benefício estadual</span>
                    <span className="val-num qual">{stItem.worth}</span>
                  </div>
                </article>
              ))}
            </div>
          </section>
        ) : null}

        {/* Results Summary Bar */}
        <div className="res-bar">
          <div className="res-sum">
            <strong>{filtered.length}</strong> de {OPEN_BREAKS.length} benefícios federais
            {hideEnded ? "" : ` (${ALL_BREAKS.length} com encerrados)`}, {sortLabel}.
            {activeState ? ` Notas de ${activeState.name} destacadas abaixo.` : ""}
          </div>
          <div className="res-acts">
            {hasAnyFilter ? (
              <button type="button" className="link-btn" onClick={clearFilters}>
                Limpar filtros
              </button>
            ) : null}
            <button
              type="button"
              className="btn sm"
              onClick={copyListForAgent}
            >
              Copiar lista para minha IA
            </button>
          </div>
        </div>

        {/* Federal Results Datasheet */}
        <section className="sheet plate" aria-label="Lista de benefícios fiscais">
          <div className="head">
            <span>Na escala</span>
            <span>Benefício</span>
            <span className="r">Até, por ano</span>
          </div>

          {filtered.length === 0 ? (
            <div style={{ padding: "32px 20px", textAlign: "center" }}>
              <p style={{ margin: "0 0 12px", color: "var(--muted)" }}>
                Nenhum benefício encontrado para essa combinação de filtros.
              </p>
              <button type="button" className="btn pri sm" onClick={clearFilters}>
                Limpar todos os filtros
              </button>
            </div>
          ) : (
            filtered.map((item) => (
              <BreakRow
                key={item.slug}
                item={item}
                stateNote={activeState?.federalNotes[item.slug]}
                highlighted={selectedSlug === item.slug}
              />
            ))
          )}
        </section>

        {/* Tax Myths Band */}
        <section className="sec" aria-labelledby="myths-heading">
          <h2 id="myths-heading" className="sec-h2">
            <span>Vendidos como isenção, mas não funcionam</span>
            <small>{TAX_MYTHS.length} mitos comuns no Brasil</small>
          </h2>

          <div className="myths-grid">
            {visibleMyths.map((m) => (
              <article key={m.id} className="myth plate">
                <span className="myth-x" aria-hidden="true">
                  ×
                </span>
                <div>
                  <h3>{m.claim}</h3>
                  <p>{m.reality}</p>
                  <a href={m.sourceUrl} target="_blank" rel="noreferrer">
                    Fonte: {m.sourceLabel} ↗
                  </a>
                </div>
              </article>
            ))}
          </div>

          {TAX_MYTHS.length > 6 ? (
            <div style={{ marginTop: 14 }}>
              <button
                type="button"
                className="btn sm"
                onClick={() => setShowAllMyths((v) => !v)}
              >
                {showAllMyths
                  ? "Mostrar menos"
                  : `Mostrar todos os ${TAX_MYTHS.length} mitos`}
              </button>
            </div>
          ) : null}
        </section>
      </div>

      {/* Full-bleed Inverted Dark Agent Band */}
      <AgentBand items={filtered} filterSummary={filterSummary || undefined} />

      {/* FAQ Section */}
      <div className="w">
        <section className="sec" aria-labelledby="faq-heading">
          <h2 id="faq-heading" className="sec-h2">
            <span>Perguntas frequentes</span>
            <small>
              <Link href="/metodologia" style={{ textDecoration: "underline" }}>
                Ver metodologia completa →
              </Link>
            </small>
          </h2>
          <div className="faq">
            {FAQ_ITEMS.map((item) => (
              <details key={item.q}>
                <summary>{item.q}</summary>
                <div className="faq-body">{item.a}</div>
              </details>
            ))}
          </div>
        </section>
      </div>
    </>
  );
}
