import type { TaxBreak } from "./types";

export const BREAKS_EXTRA: TaxBreak[] = [
  {
    slug: "inss-contribuicao-deducao",
    name: "Dedução integral da contribuição oficial ao INSS e RPPS (sem teto próprio)",
    short_name: "Contribuição oficial INSS / RPPS",
    summary:
      "Todas as contribuições obrigatórias ao INSS (descontadas na folha CLT, sobre pró-labore ou pagas via carnê de autônomo) e a regimes próprios de servidores são 100% dedutíveis da base do IRPF completo.",
    answer:
      "Em 2026: economiza até R$ 3.450/ano para quem contribui pelo teto do INSS (R$ 8.475,55/mês) na faixa de 27,5% — e ainda mais para servidores no RPPS.",
    topic: "previdencia",
    kind: "deducao",
    done_by: "empregador",
    up_to: 3450,
    worked_on: "INSS no teto 2026 (R$ 8.475,55) × 12 meses a 27,5%",
    rate: 0.275,
    worth: "100% do INSS/RPPS deduzido",
    deadline: "2027-05-31",
    deadline_words: "Automático na folha / DIRPF até 31 mai",
    deadline_bucket: "31-mai",
    status: "open",
    for: ["clt", "autonomo", "pj-simples"],
    who: "Trabalhadores CLT, servidores públicos, sócios que recolhem sobre pró-labore e autônomos contribuintes individuais.",
    law: "Lei nº 9.250/1995, art. 8º, II, d; Portaria MPS/MF nº 13/2026",
    law_url: "https://www.planalto.gov.br/ccivil_03/leis/l9250.htm",
    source: "https://www.gov.br/inss/pt-br",
    source_label: "INSS — Tabela 2026 (Portaria 13/2026)",
    steps: [
      {
        step: "Conferir o teto de recolhimento se você tem dois vínculos",
        detail:
          "O desconto total do INSS não pode ultrapassar o teto mensal (R$ 8.475,55 em 2026). Quem tem dois empregos ou CLT + pró-labore deve avisar a segunda fonte pagadora para não pagar INSS acima do teto.",
      },
      {
        step: "Pedir restituição de INSS pago acima do teto (últimos 5 anos)",
        detail:
          "Se você pagou INSS em duplicidade acima do teto nos últimos 5 anos (muito comum com médicos e professores), pode pedir restituição via PER/DCOMP Web com correção Selic.",
      },
    ],
    need: [
      "Informes de rendimentos e extrato CNIS (Meu INSS)",
      "Guias GPS / DARF previdenciário (para autônomos)",
    ],
    watch_out_for: [
      "Contribuição como segurado facultativo (sem renda própria) só pode ser deduzida se o contribuinte tiver rendimentos tributáveis próprios ou for dependente na declaração do titular.",
    ],
    related: ["pgbl-12-porcento", "previdencia-patrocinada-match", "isencao-aposentado-65"],
  },
  {
    slug: "previdencia-patrocinada-match",
    name: "Previdência complementar patrocinada (Funpresp / Fundo de Pensão com match da empresa)",
    short_name: "Previdência da empresa (Match)",
    summary:
      "A contribuição patronal (match 1:1 da empresa ou da União no Funpresp) não sofre IRRF na entrada, e sua própria contribuição ainda abate até 12% da renda bruta tributável no IRPF completo.",
    answer:
      "Em 2026: combina retorno imediato de até 100% pelo match da empresa + até 27,5% de diferimento fiscal na sua parcela.",
    topic: "previdencia",
    kind: "diferimento",
    done_by: "empregador",
    up_to: 18000,
    worked_on: "match patronal + dedução de 12% para renda de R$ 250 mil/ano",
    rate: 0.275,
    worth: "Match isento na entrada + até 12% dedução",
    deadline: "2026-12-31",
    deadline_words: "Adesão no RH / aporte extra até 31 dez",
    deadline_bucket: "31-dez",
    status: "open",
    for: ["clt", "alta-renda"],
    who: "Empregados de médias e grandes empresas com fundo de pensão (EFPC/PGBL corporativo) e servidores federais/estaduais no Funpresp.",
    law: "LC nº 109/2001; Lei nº 12.618/2012 (Funpresp)",
    law_url: "https://www.planalto.gov.br/ccivil_03/leis/lcp/lcp109.htm",
    source: "https://www.gov.br/previc/pt-br",
    source_label: "PREVIC / Funpresp",
    steps: [
      {
        step: "Atingir pelo menos o percentual máximo de match do empregador",
        detail:
          "Se a empresa dobra sua contribuição até 5% ou 8,5% do salário, contribuir abaixo desse teto equivale a recusar parte da remuneração.",
      },
      {
        step: "Completar a diferença até 12% em dezembro (se desejar)",
        detail:
          "Se sua contribuição em folha somou 6% da renda tributável anual, você ainda pode fazer um aporte facultativo de mais 6% até 31 de dezembro.",
      },
    ],
    need: ["Regulamento do plano corporativo / RH", "Declaração Completa do IRPF"],
    watch_out_for: [
      "Verifique a regra de vesting (tempo mínimo de empresa para levar 100% da parte patronal caso peça demissão).",
      "Na ficha Pagamentos Efetuados (código 37), informe apenas a SUA contribuição — a parte da empresa entra em campo informativo separado.",
    ],
    related: ["pgbl-12-porcento", "inss-contribuicao-deducao", "vgbl-tabela-regressiva"],
  },
  {
    slug: "declaracao-conjunta-ou-separada",
    name: "Otimização da Declaração do IRPF em Conjunto vs. Separado (alocação de dependentes e bens)",
    short_name: "Declaração conjunta vs. separado",
    summary:
      "Casais podem simular todo ano se compensa declarar em conjunto ou em separado — e, declarando em separado, alocar os dependentes, despesas médicas e bens comuns (como aluguéis) no CPF que otimiza a alíquota.",
    answer:
      "Em 2026: economiza tipicamente de R$ 2.500 a R$ 12.000/ano quando há diferença de faixa salarial entre os cônjuges (especialmente com a nova isenção até R$ 5 mil/mês).",
    topic: "familia-e-educacao",
    kind: "estrutura",
    done_by: "voce",
    up_to: 12000,
    worked_on: "otimização de faixas progressivas, isenção R$ 5 mil e deduções do casal",
    rate: 0.275,
    worth: "Até R$ 12.000/ano (depende das rendas)",
    deadline: "2027-05-31",
    deadline_words: "Simular na DIRPF até 31 de maio",
    deadline_bucket: "31-mai",
    status: "open",
    for: ["familia", "clt", "autonomo", "imovel"],
    who: "Cônjuges casados ou em união estável (há mais de 5 anos ou com filhos em comum).",
    law: "Decreto nº 9.580/2018 (RIR), art. 6º e art. 7º",
    law_url: "https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/decreto/D9580.htm",
    source: "https://www.gov.br/receitafederal/pt-br/assuntos/meu-imposto-de-renda",
    source_label: "Receita Federal — Cônjuges e Bens Comuns",
    steps: [
      {
        step: "Se um cônjuge ganha até R$ 5.000/mês, quase sempre declare em separado",
        detail:
          "Com a Lei 15.270/2025, somar uma renda de R$ 4.500/mês (isenta) na declaração de quem já está em 27,5% faria pagar 27,5% sobre toda a renda do segundo cônjuge!",
      },
      {
        step: "Alocar os filhos e despesas médicas em quem está na faixa de 27,5%",
        detail:
          "Em declarações separadas, o cônjuge com alíquota maior assume os dependentes e faz a Completa, enquanto o outro aproveita a isenção ou o Desconto Simplificado.",
      },
      {
        step: "Dividir rendimentos de bens comuns (50%/50% ou 100% em um CPF)",
        detail:
          "Aluguéis de imóveis comuns do casal podem ser tributados 50% em cada CPF ou 100% no CPF de menor faixa tributária — permitido expressamente pela Receita.",
      },
    ],
    need: [
      "Informes de rendimentos de ambos os cônjuges",
      "Simulação lado a lado no PGD antes da transmissão",
    ],
    watch_out_for: [
      "Se optar pela declaração em separado e um cônjuge pagar o plano de saúde do outro, confira a regra de entidade familiar (despesas de cônjuge que declara separado só podem ser deduzidas por quem arcou se comprovado o pagamento e vínculo).",
    ],
    related: ["isencao-irpf-5000", "deducao-dependentes-irpf", "despesas-medicas-irpf"],
  },
  {
    slug: "doacao-esporte-rouanet",
    name: "Nova Lei de Incentivo ao Esporte (LC 222/2025 — 7% PF / até 4% PJ) e Lei Rouanet / Audiovisual",
    short_name: "Incentivo ao Esporte (LC 222) e Rouanet",
    summary:
      "A LC 222/2025 (que substituiu a Lei 11.438/2006) consolidou a dedução de até 7% do IRPF (PF) e até 3%–4% do IRPJ (Lucro Real, sendo 4% para inclusão social, 2% na transição) para projetos esportivos — além de incentivos estaduais/municipais de ICMS e ISS e os 6% da Lei Rouanet.",
    answer:
      "Em 2026: direciona até 7% do IRPF devido (ex.: R$ 7.000 sobre R$ 100 mil de IR) para projetos esportivos/culturais com depósito até 31 de dezembro.",
    topic: "doacoes-e-incentivos",
    kind: "destinacao",
    done_by: "voce",
    up_to: 7000,
    worked_on: "7% do IRPF devido (sobre R$ 100 mil de IR) direcionados ao esporte pela LC 222/2025",
    rate: 0.07,
    worth: "Até 7% PF / até 4% PJ (LC 222/2025)",
    deadline: "2026-12-31",
    deadline_words: "Depósito até 31 de dezembro",
    deadline_bucket: "31-dez",
    status: "open",
    for: ["doador", "alta-renda", "clt", "autonomo", "socio-empresa"],
    who: "Contribuintes pessoa física na Declaração Completa e empresas no Lucro Real (que também podem patrocinar via leis estaduais de ICMS e municipais de ISS previstas na LC 222/2025).",
    law: "LC nº 222/2025 (revogou Lei nº 11.438/2006); Lei nº 8.313/1991",
    law_url: "https://normas.leg.br/?urn=urn:lex:br:federal:lei.complementar:2025-11-26;222",
    source: "https://github.com/ctresb/leis/blob/main/federal/leis-complementares/2025/lcp-222-2025-11-26.md",
    source_label: "LC 222/2025 (Texto integral — ctresb/leis)",
    new_in_2025_law: true,
    steps: [
      {
        step: "Selecionar projeto com portaria publicada no Diário Oficial",
        detail:
          "Verifique se o projeto esportivo/paraesportivo (LC 222/2025) ou cultural (art. 18 da Lei Rouanet) está apto a captar no exercício de 2026.",
      },
      {
        step: "Transferir para a conta vinculada de captação até 31/12",
        detail:
          "O dinheiro deve entrar na conta bloqueada específica do projeto dentro do ano-calendário.",
      },
      {
        step: "Lançar o recibo de mecenato na DIRPF Completa ou ECF",
        detail:
          "A Receita cruza automaticamente com a DBF enviada pelo ministério. Pessoas jurídicas no Lucro Real também podem distribuir ingressos gratuitos a empregados/comunidades (art. 4º, II, b da LC 222/2025).",
      },
    ],
    need: [
      "Recibo de mecenato emitido pelo proponente do projeto",
      "Declaração Completa do IRPF (ou Lucro Real para PJ)",
    ],
    watch_out_for: [
      "O limite global conjunto das destinações comuns na PF (FIA + Idoso + Rouanet + Audiovisual + Reciclagem) é de 6%, chegando a 7% quando a parcela adicional for via Incentivo ao Esporte (além de +1% PRONON e +1% PRONAS).",
    ],
    related: ["doacao-fia-idoso", "lei-incentivo-reciclagem-14260", "doacao-pronon-pronas"],
  },
  {
    slug: "isencao-pequeno-valor-35k",
    name: "Isenção de ganho de capital em vendas de pequeno valor até R$ 35.000/mês",
    short_name: "Vendas de bens até R$ 35 mil/mês",
    summary:
      "Qualquer ganho de capital na venda de bens ou direitos de mesma natureza (veículos, obras de arte, joias, quotas de empresas fora da bolsa, bens móveis) cujo preço total no mês não passe de R$ 35.000 é 100% isento de IR.",
    answer:
      "Em 2026: economiza até R$ 5.250 em cada operação mensal até R$ 35 mil (15% de ganho de capital zerados), sem precisar preencher DARF.",
    topic: "investimentos",
    kind: "isencao",
    done_by: "voce",
    up_to: 5250,
    worked_on: "15% sobre venda de até R$ 35.000 no mês",
    rate: 0.15,
    worth: "0% até R$ 35 mil/mês por natureza",
    deadline: null,
    deadline_words: "Controle mensal no ato da venda",
    deadline_bucket: "mensal",
    status: "open",
    for: ["investidor", "socio-empresa", "familia"],
    who: "Pessoas físicas que vendem veículos valorizados, quotas societárias de pequena monta, bens móveis ou direitos (exceto ações em bolsa, que têm teto próprio de R$ 20 mil).",
    law: "Lei nº 9.250/1995, art. 22, II (redação da Lei nº 11.196/2005)",
    law_url: "https://www.planalto.gov.br/ccivil_03/leis/l9250.htm",
    source: "https://www.gov.br/receitafederal/pt-br/assuntos/meu-imposto-de-renda/pagamento/ganho-de-capital",
    source_label: "Receita Federal — Ganho de Capital",
    steps: [
      {
        step: "Verificar o total vendido de bens da mesma natureza no mês",
        detail:
          "Se você vender dois bens da mesma natureza no mesmo mês (ex.: duas parcelas de quotas societárias ou dois carros), a soma dos preços de venda não pode passar de R$ 35.000.",
      },
      {
        step: "Declarar o lucro na ficha Rendimentos Isentos (código 05)",
        detail:
          "Baixe o bem na ficha Bens e Direitos e informe o ganho isento na declaração anual.",
      },
    ],
    need: ["Contrato/recibo de venda comprovando o valor até R$ 35 mil"],
    watch_out_for: [
      "Em vendas parceladas de um mesmo bem por valor total acima de R$ 35 mil (ex.: R$ 100 mil em 4x de R$ 25 mil), a isenção NÃO se aplica — o limite considera o preço total do contrato, não a parcela mensal.",
    ],
    related: ["cripto-isencao-35k-mes", "acoes-isencao-20k-mes", "isencao-imovel-440k"],
  },
  {
    slug: "diarias-ajuda-custo-clt",
    name: "Diárias de viagem, ajuda de custo, reembolso de km e auxílio-creche isentos na CLT",
    short_name: "Diárias, ajuda de custo e auxílio-creche",
    summary:
      "Pela Reforma Trabalhista (CLT art. 457, § 2º), diárias para viagem, ajuda de custo, reembolso de despesas/home office e auxílio-creche (até 5 anos da criança) não integram o salário e têm isenção de IR e INSS.",
    answer:
      "Em 2026: economiza até R$ 4.950/ano em IR (além de INSS) para quem recebe R$ 1.500/mês em auxílios indenizatórios/creche na faixa de 27,5%.",
    topic: "clt-e-trabalho",
    kind: "isencao",
    done_by: "empregador",
    up_to: 4950,
    worked_on: "sobre R$ 18.000/ano de auxílios indenizatórios/creche a 27,5%",
    rate: 0.275,
    worth: "0% de IR e 0% de INSS",
    deadline: null,
    deadline_words: "Mensal na folha de pagamento",
    deadline_bucket: "mensal",
    status: "open",
    for: ["clt", "familia"],
    who: "Empregados CLT com filhos até 5 anos (reembolso-creche) ou que recebem ajuda de custo de teletrabalho/viagens.",
    law: "CLT art. 457, § 2º; Súmula 310 STJ (Auxílio-creche)",
    law_url: "https://www.planalto.gov.br/ccivil_03/decreto-lei/del5452.htm",
    source: "https://www.gov.br/receitafederal/pt-br",
    source_label: "CLT art. 457 / STJ Súmula 310",
    steps: [
      {
        step: "Ativar o reembolso-creche ou ajuda de custo de teletrabalho no RH",
        detail:
          "Muitas empresas oferecem auxílio-creche (reembolso mediante comprovante até 5 anos e 11 meses da criança) e ajuda de custo de home office previstos em política interna ou convenção coletiva.",
      },
      {
        step: "Conferir no holerite a rubrica indenizatória",
        detail:
          "Verifique se o RH classificou a verba sem incidência de INSS e IRRF no eSocial.",
      },
    ],
    need: ["Recibo da creche/babá (quando exigido pela política do RH)", "Termo de teletrabalho"],
    watch_out_for: [
      "Valores pagos habitualmente sem critério indenizatório real (para mascarar salário) podem ser autuados pela Receita Federal.",
    ],
    related: ["pat-vale-alimentacao", "plr-tabela-exclusiva", "abono-pecuniario-ferias"],
  },
  {
    slug: "lucro-presumido-contabilidade-lucros",
    name: "Distribuição de lucros acima da presunção fiscal no Lucro Presumido (com contabilidade regular)",
    short_name: "Lucro real contábil no Presumido",
    summary:
      "Empresas no Lucro Presumido (e no Simples) que mantêm escrituração contábil regular (ECD/balanço) podem distribuir 100% do lucro contábil efetivo aos sócios com isenção (respeitando o teto de R$ 50 mil/mês), em vez de ficar presas à presunção de 32% ou 8%.",
    answer:
      "Em 2026: evita converter lucro excedente em pró-labore (27,5% IR + 20% INSS patronal), economizando até R$ 85.000/ano em empresas de serviços de alta margem.",
    topic: "empresas-e-lucro",
    kind: "estrutura",
    done_by: "contador",
    up_to: 85000,
    worked_on: "R$ 200.000/ano de lucro excedente distribuído sem 27,5% IR + INSS",
    rate: 0.275,
    worth: "Evita até 47,5% em encargos sobre excedente",
    deadline: "2026-12-31",
    deadline_words: "Manter escrituração contábil regular no ano",
    deadline_bucket: "31-dez",
    status: "open",
    for: ["socio-empresa", "pj-simples"],
    who: "Empresas de serviços (tecnologia, medicina, consultoria, agências) no Lucro Presumido ou Simples Nacional cuja margem líquida real supera 32% (serviços) ou 8% (comércio).",
    law: "IN RFB nº 1.700/2017, art. 238, § 2º; Lei nº 15.270/2025",
    law_url: "https://normas.receita.fazenda.gov.br/",
    source: "https://www.gov.br/receitafederal/pt-br",
    source_label: "IN RFB 1.700/2017 — Lucros Distribuídos",
    steps: [
      {
        step: "Exigir contabilidade completa (não apenas livro-caixa)",
        detail:
          "Sem balanço patrimonial e DRE assinados por contador, a Receita limita a distribuição isenta à base presumida (32% menos impostos federais).",
      },
      {
        step: "Manter pró-labore regular para sócios administradores",
        detail:
          "A Receita exige retirada de pró-labore (com INSS) para sócios que trabalham na empresa; o excedente do lucro contábil sai como distribuição de lucros (até R$ 50 mil/mês por PJ sem IRRF de 10%).",
      },
    ],
    need: [
      "Escrituração contábil regular (ECD / Balanço e DRE)",
      "Separação rígida entre conta bancária PJ e contas pessoais",
    ],
    watch_out_for: [
      "Misturar gastos pessoais na conta PJ descaracteriza a contabilidade e pode fazer o Fisco tributar toda a retirada como salário/pró-labore.",
    ],
    related: ["dividendos-isentos-50k", "simples-fator-r", "equiparacao-hospitalar-presumido"],
  },
  {
    slug: "simples-anexo-iv-servicos",
    name: "Simples Nacional Anexo IV — Alíquota inicial de 4,5% (Advocacia, Construção e Obras)",
    short_name: "Simples Anexo IV (4,5% inicial)",
    summary:
      "Escritórios de advocacia, construtoras, incorporadoras e empresas de vigilância/limpeza podem optar pelo Simples Nacional no Anexo IV, começando em 4,5% no DAS (com CPP patronal paga por fora, vantajoso quando a folha é enxuta).",
    answer:
      "Em 2026: economiza até R$ 32.000/ano para um escritório de advocacia ou engenharia de obras faturando R$ 500 mil/ano com folha reduzida frente ao Lucro Presumido.",
    topic: "autonomos-e-mei",
    kind: "regime",
    done_by: "contador",
    up_to: 32000,
    worked_on: "Anexo IV vs. Lucro Presumido (~14%–16%) em R$ 500 mil/ano com folha enxuta",
    rate: 0.045,
    worth: "DAS a partir de 4,5% (folha enxuta)",
    deadline: "2027-01-31",
    deadline_words: "Opção pelo Simples até 31 de janeiro",
    deadline_bucket: "31-jan",
    status: "open",
    for: ["pj-simples", "socio-empresa"],
    who: "Sociedades de advogados (unipessoais ou plurais), empreiteiras de obras/construção civil, paisagismo e serviços de limpeza/vigilância.",
    law: "LC nº 123/2006, art. 18, § 5º-C (Anexo IV)",
    law_url: "https://www.planalto.gov.br/ccivil_03/leis/lcp/lcp123.htm",
    source: "https://www8.receita.fazenda.gov.br/SimplesNacional/",
    source_label: "Simples Nacional — Anexo IV",
    steps: [
      {
        step: "Calcular o peso da folha (CPP de 20% paga por fora)",
        detail:
          "Como a Contribuição Previdenciária Patronal (20%) não está embutida no DAS do Anexo IV, o regime é extraordinariamente barato para sociedades unipessoais de advocacia (só 1 pró-labore mínimo) e caro para empresas com folha gigante.",
      },
      {
        step: "Solicitar o enquadramento no Simples Nacional até 31 de janeiro",
        detail:
          "Empresas novas têm até 30 dias após a inscrição municipal/estadual (limitado a 60 dias do CNPJ).",
      },
    ],
    need: [
      "Registro na OAB (para sociedades de advogados) ou CNAE do Anexo IV",
      "Simulação comparativa com Lucro Presumido",
    ],
    watch_out_for: [
      "Nunca esqueça de somar os 20% de INSS patronal sobre pró-labore e funcionários ao comparar o Anexo IV com o Anexo III ou Lucro Presumido.",
    ],
    related: ["simples-fator-r", "lucro-presumido-contabilidade-lucros", "dividendos-isentos-50k"],
  },
  {
    slug: "imunidade-livros-ebooks",
    name: "Imunidade tributária de livros, e-books, leitores digitais e periódicos",
    short_name: "Imunidade de livros e e-books",
    summary:
      "Livros impressos, e-books, audiolivros, apostilas didáticas e leitores digitais exclusivos (Kindle/e-readers — Súmula Vinculante 57 do STF) têm imunidade constitucional de ICMS, IPI, ISS e alíquota zero de PIS/COFINS.",
    answer:
      "Em 2026: elimina ICMS, IPI e PIS/COFINS sobre a venda de livros e e-books — reduzindo a carga em ~15% a 25% para editoras, infoprodutores editoriais e livrarias.",
    topic: "reforma-e-consumo",
    kind: "isencao",
    done_by: "contador",
    up_to: 45000,
    worked_on: "economia de ICMS/PIS/COFINS sobre R$ 300.000/ano de vendas de livros/e-books",
    rate: 0,
    worth: "ICMS, IPI, PIS e COFINS zerados",
    deadline: null,
    deadline_words: "Automático na emissão fiscal (NCM/ISBN)",
    deadline_bucket: "qualquer-dia",
    status: "open",
    for: ["pj-simples", "socio-empresa", "estudante"],
    who: "Editoras, autores independentes, livrarias e produtores digitais que comercializam e-books e livros técnicos com ISBN legítimo.",
    law: "CF art. 150, VI, d; Lei nº 10.865/2004, art. 28, VI; Súmula Vinculante 57 STF",
    law_url: "https://portal.stf.jus.br/",
    source: "https://www.planalto.gov.br/ccivil_03/constituicao/constituicao.htm",
    source_label: "Constituição Federal / STF SV 57",
    steps: [
      {
        step: "Registrar o livro ou e-book com ISBN (Câmara Brasileira do Livro)",
        detail:
          "O conteúdo precisa ser genuinamente um livro/publicação editorial (e não um curso em vídeo disfarçado).",
      },
      {
        step: "Segregar a receita imune no PGDAS-D ou NF-e",
        detail:
          "No Simples Nacional, a parcela de ICMS e PIS/COFINS da venda de livros com imunidade é segregada no PGDAS-D — e a Reforma Tributária (EC 132/2023) manteve a imunidade constitucional para livros!",
      },
    ],
    need: [
      "CNAE de comércio/edição de livros",
      "ISBN e emissão de NF-e com NCM de livro (4901) / CST de imunidade",
    ],
    watch_out_for: [
      "A Receita Federal autua severamente “cursos online” ou mentorias vendidos em combo como se fossem 90% e-book para fugir de ISS/PIS/COFINS. Só aplique a imunidade à parcela real e precificada de mercado do livro/e-book.",
    ],
    related: ["simples-monofasico", "reforma-cesta-basica-zero"],
  },
  {
    slug: "reoneracao-gradual-folha-17-setores",
    name: "Desoneração da folha (CPRB) em transição gradual 2025–2027 (17 setores)",
    short_name: "Desoneração da folha (17 setores)",
    summary:
      "Empresas dos 17 setores intensivos em mão de obra (TI, call center, construção civil, transporte, têxtil, calçados, comunicação) possuem regime híbrido de transição até 2027, pagando alíquota reduzida de INSS patronal (10% em 2026) + CPRB proporcional.",
    answer:
      "Em 2026: reduz a carga previdenciária sobre folhas pesadas durante a reoneração escalonada (Lei 14.973/2024), com opção irretratável na competência de janeiro.",
    topic: "empresas-e-lucro",
    kind: "regime",
    done_by: "contador",
    up_to: 120000,
    worked_on: "economia de folha em empresa de TI/serviços com folha de R$ 2 milhões/ano em 2026",
    rate: null,
    worth: "Transição 2026: 10% folha + 60% CPRB",
    deadline: "2027-01-31",
    deadline_words: "Opção anual irretratável em janeiro",
    deadline_bucket: "31-jan",
    status: "open",
    for: ["socio-empresa"],
    who: "Empresas de TI/TIC, construção civil, transporte rodoviário/ferroviário, call center, têxtil, vestuário, calçados, máquinas e comunicação no Lucro Presumido ou Lucro Real.",
    law: "Lei nº 12.546/2011; Lei nº 14.973/2024",
    law_url: "https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2024/lei/L14973.htm",
    source: "https://www.gov.br/receitafederal/pt-br",
    source_label: "Lei 14.973/2024 — Reoneração Gradual",
    in_2027: {
      line: "Em 2027, a transição avança para 15% sobre a folha + 40% da alíquota original da CPRB (encerrando em 2028 com retorno integral aos 20% sobre a folha).",
      amount: "2027: 15% folha + 40% CPRB",
      cite: "Lei nº 14.973/2024",
      source: "https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2024/lei/L14973.htm",
    },
    steps: [
      {
        step: "Simular folha cheia (20%) vs. transição (10% folha + 60% CPRB em 2026)",
        detail:
          "A cada ano da transição, o ponto de equilíbrio muda — faça a simulação com o contador antes do fechamento da folha de janeiro.",
      },
      {
        step: "Manter o compromisso de preservação de empregos (75%)",
        detail:
          "A Lei 14.973/2024 vinculou a adesão à manutenção média mínima de 75% do quadro de empregados em relação ao ano anterior.",
      },
    ],
    need: [
      "CNAE ou NCM enquadrado nos 17 setores da Lei 12.546/2011",
      "Termo de manutenção de empregos e escrituração na EFD-Reinf",
    ],
    watch_out_for: [
      "A opção feita no pagamento referente a janeiro é irretratável para todo o ano-calendário.",
    ],
    related: ["lei-do-bem-pd", "pat-empresas-lucro-real", "simples-anexo-iv-servicos"],
  },
  {
    slug: "poupanca-isenta-irpfm",
    name: "Caderneta de Poupança isenta de IRPF e excluída do Imposto Mínimo",
    short_name: "Poupança (IR zero)",
    summary:
      "Os rendimentos da caderneta de poupança são 100% isentos de Imposto de Renda e IOF para pessoas físicas — e permaneceram excluídos da base do IRPFM (Lei 15.270/2025).",
    answer:
      "Em 2026: 0% de IR e liquidez diária (embora renda menos que LCI/LCA/Tesouro Selic na maioria dos cenários de juros altos).",
    topic: "investimentos",
    kind: "isencao",
    done_by: "voce",
    up_to: 1200,
    worked_on: "15% poupados sobre R$ 8.000 de rendimento anual",
    rate: 0,
    worth: "0% de IR (mas cheque LCI/LCA)",
    deadline: null,
    deadline_words: "Qualquer época do ano",
    deadline_bucket: "qualquer-dia",
    status: "open",
    for: ["investidor", "baixa-renda", "aposentado"],
    who: "Pessoas físicas com reserva de emergência de pequeno valor ou que precisam de isenção simples sem carência.",
    law: "Lei nº 7.713/1988, art. 6º, XVI; Lei nº 15.270/2025",
    law_url: "https://www.planalto.gov.br/ccivil_03/leis/l7713.htm",
    source: "https://www.bcb.gov.br/",
    source_label: "Banco Central — Poupança",
    steps: [
      {
        step: "Resgatar após a data de aniversário mensal",
        detail:
          "A poupança só credita juros a cada 30 dias (data de aniversário do depósito); sacar 1 dia antes zera o rendimento daquele mês.",
      },
      {
        step: "Comparar com LCI/LCA e Tesouro Selic",
        detail:
          "Com a Selic acima de 8,5% a.a., a poupança rende 0,5% a.m. + TR (~6,17% + TR), frequentemente perdendo mesmo para um CDB/Tesouro Selic após IR.",
      },
    ],
    need: ["Conta poupança em instituição financeira"],
    watch_out_for: [
      "Isenção fiscal não significa maior retorno líquido: compare sempre a taxa líquida contra LCI/LCA ou Tesouro Selic.",
    ],
    related: ["lci-lca-isentas", "debentures-incentivadas-fi-infra"],
  },
];
