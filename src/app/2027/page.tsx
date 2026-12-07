import type { Metadata } from "next";
import Link from "next/link";
import { getNextYearBreaks } from "@/data";
import { SITE } from "@/lib/config";

export const metadata: Metadata = {
  title: "O que muda em 2027 e 2028",
  description:
    "Mudanças já aprovadas em lei para 2027 e 2028: novo teto do MEI (LC 238/2026), primeira apuração do IRPFM (Lei 15.270/2025), entrada plena da CBS (LC 214/2025) e reoneração da folha.",
};

export default function Changes2027Page() {
  const items = getNextYearBreaks();

  return (
    <div className="w">
      <nav className="crumb">
        <Link href="/">{SITE.name}</Link>
        <span>/</span>
        <span>Em 2027</span>
      </nav>

      <header>
        <h1 className="det-h1">O que muda em 2027 e 2028.</h1>
        <p className="lede">
          Regras já sancionadas em lei que entram em vigor ou mudam de patamar a partir de
          1º de janeiro de 2027 — lado a lado com o cenário de <strong>{SITE.year}</strong>.
        </p>
      </header>

      <section className="sheet plate" style={{ marginTop: 28 }}>
        <div className="head" style={{ gridTemplateColumns: "1.4fr 1fr 1fr" }}>
          <span>Benefício / Regra</span>
          <span>Em 2026</span>
          <span className="r">Em 2027+</span>
        </div>

        {items.map((item) => (
          <article
            key={item.slug}
            className="ir"
            style={{ gridTemplateColumns: "minmax(0, 1.4fr) minmax(0, 1fr) minmax(0, 1fr)" }}
          >
            <div>
              <Link href={`/beneficios/${item.slug}`} className="nm">
                {item.name}
              </Link>
              <p className="ds">{item.in_2027?.line}</p>
              <div className="tags">
                <span className="hot">{item.in_2027?.cite}</span>
              </div>
            </div>
            <div>
              <div className="val-lbl">Regra em 2026</div>
              <div style={{ fontWeight: 600, marginTop: 3 }}>{item.worth}</div>
              <div className="val-base" style={{ marginTop: 4 }}>
                {item.deadline_words}
              </div>
            </div>
            <div className="val-col">
              <div className="val-lbl">Mudança 2027+</div>
              <div
                style={{
                  fontWeight: 700,
                  color: "var(--acc-text)",
                  marginTop: 3,
                  fontSize: 16,
                }}
              >
                {item.in_2027?.amount}
              </div>
            </div>
          </article>
        ))}
      </section>
    </div>
  );
}
