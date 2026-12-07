"use client";

import { useState } from "react";
import type { TaxBreak } from "@/data";
import { fullUrl, SITE, withBasePath } from "@/lib/config";
import { formatBRL } from "@/lib/format";
import { useSavedList } from "./SavedListContext";

export function DetailSidebar({ item }: { item: TaxBreak }) {
  const { isSaved, toggle, notify } = useSavedList();
  const [reportOpen, setReportOpen] = useState(false);
  const [reportText, setReportText] = useState("");
  const [reported, setReported] = useState(false);

  const saved = isSaved(item.slug);
  const mdUrl = fullUrl(`/md/${item.slug}.md`);
  const mdHref = withBasePath(`/md/${item.slug}.md`);

  const prompt = `Leia a ficha do benefício "${item.name}" (${mdUrl}) do catálogo ${SITE.name} (${SITE.year}). Verifique se eu me enquadro nos requisitos, estime minha economia real em reais com base na minha renda/regime e monte um checklist passo a passo com o prazo (${item.deadline_words}).`;

  const markdownRules = [
    `# ${item.name}`,
    "",
    item.summary,
    "",
    `- **Resumo 2026:** ${item.answer}`,
    `- **Economia estimada:** ${item.up_to ? `até ${formatBRL(item.up_to)}/ano (${item.worked_on})` : item.worth}`,
    `- **Prazo:** ${item.deadline_words}`,
    `- **Base legal:** ${item.law} (${item.law_url})`,
    "",
    "## Como fazer",
    ...item.steps.map((s, i) => `${i + 1}. **${s.step}:** ${s.detail}`),
    "",
    "## Cuidado com",
    ...item.watch_out_for.map((w) => `- ${w}`),
  ].join("\n");

  const copy = async (text: string, msg: string) => {
    try {
      await navigator.clipboard.writeText(text);
      notify(msg);
    } catch {
      notify("Não foi possível copiar automaticamente");
    }
  };

  const handleReportSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!reportText.trim()) return;
    setReported(true);
    setReportText("");
    notify("Sugestão registrada — obrigado por revisar o catálogo!");
  };

  return (
    <aside className="side" aria-label="Ações da ficha técnica">
      <div className="side-card plate">
        <h3>Peça para o seu agente de IA</h3>
        <p>
          Envie as regras exatas deste benefício (com base legal e passos de 2026) para o
          Claude ou ChatGPT aplicar ao seu cenário.
        </p>
        <div className="side-btns">
          <button
            type="button"
            className="btn pri"
            onClick={() => copy(prompt, "Prompt do benefício copiado")}
          >
            Copiar prompt
          </button>
          <a
            href={`https://claude.ai/new?q=${encodeURIComponent(prompt)}`}
            target="_blank"
            rel="noreferrer"
            className="btn"
          >
            Abrir no Claude ↗
          </a>
          <a
            href={`https://chatgpt.com/?q=${encodeURIComponent(prompt)}`}
            target="_blank"
            rel="noreferrer"
            className="btn"
          >
            Abrir no ChatGPT ↗
          </a>
        </div>
        <div className="side-links">
          <button
            type="button"
            className="link-btn ink"
            style={{ fontSize: 13 }}
            onClick={() => copy(markdownRules, "Regras copiadas em Markdown")}
          >
            Copiar regras em Markdown
          </button>
          <a href={mdHref} target="_blank" rel="noreferrer">
            {item.slug}.md ↗
          </a>
        </div>
      </div>

      <div className="side-card plate">
        <h3>Acompanhe o prazo</h3>
        <p>
          Salve na sua lista local (sem conta) para exportar lembretes de calendário (.ics)
          7 dias e 1 dia antes do prazo.
        </p>
        <div className="side-btns">
          <button
            type="button"
            className={`btn${saved ? " pri" : ""}`}
            aria-pressed={saved}
            onClick={() => toggle(item.slug, item.short_name)}
          >
            {saved ? "✓ Salvo na minha lista" : "+ Salvar na minha lista"}
          </button>
        </div>
      </div>

      <div className="side-card plate">
        <button
          type="button"
          className="link-btn ink"
          onClick={() => setReportOpen((v) => !v)}
        >
          {reportOpen ? "Fechar formulário" : "Reportar erro ou atualização →"}
        </button>

        {reportOpen ? (
          reported ? (
            <p style={{ marginTop: 10, color: "var(--ink)" }}>
              Obrigado! Você também pode abrir uma issue diretamente no repositório do
              projeto no GitHub.
            </p>
          ) : (
            <form onSubmit={handleReportSubmit} style={{ marginTop: 12 }}>
              <textarea
                rows={3}
                className="inp"
                style={{ height: "auto", padding: "8px 10px" }}
                value={reportText}
                onChange={(e) => setReportText(e.target.value)}
                placeholder="Ex.: nova instrução normativa, ajuste de limite ou link quebrado..."
                required
              />
              <button
                type="submit"
                className="btn pri sm"
                style={{ marginTop: 8, width: "100%" }}
              >
                Enviar correção
              </button>
            </form>
          )
        ) : null}

        <p style={{ marginTop: 12, marginBottom: 0, fontSize: 12.5 }}>
          Atualizado em {SITE.updatedLabel}. Informação, não consultoria tributária ou
          jurídica.
        </p>
      </div>
    </aside>
  );
}
