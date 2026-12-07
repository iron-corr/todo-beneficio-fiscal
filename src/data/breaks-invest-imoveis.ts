import type { TaxBreak } from "./types";

export const BREAKS_INVEST_IMOVEIS: TaxBreak[] = [
  {
    slug: "dividendos-isentos-50k",
    name: "Isenção de dividendos até R$ 50.000/mês por empresa (Lei 15.270/2025)",
    short_name: "Dividendos até R$ 50 mil/mês",
    summary:
      "Com a reforma do IR vigente em 2026, lucros e dividendos pagos por uma mesma empresa brasileira à mesma pessoa física seguem isentos de retenção até R$ 50.000 por mês; acima disso incide 10% de IRRF.",
    answer:
      "Em 2026: preserva isenção total até R$ 600.000/ano por PJ (economia de até R$ 60.000/ano frente aos 10%), respeitando o teto mensal rigoroso.",
    topic: "empresas-e-lucro",
    kind: "isencao",
    done_by: "contador",
    up_to: 60000,
    worked_on: "10% evitados sobre R$ 50.000/mês × 12 (respeitando o teto mensal)",
    rate: 0.1,
    worth: "Até R$ 60.000/ano por PJ",
    deadline: null,
    deadline_words: "Controle mensal (não passar R$ 50 mil)",
    deadline_bucket: "mensal",
    status: "open",
    for: ["socio-empresa", "pj-simples", "investidor", "alta-renda"],
    who: "Sócios de empresas brasileiras (Simples Nacional, Lucro Presumido ou Lucro Real) e acionistas pessoas físicas residentes no Brasil.",
    law: "Lei nº 15.270/2025 (altera Lei nº 9.249/1995)",
    law_url: "https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2025/lei/L15270.htm",
    source: "https://www.gov.br/receitafederal/pt-br/assuntos/noticias",
    source_label: "Receita Federal — Lei 15.270/2025",
    new_in_2025_law: true,
    in_2027: {
      line: "Na DIRPF entregue em maio de 2027 ocorrerá a primeira apuração do Imposto Mínimo de Altas Rendas (IRPFM) para rendas anuais acima de R$ 600.000.",
      amount: "Apuração anual IRPFM em maio/2027",
      cite: "Lei nº 15.270/2025",
      source: "https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2025/lei/L15270.htm",
    },
    steps: [
      {
        step: "Programar retiradas mensais de até R$ 50.000",
        detail:
          "Em vez de distribuir R$ 120.000 de uma só vez no trimestre (pagando R$ 12.000 de IRRF pelo efeito degrau), distribua R$ 40.000 em cada mês com escrituração contábil regular.",
      },
      {
        step: "Manter balancete contábil que comprove o lucro",
        detail:
          "A distribuição acima da presunção fiscal exige contabilidade completa assinada por contador.",
      },
      {
        step: "Monitorar a renda total anual (gatilho de R$ 600 mil do IRPFM)",
        detail:
          "Mesmo sem retenção mensal abaixo de R$ 50 mil por PJ, se a soma de todos os seus rendimentos no ano passar de R$ 600.000, o ajuste anual do IRPFM (até 10% a partir de R$ 1,2 milhão) será apurado em 2027 com mecanismo de redutor pela carga já paga na PJ.",
      },
    ],
    need: [
      "Balancete contábil / DRE comprovando lucros apurados",
      "Ata ou registro de distribuição de lucros",
    ],
    watch_out_for: [
      "Efeito degrau: pagar R$ 50.001 no mês dispara 10% sobre os R$ 50.001 inteiros (R$ 5.000,10 de IRRF), não apenas sobre R$ 1.",
      "Dividendos pagos a sócios residentes no exterior sofrem 10% de IRRF desde o primeiro real.",
    ],
    related: ["lucros-transicao-2025", "lci-lca-isentas", "jcp-lucro-real", "simples-fator-r"],
  },
  {
    slug: "lucros-transicao-2025",
    name: "Regra de transição para lucros apurados até 2025 (pagos em 2026–2028)",
    short_name: "Lucros apurados até 2025",
    summary:
      "Lucros acumulados até 31/12/2025 cuja distribuição foi formalmente aprovada em ata até aquela data permanecem 100% isentos de IRRF e do IRPFM quando pagos em 2026, 2027 ou 2028.",
    answer:
      "Em 2026–2028: protege 10% sobre todo o estoque de lucros antigos aprovados até 31/12/2025 (ex.: R$ 100.000 economizados em R$ 1 milhão).",
    topic: "empresas-e-lucro",
    kind: "isencao",
    done_by: "contador",
    up_to: 100000,
    worked_on: "10% preservados sobre R$ 1.000.000 de lucros antigos distribuídos",
    rate: 0.1,
    worth: "100% isento até 2028",
    deadline: "2028-12-31",
    deadline_words: "Pagamentos até 2028 (ata até 31/12/2025)",
    deadline_bucket: "qualquer-dia",
    status: "open",
    for: ["socio-empresa", "alta-renda"],
    who: "Sócios de empresas com reservas de lucros apurados até o exercício de 2025 que formalizaram a aprovação societária até 31/12/2025.",
    law: "Lei nº 15.270/2025 (regra de transição)",
    law_url: "https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2025/lei/L15270.htm",
    source: "https://www.gov.br/receitafederal/pt-br",
    source_label: "Receita Federal — Transição Lei 15.270/2025",
    new_in_2025_law: true,
    steps: [
      {
        step: "Segregar contabilmente os lucros de 2025 dos lucros de 2026",
        detail:
          "A contabilidade deve identificar claramente na conta de Dividendos a Pagar o saldo oriundo da ata de 2025.",
      },
      {
        step: "Efetuar os pagamentos respeitando o cronograma aprovado",
        detail:
          "Os pagamentos em 2026, 2027 ou 2028 precisam seguir os termos deliberados na ata original, informando corretamente na EFD-Reinf.",
      },
    ],
    need: [
      "Ata de reunião de sócios ou assembleia arquivada/assinada até 31/12/2025",
      "Balanço patrimonial de 2025 evidenciando os lucros disponíveis",
    ],
    watch_out_for: [
      "Lucros apurados já em 2026 não se enquadram na transição — sujeitam-se ao limite de R$ 50 mil/mês.",
    ],
    related: ["dividendos-isentos-50k", "jcp-lucro-real"],
  },
  {
    slug: "acoes-isencao-20k-mes",
    name: "Isenção de ganho de capital em vendas de ações até R$ 20.000/mês",
    short_name: "Ações até R$ 20 mil/mês",
    summary:
      "Lucros em vendas comuns (swing trade) de ações brasileiras na B3 ficam 100% isentos de Imposto de Renda nos meses em que o total vendido não ultrapassar R$ 20.000.",
    answer:
      "Em 2026: economiza até R$ 18.000/ano (15% sobre R$ 10 mil/mês de lucro em vendas de R$ 20 mil/mês), controlado até o último pregão de cada mês.",
    topic: "investimentos",
    kind: "isencao",
    done_by: "voce",
    up_to: 18000,
    worked_on: "15% sobre lucro de R$ 120.000/ano fatiado em 12 meses de até R$ 20 mil",
    rate: 0.15,
    worth: "100% isento (vendas até R$ 20k/mês)",
    deadline: null,
    deadline_words: "Último pregão de cada mês",
    deadline_bucket: "mensal",
    status: "open",
    for: ["investidor"],
    who: "Investidores pessoa física que compram e vendem ações na B3 em operações normais (compra e venda em dias diferentes).",
    law: "Lei nº 11.033/2004, art. 3º, I",
    law_url: "https://www.planalto.gov.br/ccivil_03/_ato2004-2006/2004/lei/l11033.htm",
    source: "https://www.gov.br/receitafederal/pt-br/assuntos/meu-imposto-de-renda/pagamento/renda-variavel",
    source_label: "Receita Federal — Renda Variável",
    steps: [
      {
        step: "Somar todas as vendas de ações do mês em todas as corretoras",
        detail:
          "O teto de R$ 20.000 vale pelo valor bruto de venda (não do lucro) somando todas as suas contas/corretoras naquele mês-calendário.",
      },
      {
        step: "Fatiar grandes vendas entre meses (ou virar o preço médio)",
        detail:
          "Para realizar R$ 60.000 em ações com lucro, venda R$ 19.500 em novembro, R$ 19.500 em dezembro e R$ 19.500 em janeiro — pagando zero de IR em vez de 15%.",
      },
      {
        step: "Declarar na ficha Rendimentos Isentos (código 20)",
        detail:
          "Informe a soma anual dos lucros isentos em “Ganhos líquidos em operações no mercado à vista de ações negociadas em bolsas de valores nas alienações realizadas até R$ 20.000,00”.",
      },
    ],
    need: [
      "Notas de corretagem mensais",
      "Planilha ou calculadora de IR de bolsa (preço médio)",
    ],
    watch_out_for: [
      "Passar R$ 1 do teto (ex.: vender R$ 20.050 no mês) faz perder a isenção do mês inteiro — o IR de 15% recai sobre todo o lucro mensal.",
      "Não vale para day trade, FIIs, ETFs, BDRs, opções nem ações no exterior.",
    ],
    related: ["compensacao-prejuizo-bolsa", "fiis-fiagros-isentos", "cripto-isencao-35k-mes"],
  },
  {
    slug: "lci-lca-isentas",
    name: "Renda fixa isenta de IR e fora do Imposto Mínimo (LCI, LCA, CRI e CRA)",
    short_name: "LCI, LCA, CRI e CRA",
    summary:
      "Letras de Crédito Imobiliário (LCI), do Agronegócio (LCA) e Certificados de Recebíveis (CRI/CRA) têm isenção total de IR para pessoa física — e ficaram expressamente excluídos da base do IRPFM da Lei 15.270/2025.",
    answer:
      "Em 2026: economiza até R$ 15.000/ano em um patrimônio de R$ 1 milhão rendendo 10% a.a. (15% de IR zerados), além de proteger rendas acima de R$ 600 mil do IRPFM.",
    topic: "investimentos",
    kind: "isencao",
    done_by: "voce",
    up_to: 15000,
    worked_on: "15% poupados sobre R$ 100.000 de rendimento anual",
    rate: 0.15,
    worth: "100% isento (e fora do IRPFM)",
    deadline: null,
    deadline_words: "Qualquer época do ano",
    deadline_bucket: "qualquer-dia",
    status: "open",
    for: ["investidor", "alta-renda", "aposentado"],
    who: "Pessoas físicas que investem em renda fixa e querem evitar a tabela regressiva de 22,5% a 15% (e reduzir a base do Imposto Mínimo de Altas Rendas).",
    law: "Lei nº 11.033/2004, art. 3º, III; Lei nº 15.270/2025",
    law_url: "https://www.planalto.gov.br/ccivil_03/_ato2004-2006/2004/lei/l11033.htm",
    source: "https://www.gov.br/receitafederal/pt-br/assuntos/meu-imposto-de-renda",
    source_label: "Receita Federal / B3 — Renda Fixa Isenta",
    new_in_2025_law: true,
    steps: [
      {
        step: "Comparar a taxa líquida (gross-up) com CDB ou Tesouro",
        detail:
          "Uma LCI/LCA a 90% do CDI equivale a um CDB de ~106% do CDI no prazo de 2 anos (alíquota de 15%) ou ~116% do CDI em 6 meses (22,5%).",
      },
      {
        step: "Checar garantia FGC e prazo de carência",
        detail:
          "LCI e LCA contam com cobertura do FGC (até R$ 250 mil por instituição, teto global de R$ 1 milhão a cada 4 anos) e carência mínima definida pelo CMN (9 meses para LCI/LCA em geral). CRI e CRA não têm FGC.",
      },
      {
        step: "Declarar em Bens e Direitos e Rendimentos Isentos (código 12)",
        detail:
          "O banco/corretora entrega os valores prontos no informe anual.",
      },
    ],
    need: [
      "Conta em banco ou corretora regulada pela CVM/BCB",
      "Informe de rendimentos financeiro anual",
    ],
    watch_out_for: [
      "A isenção de LCI/LCA/CRI/CRA vale apenas para Pessoa Física — empresas (PJ) pagam IR normalmente sobre esses títulos.",
      "CRI e CRA carregam risco de crédito privado sem FGC; analise o rating do emissor.",
    ],
    related: ["debentures-incentivadas-fi-infra", "fiis-fiagros-isentos", "dividendos-isentos-50k"],
    providers: [
      {
        name: "Bancos grandes (Itaú, BB, Caixa, Bradesco, Santander)",
        type: "Emissão direta (FGC)",
        cost: "Taxa zero de custódia",
        tags: ["FGC", "Baixo risco"],
        note: "Emitem LCI/LCA próprias com liquidez após a carência regulatória.",
        url: "https://www.b3.com.br/",
      },
      {
        name: "Corretoras (BTG, XP, Inter, Ágora, Rico)",
        type: "Plataforma aberta",
        cost: "Taxa zero de custódia em renda fixa",
        tags: ["FGC", "CRI/CRA", "Mercado secundário"],
        note: "Permitem comparar dezenas de emissores e prazos de LCI, LCA, CRI e CRA.",
        url: "https://www.b3.com.br/",
      },
    ],
  },
  {
    slug: "debentures-incentivadas-fi-infra",
    name: "Debêntures Incentivadas e FI-Infra com IR zero (rendimento e ganho de capital)",
    short_name: "Debêntures Incentivadas / FI-Infra",
    summary:
      "Títulos de dívida de projetos de infraestrutura (Lei 12.431/11) e fundos listados FI-Infra oferecem alíquota zero de IR para pessoas físicas tanto nos juros quanto no ganho de capital na venda.",
    answer:
      "Em 2026: economiza até R$ 15.000/ano em juros e ganhos de capital a cada R$ 100 mil de retorno, sem carência de 10 anos.",
    topic: "investimentos",
    kind: "isencao",
    done_by: "voce",
    up_to: 15000,
    worked_on: "15% poupados sobre R$ 100.000 de retorno anual",
    rate: 0.15,
    worth: "0% de IR nos rendimentos e na venda",
    deadline: null,
    deadline_words: "Qualquer época do ano",
    deadline_bucket: "qualquer-dia",
    status: "open",
    for: ["investidor", "alta-renda"],
    who: "Investidores pessoa física em busca de renda indexada à inflação (IPCA+) isenta de IR e sem imposto na venda das cotas (no caso de FI-Infra).",
    law: "Lei nº 12.431/2011, art. 2º e art. 3º",
    law_url: "https://www.planalto.gov.br/ccivil_03/_ato2011-2014/2011/lei/l12431.htm",
    source: "https://www.b3.com.br/",
    source_label: "Lei 12.431/2011 / B3",
    steps: [
      {
        step: "Escolher entre debênture direta ou FI-Infra diversificado",
        detail:
          "O FI-Infra dilui o risco de crédito em dezenas de projetos de energia, rodovias e saneamento e ainda isenta o ganho de capital na venda da cota em bolsa (diferente de FIIs, que pagam 20% na venda).",
      },
      {
        step: "Verificar o risco de crédito e marcação a mercado",
        detail:
          "Debêntures incentivadas não possuem FGC e oscilam com juros futuros se vendidas antes do vencimento.",
      },
    ],
    need: [
      "Conta em corretora na B3",
      "Informe de rendimentos do escriturador/corretora",
    ],
    watch_out_for: [
      "Não confundir Debênture Incentivada (Lei 12.431 — isenta para PF) com Debênture comum ou Debênture de Infraestrutura (Lei 14.801 — benefício é do emissor, tributada na PF).",
    ],
    related: ["lci-lca-isentas", "fiis-fiagros-isentos", "acoes-isencao-20k-mes"],
  },
  {
    slug: "fiis-fiagros-isentos",
    name: "Dividendos mensais isentos de FIIs e Fiagros listados",
    short_name: "Dividendos de FIIs e Fiagros",
    summary:
      "Rendimentos mensais distribuídos por Fundos Imobiliários (FIIs) e Fiagros negociados em bolsa com no mínimo 100 cotistas são 100% isentos de IRPF — e ficaram fora do IRPFM.",
    answer:
      "Em 2026: economiza até R$ 27.500/ano sobre R$ 100 mil de renda imobiliária anual comparado a aluguel PF tributado a 27,5%.",
    topic: "investimentos",
    kind: "isencao",
    done_by: "voce",
    up_to: 27500,
    worked_on: "comparado a R$ 100.000/ano de aluguel PF na faixa de 27,5%",
    rate: 0.275,
    worth: "0% nos rendimentos mensais",
    deadline: null,
    deadline_words: "Qualquer época do ano",
    deadline_bucket: "qualquer-dia",
    status: "open",
    for: ["investidor", "imovel", "alta-renda", "aposentado"],
    who: "Pessoas físicas com participação inferior a 10% do fundo (ou 30% somando família) em FIIs/Fiagros listados na B3 com pelo menos 100 cotistas.",
    law: "Lei nº 11.033/2004, art. 3º, parágrafo único (alterada pela Lei nº 14.754/2023)",
    law_url: "https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2023/lei/L14754.htm",
    source: "https://www.b3.com.br/pt_br/produtos-e-servicos/negociacao/renda-variavel/fundos-de-investimentos/fii/",
    source_label: "B3 — Fundos Imobiliários",
    steps: [
      {
        step: "Checar se o fundo cumpre a regra de pulverização (100+ cotistas)",
        detail:
          "A Lei 14.754/2023 elevou o mínimo de 50 para 100 cotistas e limitou a concentração familiar a 30% das cotas.",
      },
      {
        step: "Declarar rendimentos em Rendimentos Isentos (código 99 ou 26)",
        detail:
          "Use os informes enviados pelos administradores (BTG, BRL Trust, XP, Itaú, etc.).",
      },
    ],
    need: [
      "Conta em corretora na B3",
      "Informes de rendimentos dos administradores de cada FII/Fiagro",
    ],
    watch_out_for: [
      "A isenção cobre apenas os rendimentos distribuídos; se você vender cotas de FII/Fiagro com lucro, paga 20% de IR sobre o ganho de capital (sem faixa de isenção de R$ 20 mil).",
    ],
    related: ["lci-lca-isentas", "debentures-incentivadas-fi-infra", "aluguel-despesas-dedutiveis", "compensacao-prejuizo-bolsa"],
  },
  {
    slug: "compensacao-prejuizo-bolsa",
    name: "Compensação de prejuízos acumulados em bolsa e investimentos no exterior",
    short_name: "Compensação de prejuízo (Bolsa)",
    summary:
      "Prejuízos realizados na venda de ações, FIIs, BDRs, ETFs, opções ou ativos no exterior podem ser carregados sem prazo de validade para abater futuros lucros tributáveis da mesma categoria.",
    answer:
      "Em 2026: economiza 15% a 20% sobre o prejuízo compensado (ex.: R$ 7.500 em R$ 50 mil de prejuízo), desde que registrado na DIRPF.",
    topic: "investimentos",
    kind: "compensacao",
    done_by: "voce",
    up_to: 7500,
    worked_on: "15% poupados sobre R$ 50.000 de prejuízo compensado",
    rate: 0.15,
    worth: "15% a 20% do prejuízo registrado",
    deadline: "2026-12-31",
    deadline_words: "Realizar até 31 dez / lançar na DIRPF até 31 mai",
    deadline_bucket: "31-dez",
    status: "open",
    for: ["investidor", "exterior"],
    who: "Investidores que encerraram operações com prejuízo em renda variável no Brasil ou em aplicações financeiras no exterior (Lei 14.754/2023).",
    law: "Lei nº 8.981/1995, art. 72; Lei nº 14.754/2023, art. 9º",
    law_url: "https://www.planalto.gov.br/ccivil_03/leis/l8981.htm",
    source: "https://www.gov.br/receitafederal/pt-br/assuntos/meu-imposto-de-renda/pagamento/renda-variavel",
    source_label: "Receita Federal — Compensação Renda Variável",
    steps: [
      {
        step: "Fazer tax-loss harvesting antes de 31 de dezembro (opcional)",
        detail:
          "Se você teve lucros tributáveis no ano (ex.: venda de ações > R$ 20k, ETFs, FIIs ou ativos no exterior) e possui posições no vermelho, realizar o prejuízo no mesmo mês ou antes de gerar o próximo lucro abate o DARF.",
      },
      {
        step: "Respeitar os compartimentos de compensação",
        detail:
          "No Brasil: operação comum compensa operação comum (ações, ETFs, BDRs, opções); day trade só compensa day trade; FII só compensa FII/Fiagro. No exterior (Lei 14.754): lucros e prejuízos de todas as aplicações financeiras no exterior se compensam entre si na ficha anual.",
      },
      {
        step: "Declarar o saldo negativo na aba Renda Variável da DIRPF",
        detail:
          "O prejuízo só sobrevive para os anos seguintes se constar na declaração do ano em que aconteceu.",
      },
    ],
    need: [
      "Notas de corretagem e controle mensal de preço médio",
      "Aba Renda Variável / Aplicações no Exterior preenchida na DIRPF",
    ],
    watch_out_for: [
      "Prejuízo em venda comum de ações abaixo de R$ 20 mil no mês ainda pode ser compensado contra lucros tributáveis futuros!",
      "Você não pode compensar prejuízo de ações brasileiras contra lucro de ações nos EUA (ou vice-versa).",
    ],
    related: ["acoes-isencao-20k-mes", "fiis-fiagros-isentos", "exterior-compensacao-imposto"],
  },
  {
    slug: "cripto-isencao-35k-mes",
    name: "Isenção mensal de até R$ 35.000 em criptoativos (corretoras nacionais)",
    short_name: "Cripto até R$ 35 mil/mês (BR)",
    summary:
      "Ganhos na venda ou permuta de criptomoedas mantidas em corretoras brasileiras (ou autocustódia no país) são isentos nos meses em que o total alienado ficar até R$ 35.000.",
    answer:
      "Em 2026: economiza até R$ 31.500/ano (15% sobre R$ 17.500/mês de lucro fatiado em vendas até R$ 35 mil/mês), controlado mês a mês.",
    topic: "investimentos",
    kind: "isencao",
    done_by: "voce",
    up_to: 31500,
    worked_on: "15% sobre lucro de R$ 210.000/ano em vendas mensais até R$ 35 mil",
    rate: 0.15,
    worth: "0% até R$ 35 mil/mês (exchanges BR)",
    deadline: null,
    deadline_words: "Último dia de cada mês",
    deadline_bucket: "mensal",
    status: "open",
    for: ["investidor"],
    who: "Investidores pessoa física que negociam Bitcoin, Ethereum e outros criptoativos exclusivamente em exchanges domiciliadas no Brasil ou autocustódia nacional.",
    law: "Lei nº 9.250/1995, art. 22, II; Lei nº 14.754/2023",
    law_url: "https://www.planalto.gov.br/ccivil_03/leis/l9250.htm",
    source: "https://www.gov.br/receitafederal/pt-br/assuntos/orientacao-tributaria/declaracoes-e-demonstrativos/criptoativos",
    source_label: "Receita Federal — Criptoativos",
    steps: [
      {
        step: "Operar em exchange com CNPJ no Brasil",
        detail:
          "Exchanges estrangeiras (sem sede/custódia nacional) passaram à tributação anual de 15% da Lei 14.754/2023, sem faixa de isenção de R$ 35 mil.",
      },
      {
        step: "Somar vendas e trocas (cripto-cripto) no mês",
        detail:
          "Trocar BTC por USDT ou ETH conta como alienação para o limite mensal de R$ 35.000.",
      },
      {
        step: "Declarar em Rendimentos Isentos (código 05)",
        detail:
          "Lance o lucro isento em “Ganho de capital na alienação de bem, direito ou conjunto de bens de mesma natureza, até R$ 35.000,00”.",
      },
    ],
    need: [
      "Extratos mensais da corretora brasileira",
      "Controle de custo de aquisição em reais",
    ],
    watch_out_for: [
      "O limite de R$ 35 mil soma todos os criptoativos vendidos no mês (não é R$ 35 mil por moeda).",
      "Acima de R$ 35 mil no mês em corretora nacional, o imposto (15% a 22,5%) vence até o último dia útil do mês seguinte via GCAP.",
    ],
    related: ["acoes-isencao-20k-mes", "compensacao-prejuizo-bolsa"],
  },
  {
    slug: "isencao-imovel-180-dias",
    name: "Isenção de ganho de capital ao reinvestir em imóvel residencial (180 dias)",
    short_name: "Reinvestimento imóvel (180 dias)",
    summary:
      "Ao vender um imóvel residencial no Brasil e usar o dinheiro para comprar outro(s) imóvel(is) residencial(is) no país em até 180 dias — ou quitar financiamento residencial já existente — o ganho de capital fica isento de IR.",
    answer:
      "Em 2026: economiza até R$ 150.000 em uma venda com R$ 1 milhão de lucro (15% de ganho de capital zerados), com prazo rígido de 180 dias.",
    topic: "imoveis",
    kind: "isencao",
    done_by: "voce",
    up_to: 150000,
    worked_on: "15% sobre R$ 1.000.000 de ganho de capital reinvestido",
    rate: 0.15,
    worth: "Até 100% do ganho de capital",
    deadline: null,
    deadline_words: "Em até 180 dias após o contrato",
    deadline_bucket: "180-dias",
    status: "open",
    for: ["imovel", "familia", "alta-renda"],
    who: "Pessoas físicas residentes no Brasil que vendem imóvel residencial e não utilizaram essa mesma isenção nos últimos 5 anos.",
    law: "Lei nº 11.196/2005, art. 39; IN RFB nº 2.070/2022",
    law_url: "https://www.planalto.gov.br/ccivil_03/_ato2004-2006/2005/lei/l11196.htm",
    source: "https://www.gov.br/receitafederal/pt-br/assuntos/meu-imposto-de-renda/pagamento/ganho-de-capital",
    source_label: "Receita Federal — GCAP / Isenção 180 dias",
    steps: [
      {
        step: "Contar 180 dias corridos a partir da celebração do contrato",
        detail:
          "O prazo começa na assinatura do contrato/escritura da venda. Desde a IN RFB 2.070/2022, você também pode usar o recurso para quitar ou amortizar financiamento de imóvel residencial que já possui.",
      },
      {
        step: "Reinvestir o valor integral (ou proporcional)",
        detail:
          "Se você vender por R$ 800 mil e comprar outro por R$ 600 mil, 75% do ganho fica isento e você paga 15% apenas sobre os 25% não reinvestidos.",
      },
      {
        step: "Preencher o programa GCAP da Receita Federal",
        detail:
          "Informe a operação no GCAP marcando a opção de isenção de 180 dias e importe o arquivo para a DIRPF em maio.",
      },
    ],
    need: [
      "Contrato ou escritura de venda e de compra (com datas dentro de 180 dias)",
      "Comprovante de quitação/amortização (se usado em financiamento pré-existente)",
      "Programa GCAP",
    ],
    watch_out_for: [
      "Só pode ser usada uma vez a cada 5 anos (contados da última venda beneficiada).",
      "Não se aplica à venda de terreno nu, sala comercial ou vaga de garagem autônoma (nem à compra de terreno sem construção concluída dentro dos 180 dias).",
    ],
    related: ["isencao-imovel-440k", "fator-reducao-imovel-antigo", "reforma-custo-imovel"],
  },
  {
    slug: "isencao-imovel-440k",
    name: "Isenção de ganho de capital na venda de único imóvel até R$ 440.000",
    short_name: "Único imóvel até R$ 440 mil",
    summary:
      "Quem possui apenas um imóvel (residencial, comercial ou terreno) e o vende por até R$ 440.000 não paga nenhum Imposto de Renda sobre o lucro — sem precisar comprar outro imóvel.",
    answer:
      "Em 2026: economiza até R$ 45.000 (15% sobre R$ 300 mil de valorização), desde que não tenha vendido outro imóvel nos últimos 5 anos.",
    topic: "imoveis",
    kind: "isencao",
    done_by: "voce",
    up_to: 45000,
    worked_on: "15% sobre R$ 300.000 de lucro em venda até R$ 440 mil",
    rate: 0.15,
    worth: "Até R$ 45.000 (100% isento)",
    deadline: null,
    deadline_words: "No ato da venda / DIRPF até 31 mai",
    deadline_bucket: "qualquer-dia",
    status: "open",
    for: ["imovel", "familia"],
    who: "Pessoas físicas proprietárias de apenas um imóvel no Brasil ou no exterior (individual, em condomínio ou em comunhão) que não tenham vendido outro imóvel nos últimos 5 anos.",
    law: "Lei nº 9.250/1995, art. 23",
    law_url: "https://www.planalto.gov.br/ccivil_03/leis/l9250.htm",
    source: "https://www.gov.br/receitafederal/pt-br/assuntos/meu-imposto-de-renda/pagamento/ganho-de-capital",
    source_label: "Receita Federal — Único Imóvel",
    steps: [
      {
        step: "Confirmar que é o único imóvel do titular (e do casal em comunhão)",
        detail:
          "Inclui qualquer fração herdada ou imóvel em condomínio. Se houver dois coproprietários não casados em comunhão, o limite de R$ 440 mil aplica-se à parte de cada um.",
      },
      {
        step: "Preencher o GCAP e importar na DIRPF",
        detail:
          "O ganho isento entra em Rendimentos Isentos (código 06) e a baixa do imóvel é feita em Bens e Direitos.",
      },
    ],
    need: [
      "Escritura/contrato de venda até R$ 440.000",
      "Histórico de declarações comprovando único imóvel",
    ],
    watch_out_for: [
      "Se o valor da venda for R$ 440.001, a isenção é perdida integralmente (a menos que você use a regra dos 180 dias).",
      "Diferente da regra dos 180 dias, esta vale também para terreno, imóvel rural ou comercial.",
    ],
    related: ["isencao-imovel-180-dias", "fator-reducao-imovel-antigo", "reforma-custo-imovel"],
  },
  {
    slug: "fator-reducao-imovel-antigo",
    name: "Fatores de redução (FR1/FR2) e isenção para imóveis antigos",
    short_name: "Imóveis antigos (FR1 / FR2)",
    summary:
      "Imóveis comprados até 1969 têm 100% de isenção de ganho de capital; imóveis adquiridos entre 1970 e 1988 têm desconto progressivo de até 95%, e qualquer imóvel tem fatores automáticos de redução por tempo de posse (Lei 11.196/05).",
    answer:
      "Em 2026: pode reduzir o imposto sobre a venda de um imóvel antigo em 30% a 100%, calculado automaticamente no GCAP.",
    topic: "imoveis",
    kind: "aliquota-reduzida",
    done_by: "voce",
    up_to: 90000,
    worked_on: "exemplo de redução de 60% sobre R$ 150.000 de IR de ganho de capital",
    rate: 0.15,
    worth: "Redução de 30% a 100% do IR",
    deadline: null,
    deadline_words: "Apurado no GCAP no mês da venda",
    deadline_bucket: "mensal",
    status: "open",
    for: ["imovel", "aposentado", "familia"],
    who: "Proprietários que vendem imóveis adquiridos há muitos anos (especialmente antes de 1988 ou com mais de 10–20 anos de posse).",
    law: "Lei nº 7.713/1988, art. 18; Lei nº 11.196/2005, art. 40",
    law_url: "https://www.planalto.gov.br/ccivil_03/_ato2004-2006/2005/lei/l11196.htm",
    source: "https://www.gov.br/receitafederal/pt-br/assuntos/meu-imposto-de-renda/pagamento/ganho-de-capital",
    source_label: "Receita Federal — GCAP",
    steps: [
      {
        step: "Informar a data exata de aquisição no GCAP",
        detail:
          "O programa GCAP aplica automaticamente a tabela da Lei 7.713/88 (5% ao ano de 1988 para trás até 100% em 1969) e os fatores mensais FR1 (0,60% ao mês até 2005) e FR2 (0,35% ao mês desde 2005).",
      },
      {
        step: "Conferir a data de aquisição em imóveis herdados",
        detail:
          "A data de aquisição considerada é a data do óbito (abertura da sucessão), não a data em que o falecido comprou o bem.",
      },
    ],
    need: [
      "Matrícula atualizada do imóvel com data de aquisição",
      "Programa GCAP",
    ],
    watch_out_for: [
      "Nunca calcule 15% diretamente sobre (preço de venda − preço de compra) na mão — sem o GCAP você paga muito mais imposto do que deve.",
    ],
    related: ["reforma-custo-imovel", "isencao-imovel-180-dias", "isencao-imovel-440k"],
  },
  {
    slug: "reforma-custo-imovel",
    name: "Incorporação de reformas, ITBI, corretagem e juros ao custo do imóvel",
    short_name: "Reformas e ITBI no custo do imóvel",
    summary:
      "Gastos comprovados com reformas/benfeitorias, ITBI pago na compra, escritura, registro, juros do financiamento e comissão de corretagem na venda elevam o custo declarado e reduzem o imposto na venda.",
    answer:
      "Em 2026: economiza 15% de todo gasto documentado (ex.: R$ 22.500 poupados sobre R$ 150 mil em reformas, ITBI e corretagem).",
    topic: "imoveis",
    kind: "deducao",
    done_by: "voce",
    up_to: 22500,
    worked_on: "15% sobre R$ 150.000 de reformas, ITBI e corretagem",
    rate: 0.15,
    worth: "15% a 22,5% dos gastos somados",
    deadline: "2027-05-31",
    deadline_words: "Atualizar todo ano na DIRPF até 31 mai",
    deadline_bucket: "31-mai",
    status: "open",
    for: ["imovel", "familia"],
    who: "Proprietários que reformam imóveis, pagam financiamento imobiliário ou vendem via imobiliária.",
    law: "IN SRF nº 84/2001, art. 17",
    law_url: "https://normas.receita.fazenda.gov.br/",
    source: "https://www.gov.br/receitafederal/pt-br/assuntos/meu-imposto-de-renda",
    source_label: "Receita Federal — Custo de Aquisição",
    steps: [
      {
        step: "Guardar todas as notas fiscais de materiais e mão de obra",
        detail:
          "Inclua ITBI, taxas de cartório, prestações/juros do financiamento, materiais de construção, arquiteto e empreiteiro (com nota fiscal ou recibo com CPF).",
      },
      {
        step: "Somar os gastos ao valor do imóvel na DIRPF de cada ano",
        detail:
          "Na ficha Bens e Direitos, atualize a “Situação em 31/12” somando as benfeitorias do ano e descreva-as na discriminação.",
      },
      {
        step: "Abater a comissão de corretagem no GCAP na hora da venda",
        detail:
          "Os 5% ou 6% pagos à imobiliária são deduzidos diretamente do valor de venda no GCAP.",
      },
    ],
    need: [
      "Notas fiscais de reforma e materiais (guardar por 5 anos após a venda!)",
      "Guias de ITBI e recibos de cartório",
      "Nota fiscal da imobiliária na venda",
    ],
    watch_out_for: [
      "Móveis soltos, eletrodomésticos e pintura estética simples não entram como benfeitoria (móveis planejados fixos e obras estruturais entram).",
      "Você precisa guardar as notas até 5 anos DEPOIS da venda do imóvel, não apenas 5 anos após a reforma.",
    ],
    related: ["fator-reducao-imovel-antigo", "isencao-imovel-180-dias", "aluguel-despesas-dedutiveis"],
  },
  {
    slug: "aluguel-despesas-dedutiveis",
    name: "Exclusão de taxa de administração, IPTU e condomínio na receita de aluguel",
    short_name: "Abatimentos em aluguel",
    summary:
      "Na apuração mensal do aluguel recebido (Carnê-Leão), o proprietário pode descontar a taxa de administração da imobiliária, despesas de cobrança e IPTU/condomínio que tenham ficado a seu cargo.",
    answer:
      "Em 2026: economiza até R$ 3.300/ano para quem recebe R$ 10.000/mês de aluguel (10% de administração abatidos a 27,5%).",
    topic: "imoveis",
    kind: "deducao",
    done_by: "voce",
    up_to: 3300,
    worked_on: "taxa de 10% sobre R$ 120.000/ano de aluguel a 27,5%",
    rate: 0.275,
    worth: "Até 27,5% da taxa/IPTU",
    deadline: null,
    deadline_words: "Apuração mensal no Carnê-Leão",
    deadline_bucket: "mensal",
    status: "open",
    for: ["imovel", "aposentado"],
    who: "Proprietários pessoa física que alugam imóveis por meio de imobiliária ou plataformas digitais.",
    law: "Decreto nº 9.580/2018 (RIR), art. 42",
    law_url: "https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/decreto/D9580.htm",
    source: "https://www.gov.br/receitafederal/pt-br/assuntos/meu-imposto-de-renda/pagamento/carne-leao",
    source_label: "Receita Federal — Rendimentos de Aluguéis",
    steps: [
      {
        step: "Usar o valor líquido após taxa da imobiliária no Carnê-Leão",
        detail:
          "Se o inquilino paga R$ 5.000 e a imobiliária retém R$ 400 (8%), o rendimento tributável é R$ 4.600.",
      },
      {
        step: "Informar o pagamento da imobiliária na DIRPF",
        detail:
          "Lance a taxa de administração na ficha Pagamentos Efetuados (código 71 — Administrador de imóveis) para bater com a DIMOB da imobiliária.",
      },
    ],
    need: [
      "Demonstrativo mensal e informe anual da imobiliária",
      "Comprovantes de IPTU/condomínio pagos pelo locador (se aplicável)",
    ],
    watch_out_for: [
      "Se o inquilino for pessoa jurídica, a empresa já faz retenção de IRRF na fonte; confira se o informe considera o valor líquido.",
      "Para carteiras grandes de imóveis de locação, avalie o impacto da Reforma Tributária (LC 214/2025) sobre locação PF acima de 3 imóveis e R$ 240 mil/ano.",
    ],
    related: ["fiis-fiagros-isentos", "reforma-custo-imovel", "isencao-imovel-180-dias"],
  },
  {
    slug: "itcmd-previdencia-privada",
    name: "Isenção de ITCMD em previdência privada VGBL e PGBL na sucessão (Tema 1214 STF)",
    short_name: "VGBL/PGBL sem ITCMD (STF)",
    summary:
      "O Supremo Tribunal Federal definiu em repercussão geral (Tema 1214) que é inconstitucional cobrar ITCMD estadual sobre valores de VGBL e PGBL transmitidos aos beneficiários em caso de falecimento.",
    answer:
      "Em 2026: economiza de 4% a 8% de ITCMD estadual (até R$ 80.000 a cada R$ 1 milhão) além de liberar os recursos sem inventário.",
    topic: "heranca-e-sucessao",
    kind: "isencao",
    done_by: "voce",
    up_to: 80000,
    worked_on: "ITCMD de até 8% evitado sobre R$ 1.000.000 em VGBL/PGBL",
    rate: 0.08,
    worth: "4% a 8% (ITCMD zero) + sem inventário",
    deadline: null,
    deadline_words: "Qualquer época do ano",
    deadline_bucket: "qualquer-dia",
    status: "open",
    for: ["alta-renda", "aposentado", "familia", "investidor"],
    who: "Pessoas físicas fazendo planejamento sucessório para transmitir liquidez rápida aos herdeiros sem custos de inventário nem ITCMD.",
    law: "STF — Recurso Extraordinário 1.363.013 (Tema 1214)",
    law_url: "https://portal.stf.jus.br/",
    source: "https://portal.stf.jus.br/",
    source_label: "STF — Tema 1214 de Repercussão Geral",
    new_in_2025_law: true,
    steps: [
      {
        step: "Escolher plano VGBL/PGBL com beneficiários expressos",
        detail:
          "Indique os beneficiários e percentuais diretamente na proposta da seguradora (pode alterar a qualquer tempo).",
      },
      {
        step: "Respeitar a legítima dos herdeiros necessários",
        detail:
          "Evite desproporções que possam ser contestadas judicialmente como fraude à legítima (50% do patrimônio pertence aos herdeiros necessários).",
      },
    ],
    need: [
      "Apólice/certificado VGBL ou PGBL com cláusula de beneficiários atualizada",
    ],
    watch_out_for: [
      "Embora isento de ITCMD, o resgate pelo beneficiário ainda sofre incidência de Imposto de Renda conforme o regime do plano (tabela progressiva ou regressiva).",
      "Aportes vultosos feitos nos últimos dias de vida podem ser questionados em disputas familiares.",
    ],
    related: ["vgbl-tabela-regressiva", "seguro-vida-sucessao", "doacao-em-vida-itcmd"],
  },
  {
    slug: "seguro-vida-sucessao",
    name: "Seguro de vida resgatável/vitalício isento de IR, ITCMD e inventário",
    short_name: "Seguro de vida (IR e ITCMD zero)",
    summary:
      "A indenização paga aos beneficiários de seguro de vida não entra em inventário, não paga ITCMD estadual e é 100% isenta de Imposto de Renda (inclusive não responde por dívidas do segurado).",
    answer:
      "Em 2026: economiza até R$ 80.000 em ITCMD + custas de inventário a cada R$ 1 milhão de capital segurado, com liquidez em até 30 dias.",
    topic: "heranca-e-sucessao",
    kind: "isencao",
    done_by: "voce",
    up_to: 80000,
    worked_on: "ITCMD (até 8%) evitado sobre R$ 1.000.000 de indenização",
    rate: 0.08,
    worth: "IR 0% + ITCMD 0% + sem inventário",
    deadline: null,
    deadline_words: "Qualquer época do ano",
    deadline_bucket: "qualquer-dia",
    status: "open",
    for: ["familia", "alta-renda", "socio-empresa"],
    who: "Famílias com patrimônio imobilizado (imóveis/empresas) que precisam garantir liquidez imediata para pagar o ITCMD e os custos do inventário.",
    law: "Lei nº 7.713/1988, art. 6º, VII; Código Civil, art. 794",
    law_url: "https://www.planalto.gov.br/ccivil_03/leis/2002/l10406compilada.htm",
    source: "https://www.gov.br/susep/pt-br",
    source_label: "Código Civil art. 794 / SUSEP",
    steps: [
      {
        step: "Dimensionar o capital segurado para cobrir ITCMD + custos",
        detail:
          "Estime entre 10% e 15% do patrimônio imobilizado para que os herdeiros não precisem vender imóveis com deságio durante o inventário.",
      },
      {
        step: "Manter beneficiários atualizados na apólice",
        detail:
          "O pagamento costuma ocorrer em até 30 dias após entrega dos documentos à seguradora.",
      },
    ],
    need: ["Apólice vigente em seguradora autorizada pela SUSEP"],
    watch_out_for: [
      "Se o titular resgatar o seguro em vida (no modelo resgatável), eventual rendimento acima dos prêmios pagos sofre IR.",
    ],
    related: ["itcmd-previdencia-privada", "doacao-em-vida-itcmd"],
  },
  {
    slug: "doacao-em-vida-itcmd",
    name: "Doação anual aproveitando isenção estadual de ITCMD e reserva de usufruto",
    short_name: "Doação em vida (ITCMD)",
    summary:
      "Vários estados concedem isenção anual de ITCMD para doações até um teto por donatário (ex.: 2.500 UFESPs/ano em SP ≈ R$ 92 mil por filho/ano) e permitem doar imóveis com reserva de usufruto.",
    answer:
      "Em 2026: economiza de R$ 3.700 a R$ 15.000/ano por herdeiro em ITCMD (além de evitar alíquotas progressivas mais altas no inventário).",
    topic: "heranca-e-sucessao",
    kind: "estrutura",
    done_by: "advogado",
    up_to: 15000,
    worked_on: "ITCMD evitado em doações anuais fracionadas dentro da faixa isenta/inicial",
    rate: 0.04,
    worth: "Até 4%–8% poupados por ano/herdeiro",
    deadline: "2026-12-31",
    deadline_words: "Cota anual renova em 1º de janeiro",
    deadline_bucket: "31-dez",
    status: "open",
    for: ["familia", "alta-renda", "imovel", "aposentado"],
    who: "Pais e avós que desejam antecipar patrimônio aos herdeiros reduzindo o ITCMD progressivo (obrigatório após a EC 132/2023) e o custo de inventário.",
    law: "EC nº 132/2023; LC nº 227/2026 (ITCMD progressivo e valor de mercado); Legislações Estaduais",
    law_url: "https://www.planalto.gov.br/ccivil_03/constituicao/emendas/emc/emc132.htm",
    source: "https://www.gov.br/receitafederal/pt-br",
    source_label: "SEFAZ Estadual / LC 227/2026",
    new_in_2025_law: true,
    in_2027: {
      line: "A LC nº 227/2026 consolidou as normas gerais do ITCMD progressivo (até 8%) e a apuração de quotas de holdings fechadas a valor de mercado dos ativos + goodwill, pressionando estados a atualizarem suas tabelas.",
      amount: "Progressividade + valor de mercado (LC 227/2026)",
      cite: "LC nº 227/2026",
      source: "https://www.planalto.gov.br/ccivil_03/constituicao/emendas/emc/emc132.htm",
    },
    steps: [
      {
        step: "Consultar a faixa isenta de doação no seu estado",
        detail:
          "Em SP, cada doador pode doar até 2.500 UFESPs/ano por donatário com ITCMD zero; em outros estados a isenção ou alíquota mínima varia — selecione sua UF no topo da página.",
      },
      {
        step: "Formalizar contrato de doação ou escritura com usufruto",
        detail:
          "Para dinheiro, um contrato simples e declaração no IRPF de doador e donatário (isento de IRPF) bastam. Para imóveis, faça escritura pública com cláusula de usufruto vitalício.",
      },
      {
        step: "Transmitir pelo valor histórico declarado (IRPF zero)",
        detail:
          "Doar imóvel pelo valor constante na DIRPF do doador evita pagar ganho de capital de 15% na transferência.",
      },
    ],
    need: [
      "Declaração de ITCMD na SEFAZ estadual (mesmo quando isento)",
      "Registro no IRPF de quem doa (Doações Efetuadas) e de quem recebe (Rendimentos Isentos)",
    ],
    watch_out_for: [
      "A EC 132/2023 tornou obrigatória a progressividade do ITCMD em todos os estados (até 8%); planejar doações graduais evita cair nas faixas superiores.",
      "Doações acima da parte disponível devem respeitar a igualdade entre herdeiros necessários (adiantamento de legítima).",
    ],
    related: ["itcmd-previdencia-privada", "seguro-vida-sucessao", "fator-reducao-imovel-antigo"],
  },
];
