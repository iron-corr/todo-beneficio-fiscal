import type { TaxBreak } from "./types";

export const BREAKS_LOOPHOLES_INVEST: TaxBreak[] = [
  {
    slug: "tax-gain-harvesting-acoes-20k",
    name: "Tax-Gain Harvesting em ações (subir o preço médio com IR zero — sem wash-sale rule)",
    short_name: "Tax-Gain Harvesting (B3)",
    summary:
      "Diferente dos EUA, o Brasil não proíbe recomprar a mesma ação após realizar lucro isento: vender até R$ 19.900/mês em ações valorizadas e recomprar no pregão seguinte (D+1) atualiza seu preço médio para cima e evita pagar 15% quando precisar vender tudo.",
    answer:
      "Em 2026: permite travar até R$ 18.000+/ano de imposto economizado ao longo do tempo (sem sair da sua posição de longo prazo em bolsa).",
    topic: "investimentos",
    kind: "isencao",
    done_by: "voce",
    up_to: 18000,
    worked_on: "15% poupados sobre R$ 120.000 de ganho travado em 12 meses de vendas < R$ 20k",
    rate: 0.15,
    worth: "Trava lucro isento e sobe preço médio",
    deadline: null,
    deadline_words: "Executar até o último pregão de cada mês",
    deadline_bucket: "mensal",
    status: "open",
    for: ["investidor", "alta-renda"],
    who: "Investidores de longo prazo em ações brasileiras na B3 que acumulam grande valorização e querem evitar pagar 15% numa venda futura acima de R$ 20 mil.",
    law: "Lei nº 11.033/2004, art. 3º, I (ausência de regra de wash-sale para lucro isento)",
    law_url: "https://www.planalto.gov.br/ccivil_03/_ato2004-2006/2004/lei/l11033.htm",
    source: "https://www.gov.br/receitafederal/pt-br/assuntos/meu-imposto-de-renda/pagamento/renda-variavel",
    source_label: "Lei 11.033/2004 — Operações Comuns B3",
    steps: [
      {
        step: "Vender até R$ 19.500 em ações com lucro no mês (margem de segurança)",
        detail:
          "Deixe uma folga abaixo de R$ 20.000 somando TODAS as corretoras para nunca estourar o teto por centavos.",
      },
      {
        step: "Recomprar somente no pregão seguinte (D+1) — NUNCA no mesmo dia!",
        detail:
          "Se você vender e recomprar a mesma ação no mesmo dia, a operação vira Day Trade (tributado em 20% sem isenção de R$ 20 mil!). Espere o pregão do dia útil seguinte para recomprar.",
      },
      {
        step: "Atualizar o novo preço médio e lançar o lucro em Rendimentos Isentos (código 20)",
        detail:
          "O custo de aquisição sobe para o preço da recompra, reduzindo drasticamente o imposto numa liquidação futura da carteira.",
      },
    ],
    need: [
      "Corretora com corretagem zero em ações (emolumentos da B3 custam ~0,03%)",
      "Controle rigoroso de preço médio por ativo",
    ],
    watch_out_for: [
      "NUNCA venda e recompre o mesmo ticker no mesmo pregão — isso caracteriza Day Trade (20% de IR sem isenção).",
      "Se você tiver prejuízo acumulado em bolsa, realizar lucro isento abaixo de R$ 20k NÃO consome seu prejuízo compensável — seu crédito de prejuízo fica intacto!",
    ],
    related: ["acoes-isencao-20k-mes", "compensacao-prejuizo-bolsa"],
  },
  {
    slug: "lcd-lig-isentas-irpfm",
    name: "LCD (BNDES — Lei 14.937/2024) e LIG (Dupla Garantia) — Renda fixa isenta e fora do IRPFM",
    short_name: "LCD (BNDES) e LIG isentas",
    summary:
      "A nova Letra de Crédito do Desenvolvimento (LCD, emitida pelo BNDES e bancos de desenvolvimento) e a Letra Imobiliária Garantida (LIG, com dupla garantia em patrimônio separado) oferecem isenção total de IRPF para pessoas físicas e proteção frente ao IRPFM.",
    answer:
      "Em 2026: economiza até R$ 15.000/ano a cada R$ 1 milhão investido a 10% a.a. (15% a 22,5% de IR zerados), com risco de crédito soberano/duplo.",
    topic: "investimentos",
    kind: "isencao",
    done_by: "voce",
    up_to: 15000,
    worked_on: "15% poupados sobre R$ 100.000 de rendimento anual em LCD/LIG",
    rate: 0.15,
    worth: "0% de IRPF (e excluídas do IRPFM)",
    deadline: null,
    deadline_words: "Qualquer época do ano",
    deadline_bucket: "qualquer-dia",
    status: "open",
    for: ["investidor", "alta-renda", "aposentado"],
    who: "Investidores pessoa física em busca de renda fixa isenta com perfil de risco institucional (BNDES na LCD ou carteira imobiliária segregada na LIG, útil acima do teto do FGC).",
    law: "Lei nº 14.937/2024 (LCD); Lei nº 13.097/2015 (LIG); Lei nº 15.270/2025",
    law_url: "https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2024/lei/L14937.htm",
    source: "https://www.bcb.gov.br/",
    source_label: "Lei 14.937/2024 / Resolução CMN 5.169/2024",
    new_in_2025_law: true,
    steps: [
      {
        step: "Acessar emissões de LCD e LIG via corretoras e private banks",
        detail:
          "A LCD tem vencimento mínimo de 12 meses e risco BNDES/bancos de desenvolvimento (sem depender do limite de R$ 250 mil do FGC); a LIG possui patrimônio de afetação de créditos imobiliários além da garantia do banco emissor.",
      },
      {
        step: "Comparar o retorno equivalente ao CDB (gross-up) e o impacto no IRPFM",
        detail:
          "Para investidores com renda acima de R$ 600 mil/ano, a exclusão da base do IRPFM aumenta ainda mais o spread líquido frente a títulos públicos ou CDBs.",
      },
    ],
    need: ["Conta em corretora ou banco distribuidor de títulos incentivados"],
    watch_out_for: [
      "Nem LCD nem LIG possuem cobertura do FGC — a segurança vem do emissor (BNDES/fomento na LCD; dupla garantia + patrimônio separado na LIG).",
      "Pessoas jurídicas pagam 15% de IR sobre LCD — a isenção total é restrita à Pessoa Física.",
    ],
    related: ["lci-lca-isentas", "debentures-incentivadas-fi-infra", "redutor-irpfm-34-porcento"],
  },
  {
    slug: "fip-ie-fip-pdi-aliquota-zero",
    name: "FIP-IE e FIP-PD&I — Alíquota zero de IR nos dividendos e na venda das cotas",
    short_name: "FIP-IE / FIP-PD&I (IR zero)",
    summary:
      "Fundos de Investimento em Participações em Infraestrutura (FIP-IE) e Pesquisa/Inovação (FIP-PD&I) têm alíquota ZERO de IR para pessoas físicas tanto nos rendimentos distribuídos quanto no ganho de capital na venda das cotas — e ficaram livres do come-cotas e do IRPFM.",
    answer:
      "Em 2026: zera 15% a 20% de imposto sobre lucros e proventos de projetos de energia, rodovias, saneamento e inovação (ex.: R$ 22.500 poupados sobre R$ 150 mil de ganho).",
    topic: "investimentos",
    kind: "isencao",
    done_by: "voce",
    up_to: 22500,
    worked_on: "15% poupados sobre R$ 150.000 de proventos e ganho de capital em FIP-IE",
    rate: 0,
    worth: "0% nos rendimentos e 0% na venda",
    deadline: null,
    deadline_words: "Qualquer época do ano",
    deadline_bucket: "qualquer-dia",
    status: "open",
    for: ["investidor", "alta-renda"],
    who: "Investidores qualificados (e público geral em FIP-IEs listados elegíveis) pessoa física e investidores não residentes (fora de paraíso fiscal).",
    law: "Lei nº 11.478/2007; Lei nº 14.711/2023; Lei nº 15.270/2025",
    law_url: "https://www.planalto.gov.br/ccivil_03/_ato2007-2010/2007/lei/l11478.htm",
    source: "https://www.b3.com.br/",
    source_label: "Lei 11.478/2007 / B3",
    steps: [
      {
        step: "Conferir os tickers de FIP-IE listados na B3",
        detail:
          "Diferente de FIIs (que pagam 20% na venda da cota), o FIP-IE oferece alíquota 0% também no ganho de capital na venda em bolsa.",
      },
      {
        step: "Verificar o enquadramento do fundo (mínimo de 5 cotistas, teto de 40% por cotista)",
        detail:
          "A Lei 14.711/2023 modernizou e flexibilizou as regras de desenquadramento, ampliando a segurança jurídica desses fundos.",
      },
    ],
    need: [
      "Conta em corretora na B3 (alguns FIP-IE exigem declaração de Investidor Qualificado: R$ 1M+ ou certificação)",
    ],
    watch_out_for: [
      "FIP-IE investe em equity (ações) de projetos de infraestrutura — tem volatilidade de renda variável e risco de obra/regulação, diferente de renda fixa.",
    ],
    related: ["debentures-incentivadas-fi-infra", "fip-fidc-fia-sem-come-cotas", "lci-lca-isentas"],
  },
  {
    slug: "etf-renda-fixa-15-dia-um",
    name: "ETFs de Renda Fixa na B3 — Alíquota de 15% desde o Dia 1 e sem come-cotas (Lei 13.043/2014)",
    short_name: "ETF de Renda Fixa (15% no Dia 1)",
    summary:
      "Enquanto CDBs, Tesouro Direto e fundos DI cobram 22,5% nos primeiros 6 meses (e fundos têm come-cotas semestral), ETFs de renda fixa na B3 com carteira de prazo médio > 720 dias pagam alíquota fixa de 15% desde o 1º dia, sem IOF e sem come-cotas!",
    answer:
      "Em 2026: economiza até 7,5 pontos percentuais de IR em caixa de curto/médio prazo (ex.: R$ 7.500 poupados sobre R$ 100 mil de rendimento em 6 meses) + efeito composto sem come-cotas no longo prazo.",
    topic: "investimentos",
    kind: "aliquota-reduzida",
    done_by: "voce",
    up_to: 7500,
    worked_on: "7,5 p.p. (22,5% → 15%) sobre R$ 100.000 de rendimento de curto prazo",
    rate: 0.15,
    worth: "15% no Dia 1 · IOF 0% · Sem come-cotas",
    deadline: null,
    deadline_words: "Retido na fonte na venda em bolsa",
    deadline_bucket: "qualquer-dia",
    status: "open",
    for: ["investidor", "alta-renda", "socio-empresa"],
    who: "Pessoas físicas e empresas (caixa PJ!) que precisam de liquidez de curto/médio prazo (1 a 720 dias) ou exposição a Tesouro IPCA+ (IMAB11, B5P211) e Selic (LFTB11) sem come-cotas nem IOF.",
    law: "Lei nº 13.043/2014, art. 2º",
    law_url: "https://www.planalto.gov.br/ccivil_03/_ato2011-2014/2014/lei/l13043.htm",
    source: "https://www.b3.com.br/pt_br/produtos-e-servicos/negociacao/renda-fixa/etf-de-renda-fixa.htm",
    source_label: "B3 — ETFs de Renda Fixa",
    steps: [
      {
        step: "Conferir o Prazo Médio de Repactuação da Carteira (PMRC) do ETF",
        detail:
          "Para garantir alíquota fixa de 15% desde o 1º dia, o PMRC do ETF precisa ser superior a 720 dias (ex.: ETFs de IMA-B, IRFM ou Selic/LFT longa estruturados com PMRC > 720 dias).",
      },
      {
        step: "Vantagem extra: zero IOF em resgates abaixo de 30 dias",
        detail:
          "Ao contrário de CDB e Tesouro Selic (onde o IOF come até 96% do lucro nos primeiros 29 dias), ETFs negociados em bolsa não sofrem tabela regressiva de IOF.",
      },
      {
        step: "Sem trabalho de DARF: o IR de 15% é retido na fonte pela corretora",
        detail:
          "A própria corretora calcula e retém o IR sobre o lucro no momento da venda.",
      },
    ],
    need: ["Conta em corretora na B3"],
    watch_out_for: [
      "Cheque sempre o PMRC atual na lâmina da gestora: ETFs de renda fixa com PMRC até 180 dias pagam 25% fixos, e entre 181 e 720 dias pagam 20% fixos.",
      "Prejuízos em ETFs de renda fixa não compensam lucros de ações em bolsa.",
    ],
    related: ["lci-lca-isentas", "fip-fidc-fia-sem-come-cotas", "debentures-incentivadas-fi-infra"],
  },
  {
    slug: "fip-fidc-fia-sem-come-cotas",
    name: "Fundos “Entidade de Investimento” (FIA, FIP e FIDC) — Diferimento total sem come-cotas (Lei 14.754/2023)",
    short_name: "FIA / FIP / FIDC (Sem come-cotas)",
    summary:
      "Mesmo após a Lei 14.754/2023 criar come-cotas em fundos fechados/exclusivos, Fundos de Ações (FIA — mínimo 67% em ações) e FIPs/FIDCs/FIAs classificados como “Entidade de Investimento” (gestão profissional) permanecem 100% livres do come-cotas semestral!",
    answer:
      "Em 2026: permite compor juros sobre o imposto diferido por décadas e pagar 15% apenas no resgate final (ganho de capital composto enorme em horizontes de 10+ anos).",
    topic: "investimentos",
    kind: "diferimento",
    done_by: "contador",
    up_to: 45000,
    worked_on: "efeito composto de diferir 15% de come-cotas semestral em carteira de R$ 2M",
    rate: 0.15,
    worth: "15% só no resgate (0% come-cotas)",
    deadline: null,
    deadline_words: "Qualquer época do ano",
    deadline_bucket: "qualquer-dia",
    status: "open",
    for: ["investidor", "alta-renda", "socio-empresa"],
    who: "Investidores de longo prazo em ações (FIA) e famílias/investidores profissionais estruturando fundos fechados (FIP/FIDC/FIA) sob regras da Resolução CMN 5.111/2023.",
    law: "Lei nº 14.754/2023, arts. 18 a 23; Resolução CMN nº 5.111/2023",
    law_url: "https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2023/lei/L14754.htm",
    source: "https://www.bcb.gov.br/",
    source_label: "Lei 14.754/2023 / CMN 5.111/2023",
    steps: [
      {
        step: "Para varejo: usar FIAs (≥ 67% ações) ou ETFs de ações/renda fixa",
        detail:
          "FIAs abertos nunca tiveram come-cotas e pagam alíquota única de 15% (independentemente do prazo), permitindo rebalancear ações internamente sem pagar imposto a cada giro.",
      },
      {
        step: "Para grandes patrimônios: estruturar FIP/FIDC/FIA como Entidade de Investimento",
        detail:
          "A Resolução CMN 5.111/2023 define os critérios (gestor profissional discricionário com poderes reais de decisão) que mantêm o fundo fechado livre do come-cotas de maio/novembro.",
      },
    ],
    need: ["Verificação no regulamento do fundo sobre enquadramento como Entidade de Investimento / FIA"],
    watch_out_for: [
      "Fundos multimercado e de renda fixa comuns (e fundos exclusivos patrimoniais sem gestão discricionária profissional) agora sofrem come-cotas semestral obrigatório em maio e novembro.",
    ],
    related: ["fip-ie-fip-pdi-aliquota-zero", "etf-renda-fixa-15-dia-um", "vgbl-tabela-regressiva"],
  },
  {
    slug: "cpr-financeira-cdca-cda-wa",
    name: "CPR Financeira, CDCA, CDA e WA — Títulos diretos do agronegócio isentos de IRPF",
    short_name: "CPR Financeira / CDCA / CDA / WA",
    summary:
      "Além de LCA e CRA, a Lei 11.033/2004 concede isenção total de Imposto de Renda para pessoas físicas sobre os rendimentos de Certificados de Direitos Creditórios do Agronegócio (CDCA), Certificados de Depósito Agropecuário (CDA), Warrants (WA) e CPR Financeira.",
    answer:
      "Em 2026: zera 15% a 22,5% de IR sobre títulos diretos de crédito agropecuário (ex.: R$ 15.000/ano poupados em R$ 100 mil de retorno).",
    topic: "investimentos",
    kind: "isencao",
    done_by: "voce",
    up_to: 15000,
    worked_on: "15% poupados sobre R$ 100.000 de juros anuais em títulos agro isentos",
    rate: 0.15,
    worth: "0% de IR para Pessoa Física",
    deadline: null,
    deadline_words: "Qualquer época do ano",
    deadline_bucket: "qualquer-dia",
    status: "open",
    for: ["investidor", "produtor-rural", "alta-renda"],
    who: "Investidores pessoa física em plataformas de crédito agropecuário, cooperativas e corretoras que distribuem CPR Financeira, CDCA, CDA e WA.",
    law: "Lei nº 11.033/2004, art. 3º, IV; Lei nº 11.076/2004",
    law_url: "https://www.planalto.gov.br/ccivil_03/_ato2004-2006/2004/lei/l11033.htm",
    source: "https://www.b3.com.br/",
    source_label: "Lei 11.033/2004 / Lei 11.076/2004",
    steps: [
      {
        step: "Confirmar registro em depositária autorizada (B3 / CERC) e liquidação financeira",
        detail:
          "A CPR com liquidação financeira negociada no mercado financeiro sob os requisitos legais goza da isenção para pessoa física.",
      },
      {
        step: "Avaliar garantias reais (alienação fiduciária de safra/terra) e risco de crédito",
        detail:
          "Esses títulos não têm garantia do FGC, por isso oferecem taxas maiores — avalie lastro e pulverização.",
      },
    ],
    need: ["Conta em corretora, cooperativa ou plataforma regulada pela CVM"],
    watch_out_for: [
      "Não possuem cobertura do FGC e podem ter baixa liquidez antes do vencimento.",
    ],
    related: ["lci-lca-isentas", "fiis-fiagros-isentos", "produtor-rural-base-20"],
  },
  {
    slug: "etf-irlandes-ucits-estate-tax",
    name: "ETFs Irlandeses (UCITS de acumulação) — Metade do imposto em dividendos EUA e blindagem do Estate Tax de 40%",
    short_name: "ETFs Irlandeses (UCITS)",
    summary:
      "Investir em ações americanas/globais por meio de ETFs domiciliados na Irlanda (padrão UCITS de acumulação, ex.: VWRA, CSPX) reduz o imposto americano na fonte sobre dividendos de 30% para 15%, acumula sem gerar IR anual no Brasil e elimina o Estate Tax americano de até 40% acima de US$ 60 mil!",
    answer:
      "Em 2026: economiza até 40% do patrimônio na sucessão (US$ 176.000 em uma carteira de US$ 500k nos EUA) + 50% de economia vitalícia no IR sobre dividendos americanos.",
    topic: "agro-e-exterior",
    kind: "estrutura",
    done_by: "voce",
    up_to: 120000,
    worked_on: "economia de imposto sucessório (40% EUA) + 15 p.p. em dividendos no longo prazo",
    rate: 0.15,
    worth: "Dividendos 30%→15% + Estate Tax 0%",
    deadline: null,
    deadline_words: "Na escolha dos ativos no exterior",
    deadline_bucket: "qualquer-dia",
    status: "open",
    for: ["investidor", "exterior", "alta-renda"],
    who: "Brasileiros que investem em S&P 500 ou mercado global no exterior (especialmente carteiras acima de US$ 60.000 — limite de isenção do Estate Tax dos EUA para não residentes).",
    law: "Tratado Tributário EUA–Irlanda; IRC § 2104 (EUA); Lei nº 14.754/2023 (Brasil)",
    law_url: "https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2023/lei/L14754.htm",
    source: "https://www.gov.br/receitafederal/pt-br",
    source_label: "Lei 14.754/2023 / Tratado EUA–Irlanda",
    steps: [
      {
        step: "Abrir conta em corretora internacional com acesso à Bolsa de Londres (LSE)",
        detail:
          "Corretoras como Interactive Brokers dão acesso direto a ETFs irlandeses cotados em dólar na LSE (ex.: CSPX para S&P 500, VWRA para ações globais).",
      },
      {
        step: "Preferir a classe “Accumulating” (acumulação de dividendos)",
        detail:
          "O fundo reinveste automaticamente os dividendos (já tributados em apenas 15% pelo tratado Irlanda-EUA, em vez de 30%) sem distribuir caixa tributável todo trimestre — no Brasil (Lei 14.754/2023), você só paga 15% quando vender as cotas!",
      },
      {
        step: "Evitar o gatilho do Estate Tax de US$ 60.000 nos EUA",
        detail:
          "Por terem domicílio na Irlanda (non-US situs), esses ETFs não entram no imposto de herança americano de 18% a 40% caso o titular faleça.",
      },
    ],
    need: [
      "Conta em corretora global com acesso a bolsas europeias (LSE / Xetra)",
      "Declaração na ficha Bens e Direitos / Aplicações no Exterior na DIRPF",
    ],
    watch_out_for: [
      "No Brasil, a venda de ETFs irlandeses continua sujeita a 15% sobre o ganho de capital (em reais) na declaração anual (Lei 14.754/2023) e a eventual ITCMD estadual na sucessão brasileira.",
    ],
    related: ["exterior-compensacao-imposto", "conta-nao-remunerada-exterior-cambio", "compensacao-prejuizo-bolsa"],
  },
  {
    slug: "conta-nao-remunerada-exterior-cambio",
    name: "Variação cambial 100% isenta em conta não remunerada no exterior e papel-moeda até US$ 5.000/ano",
    short_name: "Câmbio isento em conta no exterior",
    summary:
      "A Lei 14.754/2023 garante isenção total de IRPF sobre o ganho de variação cambial de depósitos mantidos em conta-corrente ou cartão de débito não remunerados em banco no exterior (sem teto!) — além de até US$ 5.000/ano em moeda estrangeira em espécie.",
    answer:
      "Em 2026: economiza 15% sobre toda valorização do dólar/euro mantido em conta corrente não remunerada no exterior (ex.: R$ 15.000 poupados em R$ 100 mil de ganho cambial).",
    topic: "agro-e-exterior",
    kind: "isencao",
    done_by: "voce",
    up_to: 15000,
    worked_on: "15% poupados sobre R$ 100.000 de variação cambial em conta não remunerada",
    rate: 0,
    worth: "0% de IR sobre variação cambial",
    deadline: null,
    deadline_words: "Qualquer época do ano",
    deadline_bucket: "qualquer-dia",
    status: "open",
    for: ["exterior", "investidor", "alta-renda"],
    who: "Brasileiros que guardam dólares ou euros para viagens, proteção cambial ou despesas internacionais em contas globais não remuneradas (ex.: Nomad, Wise, Inter Global, bancos nos EUA/Europa).",
    law: "Lei nº 14.754/2023, art. 3º, §§ 4º e 5º",
    law_url: "https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2023/lei/L14754.htm",
    source: "https://www.gov.br/receitafederal/pt-br/assuntos/meu-imposto-de-renda",
    source_label: "Receita Federal — Lei 14.754/2023",
    steps: [
      {
        step: "Confirmar que a conta é NÃO remunerada (0% de juros)",
        detail:
          "Se você ativar rendimento automático/juros na conta global (ex.: Wise Juros ou Conta Remunerada), ela passa a ser aplicação financeira e perde a isenção cambial.",
      },
      {
        step: "Manter em instituição financeira autorizada pela autoridade monetária local",
        detail:
          "O ganho cambial no saque, transferência ou gasto no cartão de débito é 100% isento de IRPF.",
      },
      {
        step: "Para papel-moeda (espécie): respeitar o limite de US$ 5.000/ano",
        detail:
          "Alienações de moeda estrangeira em espécie até o equivalente a US$ 5.000 no ano-calendário têm ganho cambial isento.",
      },
    ],
    need: [
      "Extrato de 31/12 da conta no exterior para declarar o saldo em Bens e Direitos",
    ],
    watch_out_for: [
      "Se o saldo em espécie vendido no ano passar de US$ 5.000, TODO o ganho cambial do papel-moeda no ano fica tributável.",
      "Ao transferir dinheiro da conta corrente não remunerada para comprar um ativo/ETF, o custo em reais do ativo será convertido pela PTAX do dia da compra.",
    ],
    related: ["exterior-compensacao-imposto", "etf-irlandes-ucits-estate-tax", "saida-definitiva-nao-residente-b3"],
  },
  {
    slug: "saida-definitiva-nao-residente-b3",
    name: "Saída Definitiva do País (DSDP) + Isenção de ganho de capital na B3 para Não Residentes",
    short_name: "Saída Definitiva (DSDP) + B3 isenta",
    summary:
      "Formalizar a Comunicação e Declaração de Saída Definitiva encerra a tributação da Receita Federal sobre sua renda no exterior — e permite manter conta de Investidor Não Residente (CNR) com isenção de ganho de capital em ações na B3 (fora de paraísos fiscais).",
    answer:
      "Em 2026: elimina bitributação sobre salários/ativos fora do Brasil (economia potencial de R$ 100.000+/ano para expatriados) e zera o ganho de capital na bolsa brasileira em contas CNR elegíveis.",
    topic: "agro-e-exterior",
    kind: "regime",
    done_by: "contador",
    up_to: 100000,
    worked_on: "eliminação de bitributação global + isenção de ganho de capital na B3",
    rate: 0,
    worth: "Fim do IR sobre renda global + B3 0%",
    deadline: "2027-02-28",
    deadline_words: "Comunicação até último dia útil de fev / DSDP até 31 mai",
    deadline_bucket: "31-mai",
    status: "open",
    for: ["exterior", "investidor", "alta-renda"],
    who: "Brasileiros que se mudam em caráter definitivo para o exterior (ou ficam fora por mais de 12 meses consecutivos).",
    law: "IN SRF nº 208/2002; Lei nº 8.981/1995, art. 81; Resolução Conjunta BCB/CVM nº 13/2024",
    law_url: "https://www.planalto.gov.br/ccivil_03/leis/l8981.htm",
    source: "https://www.gov.br/receitafederal/pt-br/assuntos/meu-imposto-de-renda/declaracao/saida-definitiva",
    source_label: "Receita Federal — Saída Definitiva",
    steps: [
      {
        step: "Entregar a Comunicação de Saída Definitiva (CSDP) até o último dia útil de fevereiro",
        detail:
          "Feita online no site da Receita Federal, referindo-se à saída ocorrida no ano anterior.",
      },
      {
        step: "Entregar a Declaração de Saída Definitiva (DSDP) até o fim do prazo da DIRPF (maio)",
        detail:
          "Substitui a declaração anual comum e encerra sua residência fiscal brasileira.",
      },
      {
        step: "Notificar bancos, INSS e corretoras (Conta de Não Residente — CNR)",
        detail:
          "A Resolução Conjunta BCB/CVM nº 13/2024 modernizou e simplificou as regras para Investidores Não Residentes operarem no mercado brasileiro (inclusive mantendo isenção de ganho de capital em bolsa para residentes fora de paraísos fiscais).",
      },
    ],
    need: [
      "Datas exatas de saída do país",
      "Quitação de impostos apurados até a data de saída",
      "Comunicação formal às fontes pagadoras e instituições financeiras",
    ],
    watch_out_for: [
      "Atenção à Lei 15.270/2025: dividendos de empresas brasileiras pagos a não residentes passaram a sofrer retenção de 10% de IRRF desde 1º/01/2026!",
      "Sair do país sem fazer a DSDP mantém você residente fiscal nos primeiros 12 meses (sujeito a declarar toda a renda recebida no exterior).",
    ],
    related: ["aposentado-exterior-tema-1174", "exterior-compensacao-imposto", "conta-nao-remunerada-exterior-cambio"],
  },
  {
    slug: "permuta-imoveis-sem-torna",
    name: "Permuta de imóveis sem torna — Ganho de capital ZERO (IN SRF 107/1988)",
    short_name: "Permuta de imóveis (IR zero)",
    summary:
      "Trocar um imóvel ou terreno valorizado diretamente por outro imóvel (“pau a pau”, sem volta em dinheiro / torna) não gera ganho de capital tributável na pessoa física (nem no Lucro Real), transferindo o custo histórico para o imóvel recebido.",
    answer:
      "Em 2026: economiza até R$ 150.000 em uma troca de imóvel com R$ 1 milhão de valorização acumulada (15% de ganho de capital totalmente diferidos).",
    topic: "imoveis",
    kind: "diferimento",
    done_by: "advogado",
    up_to: 150000,
    worked_on: "15% diferidos sobre R$ 1.000.000 de valorização em permuta sem torna",
    rate: 0,
    worth: "0% de ganho de capital na troca",
    deadline: null,
    deadline_words: "No ato da escritura pública de permuta",
    deadline_bucket: "qualquer-dia",
    status: "open",
    for: ["imovel", "alta-renda", "produtor-rural"],
    who: "Proprietários de terrenos, apartamentos, casas ou áreas urbanas/rurais que trocam um imóvel por outro (inclusive troca de terreno por unidades construídas com incorporadora!).",
    law: "IN SRF nº 107/1988; Decreto nº 9.580/2018 (RIR), art. 132; SC Cosit nº 166/2019",
    law_url: "https://normas.receita.fazenda.gov.br/",
    source: "https://www.gov.br/receitafederal/pt-br/assuntos/meu-imposto-de-renda/pagamento/ganho-de-capital",
    source_label: "Receita Federal — IN 107/1988 e SC Cosit 166/2019",
    steps: [
      {
        step: "Lavrar escritura pública de PERMUTA (nunca compra e venda cruzada!)",
        detail:
          "Se você fizer duas escrituras separadas de compra e venda, perde a neutralidade fiscal e paga 15% de ganho de capital. Precisa ser escritura expressa de permuta imobiliária.",
      },
      {
        step: "Se houver torna (dinheiro de volta), só o recebedor da torna paga proporcionalmente",
        detail:
          "Quem entrega dinheiro não paga IR; quem recebe a torna tributa apenas a fração proporcional ao dinheiro recebido.",
      },
      {
        step: "Manter o custo histórico original na DIRPF",
        detail:
          "Na ficha Bens e Direitos, dê baixa no imóvel antigo e lance o novo imóvel exatamente pelo mesmo valor histórico declarado anteriormente.",
      },
    ],
    need: [
      "Escritura pública de permuta de imóveis",
      "Matrículas atualizadas dos imóveis permutados",
    ],
    watch_out_for: [
      "A neutralidade vale para IRPF e Lucro Real — em empresas no Lucro Presumido a Receita costuma autuar permutas (embora o STJ venha afastando essa cobrança).",
      "A troca de imóvel por bem móvel (ex.: carro, cripto ou participação societária) NÃO goza da isenção da IN 107/1988.",
    ],
    related: ["isencao-imovel-180-dias", "fator-reducao-imovel-antigo", "itbi-imunidade-holding-tema-1348"],
  },
  {
    slug: "itbi-imunidade-holding-tema-1348",
    name: "Imunidade incondicionada de ITBI ao integralizar imóveis em Holding Imobiliária (STF Tema 1348 — out/2026)",
    short_name: "ITBI zero em Holding (STF 2026)",
    summary:
      "Em decisão histórica de outubro de 2026 (Tema 1348), o STF definiu que a imunidade constitucional de ITBI na integralização de imóveis ao capital social é INCONDICIONADA — vale inclusive para holdings cuja atividade preponderante é locação ou venda de imóveis!",
    answer:
      "Em 2026: zera de 2% a 4% de ITBI municipal na transferência de imóveis para uma PJ/Holding (ex.: R$ 90.000 economizados em R$ 3 milhões de imóveis em SP).",
    topic: "imoveis",
    kind: "isencao",
    done_by: "advogado",
    up_to: 90000,
    worked_on: "ITBI de 3% zerado na integralização de R$ 3.000.000 de imóveis",
    rate: 0,
    worth: "ITBI 0% mesmo em holding imobiliária",
    deadline: null,
    deadline_words: "No ato de integralização do capital social",
    deadline_bucket: "qualquer-dia",
    status: "open",
    for: ["imovel", "socio-empresa", "alta-renda", "familia"],
    who: "Proprietários de imóveis que integralizam bens no capital social de holdings patrimoniais, administradoras de bens próprios ou incorporadoras.",
    law: "CF art. 156, § 2º, I; STF Temas 1348 (out/2026) e 796",
    law_url: "https://portal.stf.jus.br/",
    source: "https://portal.stf.jus.br/",
    source_label: "STF — Tema 1348 (Repercussão Geral, out/2026)",
    new_in_2025_law: true,
    steps: [
      {
        step: "Integralizar 100% do valor do imóvel no Capital Social (sem reserva de ágio)",
        detail:
          "Respeite o Tema 796 do STF: todo o valor do imóvel declarado na transferência deve ir para a conta de Capital Social subscrito (não destine parcela excedente à Reserva de Capital).",
      },
      {
        step: "Integralizar pelo valor histórico da DIRPF para também zerar o ganho de capital (Lei 9.249/95, art. 23)",
        detail:
          "Transferir o imóvel pelo valor exato da sua declaração de IRPF evita pagar 15% de IRPF no ato da integralização.",
      },
      {
        step: "Protocolar o pedido de reconhecimento de imunidade de ITBI na prefeitura citando o Tema 1348",
        detail:
          "Com o Tema 1348, as prefeituras não podem mais negar a imunidade sob alegação de atividade preponderantemente imobiliária (trava que só vale para fusão/cisão/incorporação) — nem cobrar retroativamente após 3 anos.",
      },
    ],
    need: [
      "Contrato social / alteração contratual com descrição matricial completa dos imóveis",
      "Requerimento de imunidade de ITBI junto à Secretaria Municipal de Finanças",
    ],
    watch_out_for: [
      "Atenção à LC 227/2026: na etapa posterior de DOAÇÃO das quotas da holding aos herdeiros, o ITCMD estadual agora deve considerar o valor de mercado dos imóveis + goodwill (não mais o valor histórico contábil).",
      "Municípios ainda tentam arbitrar ITBI sobre a diferença entre valor histórico e valor venal — a jurisprudência estadual (ex.: TJSP) tem derrubado essa cobrança quando 100% vai para o capital social.",
    ],
    related: ["doacao-em-vida-itcmd", "reforma-locacao-imoveis-240k-70", "permuta-imoveis-sem-torna"],
  },
  {
    slug: "reforma-locacao-imoveis-240k-70",
    name: "Locação de imóveis na Reforma Tributária — Isenção PF até 3 imóveis/R$ 240k + Redução 70% + Redutor Social R$ 600",
    short_name: "Locação na Reforma (70% + R$ 600)",
    summary:
      "Na LC 214/2025, locadores pessoa física com até 3 imóveis alugados OU receita anual ≤ R$ 240 mil ficam 100% ISENTOS de IBS e CBS; acima disso (ou em holdings PJ), a alíquota de locação cai 70% e ainda abate um Redutor Social de R$ 600/mês por imóvel residencial!",
    answer:
      "Regulamentado pela LC 214/2025: protege pequenos e médios proprietários PF com 0% de IBS/CBS e derruba a carga do novo IVA sobre aluguéis de ~26,5% para ~7,95% (menos R$ 600/mês de base).",
    topic: "imoveis",
    kind: "aliquota-reduzida",
    done_by: "contador",
    up_to: 44000,
    worked_on: "isenção de IBS/CBS sobre R$ 240.000/ano de aluguéis PF (ou redução de 70%)",
    rate: 0.0795,
    worth: "0% até 3 imóveis/R$ 240k · −70% acima",
    deadline: null,
    deadline_words: "Transição 2026 (teste) / CBS plena 2027",
    deadline_bucket: "qualquer-dia",
    status: "open",
    for: ["imovel", "alta-renda", "socio-empresa"],
    who: "Proprietários pessoa física que vivem de renda de aluguel e holdings imobiliárias/administradoras de bens próprios.",
    law: "LC nº 214/2025, arts. 251 a 261",
    law_url: "https://www.planalto.gov.br/ccivil_03/leis/lcp/Lcp214.htm",
    source: "https://www.gov.br/fazenda/pt-br/acesso-a-informacao/acoes-e-programas/reforma-tributaria",
    source_label: "Ministério da Fazenda — Operações Imobiliárias LC 214",
    new_in_2025_law: true,
    in_2027: {
      line: "Início da cobrança efetiva da CBS sobre locação de imóveis (respeitada a isenção PF até 3 imóveis/R$ 240 mil, redução de 70% e redutor social de R$ 600/mês por imóvel).",
      amount: "CBS plena 2027 (redução 70% + R$ 600)",
      cite: "LC nº 214/2025",
      source: "https://www.planalto.gov.br/ccivil_03/leis/lcp/Lcp214.htm",
    },
    steps: [
      {
        step: "Verificar os dois gatilhos CUMULATIVOS da Pessoa Física",
        detail:
          "A PF só vira contribuinte de IBS/CBS se no ano anterior tiver MAIS de 3 imóveis locados E receita anual acima de R$ 240.000 (ou se passar de R$ 288.000 no próprio ano). Ter 2 imóveis rendendo R$ 300k/ano ou 5 imóveis rendendo R$ 200k/ano mantém isenção total!",
      },
      {
        step: "Avaliar divisão de imóveis entre cônjuges (CPFs separados)",
        detail:
          "Como o gatilho é aferido por CPF, alocar imóveis distintos no CPF de cada cônjuge conforme o regime de bens pode preservar ambos fora do IBS/CBS.",
      },
      {
        step: "Em contratos antigos por prazo determinado: conferir opção pela alíquota de 3,65%",
        detail:
          "A LC 214/2025 prevê regra de transição permitindo tributação de 3,65% sobre a receita bruta para contratos de locação firmados até a publicação da lei com firma reconhecida/registro!",
      },
    ],
    need: [
      "Contratos de locação atualizados e registrados",
      "Simulação comparativa PF vs. Holding (considerando IRPF 27,5% vs. Presumido + IBS/CBS reduzido)",
    ],
    watch_out_for: [
      "Locações por temporada (Airbnb/Booking até 90 dias) seguem regras de hotelaria (redução de 40%, não de 70%) quando o proprietário ultrapassar os limites de contribuinte PF.",
    ],
    related: ["aluguel-despesas-dedutiveis", "itbi-imunidade-holding-tema-1348", "reforma-reducao-60-30"],
  },
];
