export const SITE = {
  name: "Todo Benefício Fiscal",
  shortName: "Todo Benefício Fiscal",
  tagline: "Cada benefício fiscal na lei brasileira.",
  description:
    "Catálogo aberto e interativo com deduções, isenções, regimes tributários e incentivos fiscais do Brasil (PF, PJ e UFs) para o ano-calendário 2026.",
  year: 2026,
  updatedLabel: "7 de dezembro de 2026",
  updatedIso: "2026-12-07",
  license: "CC BY 4.0",
  licenseUrl: "https://creativecommons.org/licenses/by/4.0/deed.pt-br",
  basePath: process.env.NEXT_PUBLIC_BASE_PATH || "",
  siteUrl:
    process.env.NEXT_PUBLIC_SITE_URL ||
    "https://iron-corr.github.io/todo-beneficio-fiscal",
  repoUrl:
    process.env.NEXT_PUBLIC_REPO_URL ||
    "https://github.com/iron-corr/todo-beneficio-fiscal",
} as const;

export function withBasePath(path: string): string {
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return `${SITE.basePath}${normalized}`;
}

export function fullUrl(path: string): string {
  const base = SITE.siteUrl.replace(/\/$/, "");
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return `${base}${normalized}`;
}
