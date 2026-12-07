import type { Metadata } from "next";
import Link from "next/link";
import { STATES } from "@/data";
import { SITE } from "@/lib/config";

export const metadata: Metadata = {
  title: "Benefícios fiscais por Estado (27 UFs)",
  description:
    "Regras de IPVA, ICMS PcD e energia solar, ITCMD e programas de Nota Fiscal nos 26 estados brasileiros e no Distrito Federal.",
};

const REGIONS = ["Sudeste", "Sul", "Nordeste", "Centro-Oeste", "Norte"] as const;

export default function StatesDirectoryPage() {
  return (
    <div className="w">
      <nav className="crumb">
        <Link href="/">{SITE.name}</Link>
        <span>/</span>
        <span>Estados (UF)</span>
      </nav>

      <header>
        <h1 className="det-h1">Os 26 estados e o Distrito Federal.</h1>
        <p className="lede">
          Cada unidade federativa define suas próprias faixas de <strong>ITCMD</strong>,
          isenções de <strong>IPVA</strong> (idade do veículo, elétricos, motos e PcD),
          convênios de <strong>ICMS</strong> e programas de <strong>CPF na nota</strong>.
          Escolha seu estado abaixo ou filtre direto na página inicial.
        </p>
      </header>

      {REGIONS.map((region) => {
        const list = STATES.filter((s) => s.region === region);
        return (
          <section key={region} className="sec" style={{ marginTop: 38 }}>
            <h2 className="sec-h2">
              <span>Região {region}</span>
              <small>{list.length} UFs</small>
            </h2>
            <div className="uf-grid">
              {list.map((st) => (
                <Link
                  key={st.uf}
                  href={`/estados/${st.slug}`}
                  className="uf-card plate"
                >
                  <div className="uf-top">
                    <span className="uf-name">{st.name}</span>
                    <span className="uf-sigla">{st.uf}</span>
                  </div>
                  <div className="uf-meta">
                    <strong>ITCMD:</strong> {st.itcmdRange}
                  </div>
                  <div className="uf-meta">
                    <strong>IPVA:</strong> {st.ipvaStandard}
                  </div>
                  {st.notaFiscalProgram ? (
                    <div className="uf-meta" style={{ color: "var(--acc-text)", fontWeight: 600 }}>
                      {st.notaFiscalProgram}
                    </div>
                  ) : null}
                </Link>
              ))}
            </div>
          </section>
        );
      })}
    </div>
  );
}
