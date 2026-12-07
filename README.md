# Todo Benefício Fiscal (Brasil 2026)

Catálogo aberto, interativo e 100% brasileiro de deduções, isenções, regimes tributários, incentivos fiscais (PF, PJ, investimentos, agro e Reforma Tributária) e regras dos **27 estados (UFs)** — inspirado no [everytaxbreak.com](https://everytaxbreak.com/) e pronto para deploy estático gratuito no **GitHub Pages**.

## O que vem pronto

- **Visual editorial suíço / datasheet:** superfície `#E4E6E9` / `#F4F5F6`, tipografia **Barlow + Barlow Condensed** com números tabulares, botões táteis de perfil e laranja sinal (`#FF4A00`).
- **Escala logarítmica interativa (SVG):** compara visualmente a economia anual estimada em reais (`R$ 500` a `R$ 1M+`) sincronizada com os filtros.
- **Trilho de prazos brasileiro:** `Hoje`, `31 Dez` (com contagem regressiva), `31 Jan` (Simples/MEI), `Fim do mês`, `31 Mai` (DIRPF), `180 dias` (imóveis) e `Qualquer época`.
- **27 estados (UFs):** páginas dedicadas e filtro inline na home com regras estaduais (Nota Fiscal Paulista/Gaúcha/Mineira/Paraná/Carioca/Legal, IPVA PcD/elétricos/antigos, ICMS solar/PcD e ITCMD) + notas de conformidade sobre benefícios federais.
- **Legislação atualizada para 2026:** Lei nº 15.270/2025 (isenção até R$ 5 mil/mês, dividendos até R$ 50 mil/mês e IRPFM), LC nº 238/2026 (novo teto MEI 2027/2028) e LC nº 214/2025 (Reforma Tributária — Cashback, Cesta Básica e reduções de 60%/30%).
- **Minha Lista local + calendário `.ics`:** salva no navegador sem login, gera arquivo `.ics` com lembretes de 7 dias e 1 dia antes e cria link compartilhável.
- **Pronto para agentes de IA:** gera automaticamente `/beneficios.json`, `/beneficios.md`, `/llms.txt` e `/md/<slug>.md` em todo build.

## Rodar localmente

```bash
npm install
npm run dev
```

Abra `http://localhost:3000`.

## Publicar no GitHub Pages (grátis)

1. Crie um repositório no GitHub (ex.: `todo-beneficio-fiscal`) e faça push deste projeto na branch `main`:
   ```bash
   git init
   git add .
   git commit -m "Versão inicial — Todo Benefício Fiscal Brasil 2026"
   git branch -M main
   git remote add origin https://github.com/iron-corr/todo-beneficio-fiscal.git
   git push -u origin main
   ```
2. No GitHub, vá em **Settings → Pages → Build and deployment → Source** e escolha **GitHub Actions**.
3. O workflow `.github/workflows/deploy.yml` detecta automaticamente o `base_path` do repositório (ou domínio próprio), gera a exportação estática na pasta `out/` e publica o site.

## Como adicionar novos benefícios

Os dados ficam organizados de forma modular em `src/data/`:

- `src/data/breaks-pf.ts` — IRPF, CLT, Previdência, Saúde/PcD, Educação, Doações e Consumo
- `src/data/breaks-invest-imoveis.ts` — Investimentos, Bolsa, Imóveis, Aluguéis e Sucessão
- `src/data/breaks-pj-agro.ts` — MEI, Simples Nacional, Presumido, Lucro Real, Agro e Exterior
- `src/data/breaks-extra.ts` — Benefícios adicionais
- `src/data/breaks-loopholes-pf.ts` — Elisão fiscal PF, Stock Options (STJ), RRA, IRPFM, Saúde oculta e Nanoempreendedor
- `src/data/breaks-loopholes-invest.ts` — Tax-gain harvesting, LCD/LIG/FIP-IE, ETFs 15% e UCITS, Permuta e ITBI Tema 1348 STF
- `src/data/breaks-loopholes-pj.ts` — RET 4%/1%, ISS Fixo (STJ), Simples R$ 9,6M, SV 31, Salão-Parceiro, Acredita Exportação, REIDI, Drawback e PGFN
- `src/data/states.ts` — Todos os 26 estados + DF
- `src/data/taxonomy.ts` — Temas, perfis, prazos, 22 mitos fiscais e FAQ

Basta adicionar um novo objeto seguindo a interface `TaxBreak` em `src/data/types.ts` e rodar `npm run build` — a ficha técnica, a escala, as páginas de tema/perfil/prazo e os arquivos `.json`/`.md` são atualizados automaticamente.

## Aviso

Conteúdo exclusivamente informativo e educacional sob licença aberta **CC BY 4.0**. Não substitui orientação contábil ou jurídica individualizada.
