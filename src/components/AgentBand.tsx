"use client";

import Link from "next/link";
import type { TaxBreak } from "@/data";
import { fullUrl, SITE } from "@/lib/config";
import { formatBRL } from "@/lib/format";
import { useSavedList } from "./SavedListContext";

interface AgentBandProps {
  items: TaxBreak[];
  filterSummary?: string;
}

export function AgentBand({ items, filterSummary }: AgentBandProps) {
  const { notify } = useSavedList();

  const mdUrl = fullUrl("/beneficios.md");
  const jsonUrl = fullUrl("/beneficios.json");

  const promptText = [
    `Use o catálogo aberto ${SITE.name} (${mdUrl} ou ${jsonUrl}) para analisar quais benefícios fiscais brasileiros de 2026 se aplicam ao meu caso.`,
    filterSummary ? `Filtros ativos: ${filterSummary}.` : null,
    `Considere estes ${items.length} benefícios candidatos: ${items
      .slice(0, 12)
      .map((i) => i.short_name)
      .join(", ")}${items.length > 12 ? ` (e mais ${items.length - 12})` : ""}.`,
    `Me faça 5 perguntas objetivas sobre minha renda (CLT, MEI, Simples, Presumido ou investimentos), dependentes, despesas médicas/PGBL e estado (UF), e devolva um plano priorizado por prazo (começando pelo que fecha em 31 de dezembro) e economia estimada em reais.`,
  ]
    .filter(Boolean)
    .join("\n\n");

  const markdownList = [
    `# ${SITE.name} — Lista filtrada (${items.length} itens)`,
    filterSummary ? `Filtros: ${filterSummary}` : "",
    "",
    ...items.map(
      (b) =>
        `- **${b.name}** (${b.up_to ? `até ${formatBRL(b.up_to)}/ano` : b.worth} · ${b.deadline_words} · ${b.law}) — ${fullUrl(`/md/${b.slug}.md`)}`
    ),
  ]
    .filter((l) => l !== "")
    .join("\n");

  const copyText = async (text: string, label: string) => {
    try {
      await navigator.clipboard.writeText(text);
      notify(label);
    } catch {
      notify("Não foi possível copiar automaticamente");
    }
  };

  const claudeUrl = `https://claude.ai/new?q=${encodeURIComponent(promptText)}`;
  const chatGptUrl = `https://chatgpt.com/?q=${encodeURIComponent(promptText)}`;

  return (
    <section className="band dark" aria-labelledby="agent-heading">
      <div className="w">
        <h2 id="agent-heading" className="big">
          Entregue para o seu agente de IA.
        </h2>
        <p className="d-lede">
          Cada benefício deste catálogo tem uma versão limpa em Markdown e JSON aberto
          (CC BY 4.0). Copie o prompt abaixo já preenchido com seus filtros para o Claude,
          ChatGPT ou seu agente pessoal fazer uma triagem sob medida.
        </p>

        <pre className="code-box">{promptText}</pre>

        <div className="dark-acts">
          <button
            type="button"
            className="btn-dark acc"
            onClick={() => copyText(promptText, "Prompt copiado para a área de transferência")}
          >
            Copiar o prompt
          </button>
          <a
            href={claudeUrl}
            target="_blank"
            rel="noreferrer"
            className="btn-dark"
          >
            Abrir no Claude ↗
          </a>
          <a
            href={chatGptUrl}
            target="_blank"
            rel="noreferrer"
            className="btn-dark"
          >
            Abrir no ChatGPT ↗
          </a>
          <button
            type="button"
            className="btn-dark"
            onClick={() =>
              copyText(markdownList, `Lista com ${items.length} itens copiada em Markdown`)
            }
          >
            Copiar esta lista em Markdown
          </button>
          <Link href="/agente" className="btn-dark">
            Ver API .json / .md →
          </Link>
        </div>
      </div>
    </section>
  );
}
