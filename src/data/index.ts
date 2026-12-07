import { BREAKS_EXTRA } from "./breaks-extra";
import { BREAKS_INVEST_IMOVEIS } from "./breaks-invest-imoveis";
import { BREAKS_LEIS_2026 } from "./breaks-leis-2026";
import { BREAKS_LOOPHOLES_INVEST } from "./breaks-loopholes-invest";
import { BREAKS_LOOPHOLES_PF } from "./breaks-loopholes-pf";
import { BREAKS_LOOPHOLES_PJ } from "./breaks-loopholes-pj";
import { BREAKS_PF } from "./breaks-pf";
import { BREAKS_PJ_AGRO } from "./breaks-pj-agro";
import { CTRESB_LEIS, resolveLawMarkdownRefs } from "./leis-links";
import { STATES, getStateByUf } from "./states";
import {
  DEADLINE_BUCKETS,
  DONE_BY_LABELS,
  DONE_BY_SHORT,
  FAQ_ITEMS,
  KIND_LABELS,
  PERSONAS,
  TAX_MYTHS,
  TOPICS,
} from "./taxonomy";
import type { DeadlineBucket, PersonaSlug, TaxBreak, TopicSlug } from "./types";

export const ALL_BREAKS: TaxBreak[] = [
  ...BREAKS_PF,
  ...BREAKS_INVEST_IMOVEIS,
  ...BREAKS_PJ_AGRO,
  ...BREAKS_EXTRA,
  ...BREAKS_LOOPHOLES_PF,
  ...BREAKS_LOOPHOLES_INVEST,
  ...BREAKS_LOOPHOLES_PJ,
  ...BREAKS_LEIS_2026,
];

export const OPEN_BREAKS: TaxBreak[] = ALL_BREAKS.filter(
  (b) => b.status === "open"
);

export const QUANTIFIED_OPEN_BREAKS: TaxBreak[] = OPEN_BREAKS.filter(
  (b) => b.up_to !== null && b.up_to > 0
).sort((a, b) => (b.up_to ?? 0) - (a.up_to ?? 0));

export function getBreakBySlug(slug: string): TaxBreak | undefined {
  return ALL_BREAKS.find((b) => b.slug === slug);
}

export function getBreakRank(slug: string): { rank: number; total: number } | null {
  const idx = QUANTIFIED_OPEN_BREAKS.findIndex((b) => b.slug === slug);
  if (idx === -1) return null;
  return { rank: idx + 1, total: QUANTIFIED_OPEN_BREAKS.length };
}

export function getBreaksByTopic(topic: TopicSlug): TaxBreak[] {
  return OPEN_BREAKS.filter((b) => b.topic === topic);
}

export function getBreaksByPersona(persona: PersonaSlug): TaxBreak[] {
  return OPEN_BREAKS.filter((b) => b.for.includes(persona));
}

export function getBreaksByDeadline(bucket: DeadlineBucket): TaxBreak[] {
  return OPEN_BREAKS.filter((b) => b.deadline_bucket === bucket);
}

export function getNextYearBreaks(): TaxBreak[] {
  return ALL_BREAKS.filter((b) => Boolean(b.in_2027));
}

export function getTopicMeta(slug: TopicSlug) {
  return TOPICS.find((t) => t.slug === slug);
}

export function getPersonaMeta(slug: PersonaSlug) {
  return PERSONAS.find((p) => p.slug === slug);
}

export function getDeadlineMeta(slug: DeadlineBucket) {
  return DEADLINE_BUCKETS.find((d) => d.slug === slug);
}

export {
  CTRESB_LEIS,
  DEADLINE_BUCKETS,
  DONE_BY_LABELS,
  DONE_BY_SHORT,
  FAQ_ITEMS,
  KIND_LABELS,
  PERSONAS,
  STATES,
  TAX_MYTHS,
  TOPICS,
  getStateByUf,
  resolveLawMarkdownRefs,
};
export * from "./types";
