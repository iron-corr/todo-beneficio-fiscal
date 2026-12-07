import type { TaxBreak } from "./types";

export const BREAKS_LOOPHOLES_PF: TaxBreak[] = [
  {
    slug: "stock-options-tema-1226-stj",
    name: "Stock Options com natureza mercantil — 0% de IRRF e INSS no exercício (STJ Temas 1226 e 1379)",
    short_name: "Stock Options (15% na venda)",
    summary:
      "O STJ pacificou que planos legítimos de Stock Options (com pagamento pelo beneficiário e risco de mercado) têm natureza mercantil: não pagam 27,5% de IRRF no exercício (Tema 1226) nem INSS patronal/terceiros (Tema 1379), recolhendo apenas 15% de ganho de capital na revenda.",
    answer:
      "Em 2026: corta a carga do executivo/founder de 27,5% no vesting/exercício para 15% somente quando vender a ação (economia de R$ 125.000 em R$ 1 milhão de ganho, além de zerar ~28% de encargos para a empresa).",
    topic: "clt-e-trabalho",
    kind: "aliquota-reduzida",
    done_by: "advogado",
    up_to: 125000,
    worked_on: "diferença de 27,5% (salário) para 15% (ganho de capital) em R$ 1 milhão",
    rate: 0.15,
    worth: "15% só na venda (0% no exercício / 0% INSS)",
    deadline: null,
    deadline_words: "Apurado via GCAP no mês da revenda",
    deadline_bucket: "mensal",
    status: "open",
    for: ["clt", "socio-empresa", "alta-renda", "investidor"],
    who: "Executivos, engenheiros, líderes de startups e empresas de capital aberto ou fechado que estruturam planos de opção de compra de ações (Lei 6.404/1976, art. 168, § 3º).",
    law: "Lei nº 6.404/1976, art. 168, § 3º; STJ Temas 1226 e 1379",
    law_url: "https://www.stj.jus.br/",
    source: "https://www.stj.jus.br/",
    source_label: "STJ — Temas 1226 (IRPF) e 1379 (INSS)",
    new_in_2025_law: true,
    steps: [
      {
        step: "Garantir os 3 requisitos da natureza mercantil no contrato do plano",
        detail:
          "Para blindar o enquadramento do STJ: adesão voluntária, preço de exercício oneroso pago com recursos próprios do beneficiário e assunção efetiva de risco de mercado (sem garantia de recompra lucrativa ou entrega gratuita).",
      },
      {
        step: "Declarar as ações pelo custo de exercício na DIRPF",
        detail:
          "Ao exercer a opção, não há fato gerador de IRPF: informe as ações em Bens e Direitos pelo preço efetivamente desembolsado.",
      },
      {
        step: "Recolher 15% a 22,5% apenas na revenda futura (ou isenção até R$ 20k/mês na B3)",
        detail:
          "Na venda posterior, apure o ganho de capital sobre (preço de venda − preço pago no exercício). Se as ações forem negociadas em bolsa brasileira, vendas até R$ 20 mil/mês ainda aproveitam a isenção comum!",
      },
    ],
    need: [
      "Plano de Stock Options aprovado em assembleia com cláusulas mercantis",
      "Comprovante de pagamento do preço de exercício pelo beneficiário",
    ],
    watch_out_for: [
      "RSUs (Restricted Stock Units — entrega gratuita de ações sem pagamento pelo funcionário) e Phantom Shares continuam tendo natureza salarial (27,5% de IRRF + INSS) — não confunda com Stock Options onerosas.",
      "Em ações de matriz americana (US), confira se o imposto retido no exterior pode ser compensado na DIRPF (Lei 14.754/2023).",
    ],
    related: ["acoes-isencao-20k-mes", "investidor-anjo-inova-simples", "dividendos-isentos-50k"],
  },
  {
    slug: "redutor-irpfm-34-porcento",
    name: "Fator Redutor do Imposto Mínimo de Altas Rendas — Teto combinado de 34% / 40% / 45% (Lei 15.270/2025)",
    short_name: "Redutor do IRPFM (teto 34%)",
    summary:
      "Sócios e acionistas enquadrados no IRPFM (> R$ 600 mil/ano) têm direito a um redutor automático sempre que a alíquota efetiva de IRPJ+CSLL paga pela empresa somada à alíquota efetiva do IRPFM ultrapassar 34% (empresas em geral), 40% (financeiras) ou 45% (bancos).",
    answer:
      "Em 2026 (apurado na DIRPF 2027): evita bitributação sobre dividendos de empresas no Lucro Real que já recolhem carga próxima de 34% — podendo zerar integralmente o complemento de 10% do IRPFM.",
    topic: "empresas-e-lucro",
    kind: "credito",
    done_by: "contador",
    up_to: 100000,
    worked_on: "10% de IRPFM abatidos sobre R$ 1.000.000 de dividendos de PJ com 34% efetivo",
    rate: 0.1,
    worth: "Pode zerar o IRPFM sobre dividendos",
    deadline: "2027-05-31",
    deadline_words: "Apurado na DIRPF 2027 (ano-base 2026)",
    deadline_bucket: "31-mai",
    status: "open",
    for: ["alta-renda", "socio-empresa", "investidor"],
    who: "Pessoas físicas com rendimentos anuais acima de R$ 600.000 que recebem lucros e dividendos de empresas tributadas pelo Lucro Real (ou instituições financeiras/seguradoras).",
    law: "Lei nº 15.270/2025 (mecanismo redutor do IRPFM)",
    law_url: "https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2025/lei/L15270.htm",
    source: "https://www.gov.br/receitafederal/pt-br/assuntos/noticias",
    source_label: "Receita Federal — Lei 15.270/2025",
    new_in_2025_law: true,
    in_2027: {
      line: "Primeira apuração prática do IRPFM e aplicação do fator redutor de 34%/40%/45% ocorrerá na Declaração de Ajuste Anual entregue em 2027.",
      amount: "Apuração na DIRPF 2027",
      cite: "Lei nº 15.270/2025",
      source: "https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2025/lei/L15270.htm",
    },
    steps: [
      {
        step: "Solicitar o demonstrativo de alíquota efetiva de IRPJ/CSLL da empresa pagadora",
        detail:
          "A empresa precisa informar a razão entre o IRPJ+CSLL devidos e o lucro contábil do exercício na escrituração fiscal (ECF / informe).",
      },
      {
        step: "Aplicar o redutor na ficha de apuração anual do IRPFM",
        detail:
          "Se a empresa pagou 30% efetivos de IRPJ+CSLL e seu IRPFM seria de 10% (soma = 40% > 34%), o redutor abate os 6 pontos excedentes — restando apenas 4% de IRPFM sobre aqueles dividendos (e se a PJ pagou 34%, o complemento cai a zero).",
      },
      {
        step: "Combinar com ativos excluídos da base do IRPFM",
        detail:
          "Rendimentos de LCI, LCA, CRI, CRA, LCD, LIG, FIIs, Fiagros, FIP-IE e Poupança nem sequer entram na base do IRPFM.",
      },
    ],
    need: [
      "Informe anual da PJ contendo lucro contábil e alíquota efetiva de IRPJ+CSLL",
      "Controle mensal de eventual IRRF de 10% retido na fonte (compensável no ajuste)",
    ],
    watch_out_for: [
      "Empresas do Simples Nacional e do Lucro Presumido costumam ter alíquota efetiva de IRPJ+CSLL sobre o lucro contábil bem inferior a 34%, gerando pouco ou nenhum redutor — nesses casos, compare com o Lucro Real + JCP.",
    ],
    related: ["dividendos-isentos-50k", "lucros-transicao-2025", "lcd-lig-isentas-irpfm", "jcp-lucro-real"],
  },
  {
    slug: "rra-rendimentos-acumulados",
    name: "RRA — Tributação exclusiva por competência + dedução de honorários advocatícios (Ações Judiciais e Precatórios)",
    short_name: "RRA (Ações judiciais / INSS)",
    summary:
      "Atrasados recebidos de uma só vez em ações trabalhistas, previdenciárias (INSS) ou precatórios podem ser tributados multiplicando a tabela progressiva pelo número de meses a que se referem — e deduzindo integralmente os honorários do advogado.",
    answer:
      "Em 2026: derruba a alíquota efetiva de um processo de R$ 150.000 referente a 50 meses de 27,5% para 0% (economia de até R$ 35.000+ no resgate), informado na DIRPF.",
    topic: "clt-e-trabalho",
    kind: "aliquota-reduzida",
    done_by: "voce",
    up_to: 35000,
    worked_on: "R$ 150.000 acumulados em 50 meses (média de R$ 3 mil/mês isenta vs. 27,5% cheio)",
    rate: 0,
    worth: "Pode zerar o IR em atrasados judiciais",
    deadline: "2027-05-31",
    deadline_words: "Conferir no saque / ajustar na DIRPF até 31 mai",
    deadline_bucket: "31-mai",
    status: "open",
    for: ["clt", "aposentado", "autonomo"],
    who: "Trabalhadores, servidores públicos e aposentados que recebem precatórios, RPVs ou acordos judiciais referentes a meses de anos anteriores.",
    law: "Lei nº 7.713/1988, art. 12-A; IN RFB nº 1.500/2014, arts. 36 a 48",
    law_url: "https://www.planalto.gov.br/ccivil_03/leis/l7713.htm",
    source: "https://www.gov.br/receitafederal/pt-br/assuntos/meu-imposto-de-renda",
    source_label: "Receita Federal — RRA (IN 1.500/2014)",
    steps: [
      {
        step: "Exigir o demonstrativo do processo com o número exato de meses (NM)",
        detail:
          "Peça ao advogado a planilha homologada separando: parcela tributável, número de meses (incluindo 13º), juros de mora (isentos — Tema 808 STF) e verbas indenizatórias.",
      },
      {
        step: "Abater proporcionalmente os honorários advocatícios e custas periciais",
        detail:
          "Você informa o valor líquido (descontando os honorários pagos ao advogado na proporção das verbas tributáveis) na ficha Rendimentos Recebidos Acumuladamente e lança o CPF/CNPJ do advogado em Pagamentos Efetuados (código 61).",
      },
      {
        step: "Escolher “Exclusiva na Fonte” na ficha RRA da DIRPF",
        detail:
          "Se o banco pagador (Caixa/BB) reteve 3% ou 27,5% no saque do precatório sem aplicar os meses corretos, o programa do IRPF recalcula pelo RRA e restitui a diferença com Selic!",
      },
    ],
    need: [
      "Alvará / comprovante de saque do precatório ou RPV",
      "Cálculo de liquidação indicando o número de meses e verbas isentas",
      "Nota fiscal ou recibo dos honorários advocatícios",
    ],
    watch_out_for: [
      "Nunca lance RRA na ficha comum de Rendimentos Tributáveis sem antes comparar — jogar na ficha comum soma tudo à renda do ano e faz pagar 27,5% à toa.",
      "Separe os juros de mora do principal: graças ao Tema 808 do STF, os juros de mora trabalhistas são 100% isentos.",
    ],
    related: ["juros-mora-irpf-tema-808", "ferias-licenca-premio-nao-gozadas", "fgts-multa-isencao"],
  },
  {
    slug: "juros-mora-irpf-tema-808",
    name: "Isenção de IRPF sobre juros de mora em atrasos salariais e ações trabalhistas (STF Tema 808)",
    short_name: "Juros de mora isentos (STF)",
    summary:
      "O STF decidiu com repercussão geral (Tema 808) que os juros de mora recebidos pelo atraso no pagamento de salários, aposentadorias ou verbas trabalhistas têm natureza indenizatória e são 100% isentos de IRPF — com direito à restituição dos últimos 5 anos.",
    answer:
      "Em 2026: zera 27,5% sobre toda a parcela de juros de mora em acordos/sentenças trabalhistas (ex.: R$ 13.750 recuperados sobre R$ 50 mil de juros).",
    topic: "clt-e-trabalho",
    kind: "isencao",
    done_by: "voce",
    up_to: 13750,
    worked_on: "27,5% recuperados sobre R$ 50.000 de juros de mora em ação trabalhista",
    rate: 0.275,
    worth: "0% de IR + restituição de 5 anos",
    deadline: null,
    deadline_words: "Na DIRPF / retificação dos últimos 5 anos",
    deadline_bucket: "31-mai",
    status: "open",
    for: ["clt", "aposentado"],
    who: "Empregados CLT, servidores públicos e aposentados que receberam ações trabalhistas, precatórios ou verbas salariais pagas em atraso com incidência de juros de mora.",
    law: "STF — RE 855.091 (Tema 808); STJ — Tema 878",
    law_url: "https://portal.stf.jus.br/",
    source: "https://portal.stf.jus.br/",
    source_label: "STF — Tema 808 de Repercussão Geral",
    steps: [
      {
        step: "Identificar o valor exato dos juros de mora no cálculo judicial",
        detail:
          "Em ações antigas, os juros de mora costumam representar 30% a 50% do total recebido.",
      },
      {
        step: "Lançar os juros em Rendimentos Isentos e Não Tributáveis (código 26/99)",
        detail:
          "Retire a parcela de juros de mora da ficha RRA/Tributáveis e transfira para Rendimentos Isentos.",
      },
      {
        step: "Retificar declarações dos últimos 5 anos se pagou IR indevido",
        detail:
          "Caso o IR tenha sido retido sobre o valor cheio nos últimos 5 anos, retifique a DIRPF do ano do recebimento para receber a restituição atualizada pela Selic.",
      },
    ],
    need: [
      "Planilha de cálculo homologada no processo discriminando principal, correção e juros de mora",
      "Comprovante de retenção de IRRF no alvará/RPV",
    ],
    watch_out_for: [
      "A Receita pode reter inicialmente em malha fina por divergência com a DIRF do banco/empresa — basta enviar digitalmente pelo e-CAC a planilha judicial comprovando o valor dos juros de mora (Tema 808 STF) para liberação.",
    ],
    related: ["rra-rendimentos-acumulados", "ferias-licenca-premio-nao-gozadas", "selic-indebito-tema-962-stf"],
  },
  {
    slug: "ferias-licenca-premio-nao-gozadas",
    name: "Isenção de IRPF sobre férias e licença-prêmio não gozadas convertidas em dinheiro (Súmulas 125 e 136 STJ)",
    short_name: "Férias / Licença-prêmio não gozadas",
    summary:
      "Férias vencidas ou proporcionais não gozadas na rescisão e licenças-prêmio convertidas em pecúnia por necessidade do serviço têm caráter indenizatório e são 100% isentas de Imposto de Renda — inclusive com restituição retroativa de 5 anos.",
    answer:
      "Em 2026: economiza até 27,5% sobre o valor recebido em pecúnia (ex.: R$ 11.000 poupados em R$ 40 mil de licença-prêmio/férias indenizadas).",
    topic: "clt-e-trabalho",
    kind: "isencao",
    done_by: "voce",
    up_to: 11000,
    worked_on: "27,5% sobre R$ 40.000 de licença-prêmio/férias não gozadas em pecúnia",
    rate: 0.275,
    worth: "100% isento + restituição de 5 anos",
    deadline: null,
    deadline_words: "Na DIRPF / retificação até 5 anos",
    deadline_bucket: "31-mai",
    status: "open",
    for: ["clt", "aposentado"],
    who: "Servidores públicos que convertem licença-prêmio ou férias acumuladas em dinheiro (especialmente na aposentadoria) e empregados CLT com férias indenizadas na rescisão.",
    law: "STJ Súmulas nº 125 e nº 136; Ato Declaratório PGFN nº 5/2006 e 8/2008",
    law_url: "https://www.stj.jus.br/",
    source: "https://www.gov.br/receitafederal/pt-br",
    source_label: "STJ Súmulas 125 e 136 / PGFN",
    steps: [
      {
        step: "Checar se o órgão ou empresa reteve IRRF por engano no pagamento",
        detail:
          "Muitos entes estaduais e municipais ainda retêm 27,5% automaticamente ao pagar licença-prêmio em pecúnia, apesar de a PGFN já ter dispensado contestação.",
      },
      {
        step: "Reclassificar em Rendimentos Isentos na DIRPF (ou retificar últimos 5 anos)",
        detail:
          "Guarde o ato administrativo ou TRCT comprovando a natureza de férias/licença-prêmio não gozadas para apresentar se solicitado em malha fina.",
      },
    ],
    need: [
      "Contracheque / ato de conversão em pecúnia ou Termo de Rescisão",
      "Informe de rendimentos do órgão/empregador",
    ],
    watch_out_for: [
      "Não confundir com férias efetivamente gozadas durante o contrato de trabalho (que continuam tributáveis normalmente, exceto os 10 dias vendidos do abono pecuniário).",
    ],
    related: ["abono-pecuniario-ferias", "fgts-multa-isencao", "rra-rendimentos-acumulados"],
  },
  {
    slug: "pgbl-dependente-inss-facultativo",
    name: "PGBL para filhos e dependentes (isento de INSS até 15 anos; via INSS facultativo a partir de 16)",
    short_name: "PGBL para dependente (12%)",
    summary:
      "Você pode aportar parte (ou todo) o seu limite de 12% de PGBL em um plano aberto no CPF do seu filho dependente — abatendo 27,5% no seu IRPF hoje e permitindo que o filho resgate no futuro em faixa isenta (tabela progressiva) ou a 10% (regressiva)!",
    answer:
      "Em 2026: economiza até R$ 9.900/ano na sua declaração (teto global de 12% sobre R$ 300 mil) enquanto constrói patrimônio tributariamente eficiente no CPF do dependente.",
    topic: "previdencia",
    kind: "diferimento",
    done_by: "voce",
    up_to: 9900,
    worked_on: "aporte dedutível até 12% da renda do titular a 27,5% no CPF do dependente",
    rate: 0.275,
    worth: "Troca 27,5% do pai por 0%–10% do filho",
    deadline: "2026-12-31",
    deadline_words: "Aporte e guia INSS (se 16+) até 31 dez",
    deadline_bucket: "31-dez",
    status: "open",
    for: ["familia", "alta-renda", "clt", "autonomo"],
    who: "Pais na Declaração Completa do IRPF que querem abater até 12% da renda construindo reserva para faculdade/futuro dos filhos (ou cônjuge dependente).",
    law: "Lei nº 9.250/1995, art. 8º, II, e; Lei nº 9.532/1997, art. 11, § 2º",
    law_url: "https://www.planalto.gov.br/ccivil_03/leis/l9532.htm",
    source: "https://www.gov.br/receitafederal/pt-br/assuntos/meu-imposto-de-renda",
    source_label: "Receita Federal — PGBL de Dependentes",
    steps: [
      {
        step: "Para filhos até 15 anos: abrir PGBL Júnior no CPF do filho (sem precisar de INSS)",
        detail:
          "Dependentes menores de 16 anos estão legalmente dispensados de contribuir para o INSS para que o titular deduza o PGBL.",
      },
      {
        step: "Para dependentes com 16 anos ou mais: recolher INSS como segurado facultativo",
        detail:
          "Sem recolhimento previdenciário no ano em nome do dependente de 16+ anos, a Receita glosa a dedução. Basta inscrevê-lo no Meu INSS como segurado facultativo (11% sobre o salário mínimo = R$ 178,31/mês em 2026 — ou 5% se baixa renda) e recolher no ano!",
      },
      {
        step: "No futuro, escolher a tabela no resgate (Lei 14.803/2024)",
        detail:
          "Quando o filho sair da sua dependência (ex.: aos 18–22 anos na faculdade sem renda tributável alta), resgates mensais abaixo da faixa isenta na tabela progressiva podem sair com ZERO de IR — ou a 10% na tabela regressiva após 10 anos!",
      },
    ],
    need: [
      "CPF do dependente incluído na Declaração Completa do titular",
      "Comprovante de contribuição ao INSS do dependente (apenas se tiver 16 anos ou mais)",
    ],
    watch_out_for: [
      "O limite de 12% é global sobre a renda bruta tributável do titular (soma o seu PGBL + o PGBL de todos os dependentes).",
      "Esquecer de pagar o INSS facultativo no ano em que o dependente completa 16 anos é a causa nº 1 de malha fina nesse planejamento.",
    ],
    related: ["pgbl-12-porcento", "deducao-dependentes-irpf", "deducao-educacao-irpf"],
  },
  {
    slug: "educacao-terapeutica-pcd-tea",
    name: "Educação especial e terapias integradas para PcD e Autismo (TEA) como despesa médica sem teto",
    short_name: "Educação / Terapia PcD e TEA (sem teto)",
    summary:
      "Enquanto a educação regular tem teto anual de R$ 3.561,50, gastos com instituições de ensino especial para PcD, terapias ABA, fonoaudiologia, terapia ocupacional e psicopedagogia clínica com laudo médico podem ser deduzidos integralmente como despesa médica (sem limite!).",
    answer:
      "Em 2026: economiza até R$ 13.750/ano sobre R$ 50.000/ano de terapias e atendimento especializado para dependente com deficiência ou TEA (a 27,5%).",
    topic: "saude-e-pcd",
    kind: "deducao",
    done_by: "voce",
    up_to: 13750,
    worked_on: "27,5% sobre R$ 50.000/ano de terapias/escola especial sem teto",
    rate: 0.275,
    worth: "Sem teto (27,5% do gasto integral)",
    deadline: "2027-05-31",
    deadline_words: "Gastos até 31 dez / DIRPF até 31 mai",
    deadline_bucket: "31-dez",
    status: "open",
    for: ["saude-pcd", "familia"],
    who: "Famílias com dependentes com deficiência física, intelectual, sensorial ou Transtorno do Espectro Autista (TEA) na Declaração Completa do IRPF.",
    law: "IN RFB nº 1.500/2014, art. 97; Lei nº 13.146/2015 (LBI); Jurisprudência STJ/TNU",
    law_url: "https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2015/lei/l13146.htm",
    source: "https://www.gov.br/receitafederal/pt-br/assuntos/meu-imposto-de-renda",
    source_label: "Receita Federal (IN 1.500/2014) / LBI",
    steps: [
      {
        step: "Reunir laudo médico detalhando a condição (CID) e a indicação terapêutica",
        detail:
          "Psicólogos, fonoaudiólogos, fisioterapeutas e terapeutas ocupacionais (clínica ABA) já são aceitos administrativamente sem teto pela Receita Federal via Receita Saúde / nota fiscal da clínica.",
      },
      {
        step: "Escolas exclusivas de educação especial para deficiência",
        detail:
          "A própria IN RFB 1.500/2014 admite a dedução sem teto de pagamentos a estabelecimentos voltados especificamente à educação de pessoas com deficiência física ou mental.",
      },
      {
        step: "Avaliar via judicial para escolas regulares inclusivas com suporte terapêutico",
        detail:
          "Para mensalidades de escola regular inclusiva (não exclusiva), a Receita costuma aplicar o teto de R$ 3.561,50 administrativamente — mas decisões do STJ e da Justiça Federal têm autorizado a dedução integral com base na LBI (inclusive retroativo de 5 anos).",
      },
    ],
    need: [
      "Laudo médico com CID e prescrição terapêutica",
      "Notas fiscais ou recibos via Receita Saúde discriminando o dependente atendido",
    ],
    watch_out_for: [
      "Psicopedagogo sem registro em conselho de saúde reconhecido (ex.: psicologia/fono) ou acompanhante escolar não médico pode sofrer glosa administrativa — prefira faturamento vinculado à clínica multiprofissional habilitada.",
    ],
    related: ["despesas-medicas-irpf", "veiculo-pcd-ipi-iof", "deducao-educacao-irpf"],
  },
  {
    slug: "despesas-medicas-ocultas-rfb",
    name: "Despesas médicas “ocultas” aceitas pela RFB: FIV, cirurgias plásticas, próteses hospitalares e médico no exterior",
    short_name: "FIV, Plástica, Próteses e Médico Exterior",
    summary:
      "Muita gente deixa dinheiro na mesa por não saber que a própria Receita Federal aceita (sem teto) dedução de Fertilização in Vitro (FIV), cirurgia plástica reparadora ou estética médica, próteses/silicone/lentes intraoculares na conta hospitalar, tratamentos no exterior e clínica geriátrica hospitalar.",
    answer:
      "Em 2026: abate 27,5% de todo procedimento elegível sem limite (ex.: R$ 11.000 economizados em R$ 40 mil de FIV, cirurgia ou tratamento no exterior).",
    topic: "saude-e-pcd",
    kind: "deducao",
    done_by: "voce",
    up_to: 11000,
    worked_on: "27,5% sobre R$ 40.000 de procedimentos médicos especiais elegíveis",
    rate: 0.275,
    worth: "27,5% sem teto (com documentação exata)",
    deadline: "2027-05-31",
    deadline_words: "Gasto até 31 dez / DIRPF até 31 mai",
    deadline_bucket: "31-dez",
    status: "open",
    for: ["familia", "saude-pcd", "clt", "autonomo", "aposentado"],
    who: "Contribuintes na Declaração Completa que realizaram reprodução assistida (FIV), cirurgias com prótese/implante, cirurgia plástica médica, tratamentos fora do Brasil ou internação geriátrica hospitalar.",
    law: "IN RFB nº 1.500/2014, art. 94; SC Cosit nº 140/2015, 203/2015 e 596/2017",
    law_url: "https://normas.receita.fazenda.gov.br/",
    source: "https://www.gov.br/receitafederal/pt-br/centrais-de-conteudo/publicacoes/perguntas-e-respostas/dirpf",
    source_label: "Receita Federal — SC Cosit 140/2015 e 596/2017",
    steps: [
      {
        step: "FIV (Reprodução Assistida): declarar na DIRPF da paciente (ou em conjunto)",
        detail:
          "Pelas SC Cosit 140/2015 e 203/2015, consultas, clínica, laboratório e procedimentos de FIV são 100% dedutíveis pela paciente (ou pelo cônjuge se ela for dependente/declaração conjunta). Medicamentos entram apenas se faturados dentro da conta da clínica.",
      },
      {
        step: "Próteses, marcapasso, silicone e lente intraocular: exigir na fatura do hospital",
        detail:
          "Próteses ortopédicas/dentárias deduzem diretamente; próteses cirúrgicas (como silicone, stent ou lente) exigem que o valor integre a conta emitida pelo hospital/clínica.",
      },
      {
        step: "Tratamentos médicos no exterior: converter pela PTAX do dia e guardar tradução juramentada",
        detail:
          "Conforme SC Cosit 596/2017, consultas, partos e cirurgias no exterior são dedutíveis convertendo o valor para dólar e depois reais pela cotação de venda do dia do pagamento (guarde tradução juramentada caso caia em malha).",
      },
      {
        step: "Clínica geriátrica (ILPI): verificar enquadramento hospitalar",
        detail:
          "Só deduz se a instituição possuir licença sanitária como estabelecimento hospitalar conforme normas do Ministério da Saúde.",
      },
    ],
    need: [
      "Notas fiscais detalhadas de clínicas/hospitais discriminando os materiais/próteses integrados à conta",
      "Tradução juramentada e comprovante de câmbio/pagamento (para tratamentos no exterior)",
    ],
    watch_out_for: [
      "Procedimentos estéticos feitos por não médicos (esteticistas, biomédicos fora de contexto médico reconhecido) ou harmonizações sem nota médica/odontológica regular são glosados.",
      "Medicamentos de FIV comprados por fora em farmácia continuam não dedutíveis.",
    ],
    related: ["despesas-medicas-irpf", "educacao-terapeutica-pcd-tea", "declaracao-conjunta-ou-separada"],
  },
  {
    slug: "restituicao-inss-acima-teto",
    name: "Restituição de INSS retido acima do teto em vínculos simultâneos (últimos 5 anos + Selic)",
    short_name: "Restituição INSS acima do teto",
    summary:
      "Quem trabalha em 2+ empregos CLT, ou combina CLT + pró-labore/autônomo, frequentemente sofre desconto de INSS acima do teto mensal (R$ 8.475,55 em 2026) — e pode pedir restituição eletrônica dos últimos 5 anos corrigida pela Selic via PER/DCOMP Web.",
    answer:
      "Em 2026: devolve até R$ 11.400/ano de INSS pago em duplicidade (até R$ 57.000+ somando 5 anos retroativos com juros Selic).",
    topic: "previdencia",
    kind: "credito",
    done_by: "voce",
    up_to: 11400,
    worked_on: "1 vínculo extra descontando ~R$ 951/mês além do teto × 12 meses (até 5 anos retroativos)",
    rate: null,
    worth: "Devolve 100% do excedente + Selic (5 anos)",
    deadline: null,
    deadline_words: "Prescreve mês a mês após 5 anos",
    deadline_bucket: "qualquer-dia",
    status: "open",
    for: ["clt", "autonomo", "pj-simples", "socio-empresa"],
    who: "Médicos com plantões em múltiplos hospitais, professores, dentistas e profissionais CLT que também retiram pró-labore em CNPJ próprio.",
    law: "IN RFB nº 2.055/2021, arts. 28 a 32; Portaria MPS/MF nº 13/2026",
    law_url: "https://normas.receita.fazenda.gov.br/",
    source: "https://www.gov.br/receitafederal/pt-br/servicos/restituicao-e-compensacao",
    source_label: "Receita Federal — PER/DCOMP Web",
    steps: [
      {
        step: "Baixar o extrato CNIS no aplicativo Meu INSS",
        detail:
          "Verifique mês a mês nos últimos 60 meses se a soma das remunerações com desconto previdenciário ultrapassou o teto do INSS daquele ano (R$ 8.475,55 em 2026).",
      },
      {
        step: "Evitar novos descontos já no mês que vem",
        detail:
          "Entregue à segunda empresa/contador uma declaração informando que você já recolhe pelo teto na primeira fonte (com cópia do holerite) para interromper imediatamente o desconto excedente.",
      },
      {
        step: "Protocolar o pedido de restituição no PER/DCOMP Web (e-CAC)",
        detail:
          "Os valores recolhidos a maior nos últimos 5 anos caem direto na sua conta bancária corrigidos pela taxa Selic acumulada.",
      },
    ],
    need: [
      "Extrato CNIS completo (Meu INSS)",
      "Contracheques / recibos de pró-labore dos últimos 5 anos",
      "Acesso ao portal e-CAC (Gov.br)",
    ],
    watch_out_for: [
      "Atenção ao IRPF: se você deduziu esse INSS excedente na Declaração Completa de anos anteriores, o valor restituído deve ser ajustado/informado corretamente na DIRPF.",
    ],
    related: ["inss-contribuicao-deducao", "simples-fator-r"],
  },
  {
    slug: "ipi-taxista-lei-8989",
    name: "Isenção de IPI e ICMS na compra de veículo zero km para taxistas",
    short_name: "Carro zero para taxista (IPI/ICMS)",
    summary:
      "Motoristas profissionais autônomos de táxi (ou cooperativas) têm isenção total de IPI (e ICMS via Convênio CONFAZ 38/2001) na compra de automóvel nacional zero km a cada 2 anos — sem exigência de tempo mínimo prévio na profissão (STJ).",
    answer:
      "Em 2026: economiza de R$ 15.000 a R$ 30.000 na compra do carro zero (IPI + ICMS zerados), renovável a cada 2 anos via SISEN.",
    topic: "autonomos-e-mei",
    kind: "isencao",
    done_by: "voce",
    up_to: 25000,
    worked_on: "IPI + ICMS zerados em veículo nacional de ~R$ 120.000",
    rate: null,
    worth: "Até 25%–30% de desconto no carro zero",
    deadline: null,
    deadline_words: "Qualquer época (a cada 2 anos)",
    deadline_bucket: "qualquer-dia",
    status: "open",
    for: ["autonomo", "mei"],
    who: "Taxistas autônomos titulares de autorização, permissão ou concessão pública de táxi (e motoristas auxiliares/cooperativas enquadrados na Lei 8.989/1995).",
    law: "Lei nº 8.989/1995, art. 1º, I e II; Convênio ICMS nº 38/2001",
    law_url: "https://www.planalto.gov.br/ccivil_03/leis/l8989.htm",
    source: "https://www.gov.br/receitafederal/pt-br/assuntos/orientacao-tributaria/isencoes/sisen",
    source_label: "Receita Federal — SISEN Táxi",
    steps: [
      {
        step: "Emitir a certidão de permissão/alvará na prefeitura",
        detail:
          "O STJ pacificou que não é exigido tempo mínimo anterior de exercício — basta já possuir a autorização/permissão válida.",
      },
      {
        step: "Protocolar a isenção de IPI no SISEN e depois pedir o ICMS na SEFAZ estadual",
        detail:
          "Com as duas autorizações digitais, a concessionária fatura o veículo já sem IPI e ICMS.",
      },
    ],
    need: [
      "Alvará/permissão de táxi expedido pelo município",
      "CNH com observação EAR (Exerce Atividade Remunerada) e conta Gov.br",
    ],
    watch_out_for: [
      "A alienação do veículo antes de 2 anos obriga o pagamento integral dos impostos dispensados com juros e multa.",
      "Motoristas de aplicativo (Uber/99) sem alvará de táxi não têm direito a essa isenção.",
    ],
    related: ["veiculo-pcd-ipi-iof", "reforma-nanoempreendedor-40500", "mei-regime-simplificado"],
  },
  {
    slug: "aposentado-exterior-tema-1174",
    name: "Fim da retenção fixa de 25% na aposentadoria de residentes no exterior (STF Tema 1174)",
    short_name: "Aposentado no exterior (STF Tema 1174)",
    summary:
      "O STF declarou inconstitucional cobrar 25% fixos de IRRF sobre aposentadorias e pensões pagas pelo Brasil a quem mora fora do país (Tema 1174): aplica-se a tabela progressiva normal (incluindo isenção até R$ 5 mil/mês em 2026!) + restituição dos últimos 5 anos.",
    answer:
      "Em 2026: devolve de R$ 10.000 a R$ 24.000/ano para aposentados morando no exterior cuja pensão/INSS sofria retenção fixa de 25% (e até 5 anos retroativos).",
    topic: "previdencia",
    kind: "aliquota-reduzida",
    done_by: "advogado",
    up_to: 18000,
    worked_on: "benefício de R$ 6.000/mês caindo de 25% fixos para redutor/faixa progressiva",
    rate: null,
    worth: "Tabela progressiva normal + 5 anos retroativos",
    deadline: null,
    deadline_words: "Prescreve mês a mês após 5 anos",
    deadline_bucket: "qualquer-dia",
    status: "open",
    for: ["aposentado", "exterior"],
    who: "Aposentados e pensionistas do INSS, RPPS ou previdência privada que fizeram Saída Definitiva e residem no exterior.",
    law: "STF — ARE 1.327.491 (Tema 1174 de Repercussão Geral)",
    law_url: "https://portal.stf.jus.br/",
    source: "https://portal.stf.jus.br/",
    source_label: "STF — Tema 1174",
    new_in_2025_law: true,
    steps: [
      {
        step: "Verificar o desconto de IRRF de 25% no extrato do Meu INSS / órgão pagador",
        detail:
          "A cobrança decorria do art. 7º da Lei 9.779/1999, derrubada definitivamente pelo Plenário do STF por violar isonomia e progressividade.",
      },
      {
        step: "Requerer a adequação à tabela progressiva (e restituição dos últimos 5 anos)",
        detail:
          "Enquanto o INSS/órgãos adequam sistemas ou para recuperar os últimos 60 meses pagos a maior, a ação judicial/administrativa baseada no Tema 1174 garante a restituição com Selic.",
      },
    ],
    need: [
      "Extratos mensais de pagamento do INSS/RPPS dos últimos 5 anos",
      "Comprovante de residência no exterior / DSDP",
    ],
    watch_out_for: [
      "Se o país onde você reside possui acordo de bitributação com o Brasil (ex.: Portugal, Espanha, Itália, França, Canadá), confira se a aposentadoria privada/INSS é tributável exclusivamente no país de residência ou no Brasil!",
    ],
    related: ["saida-definitiva-nao-residente-b3", "isencao-aposentado-65", "isencao-irpf-5000"],
  },
  {
    slug: "reforma-nanoempreendedor-40500",
    name: "Nanoempreendedor — Isenção total de IBS e CBS até R$ 40.500/ano (LC 214/2025)",
    short_name: "Nanoempreendedor (até R$ 40,5k)",
    summary:
      "A Reforma Tributária criou a figura do Nanoempreendedor: pessoas físicas autônomas (motoristas de app, entregadores, revendedores, pequenos freelancers) com receita anual até R$ 40.500 (50% do teto do MEI) ficam 100% isentas de IBS e CBS e dispensadas de abrir CNPJ.",
    answer:
      "Previsto na LC 214/2025: garante alíquota zero no IVA Dual (IBS+CBS) para pequenos autônomos PF abaixo de R$ 40.500/ano (cerca de R$ 3.375/mês), com dispensa de notas fiscais eletrônicas.",
    topic: "reforma-e-consumo",
    kind: "isencao",
    done_by: "voce",
    up_to: 10500,
    worked_on: "economia estimada de ~26% de IVA Dual evitado sobre R$ 40.500/ano",
    rate: 0,
    worth: "0% de IBS e CBS (sem abrir CNPJ)",
    deadline: null,
    deadline_words: "Controle anual de receita (transição 2026–2033)",
    deadline_bucket: "qualquer-dia",
    status: "open",
    for: ["autonomo", "baixa-renda", "estudante"],
    who: "Pessoas físicas que atuam por conta própria sem inscrição como MEI (incluindo motoristas e entregadores de aplicativos, onde considera-se apenas 25% da receita bruta no teto conforme regulamentação da LC 214/2025!).",
    law: "LC nº 214/2025, art. 26, § 1º e § 2º",
    law_url: "https://www.planalto.gov.br/ccivil_03/leis/lcp/Lcp214.htm",
    source: "https://www.gov.br/fazenda/pt-br/acesso-a-informacao/acoes-e-programas/reforma-tributaria",
    source_label: "Ministério da Fazenda — LC 214/2025",
    new_in_2025_law: true,
    in_2027: {
      line: "Com o teto do MEI subindo para R$ 110.000 em 2027 (LC 238/2026) e a entrada plena da CBS, fique atento à atualização proporcional do limite do Nanoempreendedor (50% do teto MEI).",
      amount: "50% do teto MEI (CBS plena em 2027)",
      cite: "LC nº 214/2025 e LC nº 238/2026",
      source: "https://www.planalto.gov.br/ccivil_03/leis/lcp/Lcp214.htm",
    },
    steps: [
      {
        step: "Acompanhar o faturamento anual abaixo de R$ 40.500",
        detail:
          "Para motoristas e entregadores por plataformas digitais, a LC 214/2025 considera apenas 25% do valor bruto recebido no cômputo do limite (ou seja, até R$ 162.000 brutos/ano no app ainda cabem no teto de R$ 40.500!).",
      },
      {
        step: "Combinar com a isenção de IRPF até R$ 5.000/mês",
        detail:
          "Quem recebe abaixo de R$ 40.500/ano fica simultaneamente livre de IBS/CBS (Nanoempreendedor) e com IRPF zerado pela Lei 15.270/2025!",
      },
    ],
    need: ["CPF regular e controle simples das receitas anuais"],
    watch_out_for: [
      "Quem já possui MEI não é Nanoempreendedor (segue no regime favorecido do DAS-MEI).",
      "Se você prestar serviço para empresas (B2B) que exigem nota fiscal com crédito de IBS/CBS, pode compensar optar pelo MEI ou regime regular.",
    ],
    related: ["mei-regime-simplificado", "isencao-irpf-5000", "reforma-cashback-cadunico"],
  },
];
