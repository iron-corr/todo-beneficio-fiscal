import type { Metadata } from "next";
import Link from "next/link";
import { CTRESB_LEIS, OPEN_BREAKS, STATES } from "@/data";
import { SITE } from "@/lib/config";

export const metadata: Metadata = {
  title: "Metodologia, fontes e licença",
  description:
    "Como estimamos a economia anual de cada benefício fiscal brasileiro, quais fontes oficiais utilizamos e como funciona a licença aberta CC BY 4.0.",
};

export default function MethodologyPage() {
  return (
    <div className="w">
      <nav className="crumb">
        <Link href="/">{SITE.name}</Link>
        <span>/</span>
        <span>Metodologia</span>
      </nav>

      <header>
        <h1 className="det-h1">Metodologia e fontes.</h1>
        <p className="lede">
          Como transformamos a legislação tributária brasileira ({OPEN_BREAKS.length}{" "}
          benefícios federais e {STATES.length} UFs) em fichas técnicas claras,
          comparáveis e verificáveis.
        </p>
      </header>

      <div className="cols" style={{ marginTop: 32 }}>
        <div className="main-col">
          <h2>1. Como calculamos “Até R$ X/ano”</h2>
          <p>
            Cada número na escala logarítmica mostra a economia tributária estimada para o
            ano-calendário <strong>{SITE.year}</strong> usando a alíquota marginal padrão
            do tributo correspondente:
          </p>
          <ul className="chk-list">
            <li>
              <strong>IRPF (deduções e isenções de renda):</strong> alíquota marginal de
              27,5% aplicada sobre o teto legal (como R$ 17.640 no desconto simplificado ou
              R$ 3.561,50 por pessoa em educação) ou sobre uma base transparente indicada
              logo abaixo do valor.
            </li>
            <li>
              <strong>Ganho de capital e investimentos:</strong> alíquota de 15% (ações,
              renda fixa longo prazo, imóveis e cripto) ou 27,5% (comparativo FIIs vs.
              aluguel PF).
            </li>
            <li>
              <strong>Empresas (IRPJ + CSLL / Simples / PIS-COFINS):</strong> carga
              combinada de 34% no Lucro Real, diferença líquida entre Anexo V e Anexo III
              no Simples Nacional, ou 9,25% em créditos não cumulativos de PIS/COFINS.
            </li>
            <li>
              <strong>Sucessão (ITCMD):</strong> faixa estadual de 4% a 8%.
            </li>
          </ul>

          <h2>2. Parâmetros oficiais adotados para 2026</h2>
          <ul className="chk-list">
            <li>
              <strong>Lei nº 15.270/2025:</strong> isenção mensal do IRPF até R$ 5.000
              (anual R$ 60.000), redução gradual até R$ 7.350/mês (R$ 88.200/ano),
              isenção de dividendos até R$ 50.000/mês por PJ (efeito degrau de 10% acima)
              e IRPFM acima de R$ 600.000/ano (com exclusão de LCI/LCA/CRI/CRA/FIIs).
            </li>
            <li>
              <strong>Salário mínimo 2026:</strong> R$ 1.621,00.
            </li>
            <li>
              <strong>Teto do INSS 2026:</strong> R$ 8.475,55 (Portaria Interministerial
              MPS/MF nº 13/2026).
            </li>
            <li>
              <strong>Limite MEI:</strong> R$ 81.000 em 2026, com ampliação sancionada
              pela LC nº 238/2026 para R$ 110.000 (2027) e R$ 140.000 (2028).
            </li>
            <li>
              <strong>Reforma Tributária (EC 132/2023, LC 214/2025 e LC 227/2026):</strong>{" "}
              ano-teste em 2026, Cashback CadÚnico, Cesta Básica Nacional alíquota zero,
              Nanoempreendedor (R$ 40,5k), Produtor Rural até R$ 3,6M, Locação de Imóveis
              (3 imóveis/R$ 240k + redução 70% + redutor R$ 600), reduções de 60%/30% e
              regras nacionais do ITCMD (LC 227/2026).
            </li>
            <li>
              <strong>LC nº 224/2025, LC nº 225/2026, LC nº 228/2026, LC nº 236/2026, LC nº 237/2026 e Lei nº 15.504/2026:</strong>{" "}
              verificadas diretamente no texto legal em Markdown via{" "}
              <a
                href={CTRESB_LEIS.repoUrl}
                target="_blank"
                rel="noreferrer"
                style={{ textDecoration: "underline" }}
              >
                ctresb/leis ↗
              </a>{" "}
              (incluindo JCP a 17,5%, trava de R$ 5M no Lucro Presumido, REDATA para data
              centers, Código de Defesa do Contribuinte CONFIA/SINTONIA e nova LC 222/2025
              do Esporte).
            </li>
            <li>
              <strong>Acredita Exportação (LC 216/2025) e Teses Pacificadas STF/STJ:</strong>{" "}
              Reintegra 3% para MEI/ME/EPP até 31/12/2026; STF Temas 1348 (ITBI holding
              imobiliária), 1214 (VGBL/PGBL sem ITCMD), 1174 (aposentado no exterior), 962
              (Selic sem IRPJ/CSLL), 808 (juros de mora sem IRPF) e 72 (salário-maternidade
              sem INSS patronal); STJ Temas 1226 e 1379 (Stock Options mercantis), 1323
              (ISS Fixo em Ltda.) e 738 (15 dias auxílio-doença).
            </li>
          </ul>

          <h2>3. O que NÃO entra no catálogo</h2>
          <p>
            Listamos apenas benefícios previstos expressamente em lei federal, estadual,
            convênio CONFAZ ou tese pacificada em repercussão geral pelo STF/STJ. Não
            incluímos planejamentos abusivos, simulações societárias sem propósito negocial
            ou teses sem respaldo jurisprudencial.
          </p>

          <h2>4. Licença aberta e aviso legal</h2>
          <p>
            Os textos estruturados e arquivos <code>.json</code> / <code>.md</code> são
            publicados sob licença{" "}
            <a
              href={SITE.licenseUrl}
              target="_blank"
              rel="noreferrer"
              style={{ textDecoration: "underline" }}
            >
              {SITE.license}
            </a>
            . Este projeto tem caráter exclusivamente informativo e educacional — consulte
            sempre um contador ou advogado tributarista antes de executar decisões fiscais
            relevantes.
          </p>
        </div>

        <aside className="side">
          <div className="side-card plate">
            <h3>Fontes primárias</h3>
            <ul className="chk-list" style={{ fontSize: 14 }}>
              <li>Portal da Legislação — Planalto</li>
              <li>Receita Federal do Brasil (RFB)</li>
              <li>Portal do Simples Nacional</li>
              <li>STF e STJ (Temas de Repercussão Geral)</li>
              <li>Ministério da Fazenda e MCTI</li>
              <li>Secretarias de Fazenda Estaduais (SEFAZ)</li>
              <li>
                <a
                  href={CTRESB_LEIS.repoUrl}
                  target="_blank"
                  rel="noreferrer"
                  style={{ textDecoration: "underline" }}
                >
                  ctresb/leis (323k+ leis em Markdown) ↗
                </a>
              </li>
            </ul>
          </div>
        </aside>
      </div>
    </div>
  );
}
