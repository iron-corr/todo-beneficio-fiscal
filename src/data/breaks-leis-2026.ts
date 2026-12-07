import type { TaxBreak } from "./types";

export const BREAKS_LEIS_2026: TaxBreak[] = [
  {
    slug: "redata-datacenters-ia",
    name: "REDATA — Alíquota zero de PIS, COFINS, IPI e II para Data Centers e Infraestrutura de IA (Lei 15.504/2026)",
    short_name: "REDATA (Data Centers / IA)",
    summary:
      "Sancionado em setembro de 2026 (Lei 15.504/2026) e blindado contra cortes pela LC 237/2026, o REDATA zera PIS, COFINS, IPI e Imposto de Importação (sem similar nacional) sobre servidores, GPUs e equipamentos de TIC para data centers com energia 100% renovável e eficiência hídrica.",
    answer:
      "Em 2026: corta em até 35%–45% o CAPEX de equipamentos de computação em nuvem e IA no Brasil (economia de até R$ 1.000.000+ por projeto habilitado), por até 5 anos.",
    topic: "empresas-e-lucro",
    kind: "isencao",
    done_by: "advogado",
    up_to: 1000000,
    worked_on: "PIS/COFINS + IPI + II zerados na implantação/importação de servidores e GPUs",
    rate: 0,
    worth: "0% de PIS, COFINS, IPI e II no CAPEX de TIC",
    deadline: null,
    deadline_words: "Habilitação prévia na RFB (prazo 5 anos)",
    deadline_bucket: "qualquer-dia",
    status: "open",
    for: ["socio-empresa"],
    who: "Empresas (e fabricantes nacionais coabilitados) fora do Simples Nacional que implantam, ampliam ou modernizam data centers de nuvem, HPC e inteligência artificial no Brasil.",
    law: "Lei nº 15.504/2026; LC nº 237/2026; Lei nº 11.196/2005",
    law_url: "https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2026/lei/L15504.htm",
    source: "https://github.com/ctresb/leis/blob/main/federal/leis-ordinarias/2026/lei-15504-2026-09-15.md",
    source_label: "Lei 15.504/2026 (Texto em Markdown — ctresb/leis)",
    new_in_2025_law: true,
    steps: [
      {
        step: "Cumprir as contrapartidas ambientais, hídricas e de P&D",
        detail:
          "Exige 100% de energia elétrica renovável ou de baixa emissão, índice de eficiência hídrica (WUE) ≤ 0,05 L/kWh, 2% do valor dos bens beneficiados investidos em P&D com ICTs/universidades e ao menos 10% da capacidade ofertada ao mercado interno (com 20% de desconto na exigência no Norte, Nordeste e Centro-Oeste).",
      },
      {
        step: "Habilitar o projeto (e coabilitar fornecedores nacionais de TIC) na Receita Federal",
        detail:
          "A suspensão de PIS, COFINS, IPI e II na aquisição/importação para o ativo imobilizado converte-se em alíquota zero após a incorporação e cumprimento das metas.",
      },
    ],
    need: [
      "Projeto técnico de data center com metas de energia limpa e WUE ≤ 0,05 L/kWh",
      "Habilitação prévia na Receita Federal (fora do Simples Nacional)",
    ],
    watch_out_for: [
      "O descumprimento das metas ambientais, hídricas ou de P&D revoga o benefício retroativamente com cobrança dos tributos + juros e multa.",
    ],
    related: ["reidi-infraestrutura-solar", "drawback-ex-tarifario", "lei-do-bem-pd", "mover-lei-informatica-padis"],
  },
  {
    slug: "excecoes-blindadas-lc224-2025",
    name: "Faixa protegida do Lucro Presumido (até R$ 5M) e Exceções Blindadas do corte de 10% (LC 224/2025)",
    short_name: "Blindagem LC 224/2025 (Presumido ≤ R$ 5M)",
    summary:
      "A LC 224/2025 (vigente em 2026) aplicou redução linear de 10% nos incentivos tributários federais e elevou em +10% as presunções do Lucro Presumido — MAS poupou integralmente receitas do Presumido até R$ 5 milhões/ano e blindou 13 categorias (Simples/MEI, ZFM, MCMV, Cesta Básica, TICs/PADIS, CPRB, REDATA e PRONON/PRONAS).",
    answer:
      "Em 2026: preserva a base padrão (32% / 8%) do Lucro Presumido até R$ 5 milhões/ano e orienta a migração para regimes blindados ou Lucro Real acima desse patamar (evitando aumento de 32% → 35,2% sobre o excedente).",
    topic: "empresas-e-lucro",
    kind: "regime",
    done_by: "contador",
    up_to: 64000,
    worked_on: "economia comparando carga em regimes protegidos / Lucro Real acima de R$ 5M/ano",
    rate: null,
    worth: "Lucro Presumido preservado até R$ 5M/ano",
    deadline: "2027-01-31",
    deadline_words: "Revisar regime anual antes da 1ª guia de jan",
    deadline_bucket: "31-jan",
    status: "open",
    for: ["socio-empresa", "pj-simples", "mei"],
    who: "Empresas no Lucro Presumido próximas ou acima de R$ 5 milhões/ano (R$ 1,25M/trimestre) e empresas que fruem benefícios fiscais federais listados no Demonstrativo de Gastos Tributários.",
    law: "LC nº 224/2025, art. 4º, §§ 4º, 5º e 8º; LC nº 237/2026",
    law_url: "https://normas.leg.br/?urn=urn:lex:br:federal:lei.complementar:2025-12-26;224",
    source: "https://github.com/ctresb/leis/blob/main/federal/leis-complementares/2025/lcp-224-2025-12-26.md",
    source_label: "LC 224/2025 (Texto integral — ctresb/leis)",
    new_in_2025_law: true,
    steps: [
      {
        step: "Controlar o gatilho de R$ 5 milhões/ano (R$ 1,25M/trimestre) no Lucro Presumido",
        detail:
          "Pelo art. 4º, § 5º da LC 224/2025, o acréscimo de +10% nos percentuais de presunção (32% → 35,2% em serviços; 8% → 8,8% em comércio) incide SOMENTE sobre a parcela da receita bruta que exceder R$ 5 milhões no ano.",
      },
      {
        step: "Checar se seu benefício está nas 13 exceções blindadas do art. 4º, § 8º",
        detail:
          "Escaparam do corte de 10%: Simples Nacional e MEI, Zona Franca de Manaus e ALCs, Cesta Básica Nacional, Minha Casa Minha Vida (RET 1%), PROUNI, imunidades constitucionais, CPRB, Lei de Informática/PADIS, benefícios com teto global e projetos onerosos aprovados até 31/12/2025 — além de REDATA e PRONON/PRONAS via LC 237/2026.",
      },
      {
        step: "Simular migração para Lucro Real se faturar bem acima de R$ 5M",
        detail:
          "Com a presunção subindo para 35,2% acima de R$ 5M (e a alíquota efetiva da PJ servindo de redutor no IRPFM até 34% pela Lei 15.270/2025!), muitas prestadoras de serviço ganham migrando para o Lucro Real em janeiro.",
      },
    ],
    need: [
      "DRE gerencial para comparar Lucro Presumido (com trava de R$ 5M) vs. Lucro Real",
      "Conferência de projetos incentivados aprovados até 31/12/2025",
    ],
    watch_out_for: [
      "Nunca fracione artificialmente uma mesma empresa em vários CNPJs sem propósito negocial real apenas para ficar abaixo de R$ 5 milhões — o Fisco autua simulação/planejamento abusivo.",
      "A LC 224/2025 também elevou o IRRF sobre JCP de 15% para 17,5% (art. 8º) e escalonou a CSLL de instituições de pagamento/fintechs (12% até 2027 → 15% em 2028).",
    ],
    related: ["jcp-lucro-real", "redutor-irpfm-34-porcento", "redata-datacenters-ia", "lucro-presumido-contabilidade-lucros"],
  },
  {
    slug: "codigo-defesa-contribuinte-lc225",
    name: "Código de Defesa do Contribuinte — Programas CONFIA, SINTONIA e OEA para bons pagadores (LC 225/2026)",
    short_name: "Bons pagadores: CONFIA / SINTONIA (LC 225)",
    summary:
      "Sancionada em janeiro de 2026, a LC 225/2026 instituiu o Código de Defesa do Contribuinte e consolidou em lei os programas CONFIA, SINTONIA e OEA — garantindo prioridade em restituições/ressarcimentos, renovação colaborativa de CND, autorregularização sem multa de ofício e parcelamento de até 60 meses.",
    answer:
      "Em 2026: acelera a liberação de caixa de restituições/PER/DCOMP, previne autuações com multa de 75% via diálogo prévio (CONFIA/SINTONIA) e agiliza o desembaraço aduaneiro (OEA).",
    topic: "empresas-e-lucro",
    kind: "regime",
    done_by: "contador",
    up_to: null,
    worked_on: "prioridade de restituição, renovação proativa de CND e autorregularização sem multa de ofício",
    rate: null,
    worth: "Restituição prioritária + autorregularização",
    deadline: null,
    deadline_words: "Adesão voluntária / classificação contínua na RFB",
    deadline_bucket: "qualquer-dia",
    status: "open",
    for: ["socio-empresa", "pj-simples", "exterior"],
    who: "Empresas com bom histórico de conformidade tributária e aduaneira (e exportadores/importadores no Programa OEA) que desejam prioridade em restituições e proteção contra autuações surpresa.",
    law: "LC nº 225/2026 (Código de Defesa do Contribuinte), arts. 18 a 37",
    law_url: "https://normas.leg.br/?urn=urn:lex:br:federal:lei.complementar:2026-01-08;225",
    source: "https://github.com/ctresb/leis/blob/main/federal/leis-complementares/2026/lcp-225-2026-01-08.md",
    source_label: "LC 225/2026 (Texto integral — ctresb/leis)",
    new_in_2025_law: true,
    steps: [
      {
        step: "Consultar sua nota de conformidade no Programa SINTONIA (e-CAC)",
        detail:
          "A classificação avalia regularidade cadastral, pagamentos em dia, entregas acessórias e exatidão das declarações — e você pode pedir revisão em caso de erro material (art. 30, § 1º).",
      },
      {
        step: "Aproveitar prioridade na fila de restituição/ressarcimento (PER/DCOMP)",
        detail:
          "O art. 31 assegura prioridade proporcional à nota SINTONIA na análise de pedidos de restituição, ressarcimento e reembolso de tributos federais.",
      },
      {
        step: "Usar o canal de autorregularização do CONFIA / SINTONIA",
        detail:
          "Permite sanar divergências identificadas pela RFB antes da lavratura de auto de infração (evitando a multa de ofício de 75%) e acessar parcelamento previdenciário de até 60 meses em queda momentânea de caixa (art. 32).",
      },
    ],
    need: [
      "Regularidade cadastral e entrega pontual das escriturações (ECF, EFD, DCTFWeb)",
      "Política de governança fiscal documentada (para adesão ao CONFIA)",
    ],
    watch_out_for: [
      "A mesma LC 225/2026 criou punições duríssimas para o 'devedor contumaz' (dívida irregular ≥ R$ 15M e > 100% do patrimônio), que perde o direito a qualquer benefício fiscal ou uso de prejuízo fiscal.",
    ],
    related: ["ctn-desconto-multas-denuncia-lc236", "compensacao-cruzada-inss-perdcomp", "transacao-tributaria-pgfn-70"],
  },
  {
    slug: "ctn-desconto-multas-denuncia-lc236",
    name: "Redução de até 50% em multas fiscais, teto de 75% e Denúncia Espontânea sem multa de mora (LC 236/2026)",
    short_name: "Desconto de multas e Denúncia Espontânea (CTN)",
    summary:
      "A LC 236/2026 (set/2026) modernizou o Código Tributário Nacional: fixou teto nacional de multas proporcionais (75%, ou 100% em dolo), explicitou no art. 138 que a denúncia espontânea exclui também a multa de mora (20%) e padronizou descontos de 50% (pagamento) ou 40% (parcelamento) sobre multas de ofício.",
    answer:
      "Em 2026: elimina 100% da multa de mora (até 20%) na denúncia espontânea antes de fiscalização e corta pela metade (50%) multas de ofício pagas no prazo de defesa — válido em União, Estados e Municípios!",
    topic: "empresas-e-lucro",
    kind: "credito",
    done_by: "advogado",
    up_to: 75000,
    worked_on: "redução de 50% sobre multa de ofício de R$ 150.000 (ou eliminação de 20% na denúncia espontânea)",
    rate: null,
    worth: "−100% multa de mora / −50% multa de ofício",
    deadline: null,
    deadline_words: "Antes de fiscalização (art. 138) ou prazo de impugnação",
    deadline_bucket: "qualquer-dia",
    status: "open",
    for: ["socio-empresa", "pj-simples", "autonomo", "alta-renda"],
    who: "Pessoas físicas e jurídicas que identificam tributo federal, estadual ou municipal não declarado/pago a tempo (denúncia espontânea) ou recebem auto de infração (redução de 50%/40%).",
    law: "LC nº 236/2026 (altera CTN — Lei nº 5.172/1966, arts. 113-A, 138 e 142)",
    law_url: "https://normas.leg.br/?urn=urn:lex:br:federal:lei.complementar:2026-09-04;236",
    source: "https://github.com/ctresb/leis/blob/main/federal/leis-complementares/2026/lcp-236-2026-09-04.md",
    source_label: "LC 236/2026 (Texto integral — ctresb/leis)",
    new_in_2025_law: true,
    steps: [
      {
        step: "Denúncia Espontânea (art. 138 do CTN): pagar ANTES de declarar e antes de fiscalização",
        detail:
          "A LC 236/2026 colocou expressamente no texto do art. 138 do CTN que a denúncia espontânea exclui 'inclusive a multa de mora' — pague o principal + juros Selic antes de qualquer intimação fiscal.",
      },
      {
        step: "Redução escalonada em auto de infração (art. 142, § 5º do CTN)",
        detail:
          "Desconto de 50% na multa se pagar integralmente no prazo de impugnação; 40% se parcelar no prazo de impugnação; 30% se pagar antes da inscrição em dívida ativa; 20% se parcelar antes da dívida ativa.",
      },
      {
        step: "Suspensão da exigibilidade sem multa (art. 142, § 2º do CTN)",
        detail:
          "Lançamentos feitos apenas para prevenir decadência enquanto houver liminar ou depósito integral não podem cobrar multa de ofício nem de mora.",
      },
    ],
    need: [
      "Conferência se não há procedimento fiscal iniciado sobre o período",
      "Guia de recolhimento do principal + juros Selic (sem multa na denúncia espontânea)",
    ],
    watch_out_for: [
      "A redução escalonada do art. 142, § 5º não se aplica a quem for enquadrado como devedor contumaz (LC 225/2026).",
      "Para tributos declarados em DCTF/PGDAS e apenas não pagos no vencimento, a Súmula 360 do STJ historicamente restringe a denúncia espontânea — consulte advogado antes de recolher sem multa em tributo já confessado.",
    ],
    related: ["codigo-defesa-contribuinte-lc225", "transacao-tributaria-pgfn-70"],
  },
  {
    slug: "lei-incentivo-reciclagem-14260",
    name: "Lei de Incentivo à Reciclagem — Dedução de até 6% do IRPF e 1% do IRPJ (Lei 14.260/2021 + LC 222/2025)",
    short_name: "Incentivo à Reciclagem (6% PF / 1% PJ)",
    summary:
      "Pessoas físicas (Declaração Completa) podem destinar até 6% do IRPF devido e empresas no Lucro Real até 1% do IRPJ devido para projetos aprovados de reciclagem, cooperativas de catadores e economia circular — sem custo líquido extra.",
    answer:
      "Em 2026: direciona 100% do valor destinado como abatimento do imposto devido (até R$ 6.000 para quem tem R$ 100 mil de IRPF devido), com depósito até 31 de dezembro.",
    topic: "doacoes-e-incentivos",
    kind: "destinacao",
    done_by: "voce",
    up_to: 6000,
    worked_on: "6% sobre R$ 100.000 de IRPF devido (ou 1% do IRPJ no Lucro Real)",
    rate: 0.06,
    worth: "Até 6% do IRPF / 1% do IRPJ",
    deadline: "2026-12-31",
    deadline_words: "Depósito em projeto aprovado até 31 dez",
    deadline_bucket: "31-dez",
    status: "open",
    for: ["doador", "alta-renda", "socio-empresa"],
    who: "Contribuintes PF na Declaração Completa e empresas no Lucro Real que desejam direcionar parte do IR a projetos socioambientais de reciclagem aprovados pelo MMA.",
    law: "Lei nº 14.260/2021 (alterada pela LC nº 222/2025)",
    law_url: "https://www.planalto.gov.br/ccivil_03/_ato2019-2022/2021/lei/L14260.htm",
    source: "https://github.com/ctresb/leis/blob/main/federal/leis-ordinarias/2021/lei-14260-2021-12-08.md",
    source_label: "Lei 14.260/2021 (Texto integral — ctresb/leis)",
    new_in_2025_law: true,
    steps: [
      {
        step: "Selecionar projeto de reciclagem habilitado pelo Ministério do Meio Ambiente",
        detail:
          "Inclui capacitação, infraestrutura de coleta seletiva, máquinas de reciclagem e apoio a cooperativas de catadores.",
      },
      {
        step: "Efetuar a transferência até 31 de dezembro e lançar na DIRPF Completa / ECF",
        detail:
          "Na pessoa física, o teto de 6% é compartilhado com FIA, Fundo do Idoso, Lei Rouanet e Audiovisual.",
      },
    ],
    need: [
      "Declaração Completa do IRPF (ou Lucro Real para PJ)",
      "Recibo oficial emitido pelo proponente aprovado",
    ],
    watch_out_for: [
      "Na PJ (Lucro Real), a LC 222/2025 estabeleceu regra transitória vinculando o limite de 1% da reciclagem ao conjunto com o incentivo ao esporte — confirme o teto global com seu contador.",
    ],
    related: ["doacao-fia-idoso", "doacao-esporte-rouanet", "doacao-oscip-ensino-lucro-real"],
  },
  {
    slug: "reiq-industria-quimica-lc228",
    name: "REIQ — Alíquotas reduzidas de PIS (0,62%) e COFINS (2,83%) na indústria química e petroquímica (LC 228/2026)",
    short_name: "REIQ Química / Petroquímica (LC 228)",
    summary:
      "A LC 228/2026 (mar/2026) reduziu as alíquotas de PIS e COFINS incidentes sobre matérias-primas químicas e petroquímicas (eteno, propeno, benzeno, gás natural, amônia, nafta) para apenas 0,62% + 2,83% (3,45% combinados em vez de 9,25%) entre março e dezembro de 2026.",
    answer:
      "Em 2026: corta em 5,8 pontos percentuais a carga de PIS/COFINS sobre insumos químicos elegíveis (R$ 580.000 poupados a cada R$ 10 milhões de insumos) até 31 de dezembro de 2026.",
    topic: "empresas-e-lucro",
    kind: "aliquota-reduzida",
    done_by: "contador",
    up_to: 580000,
    worked_on: "5,8 p.p. reduzidos (9,25% → 3,45%) sobre R$ 10.000.000 de insumos químicos em 2026",
    rate: 0.0345,
    worth: "PIS+COFINS cai de 9,25% para 3,45% em 2026",
    deadline: "2026-12-31",
    deadline_words: "Fatos geradores de mar a dez de 2026",
    deadline_bucket: "31-dez",
    status: "open",
    for: ["socio-empresa"],
    who: "Indústrias químicas e petroquímicas brasileiras adquirentes e vendedoras das matérias-primas listadas no art. 56 da Lei 11.196/2005 (com redação da LC 228/2026).",
    law: "LC nº 228/2026; Lei nº 11.196/2005, art. 56",
    law_url: "https://normas.leg.br/?urn=urn:lex:br:federal:lei.complementar:2026-03-19;228",
    source: "https://github.com/ctresb/leis/blob/main/federal/leis-complementares/2026/lcp-228-2026-03-19.md",
    source_label: "LC 228/2026 (Texto integral — ctresb/leis)",
    new_in_2025_law: true,
    in_2027: {
      line: "A redução especial de 0,62% (PIS) e 2,83% (COFINS) da LC 228/2026 cobre os fatos geradores de março a dezembro de 2026, antes da substituição de PIS/COFINS pela CBS em 2027.",
      amount: "Válido até 31/12/2026 (transição CBS 2027)",
      cite: "LC nº 228/2026",
      source: "https://github.com/ctresb/leis/blob/main/federal/leis-complementares/2026/lcp-228-2026-03-19.md",
    },
    steps: [
      {
        step: "Validar os insumos e produtos finais no art. 56 da Lei 11.196/2005 (redação LC 228/2026)",
        detail:
          "Inclui eteno, propeno, buteno, butadieno, benzeno, tolueno, paraxileno, gás natural e amônia destinados às cadeias químicas discriminadas em lei.",
      },
      {
        step: "Ajustar alíquotas na EFD-Contribuições (0,62% PIS + 2,83% COFINS)",
        detail:
          "Verifique os ajustes retroativos ou créditos aplicáveis a partir de março de 2026.",
      },
    ],
    need: ["Enquadramento industrial no setor químico/petroquímico", "Regularidade fiscal e EFD-Contribuições"],
    watch_out_for: [
      "Confira também os efeitos da LC 224/2025 sobre o REIQ e as contrapartidas de investimento exigidas pela legislação setorial.",
    ],
    related: ["excecoes-blindadas-lc224-2025", "pis-cofins-insumos-lucro-real", "depreciacao-acelerada-maquinas"],
  },
];
