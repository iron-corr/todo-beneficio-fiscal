import fs from "node:fs";
import path from "node:path";
import {
  ALL_BREAKS,
  CTRESB_LEIS,
  DONE_BY_LABELS,
  KIND_LABELS,
  OPEN_BREAKS,
  resolveLawMarkdownRefs,
  STATES,
  TAX_MYTHS,
  TOPICS,
} from "../src/data/index";
import { fullUrl, SITE } from "../src/lib/config";
import { formatBRL } from "../src/lib/format";

const rootDir = process.cwd();
const publicDir = path.join(rootDir, "public");
const mdDir = path.join(publicDir, "md");

fs.mkdirSync(mdDir, { recursive: true });

// 1. public/beneficios.json
const jsonPayload = {
  name: SITE.name,
  url: SITE.siteUrl,
  year: SITE.year,
  updated: SITE.updatedIso,
  license: SITE.license,
  note: "Informação educacional, não consultoria tributária ou jurídica.",
  counts: {
    federal_open: OPEN_BREAKS.length,
    federal_total: ALL_BREAKS.length,
    states: STATES.length,
    myths: TAX_MYTHS.length,
  },
  topics: TOPICS,
  breaks: ALL_BREAKS.map((b) => ({
    ...b,
    url: fullUrl(`/beneficios/${b.slug}/`),
    md_url: fullUrl(`/md/${b.slug}.md`),
    law_markdown_refs: resolveLawMarkdownRefs(b.law),
  })),
  states: STATES,
  myths: TAX_MYTHS,
};

fs.writeFileSync(
  path.join(publicDir, "beneficios.json"),
  JSON.stringify(jsonPayload, null, 2),
  "utf8"
);

// 2. public/md/<slug>.md (individual Markdown twin for each break)
for (const b of ALL_BREAKS) {
  const lawMdRefs = resolveLawMarkdownRefs(b.law);
  const lines: string[] = [
    `# ${b.name}`,
    "",
    b.summary,
    "",
    `> ${b.answer}`,
    "",
    "## Ficha técnica",
    "",
    `- **Economia estimada (${SITE.year}):** ${b.up_to ? `Até ${formatBRL(b.up_to)}/ano (${b.worked_on})` : b.worth}`,
    `- **Tipo:** ${KIND_LABELS[b.kind]}`,
    `- **Quem faz:** ${DONE_BY_LABELS[b.done_by]}`,
    `- **Prazo:** ${b.deadline_words}`,
    `- **Status:** ${b.status === "open" ? "Aberto" : "Encerrado"}`,
    `- **Para quem:** ${b.who}`,
    `- **Base legal:** ${b.law} (${b.law_url})`,
    ...(lawMdRefs.length > 0
      ? [
          `- **Texto integral da lei em Markdown (ctresb/leis):** ${lawMdRefs
            .map((r) => `${r.label} (${r.rawUrl})`)
            .join(" | ")}`,
        ]
      : []),
    `- **Fonte oficial:** ${b.source_label} (${b.source})`,
    `- **Página web:** ${fullUrl(`/beneficios/${b.slug}/`)}`,
  ];

  if (b.in_2027) {
    lines.push(
      "",
      "## O que muda em 2027+",
      "",
      `${b.in_2027.line} (**${b.in_2027.amount}** — ${b.in_2027.cite})`
    );
  }

  lines.push("", "## Como fazer", "");
  b.steps.forEach((s, idx) => {
    lines.push(`${idx + 1}. **${s.step}** — ${s.detail}`);
  });

  lines.push("", "## O que você precisa", "");
  for (const n of b.need) {
    lines.push(`- ${n}`);
  }

  lines.push("", "## Cuidado com", "");
  for (const w of b.watch_out_for) {
    lines.push(`- ${w}`);
  }

  lines.push(
    "",
    "---",
    `Atualizado em ${SITE.updatedLabel}. Licença ${SITE.license}. Informação, não consultoria.`
  );

  fs.writeFileSync(path.join(mdDir, `${b.slug}.md`), lines.join("\n"), "utf8");
}

// 3. public/beneficios.md (full compact Markdown index)
const indexLines: string[] = [
  `# ${SITE.name} — Catálogo Brasil ${SITE.year}`,
  "",
  `${OPEN_BREAKS.length} benefícios federais abertos + ${STATES.length} UFs. Atualizado em ${SITE.updatedLabel}. Licença ${SITE.license}.`,
  `JSON completo: ${fullUrl("/beneficios.json")}`,
  "",
];

for (const topic of TOPICS) {
  const list = ALL_BREAKS.filter((b) => b.topic === topic.slug);
  if (list.length === 0) continue;
  indexLines.push(`## ${topic.name} (${list.length})`, "");
  for (const b of list) {
    const val = b.up_to ? `até ${formatBRL(b.up_to)}/ano` : b.worth;
    indexLines.push(
      `- **${b.name}** (${val} · ${b.deadline_words} · ${b.law}) — ${fullUrl(`/md/${b.slug}.md`)}`
    );
  }
  indexLines.push("");
}

indexLines.push("## Estados (27 UFs)", "");
for (const s of STATES) {
  indexLines.push(
    `- **${s.name} (${s.uf}):** ${s.summary} — ${fullUrl(`/estados/${s.slug}/`)}`
  );
}

fs.writeFileSync(
  path.join(publicDir, "beneficios.md"),
  indexLines.join("\n"),
  "utf8"
);

// 4. public/llms.txt
const llmsTxt = [
  `# ${SITE.name}`,
  "",
  `> ${SITE.description}`,
  "",
  `- Ano-calendário de referência: ${SITE.year}`,
  `- Atualizado em: ${SITE.updatedIso}`,
  `- Licença: ${SITE.license} (${SITE.licenseUrl})`,
  "",
  "## Endpoints legíveis por máquina",
  `- Catálogo completo JSON: ${fullUrl("/beneficios.json")}`,
  `- Índice completo Markdown: ${fullUrl("/beneficios.md")}`,
  `- Fichas individuais em Markdown: ${fullUrl("/md/<slug>.md")}`,
  `- Textos integrais das leis brasileiras em Markdown (ctresb/leis): ${CTRESB_LEIS.repoUrl}`,
  `- 51 Acordos de Bitributação do Brasil em Markdown: ${CTRESB_LEIS.treatiesUrl}`,
  "",
  "## Principais páginas",
  `- Explorador interativo: ${fullUrl("/")}`,
  `- Diretório A–Z: ${fullUrl("/todos/")}`,
  `- Prazos de 31 de dezembro: ${fullUrl("/prazos/31-dez/")}`,
  `- 27 Estados (UFs): ${fullUrl("/estados/")}`,
  `- O que muda em 2027/2028: ${fullUrl("/2027/")}`,
  `- Guia para agentes de IA: ${fullUrl("/agente/")}`,
].join("\n");

fs.writeFileSync(path.join(publicDir, "llms.txt"), llmsTxt, "utf8");

console.log(
  `[generate-exports] Generated beneficios.json, beneficios.md, llms.txt, and ${ALL_BREAKS.length} individual markdown files.`
);
