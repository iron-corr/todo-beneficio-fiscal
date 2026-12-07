export type TopicSlug =
  | "clt-e-trabalho"
  | "autonomos-e-mei"
  | "investimentos"
  | "previdencia"
  | "saude-e-pcd"
  | "familia-e-educacao"
  | "imoveis"
  | "empresas-e-lucro"
  | "doacoes-e-incentivos"
  | "agro-e-exterior"
  | "heranca-e-sucessao"
  | "reforma-e-consumo";

export type PersonaSlug =
  | "clt"
  | "autonomo"
  | "mei"
  | "pj-simples"
  | "socio-empresa"
  | "investidor"
  | "alta-renda"
  | "imovel"
  | "familia"
  | "saude-pcd"
  | "aposentado"
  | "doador"
  | "produtor-rural"
  | "exterior"
  | "estudante"
  | "baixa-renda";

export type BreakKind =
  | "deducao"
  | "isencao"
  | "credito"
  | "aliquota-reduzida"
  | "diferimento"
  | "regime"
  | "destinacao"
  | "compensacao"
  | "estrutura";

export type DoneBy = "voce" | "empregador" | "contador" | "advogado";

export type DeadlineBucket =
  | "31-dez"
  | "31-jan"
  | "mensal"
  | "31-mai"
  | "180-dias"
  | "qualquer-dia";

export interface BreakStep {
  step: string;
  detail: string;
}

export interface NextYearChange {
  line: string;
  amount: string;
  cite: string;
  source: string;
}

export interface ProviderOption {
  name: string;
  type: string;
  cost: string;
  tags: string[];
  note: string;
  url: string;
}

export interface TaxBreak {
  slug: string;
  name: string;
  short_name: string;
  summary: string;
  answer: string;
  topic: TopicSlug;
  kind: BreakKind;
  done_by: DoneBy;
  up_to: number | null;
  worked_on: string;
  rate: number | null;
  worth: string;
  deadline: string | null;
  deadline_words: string;
  deadline_bucket: DeadlineBucket;
  status: "open" | "ended";
  for: PersonaSlug[];
  who: string;
  law: string;
  law_url: string;
  source: string;
  source_label: string;
  new_in_2025_law?: boolean;
  in_2027?: NextYearChange;
  steps: BreakStep[];
  need: string[];
  watch_out_for: string[];
  related: string[];
  providers?: ProviderOption[];
}

export interface StateBreakItem {
  id: string;
  name: string;
  summary: string;
  kind: string;
  worth: string;
  deadline_words: string;
  law: string;
  source: string;
}

export interface StateInfo {
  uf: string;
  slug: string;
  name: string;
  region: "Norte" | "Nordeste" | "Centro-Oeste" | "Sudeste" | "Sul";
  itcmdRange: string;
  ipvaStandard: string;
  notaFiscalProgram: string | null;
  summary: string;
  sefazUrl: string;
  items: StateBreakItem[];
  federalNotes: Record<string, string>;
}

export interface TaxMyth {
  id: string;
  claim: string;
  reality: string;
  sourceLabel: string;
  sourceUrl: string;
}

export interface FaqItem {
  q: string;
  a: string;
}
