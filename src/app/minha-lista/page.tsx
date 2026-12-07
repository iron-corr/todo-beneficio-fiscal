"use client";

import Link from "next/link";
import { Suspense, useEffect, useMemo } from "react";
import { useSearchParams } from "next/navigation";
import { BreakRow } from "@/components/BreakRow";
import { useSavedList } from "@/components/SavedListContext";
import { ALL_BREAKS, type DeadlineBucket, type TaxBreak } from "@/data";
import { fullUrl, SITE } from "@/lib/config";
import { formatBRL } from "@/lib/format";

const BUCKET_ORDER: Record<DeadlineBucket, number> = {
  "31-dez": 1,
  "31-jan": 2,
  mensal: 3,
  "31-mai": 4,
  "180-dias": 5,
  "qualquer-dia": 6,
};

function defaultDateForBucket(item: TaxBreak): string {
  if (item.deadline) return item.deadline.replace(/-/g, "");
  if (item.deadline_bucket === "31-dez") return "20261231";
  if (item.deadline_bucket === "31-jan") return "20270131";
  if (item.deadline_bucket === "31-mai") return "20270531";
  if (item.deadline_bucket === "mensal") return "20261230";
  return "20270430";
}

function buildIcs(items: TaxBreak[]): string {
  const nowStamp = new Date()
    .toISOString()
    .replace(/[-:]/g, "")
    .replace(/\.\d{3}Z$/, "Z");

  const events = items.map((item) => {
    const dt = defaultDateForBucket(item);
    const desc = `${item.summary}\\n\\nResumo 2026: ${item.answer}\\nBase legal: ${item.law}\\nFicha: ${fullUrl(`/beneficios/${item.slug}`)}`;
    return [
      "BEGIN:VEVENT",
      `UID:${item.slug}-${dt}@todobeneficiofiscal`,
      `DTSTAMP:${nowStamp}`,
      `DTSTART;VALUE=DATE:${dt}`,
      `SUMMARY:[Imposto] ${item.short_name} — ${item.deadline_words}`,
      `DESCRIPTION:${desc}`,
      "BEGIN:VALARM",
      "TRIGGER:-P7D",
      "ACTION:DISPLAY",
      `DESCRIPTION:Falta 1 semana para o prazo: ${item.short_name}`,
      "END:VALARM",
      "BEGIN:VALARM",
      "TRIGGER:-P1D",
      "ACTION:DISPLAY",
      `DESCRIPTION:Amanha e o prazo final: ${item.short_name}`,
      "END:VALARM",
      "END:VEVENT",
    ].join("\r\n");
  });

  return [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Todo Beneficio Fiscal//Brasil 2026//PT",
    "CALSCALE:GREGORIAN",
    ...events,
    "END:VCALENDAR",
  ].join("\r\n");
}

function MyListInner() {
  const searchParams = useSearchParams();
  const { savedSlugs, hydrated, addMany, clear, notify } = useSavedList();

  // Support importing a shared list via ?lista=slug1,slug2
  useEffect(() => {
    if (!hydrated) return;
    const shared = searchParams.get("lista");
    if (!shared) return;
    const valid = shared
      .split(",")
      .map((s) => s.trim())
      .filter((s) => ALL_BREAKS.some((b) => b.slug === s));
    if (valid.length > 0) {
      addMany(valid);
    }
  }, [hydrated, searchParams, addMany]);

  const savedItems = useMemo(() => {
    return ALL_BREAKS.filter((b) => savedSlugs.includes(b.slug)).sort(
      (a, b) =>
        BUCKET_ORDER[a.deadline_bucket] - BUCKET_ORDER[b.deadline_bucket] ||
        (b.up_to ?? -1) - (a.up_to ?? -1)
    );
  }, [savedSlugs]);

  const downloadIcs = () => {
    const ics = buildIcs(savedItems);
    const blob = new Blob([ics], { type: "text/calendar;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `todo-beneficio-fiscal-${SITE.year}.ics`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
    notify("Calendário .ics baixado com lembretes de 7 dias e 1 dia antes");
  };

  const copyForAgent = async () => {
    const text = [
      `Estes são os ${savedItems.length} benefícios fiscais brasileiros que salvei no ${SITE.name} (${SITE.year}), ordenados pelo prazo mais próximo:`,
      "",
      ...savedItems.map(
        (b) =>
          `- **${b.name}** (${b.up_to ? `até ${formatBRL(b.up_to)}/ano` : b.worth}) — Prazo: ${b.deadline_words} — Ficha: ${fullUrl(`/md/${b.slug}.md`)}`
      ),
      "",
      "Me ajude a conferir quais se aplicam ao meu caso, se há conflitos entre eles (ex.: simplificado vs. completo) e crie um cronograma de ação.",
    ].join("\n");
    try {
      await navigator.clipboard.writeText(text);
      notify("Lista copiada em formato pronto para Claude/ChatGPT");
    } catch {
      notify("Não foi possível copiar automaticamente");
    }
  };

  const copyShareLink = async () => {
    const url = `${window.location.origin}${window.location.pathname}?lista=${savedSlugs.join(",")}`;
    try {
      await navigator.clipboard.writeText(url);
      notify("Link da sua lista copiado — abra em outro aparelho ou envie ao contador");
    } catch {
      notify("Não foi possível copiar o link");
    }
  };

  return (
    <div className="w">
      <nav className="crumb">
        <Link href="/">{SITE.name}</Link>
        <span>/</span>
        <span>Minha lista</span>
      </nav>

      <header>
        <h1 className="det-h1">Minha lista.</h1>
        <p className="lede">
          Seus benefícios salvos ficam guardados apenas no seu navegador, ordenados pelo
          prazo mais próximo. Exporte um arquivo <strong>.ics</strong> para o Google
          Agenda / Apple Calendar ou envie para seu contador ou agente de IA.
        </p>
      </header>

      {!hydrated ? (
        <div className="plate" style={{ padding: 24, marginTop: 24 }}>
          Carregando sua lista local…
        </div>
      ) : savedItems.length === 0 ? (
        <div className="plate" style={{ padding: 32, marginTop: 24 }}>
          <h2 style={{ margin: "0 0 8px", fontSize: 20 }}>Sua lista está vazia</h2>
          <p style={{ margin: "0 0 18px", color: "var(--muted)", maxWidth: 520 }}>
            Clique em <strong>+ Salvar</strong> em qualquer benefício do catálogo (ou
            salve todos os prazos de 31 de dezembro de uma vez) para montar seu checklist
            fiscal de {SITE.year}.
          </p>
          <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
            <Link href="/" className="btn pri">
              Explorar todos os benefícios
            </Link>
            <Link href="/prazos/31-dez" className="btn">
              Ver prazos de 31 de dezembro →
            </Link>
          </div>
        </div>
      ) : (
        <>
          <div className="res-bar" style={{ marginTop: 24 }}>
            <div className="res-sum">
              <strong>{savedItems.length}</strong>{" "}
              {savedItems.length === 1 ? "benefício salvo" : "benefícios salvos"},
              ordenados pelo prazo mais próximo.
            </div>
            <div className="res-acts">
              <button type="button" className="btn pri sm" onClick={downloadIcs}>
                Baixar calendário (.ics)
              </button>
              <button type="button" className="btn sm" onClick={copyForAgent}>
                Copiar para minha IA
              </button>
              <button type="button" className="btn sm" onClick={copyShareLink}>
                Copiar link da lista
              </button>
              <button type="button" className="link-btn" onClick={clear}>
                Limpar tudo
              </button>
            </div>
          </div>

          <section className="sheet plate">
            <div className="head">
              <span>Na escala</span>
              <span>Benefício</span>
              <span className="r">Até, por ano</span>
            </div>
            {savedItems.map((item) => (
              <BreakRow key={item.slug} item={item} />
            ))}
          </section>
        </>
      )}
    </div>
  );
}

export default function MyListPage() {
  return (
    <Suspense
      fallback={
        <div className="w" style={{ padding: "48px 0" }}>
          Carregando sua lista…
        </div>
      }
    >
      <MyListInner />
    </Suspense>
  );
}
