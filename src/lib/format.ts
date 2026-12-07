export function formatBRL(value: number): string {
  return new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
    maximumFractionDigits: 0,
  }).format(value);
}

export function formatBRLCompact(value: number): string {
  if (value >= 1_000_000) {
    const m = value / 1_000_000;
    return `R$ ${Number.isInteger(m) ? m : m.toFixed(1).replace(".", ",")}M`;
  }
  if (value >= 1_000) {
    const k = value / 1_000;
    return `R$ ${Number.isInteger(k) ? k : k.toFixed(1).replace(".", ",")} mil`;
  }
  return formatBRL(value);
}

// Log scale mapping from R$ 500 to R$ 1.000.000 (0% to 100%)
export const SCALE_MIN = 500;
export const SCALE_MAX = 1_000_000;

export function logScalePercent(value: number | null): number {
  if (!value || value <= 0) return 0;
  const clamped = Math.max(SCALE_MIN, Math.min(SCALE_MAX, value));
  const minLog = Math.log10(SCALE_MIN);
  const maxLog = Math.log10(SCALE_MAX);
  return ((Math.log10(clamped) - minLog) / (maxLog - minLog)) * 100;
}

export const SCALE_TICKS = [
  { value: 500, label: "R$ 500" },
  { value: 1_500, label: "R$ 1,5 mil" },
  { value: 5_000, label: "R$ 5 mil" },
  { value: 15_000, label: "R$ 15 mil" },
  { value: 50_000, label: "R$ 50 mil" },
  { value: 150_000, label: "R$ 150 mil" },
  { value: 500_000, label: "R$ 500 mil" },
  { value: 1_000_000, label: "R$ 1M+" },
] as const;

export function daysUntil(isoDate: string | null, referenceIso = "2026-12-07"): number | null {
  if (!isoDate) return null;
  const target = new Date(`${isoDate}T23:59:59-03:00`).getTime();
  const ref = new Date(`${referenceIso}T12:00:00-03:00`).getTime();
  if (Number.isNaN(target) || Number.isNaN(ref)) return null;
  return Math.max(0, Math.ceil((target - ref) / (1000 * 60 * 60 * 24)));
}

export function normalizeText(str: string): string {
  return str
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();
}
