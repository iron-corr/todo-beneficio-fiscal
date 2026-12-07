import type { Metadata } from "next";
import Link from "next/link";
import { BreakRow } from "@/components/BreakRow";
import { ALL_BREAKS, OPEN_BREAKS } from "@/data";
import { SITE } from "@/lib/config";

export const metadata: Metadata = {
  title: "Todos os benefícios de A a Z",
  description: `Índice alfabético completo dos ${ALL_BREAKS.length} benefícios fiscais brasileiros do catálogo ${SITE.name}.`,
};

export default function AllBreaksAZPage() {
  const sorted = [...ALL_BREAKS].sort((a, b) =>
    a.name.localeCompare(b.name, "pt-BR")
  );

  const groups = new Map<string, typeof sorted>();
  for (const item of sorted) {
    const letter = item.name
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .charAt(0)
      .toUpperCase();
    const key = /[A-Z]/.test(letter) ? letter : "0–9";
    const arr = groups.get(key) ?? [];
    arr.push(item);
    groups.set(key, arr);
  }

  const letters = Array.from(groups.keys());
  const endedCount = ALL_BREAKS.length - OPEN_BREAKS.length;

  return (
    <div className="w">
      <nav className="crumb">
        <Link href="/">{SITE.name}</Link>
        <span>/</span>
        <span>De A a Z</span>
      </nav>

      <header>
        <h1 className="det-h1">Todos os benefícios de A a Z.</h1>
        <p className="lede">
          <strong>{OPEN_BREAKS.length} abertos</strong> em {SITE.year} e{" "}
          <strong>{endedCount} encerrado</strong> para referência histórica. Use a barra
          abaixo para saltar direto para uma letra.
        </p>
      </header>

      <nav className="az-bar" aria-label="Salto alfabético">
        {letters.map((l) => (
          <a key={l} href={`#letra-${l}`}>
            {l}
          </a>
        ))}
      </nav>

      {letters.map((letter) => {
        const items = groups.get(letter) ?? [];
        return (
          <section key={letter} id={`letra-${letter}`}>
            <h2 className="az-letter">{letter}</h2>
            <div className="sheet plate">
              {items.map((item) => (
                <BreakRow key={item.slug} item={item} />
              ))}
            </div>
          </section>
        );
      })}
    </div>
  );
}
