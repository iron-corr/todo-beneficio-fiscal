import type { Metadata } from "next";
import Link from "next/link";
import { AgentBand } from "@/components/AgentBand";
import { CTRESB_LEIS, OPEN_BREAKS, STATES, TAX_MYTHS } from "@/data";
import { fullUrl, SITE, withBasePath } from "@/lib/config";

export const metadata: Metadata = {
  title: "Para o seu agente de IA (.json, .md e llms.txt)",
  description:
    "Endpoints estáticos e abertos (CC BY 4.0) para conectar o catálogo tributário brasileiro a Claude, ChatGPT, agentes locais e automações.",
};

export default function AgentPage() {
  return (
    <>
      <div className="w">
        <nav className="crumb">
          <Link href="/">{SITE.name}</Link>
          <span>/</span>
          <span>Para sua IA</span>
        </nav>

        <header>
          <h1 className="det-h1">Feito para pessoas e para agentes de IA.</h1>
          <p className="lede">
            Todos os <strong>{OPEN_BREAKS.length} benefícios federais</strong> e{" "}
            <strong>{STATES.length} estados (UFs)</strong> são publicados como arquivos
            estáticos limpos em <strong>JSON</strong> e <strong>Markdown</strong> sob
            licença aberta {SITE.license} — sem paywall, sem scraping frágil e pronto para
            leitura direta por LLMs.
          </p>
        </header>

        <section className="sec" style={{ marginTop: 32 }}>
          <h2 className="sec-h2">
            <span>Arquivos legíveis por máquina</span>
            <small>Servidos estaticamente via GitHub Pages</small>
          </h2>

          <div className="plate" style={{ overflowX: "auto" }}>
            <table className="prov-table">
              <thead>
                <tr>
                  <th>Endpoint</th>
                  <th>Formato</th>
                  <th>Conteúdo</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>
                    <a
                      href={withBasePath("/llms.txt")}
                      style={{ fontFamily: "var(--mono)", textDecoration: "underline" }}
                    >
                      /llms.txt
                    </a>
                  </td>
                  <td>Texto / llms.txt</td>
                  <td>
                    Mapa de descoberta para agentes com todos os endpoints, contagem de
                    benefícios e instruções de uso.
                  </td>
                </tr>
                <tr>
                  <td>
                    <a
                      href={withBasePath("/beneficios.json")}
                      style={{ fontFamily: "var(--mono)", textDecoration: "underline" }}
                    >
                      /beneficios.json
                    </a>
                  </td>
                  <td>JSON (CC BY 4.0)</td>
                  <td>
                    Dataset completo estruturado: todos os benefícios federais, passos,
                    leis, valores 2026/2027, {STATES.length} UFs e {TAX_MYTHS.length} mitos
                    fiscais.
                  </td>
                </tr>
                <tr>
                  <td>
                    <a
                      href={withBasePath("/beneficios.md")}
                      style={{ fontFamily: "var(--mono)", textDecoration: "underline" }}
                    >
                      /beneficios.md
                    </a>
                  </td>
                  <td>Markdown</td>
                  <td>
                    Índice compacto de todo o catálogo em Markdown, otimizado para janela
                    de contexto de agentes de IA.
                  </td>
                </tr>
                <tr>
                  <td>
                    <a
                      href={withBasePath("/md/pgbl-12-porcento.md")}
                      style={{ fontFamily: "var(--mono)", textDecoration: "underline" }}
                    >
                      /md/&lt;slug&gt;.md
                    </a>
                  </td>
                  <td>Markdown individual</td>
                  <td>
                    Gêmeo em Markdown de cada ficha técnica (ex.:{" "}
                    <code>/md/pgbl-12-porcento.md</code>,{" "}
                    <code>/md/simples-fator-r.md</code>), já com link raw para o texto
                    integral da lei no <code>ctresb/leis</code>.
                  </td>
                </tr>
                <tr>
                  <td>
                    <a
                      href={CTRESB_LEIS.repoUrl}
                      target="_blank"
                      rel="noreferrer"
                      style={{ fontFamily: "var(--mono)", textDecoration: "underline" }}
                    >
                      github.com/ctresb/leis ↗
                    </a>
                  </td>
                  <td>Legislação em Markdown</td>
                  <td>
                    Acervo aberto com 323 mil+ leis brasileiras, atos da RFB, jurisprudência
                    STF/STJ e os{" "}
                    <a
                      href={CTRESB_LEIS.treatiesUrl}
                      target="_blank"
                      rel="noreferrer"
                      style={{ textDecoration: "underline" }}
                    >
                      51 tratados de bitributação ↗
                    </a>{" "}
                    citados direto em nosso JSON e fichas.
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        <section className="sec">
          <h2 className="sec-h2">
            <span>Exemplo de uso via terminal / agente</span>
          </h2>
          <pre
            className="code-box"
            style={{ background: "#16181b", color: "#e6e8eb" }}
          >
{`# Baixar o catálogo completo em JSON
curl -sL ${fullUrl("/beneficios.json")} | jq '.breaks | length'

# Ler uma ficha específica em Markdown (ex.: Fator R no Simples)
curl -sL ${fullUrl("/md/simples-fator-r.md")}`}
          </pre>
        </section>
      </div>

      <AgentBand items={OPEN_BREAKS} />
    </>
  );
}
