"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { SITE } from "@/lib/config";
import { useSavedList } from "./SavedListContext";

export function BrandMark() {
  return (
    <svg
      width="26"
      height="26"
      viewBox="0 0 26 26"
      fill="none"
      aria-hidden="true"
    >
      <rect width="26" height="26" rx="5" fill="#000000" />
      <rect x="4" y="15" width="2" height="6" rx="0.5" fill="#FFFFFF" opacity="0.55" />
      <rect x="8" y="12" width="2" height="9" rx="0.5" fill="#FFFFFF" opacity="0.75" />
      <rect x="12" y="14" width="2" height="7" rx="0.5" fill="#FFFFFF" opacity="0.75" />
      <rect x="16" y="5" width="2.5" height="16" rx="0.75" fill="#FF4A00" />
      <rect x="20.5" y="13" width="2" height="8" rx="0.5" fill="#FFFFFF" opacity="0.65" />
    </svg>
  );
}

export function SiteHeader() {
  const pathname = usePathname() || "/";
  const { savedSlugs, hydrated } = useSavedList();

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/" || pathname === "";
    return pathname.startsWith(href);
  };

  return (
    <header className="bar">
      <div className="w bar-in">
        <Link href="/" className="brand">
          <BrandMark />
          <span>{SITE.name}</span>
        </Link>

        <nav className="nav" aria-label="Navegação principal">
          <Link href="/" className={isActive("/") ? "act" : undefined}>
            Todos os benefícios
          </Link>
          <Link href="/todos" className={isActive("/todos") ? "act" : undefined}>
            De A a Z
          </Link>
          <Link
            href="/prazos/31-dez"
            className={isActive("/prazos/31-dez") ? "act" : undefined}
          >
            31 de dezembro
          </Link>
          <Link href="/estados" className={isActive("/estados") ? "act" : undefined}>
            Estados (UF)
          </Link>
          <Link href="/2027" className={isActive("/2027") ? "act" : undefined}>
            Em 2027
          </Link>
          <Link href="/agente" className={isActive("/agente") ? "act" : undefined}>
            Para sua IA
          </Link>
          {hydrated && savedSlugs.length > 0 ? (
            <Link href="/minha-lista" className="mylist-link">
              <span>Minha lista</span>
              <span className="cnt">{savedSlugs.length}</span>
            </Link>
          ) : null}
        </nav>
      </div>
    </header>
  );
}
