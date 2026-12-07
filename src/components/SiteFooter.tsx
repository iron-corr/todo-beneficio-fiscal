import Link from "next/link";
import { DEADLINE_BUCKETS, PERSONAS, TOPICS } from "@/data";
import { SITE, withBasePath } from "@/lib/config";

export function SiteFooter() {
  return (
    <footer className="ft">
      <div className="w">
        <div className="sitemap">
          <div>
            <h4>Temas</h4>
            <ul>
              {TOPICS.map((t) => (
                <li key={t.slug}>
                  <Link href={`/temas/${t.slug}`}>{t.name}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4>Quem é você</h4>
            <ul>
              {PERSONAS.slice(0, 12).map((p) => (
                <li key={p.slug}>
                  <Link href={`/para/${p.slug}`}>{p.name}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4>Prazos fiscais</h4>
            <ul>
              {DEADLINE_BUCKETS.map((d) => (
                <li key={d.slug}>
                  <Link href={`/prazos/${d.slug}`}>{d.label}</Link>
                </li>
              ))}
            </ul>
            <h4 style={{ marginTop: 22 }}>Outros perfis</h4>
            <ul>
              {PERSONAS.slice(12).map((p) => (
                <li key={p.slug}>
                  <Link href={`/para/${p.slug}`}>{p.name}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4>Todas as páginas</h4>
            <ul>
              <li>
                <Link href="/">Catálogo interativo</Link>
              </li>
              <li>
                <Link href="/todos">Diretório de A a Z</Link>
              </li>
              <li>
                <Link href="/estados">Todos os 27 estados (UFs)</Link>
              </li>
              <li>
                <Link href="/minha-lista">Minha lista e calendário .ics</Link>
              </li>
              <li>
                <Link href="/2027">O que muda em 2027 e 2028</Link>
              </li>
              <li>
                <Link href="/agente">Para o seu agente de IA</Link>
              </li>
              <li>
                <Link href="/metodologia">Metodologia e fontes</Link>
              </li>
              <li>
                <a href={withBasePath("/beneficios.json")}>beneficios.json</a>
              </li>
              <li>
                <a href={withBasePath("/beneficios.md")}>beneficios.md</a>
              </li>
              <li>
                <a href={withBasePath("/llms.txt")}>llms.txt</a>
              </li>
            </ul>
          </div>
        </div>

        <div className="ft-meta">
          <div>
            <strong>{SITE.name}</strong> — Informação, não consultoria tributária ou
            jurídica. Valores de referência para o ano-calendário {SITE.year}, atualizados
            em {SITE.updatedLabel}.
          </div>
          <div>
            Dados abertos sob licença{" "}
            <a href={SITE.licenseUrl} target="_blank" rel="noreferrer">
              {SITE.license}
            </a>
            .
          </div>
        </div>
      </div>
    </footer>
  );
}
