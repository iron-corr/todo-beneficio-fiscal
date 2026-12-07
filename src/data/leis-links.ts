const REPO_BLOB = "https://github.com/ctresb/leis/blob/main";
const REPO_RAW = "https://raw.githubusercontent.com/ctresb/leis/main";

export interface LawMarkdownRef {
  label: string;
  repoPath: string;
  blobUrl: string;
  rawUrl: string;
}

// 100% verified paths in https://github.com/ctresb/leis
const LAW_PATH_RULES: Array<{ pattern: RegExp; label: string; path: string }> = [
  { pattern: /15\.?504\/2026/i, label: "Lei nº 15.504/2026 (REDATA)", path: "federal/leis-ordinarias/2026/lei-15504-2026-09-15.md" },
  { pattern: /15\.?270\/2025/i, label: "Lei nº 15.270/2025 (IRPF 5k / IRPFM)", path: "federal/leis-ordinarias/2025/lei-15270-2025-11-26.md" },
  { pattern: /LC\s*(?:nº\s*)?237\/2026/i, label: "LC nº 237/2026", path: "federal/leis-complementares/2026/lcp-237-2026-09-15.md" },
  { pattern: /LC\s*(?:nº\s*)?236\/2026/i, label: "LC nº 236/2026 (CTN)", path: "federal/leis-complementares/2026/lcp-236-2026-09-04.md" },
  { pattern: /LC\s*(?:nº\s*)?228\/2026/i, label: "LC nº 228/2026 (REIQ)", path: "federal/leis-complementares/2026/lcp-228-2026-03-19.md" },
  { pattern: /LC\s*(?:nº\s*)?227\/2026/i, label: "LC nº 227/2026 (CGIBS / ITCMD)", path: "federal/leis-complementares/2026/lcp-227-2026-01-13.md" },
  { pattern: /LC\s*(?:nº\s*)?225\/2026/i, label: "LC nº 225/2026 (Código de Defesa do Contribuinte)", path: "federal/leis-complementares/2026/lcp-225-2026-01-08.md" },
  { pattern: /LC\s*(?:nº\s*)?224\/2025/i, label: "LC nº 224/2025 (Incentivos / JCP / Presumido)", path: "federal/leis-complementares/2025/lcp-224-2025-12-26.md" },
  { pattern: /LC\s*(?:nº\s*)?222\/2025/i, label: "LC nº 222/2025 (Incentivos ao Esporte)", path: "federal/leis-complementares/2025/lcp-222-2025-11-26.md" },
  { pattern: /LC\s*(?:nº\s*)?216\/2025/i, label: "LC nº 216/2025 (Acredita Exportação)", path: "federal/leis-complementares/2025/lcp-216-2025-07-28.md" },
  { pattern: /LC\s*(?:nº\s*)?214\/2025/i, label: "LC nº 214/2025 (Reforma Tributária)", path: "federal/leis-complementares/2025/lcp-214-2025-01-16.md" },
  { pattern: /14\.?973\/2024/i, label: "Lei nº 14.973/2024", path: "federal/leis-ordinarias/2024/lei-14973-2024-09-16.md" },
  { pattern: /14\.?937\/2024/i, label: "Lei nº 14.937/2024 (LCD)", path: "federal/leis-ordinarias/2024/lei-14937-2024-07-26.md" },
  { pattern: /14\.?902\/2024/i, label: "Lei nº 14.902/2024 (MOVER)", path: "federal/leis-ordinarias/2024/lei-14902-2024-06-27.md" },
  { pattern: /14\.?871\/2024/i, label: "Lei nº 14.871/2024 (Depreciação Acelerada)", path: "federal/leis-ordinarias/2024/lei-14871-2024-05-28.md" },
  { pattern: /14\.?789\/2023/i, label: "Lei nº 14.789/2023 (Subvenções)", path: "federal/leis-ordinarias/2023/lei-14789-2023-12-29.md" },
  { pattern: /14\.?754\/2023/i, label: "Lei nº 14.754/2023 (Exterior / Fundos)", path: "federal/leis-ordinarias/2023/lei-14754-2023-12-12.md" },
  { pattern: /14\.?260\/2021/i, label: "Lei nº 14.260/2021 (Reciclagem)", path: "federal/leis-ordinarias/2021/lei-14260-2021-12-08.md" },
  { pattern: /13\.?988\/2020/i, label: "Lei nº 13.988/2020 (Transação PGFN)", path: "federal/leis-ordinarias/2020/lei-13988-2020-04-14.md" },
  { pattern: /13\.?352\/2016/i, label: "Lei nº 13.352/2016 (Salão-Parceiro)", path: "federal/leis-ordinarias/2016/lei-13352-2016-10-27.md" },
  { pattern: /LC\s*(?:nº\s*)?155\/2016/i, label: "LC nº 155/2016 (Investidor-Anjo)", path: "federal/leis-complementares/2016/lcp-155-2016-10-27.md" },
  { pattern: /13\.?043\/2014/i, label: "Lei nº 13.043/2014 (ETF Renda Fixa)", path: "federal/leis-ordinarias/2014/lei-13043-2014-11-13.md" },
  { pattern: /12\.?715\/2012/i, label: "Lei nº 12.715/2012 (PRONON/PRONAS)", path: "federal/leis-ordinarias/2012/lei-12715-2012-09-17.md" },
  { pattern: /12\.?546\/2011/i, label: "Lei nº 12.546/2011 (CPRB)", path: "federal/leis-ordinarias/2011/lei-12546-2011-12-14.md" },
  { pattern: /12\.?431\/2011/i, label: "Lei nº 12.431/2011 (Debêntures Incentivadas)", path: "federal/leis-ordinarias/2011/lei-12431-2011-06-24.md" },
  { pattern: /11\.?770\/2008/i, label: "Lei nº 11.770/2008 (Empresa Cidadã)", path: "federal/leis-ordinarias/2008/lei-11770-2008-09-09.md" },
  { pattern: /11\.?488\/2007/i, label: "Lei nº 11.488/2007 (REIDI)", path: "federal/leis-ordinarias/2007/lei-11488-2007-06-15.md" },
  { pattern: /11\.?478\/2007/i, label: "Lei nº 11.478/2007 (FIP-IE)", path: "federal/leis-ordinarias/2007/lei-11478-2007-05-29.md" },
  { pattern: /LC\s*(?:nº\s*)?123\/2006/i, label: "LC nº 123/2006 (Simples Nacional)", path: "federal/leis-complementares/2006/lcp-123-2006-12-14.md" },
  { pattern: /11\.?196\/2005/i, label: "Lei nº 11.196/2005 (Lei do Bem / 180 dias)", path: "federal/leis-ordinarias/2005/lei-11196-2005-11-21.md" },
  { pattern: /11\.?053\/2004/i, label: "Lei nº 11.053/2004 (Previdência)", path: "federal/leis-ordinarias/2004/lei-11053-2004-12-29.md" },
  { pattern: /11\.?033\/2004/i, label: "Lei nº 11.033/2004 (Ações 20k / LCI / FIIs)", path: "federal/leis-ordinarias/2004/lei-11033-2004-12-21.md" },
  { pattern: /10\.?931\/2004/i, label: "Lei nº 10.931/2004 (RET Incorporação)", path: "federal/leis-ordinarias/2004/lei-10931-2004-08-02.md" },
  { pattern: /10\.?833\/2003/i, label: "Lei nº 10.833/2003 (COFINS Não Cumulativa)", path: "federal/leis-ordinarias/2003/lei-10833-2003-12-29.md" },
  { pattern: /LC\s*(?:nº\s*)?116\/2003/i, label: "LC nº 116/2003 (ISS)", path: "federal/leis-complementares/2003/lcp-116-2003-07-31.md" },
  { pattern: /10\.?101\/2000/i, label: "Lei nº 10.101/2000 (PLR)", path: "federal/leis-ordinarias/2000/lei-10101-2000-12-19.md" },
  { pattern: /9\.?250\/1995/i, label: "Lei nº 9.250/1995 (IRPF)", path: "federal/leis-ordinarias/1995/lei-9250-1995-12-26.md" },
  { pattern: /9\.?249\/1995/i, label: "Lei nº 9.249/1995 (IRPJ / JCP / Lucros)", path: "federal/leis-ordinarias/1995/lei-9249-1995-12-26.md" },
  { pattern: /8\.?989\/1995/i, label: "Lei nº 8.989/1995 (IPI PcD / Táxi)", path: "federal/leis-ordinarias/1995/lei-8989-1995-02-24.md" },
  { pattern: /8\.?313\/1991/i, label: "Lei nº 8.313/1991 (Lei Rouanet)", path: "federal/leis-ordinarias/1991/lei-8313-1991-12-23.md" },
  { pattern: /8\.?134\/1990/i, label: "Lei nº 8.134/1990 (Livro-Caixa)", path: "federal/leis-ordinarias/1990/lei-8134-1990-12-27.md" },
  { pattern: /8\.?069\/1990/i, label: "Lei nº 8.069/1990 (ECA / FIA)", path: "federal/leis-ordinarias/1990/lei-8069-1990-07-13.md" },
  { pattern: /8\.?023\/1990/i, label: "Lei nº 8.023/1990 (Atividade Rural)", path: "federal/leis-ordinarias/1990/lei-8023-1990-04-12.md" },
  { pattern: /7\.?713\/1988/i, label: "Lei nº 7.713/1988 (Isenções IRPF / RRA)", path: "federal/leis-ordinarias/1988/lei-7713-1988-12-22.md" },
  { pattern: /6\.?321\/1976/i, label: "Lei nº 6.321/1976 (PAT)", path: "federal/leis-ordinarias/1976/lei-6321-1976-04-14.md" },
  { pattern: /406\/1968/i, label: "Decreto-Lei nº 406/1968 (ISS Fixo)", path: "federal/decretos-lei/1968/del-406-1968-12-31.md" },
  { pattern: /\bCF\s+art\./i, label: "Constituição Federal de 1988", path: "constituicao.md" },
];

export function resolveLawMarkdownRefs(lawCitation: string): LawMarkdownRef[] {
  const seen = new Set<string>();
  const matches: LawMarkdownRef[] = [];

  for (const rule of LAW_PATH_RULES) {
    if (rule.pattern.test(lawCitation) && !seen.has(rule.path)) {
      seen.add(rule.path);
      matches.push({
        label: rule.label,
        repoPath: rule.path,
        blobUrl: `${REPO_BLOB}/${rule.path}`,
        rawUrl: `${REPO_RAW}/${rule.path}`,
      });
    }
  }

  return matches;
}

export const CTRESB_LEIS = {
  repoUrl: "https://github.com/ctresb/leis",
  treatiesUrl: "https://github.com/ctresb/leis/tree/main/tratados/bitributacao",
  rfbUrl: "https://github.com/ctresb/leis/tree/main/reguladores/rfb",
  stfUrl: "https://github.com/ctresb/leis/tree/main/jurisprudencia/stf",
  stjUrl: "https://github.com/ctresb/leis/tree/main/jurisprudencia/stj",
} as const;
