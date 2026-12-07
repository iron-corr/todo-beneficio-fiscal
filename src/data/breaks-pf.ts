import type { TaxBreak } from "./types";

export const BREAKS_PF: TaxBreak[] = [
  {
    slug: "isencao-irpf-5000",
    name: "Isenção do IRPF até R$ 5.000/mês e redutor até R$ 7.350",
    short_name: "Isenção IRPF até R$ 5 mil",
    summary:
      "Quem recebe até R$ 5.000 mensais (R$ 60.000/ano) tem imposto zerado por meio de redutor mensal; de R$ 5.000,01 a R$ 7.350/mês há redução gradual do IR.",
    answer:
      "Em 2026: economiza até R$ 3.755 por ano para quem ganha R$ 5.000/mês, aplicado direto na fonte pela folha ou no ajuste anual.",
    topic: "clt-e-trabalho",
    kind: "isencao",
    done_by: "empregador",
    up_to: 3755,
    worked_on: "redutor mensal de até R$ 312,89 × 12",
    rate: 0.275,
    worth: "Até R$ 3.755/ano",
    deadline: null,
    deadline_words: "Automático na fonte / ajuste 31 mai",
    deadline_bucket: "mensal",
    status: "open",
    for: ["clt", "autonomo", "aposentado", "baixa-renda"],
    who: "Assalariados CLT, servidores, aposentados e autônomos com rendimentos tributáveis de até R$ 5.000/mês (isenção total) ou entre R$ 5.000,01 e R$ 7.350/mês (redução parcial).",
    law: "Lei nº 15.270/2025",
    law_url: "https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2025/lei/L15270.htm",
    source: "https://www.gov.br/receitafederal/pt-br/assuntos/meu-imposto-de-renda",
    source_label: "Receita Federal — Tabela IRPF 2026",
    new_in_2025_law: true,
    steps: [
      {
        step: "Conferir o holerite mensal",
        detail:
          "Para quem ganha até R$ 5.000 brutos mensais, o desconto de IRRF no contracheque deve aparecer zerado a partir de janeiro de 2026.",
      },
      {
        step: "Checar a faixa intermediária (R$ 5.000,01 a R$ 7.350)",
        detail:
          "O redutor mensal segue a fórmula R$ 978,62 − (0,133145 × rendimento tributável), zerando exatamente em R$ 7.350,00.",
      },
      {
        step: "Atenção se você tem duas fontes pagadoras",
        detail:
          "Cada empregador aplica a tabela isoladamente. Na Declaração de Ajuste Anual (até 31 de maio de 2027), a Receita soma todas as rendas e aplica o limite anual de R$ 60.000 (isento) e R$ 88.200 (redução gradual).",
      },
    ],
    need: [
      "Informe de rendimentos anual de todas as fontes pagadoras",
      "Contracheques de 2026 para conferência do IRRF retido",
    ],
    watch_out_for: [
      "Quem tem dois empregos de R$ 4.000 não fica isento no ajuste anual — a soma (R$ 96.000/ano) ultrapassa R$ 88.200 e gera imposto a pagar em maio.",
      "O redutor não se acumula com restituição maior que o imposto devido: ele apenas zera o IR até R$ 5.000.",
    ],
    related: ["desconto-simplificado-irpf", "pgbl-12-porcento", "plr-tabela-exclusiva", "isencao-aposentado-65"],
  },
  {
    slug: "desconto-simplificado-irpf",
    name: "Desconto simplificado de 20% na Declaração do IRPF",
    short_name: "Desconto simplificado IRPF",
    summary:
      "Substitui todas as deduções legais por um abatimento automático de 20% sobre a renda tributável, limitado a R$ 17.640 por ano, sem precisar guardar recibos.",
    answer:
      "Em 2026: economiza até R$ 4.851 por ano na alíquota de 27,5%, escolhido diretamente no programa da DIRPF até 31 de maio.",
    topic: "clt-e-trabalho",
    kind: "deducao",
    done_by: "voce",
    up_to: 4851,
    worked_on: "sobre teto de R$ 17.640 a 27,5%",
    rate: 0.275,
    worth: "Até R$ 4.851/ano",
    deadline: "2027-05-31",
    deadline_words: "Até 31 de maio",
    deadline_bucket: "31-mai",
    status: "open",
    for: ["clt", "autonomo", "aposentado", "estudante"],
    who: "Qualquer pessoa física cujas deduções comprováveis (INSS, saúde, educação, dependentes, PGBL) somem menos de R$ 17.640 no ano.",
    law: "Lei nº 9.250/1995, art. 10",
    law_url: "https://www.planalto.gov.br/ccivil_03/leis/l9250.htm",
    source: "https://www.gov.br/receitafederal/pt-br/assuntos/meu-imposto-de-renda",
    source_label: "Receita Federal — Meu Imposto de Renda",
    steps: [
      {
        step: "Preencher todos os rendimentos e deduções no programa do IRPF",
        detail:
          "Mesmo pretendendo usar o simplificado, informe suas despesas médicas e INSS para o programa comparar os dois modelos com precisão.",
      },
      {
        step: "Comparar o painel “Opção pela Tributação”",
        detail:
          "No canto inferior esquerdo do PGD/Meu Imposto de Renda, o sistema exibe lado a lado o imposto pelas Deduções Legais vs. Desconto Simplificado.",
      },
      {
        step: "Selecionar o desconto simplificado antes de transmitir",
        detail:
          "Se você tem poucas deduções ou usa a declaração pré-preenchida, basta marcar a opção simplificada e enviar até o último dia útil de maio.",
      },
    ],
    need: [
      "Conta Gov.br prata ou ouro (para declaração pré-preenchida)",
      "Informes de rendimentos do ano-calendário",
    ],
    watch_out_for: [
      "O desconto simplificado substitui totalmente PGBL, despesas médicas, educação e dependentes — não é possível somá-los.",
      "Na declaração simplificada também não cabe destinação de imposto para FIA/Idoso (que exige modelo completo).",
    ],
    related: ["isencao-irpf-5000", "despesas-medicas-irpf", "pgbl-12-porcento", "deducao-educacao-irpf"],
  },
  {
    slug: "pgbl-12-porcento",
    name: "Dedução de previdência privada PGBL (até 12% da renda)",
    short_name: "PGBL (até 12% da renda)",
    summary:
      "Aportes em PGBL ou fundos de pensão (EFPC) de até 12% da renda bruta tributável anual abatem a base de cálculo do IRPF completo e adiam o imposto para o resgate.",
    answer:
      "Em 2026: economiza até R$ 9.900 por ano para renda tributável de R$ 300 mil (sem teto em reais, limitado a 12% da renda), com prazo até 31 de dezembro.",
    topic: "previdencia",
    kind: "diferimento",
    done_by: "voce",
    up_to: 9900,
    worked_on: "12% de R$ 300 mil (R$ 36 mil) a 27,5%",
    rate: 0.275,
    worth: "Até 3,3% da renda bruta/ano",
    deadline: "2026-12-31",
    deadline_words: "Até 31 de dezembro",
    deadline_bucket: "31-dez",
    status: "open",
    for: ["clt", "autonomo", "alta-renda", "investidor"],
    who: "Contribuintes que fazem a Declaração Completa do IRPF e contribuem para a previdência oficial (INSS ou RPPS), salvo aposentados.",
    law: "Lei nº 9.250/1995, art. 8º, II, e; Lei nº 11.053/2004",
    law_url: "https://www.planalto.gov.br/ccivil_03/leis/l9250.htm",
    source: "https://www.gov.br/receitafederal/pt-br/assuntos/meu-imposto-de-renda",
    source_label: "Receita Federal — Deduções Previdenciárias",
    steps: [
      {
        step: "Calcular 12% da sua renda bruta tributável do ano",
        detail:
          "Some salários, pró-labore, aluguéis e aposentadoria tributável (não inclua 13º salário, dividendos isentos nem PLR). Multiplique por 0,12.",
      },
      {
        step: "Escolher um PGBL com taxa baixa e tabela regressiva",
        detail:
          "Prefira fundos com taxa de carregamento zero e taxa de administração baixa (abaixo de 0,6% a.a. em renda fixa/Tesouro). Desde a Lei 14.803/2024, a escolha entre tabela regressiva ou progressiva pode ser feita até o momento do resgate.",
      },
      {
        step: "Efetivar o aporte até o último dia útil bancário de dezembro",
        detail:
          "O dinheiro precisa ser compensado no fundo dentro do ano-calendário (faça o TED/Pix com 2–3 dias úteis de folga antes de 31 de dezembro).",
      },
      {
        step: "Lançar na ficha Pagamentos Efetuados (código 36)",
        detail:
          "Informe o CNPJ da seguradora/entidade e o valor aportado na Declaração Completa até 31 de maio.",
      },
    ],
    need: [
      "Comprovante de contribuição ao INSS ou RPPS no ano-calendário (ou condição de aposentado)",
      "Informe de rendimentos de previdência privada emitido pela seguradora/corretora",
      "Declaração no modelo Completo",
    ],
    watch_out_for: [
      "O PGBL não é isenção: no resgate, o imposto incide sobre o valor total (principal + juros). Só maximize o ganho se mantiver por 10+ anos na tabela regressiva (10% de IR) — trocando 27,5% hoje por 10% no futuro.",
      "Não confunda PGBL com VGBL: aportes em VGBL não dão dedução anual no IRPF.",
      "Aportes que excedam 12% da renda tributável perdem o benefício fiscal e ainda sofrem IR sobre o principal no resgate.",
    ],
    related: ["vgbl-tabela-regressiva", "desconto-simplificado-irpf", "itcmd-previdencia-privada", "doacao-fia-idoso"],
    providers: [
      {
        name: "BTG Pactual",
        type: "Corretora / Seguradora",
        cost: "Carregamento 0%; fundos Tesouro Selic a partir de 0%–0,30% a.a.",
        tags: ["Taxa zero", "Tesouro Selic", "Portabilidade digital"],
        note: "Ampla grade de fundos PGBL próprios e de gestoras independentes.",
        url: "https://www.btgpactualdigital.com/",
      },
      {
        name: "XP Investimentos",
        type: "Corretora / Seguradora",
        cost: "Carregamento 0%; fundos indexados a partir de 0,20% a.a.",
        tags: ["Grade aberta", "Portabilidade digital"],
        note: "Permite simular o teto de 12% direto no app.",
        url: "https://www.xpi.com.br/",
      },
      {
        name: "Nubank / NuInvest & Icatu",
        type: "Banco digital / Seguradora",
        cost: "Carregamento 0%; fundos a partir de 0,30% a.a.",
        tags: ["Taxa zero", "Aporte baixo"],
        note: "Interface simples para aportes mensais programados.",
        url: "https://nubank.com.br/",
      },
      {
        name: "Previdência da empresa (EFPC / Patrocinada)",
        type: "Fundo de pensão fechado",
        cost: "Geralmente taxa subsidiada + contrapartida da empresa (match)",
        tags: ["Match empregador", "Taxa mínima"],
        note: "Sempre priorize atingir o teto do match da empresa antes de abrir PGBL avulso.",
        url: "https://www.gov.br/previc/pt-br",
      },
    ],
  },
  {
    slug: "vgbl-tabela-regressiva",
    name: "VGBL com tabela regressiva de 10% e sem come-cotas",
    short_name: "VGBL regressivo (10%)",
    summary:
      "Planos VGBL não sofrem tributação semestral (come-cotas) e chegam à alíquota definitiva de 10% apenas sobre os rendimentos após 10 anos de cada aporte.",
    answer:
      "Em 2026: reduz o IR sobre rendimentos de 15% para 10% (e elimina o come-cotas de fundos multimercado/renda fixa), sem prazo anual fixo.",
    topic: "previdencia",
    kind: "aliquota-reduzida",
    done_by: "voce",
    up_to: 6000,
    worked_on: "economia de 5 p.p. + efeito sem come-cotas em R$ 100 mil/10 anos",
    rate: 0.1,
    worth: "10% após 10 anos (sem come-cotas)",
    deadline: null,
    deadline_words: "Qualquer época do ano",
    deadline_bucket: "qualquer-dia",
    status: "open",
    for: ["investidor", "alta-renda", "aposentado"],
    who: "Investidores de longo prazo (10+ anos) que já esgotaram o limite de 12% no PGBL ou fazem declaração simplificada.",
    law: "Lei nº 11.053/2004 e Lei nº 14.803/2024",
    law_url: "https://www.planalto.gov.br/ccivil_03/_ato2004-2006/2004/lei/l11053.htm",
    source: "https://www.gov.br/susep/pt-br",
    source_label: "SUSEP / Lei 14.803/2024",
    steps: [
      {
        step: "Comparar fundos sem taxa de carregamento",
        detail:
          "Use o VGBL apenas em fundos com taxa de administração competitiva; taxas de 2% a.a. em renda fixa destroem a vantagem tributária.",
      },
      {
        step: "Manter cada aporte por pelo menos 10 anos",
        detail:
          "A tabela regressiva cai de 35% (até 2 anos) para 10% (acima de 10 anos), contados individualmente a partir da data de cada depósito.",
      },
      {
        step: "Definir o regime tributário no momento do resgate",
        detail:
          "Graças à Lei nº 14.803/2024, você só precisa escolher entre tabela regressiva e progressiva na hora de resgatar ou receber o benefício.",
      },
    ],
    need: [
      "Cadastro em seguradora ou corretora autorizada pela SUSEP",
      "Horizonte de investimento superior a 10 anos",
    ],
    watch_out_for: [
      "Resgates antes de 6 anos na tabela regressiva pagam entre 25% e 35% — muito acima da renda fixa comum.",
      "Em 2025/2026 houve discussões e regras sobre IOF em aportes elevados de VGBL (acima de tetos anuais específicos); confirme as regras vigentes na seguradora antes de aportes milionários.",
    ],
    related: ["pgbl-12-porcento", "itcmd-previdencia-privada", "lci-lca-isentas"],
  },
  {
    slug: "despesas-medicas-irpf",
    name: "Dedução integral de despesas médicas e plano de saúde",
    short_name: "Despesas médicas (sem teto)",
    summary:
      "Consultas, exames, internações, psicólogos, fisioterapeutas, dentistas e planos de saúde do titular e dependentes são dedutíveis sem limite de valor no IRPF completo.",
    answer:
      "Em 2026: abate 27,5% de todo gasto médico elegível na faixa máxima, sem teto anual, declarado até 31 de maio.",
    topic: "saude-e-pcd",
    kind: "deducao",
    done_by: "voce",
    up_to: 11000,
    worked_on: "exemplo sobre R$ 40.000/ano a 27,5% (sem teto legal)",
    rate: 0.275,
    worth: "Sem teto (27,5% do gasto)",
    deadline: "2027-05-31",
    deadline_words: "Gasto até 31 dez / DIRPF até 31 mai",
    deadline_bucket: "31-dez",
    status: "open",
    for: ["clt", "autonomo", "familia", "saude-pcd", "aposentado", "alta-renda"],
    who: "Contribuintes que optam pela Declaração Completa do IRPF e arcam com despesas de saúde próprias, de dependentes ou de alimentandos judiciais.",
    law: "Lei nº 9.250/1995, art. 8º, II, a",
    law_url: "https://www.planalto.gov.br/ccivil_03/leis/l9250.htm",
    source: "https://www.gov.br/receitafederal/pt-br/assuntos/meu-imposto-de-renda",
    source_label: "Receita Federal — Receita Saúde / DMED",
    steps: [
      {
        step: "Exigir recibo via Receita Saúde ou nota fiscal",
        detail:
          "Desde 2025, profissionais de saúde pessoa física (médicos, dentistas, psicólogos, fisioterapeutas, fonoaudiólogos) emitem recibos pelo aplicativo Receita Saúde, que alimenta automaticamente sua declaração pré-preenchida.",
      },
      {
        step: "Separar valores reembolsados pelo plano",
        detail:
          "Se você pagou R$ 600 pela consulta e o plano reembolsou R$ 400, só pode deduzir R$ 200 (lance o valor total e o reembolso nos campos próprios).",
      },
      {
        step: "Guardar comprovantes por 5 anos",
        detail:
          "Mantenha notas, recibos e comprovantes bancários de pagamento — despesas médicas são o principal motivo de retenção em malha fina.",
      },
    ],
    need: [
      "Recibos do Receita Saúde (PF) ou notas fiscais (clínicas/hospitais/laboratórios)",
      "Demonstrativo anual do plano de saúde (DMED) separando titular e dependentes",
    ],
    watch_out_for: [
      "Medicamentos comprados em farmácia, óculos, vacinas avulsas e academia não são dedutíveis (remédios só entram quando faturados dentro da conta hospitalar).",
      "Planos de saúde pagos pela empresa sem desconto do empregado não podem ser deduzidos.",
    ],
    related: ["isencao-doenca-grave", "deducao-dependentes-irpf", "deducao-educacao-irpf", "desconto-simplificado-irpf"],
  },
  {
    slug: "isencao-doenca-grave",
    name: "Isenção total de IR para aposentados com doença grave",
    short_name: "Isenção por doença grave",
    summary:
      "Aposentados, reformados e pensionistas portadores de qualquer uma das 16 doenças graves da Lei 7.713/88 (como neoplasia maligna, cardiopatia grave, Parkinson e cegueira) têm isenção total de IR sobre proventos.",
    answer:
      "Em 2026: economiza até R$ 28.000/ano (ou mais em previdências complementares/RPPS), podendo pedir restituição retroativa dos últimos 5 anos.",
    topic: "saude-e-pcd",
    kind: "isencao",
    done_by: "voce",
    up_to: 28000,
    worked_on: "sobre provento anual no teto INSS/RPPS (sem limite de valor)",
    rate: 0.275,
    worth: "100% dos proventos + 5 anos retroativos",
    deadline: null,
    deadline_words: "Qualquer época do ano",
    deadline_bucket: "qualquer-dia",
    status: "open",
    for: ["aposentado", "saude-pcd"],
    who: "Aposentados (INSS, RPPS ou previdência privada/PGBL em forma de renda), militares reformados e pensionistas diagnosticados com doença prevista no art. 6º, XIV da Lei 7.713/88.",
    law: "Lei nº 7.713/1988, art. 6º, XIV e XXI; Súmula 627 STJ",
    law_url: "https://www.planalto.gov.br/ccivil_03/leis/l7713.htm",
    source: "https://www.gov.br/inss/pt-br/direitos-e-deveres/imposto-de-renda/isencao-de-imposto-de-renda",
    source_label: "INSS — Isenção por Doença Grave",
    steps: [
      {
        step: "Reunir laudo médico oficial ou particular detalhado",
        detail:
          "Para pedido administrativo no INSS/órgão pagador, exige-se laudo pericial oficial (SUS ou perícia do INSS) com CID e data de início da doença. Na via judicial, a Súmula 598 do STJ dispensa laudo oficial se o laudo particular for robusto.",
      },
      {
        step: "Solicitar a isenção pelo Meu INSS",
        detail:
          "No portal ou app Meu INSS, busque “Solicitar Isenção de Imposto de Renda” e anexe os documentos médicos.",
      },
      {
        step: "Retificar as declarações dos últimos 5 anos",
        detail:
          "Se o diagnóstico ocorreu em anos anteriores, retifique as DIRPFs dos últimos 5 anos transferindo os proventos para “Rendimentos Isentos e Não Tributáveis” e receba a restituição corrigida pela Selic.",
      },
    ],
    need: [
      "Laudo médico com CID-10/11, assinatura/CRM e data de início da enfermidade",
      "Exames complementares que comprovem o diagnóstico",
      "Carta de concessão da aposentadoria ou pensão",
    ],
    watch_out_for: [
      "A Súmula 627 do STJ garante que não é preciso apresentar sintomas contemporâneos (ex.: câncer em remissão continua isento).",
      "A isenção cobre apenas aposentadoria, reforma, pensão e resgate/benefício de previdência complementar — salários da ativa e aluguéis continuam tributados.",
    ],
    related: ["isencao-aposentado-65", "despesas-medicas-irpf", "veiculo-pcd-ipi-iof"],
  },
  {
    slug: "isencao-aposentado-65",
    name: "Parcela extra isenta para aposentados com 65 anos ou mais",
    short_name: "Isenção extra 65+ anos",
    summary:
      "A partir do mês em que completa 65 anos, o aposentado ou pensionista ganha uma parcela adicional isenta mensal (R$ 1.903,98 × 13 meses = R$ 24.751,74/ano) além da faixa normal de isenção.",
    answer:
      "Em 2026: economiza até R$ 6.807 por ano na alíquota de 27,5%, informado na DIRPF até 31 de maio.",
    topic: "previdencia",
    kind: "isencao",
    done_by: "voce",
    up_to: 6807,
    worked_on: "sobre R$ 24.751,74/ano a 27,5%",
    rate: 0.275,
    worth: "Até R$ 6.807/ano",
    deadline: "2027-05-31",
    deadline_words: "Automático / DIRPF até 31 mai",
    deadline_bucket: "31-mai",
    status: "open",
    for: ["aposentado"],
    who: "Aposentados, pensionistas e beneficiários de previdência complementar com 65 anos completos ou mais.",
    law: "Lei nº 7.713/1988, art. 6º, XV",
    law_url: "https://www.planalto.gov.br/ccivil_03/leis/l7713.htm",
    source: "https://www.gov.br/receitafederal/pt-br/assuntos/meu-imposto-de-renda",
    source_label: "Receita Federal — Aposentados 65+",
    steps: [
      {
        step: "Conferir o Informe de Rendimentos do INSS ou RPPS",
        detail:
          "A parcela isenta aparece destacada na linha “Parcela isenta dos proventos de aposentadoria, reserva remunerada, reforma e pensão (65 anos ou mais)”.",
      },
      {
        step: "Atenção se você recebe duas aposentadorias",
        detail:
          "O limite de R$ 24.751,74/ano é por pessoa (não por fonte). Se dois órgãos aplicarem a isenção na fonte, o excedente deve ser transferido para rendimentos tributáveis na declaração anual.",
      },
    ],
    need: [
      "Informe de rendimentos do INSS / fundo de pensão / RPPS",
    ],
    watch_out_for: [
      "Se você tiver mais de uma fonte de aposentadoria, o programa do IRPF calcula automaticamente o teto único — não deixe duas parcelas isentas duplicadas para evitar malha fina.",
    ],
    related: ["isencao-doenca-grave", "isencao-irpf-5000", "despesas-medicas-irpf"],
  },
  {
    slug: "deducao-dependentes-irpf",
    name: "Dedução por dependente no IRPF",
    short_name: "Dedução por dependente",
    summary:
      "Cada dependente legal (filhos, cônjuge, pais sem renda acima do limite) abate R$ 2.275,08 da base anual do IRPF completo e libera a inclusão de seus gastos médicos e escolares.",
    answer:
      "Em 2026: economiza R$ 626 por ano por dependente na faixa de 27,5% (R$ 1.877 com 3 dependentes), além das despesas de saúde e educação deles.",
    topic: "familia-e-educacao",
    kind: "deducao",
    done_by: "voce",
    up_to: 1877,
    worked_on: "3 dependentes (R$ 6.825,24) a 27,5%",
    rate: 0.275,
    worth: "R$ 626/ano por dependente",
    deadline: "2027-05-31",
    deadline_words: "Até 31 de maio",
    deadline_bucket: "31-mai",
    status: "open",
    for: ["familia", "clt", "autonomo"],
    who: "Pais, cônjuges e responsáveis legais que fazem a declaração completa do IRPF.",
    law: "Lei nº 9.250/1995, art. 8º, II, c",
    law_url: "https://www.planalto.gov.br/ccivil_03/leis/l9250.htm",
    source: "https://www.gov.br/receitafederal/pt-br/assuntos/meu-imposto-de-renda",
    source_label: "Receita Federal — Dependentes",
    steps: [
      {
        step: "Verificar se o dependente tem CPF",
        detail: "É obrigatório informar CPF para dependentes de qualquer idade, inclusive recém-nascidos.",
      },
      {
        step: "Simular inclusão quando o dependente tem renda própria",
        detail:
          "Se seu filho ou cônjuge recebe estágio, salário ou pensão tributável, a renda dele soma à sua — às vezes compensa declarar em separado.",
      },
      {
        step: "Incluir também as despesas de saúde e escola do dependente",
        detail:
          "O maior ganho de incluir um dependente costuma vir do plano de saúde e da mensalidade escolar, não apenas da cota fixa de R$ 2.275,08.",
      },
    ],
    need: [
      "CPF de cada dependente",
      "Certidão de nascimento, casamento, união estável ou termo de guarda judicial",
    ],
    watch_out_for: [
      "Um mesmo dependente (ex.: filho de pais separados) não pode constar simultaneamente na declaração do pai e da mãe — isso gera malha fina automática.",
      "Quem paga pensão alimentícia judicial ao filho deve lançá-lo como Alimentando, e não como Dependente.",
    ],
    related: ["deducao-educacao-irpf", "pensao-alimenticia-irpf", "despesas-medicas-irpf"],
  },
  {
    slug: "deducao-educacao-irpf",
    name: "Dedução de despesas com educação formal",
    short_name: "Despesas com educação",
    summary:
      "Mensalidades de creche, pré-escola, ensino fundamental, médio, técnico, graduação, pós, mestrado e doutorado deduzem até R$ 3.561,50 por pessoa ao ano.",
    answer:
      "Em 2026: economiza até R$ 979 por pessoa/ano a 27,5% (R$ 2.938 para titular + 2 dependentes), na DIRPF até 31 de maio.",
    topic: "familia-e-educacao",
    kind: "deducao",
    done_by: "voce",
    up_to: 2938,
    worked_on: "3 pessoas (R$ 10.684,50) a 27,5%",
    rate: 0.275,
    worth: "Até R$ 979/ano por pessoa",
    deadline: "2027-05-31",
    deadline_words: "Gasto até 31 dez / DIRPF até 31 mai",
    deadline_bucket: "31-mai",
    status: "open",
    for: ["familia", "estudante", "clt", "autonomo"],
    who: "Contribuintes na Declaração Completa que pagam instrução própria, de dependentes ou de alimentandos (quando prevista em decisão judicial).",
    law: "Lei nº 9.250/1995, art. 8º, II, b",
    law_url: "https://www.planalto.gov.br/ccivil_03/leis/l9250.htm",
    source: "https://www.gov.br/receitafederal/pt-br/assuntos/meu-imposto-de-renda",
    source_label: "Receita Federal — Despesas com Instrução",
    steps: [
      {
        step: "Reunir informes anuais das escolas e faculdades",
        detail: "Peça à secretaria o demonstrativo anual com CNPJ da instituição e total pago no ano-calendário.",
      },
      {
        step: "Lançar o valor total pago (o programa aplica o teto)",
        detail:
          "Na ficha Pagamentos Efetuados (código 01 — Instrução no Brasil ou 02 — no exterior), informe o valor real pago; o PGD limita automaticamente a dedução a R$ 3.561,50 por CPF.",
      },
    ],
    need: [
      "Notas fiscais ou informes de pagamento das instituições de ensino",
      "CNPJ da escola/faculdade",
    ],
    watch_out_for: [
      "Não são dedutíveis: cursinho pré-vestibular, idiomas, esportes, música, material escolar, uniforme e transporte escolar.",
      "Cursos livres de programação ou certificações sem registro como ensino técnico/superior no MEC não entram.",
    ],
    related: ["deducao-dependentes-irpf", "despesas-medicas-irpf", "bolsa-pesquisa-isenta"],
  },
  {
    slug: "pensao-alimenticia-irpf",
    name: "Dedução integral de pensão alimentícia judicial (e isenção para quem recebe)",
    short_name: "Pensão alimentícia",
    summary:
      "Quem paga pensão fixada em decisão judicial ou escritura pública deduz 100% do valor no IRPF completo; desde a decisão do STF (ADI 5422), quem recebe tem isenção total de IR.",
    answer:
      "Em 2026: abate 27,5% do total pago (sem teto) para o pagador e zera 100% do imposto para o beneficiário.",
    topic: "familia-e-educacao",
    kind: "deducao",
    done_by: "voce",
    up_to: 16500,
    worked_on: "exemplo sobre R$ 5.000/mês (R$ 60 mil/ano) a 27,5%",
    rate: 0.275,
    worth: "100% dedutível (pagador) e isenta (recebedor)",
    deadline: "2027-05-31",
    deadline_words: "Mensal na fonte / DIRPF até 31 mai",
    deadline_bucket: "31-mai",
    status: "open",
    for: ["familia", "clt", "autonomo"],
    who: "Pagadores de pensão com sentença judicial, acordo homologado ou escritura pública, e beneficiários (mães/pais/filhos) que recebem a pensão.",
    law: "Lei nº 9.250/1995, art. 8º, II, f; STF ADI 5422",
    law_url: "https://portal.stf.jus.br/",
    source: "https://www.gov.br/receitafederal/pt-br/assuntos/meu-imposto-de-renda",
    source_label: "Receita Federal — Pensão Alimentícia",
    steps: [
      {
        step: "Formalizar judicialmente ou em cartório",
        detail:
          "Pensão combinada informalmente não gera dedução. Formalize via acordo homologado ou escritura pública.",
      },
      {
        step: "Informar o RH se houver desconto em folha",
        detail:
          "Se a pensão for descontada direto do salário, o RH já reduz a base do IRRF todo mês.",
      },
      {
        step: "Quem recebe lança em Rendimentos Isentos",
        detail:
          "Desde a ADI 5422 do STF, quem recebe pensão alimentícia não paga mais Carnê-Leão nem IRPF — declare em Rendimentos Isentos e Não Tributáveis (código 28).",
      },
    ],
    need: [
      "Decisão judicial, acordo homologado ou escritura pública",
      "CPF do alimentando e comprovantes de transferência",
    ],
    watch_out_for: [
      "Despesas extras (escola, plano de saúde) pagas além da pensão só são dedutíveis pelo pagador se constarem expressamente na sentença ou escritura.",
      "Não é permitido declarar o filho como dependente e como alimentando no mesmo ano (salvo no ano em que ocorre a mudança de guarda/sentença).",
    ],
    related: ["deducao-dependentes-irpf", "deducao-educacao-irpf", "despesas-medicas-irpf"],
  },
  {
    slug: "plr-tabela-exclusiva",
    name: "Tabela exclusiva e isenção na PLR (Participação nos Lucros)",
    short_name: "PLR (tabela exclusiva)",
    summary:
      "A Participação nos Lucros e Resultados (PLR) tem tabela progressiva separada do salário, com faixa isenta própria e sem incidência de INSS ou FGTS.",
    answer:
      "Em 2026: economiza até R$ 4.300/ano em IR comparado à soma com o salário (além de isenção de INSS).",
    topic: "clt-e-trabalho",
    kind: "aliquota-reduzida",
    done_by: "empregador",
    up_to: 4300,
    worked_on: "PLR de R$ 20.000 frente à alíquota salarial de 27,5%",
    rate: 0.275,
    worth: "Até ~R$ 4.300/ano",
    deadline: null,
    deadline_words: "Automático no pagamento da PLR",
    deadline_bucket: "qualquer-dia",
    status: "open",
    for: ["clt"],
    who: "Empregados CLT em empresas com acordo coletivo ou comissão paritária de PLR nos termos da Lei 10.101/2000.",
    law: "Lei nº 10.101/2000, art. 3º, § 5º",
    law_url: "https://www.planalto.gov.br/ccivil_03/leis/l10101.htm",
    source: "https://www.gov.br/receitafederal/pt-br/assuntos/tributos/irpf-imposto-de-renda-pessoa-fisica",
    source_label: "Receita Federal — Tabela Exclusiva PLR",
    steps: [
      {
        step: "Verificar se o bônus é pago como PLR formal",
        detail:
          "Para ter a tabela exclusiva, o programa precisa estar formalizado em acordo sindical ou comissão de empregados e pago no máximo 2 vezes no ano civil (com intervalo mínimo de 1 trimestre).",
      },
      {
        step: "Declarar em Tributação Exclusiva/Definitiva",
        detail:
          "Na DIRPF, a PLR não soma à renda tributável anual — entra na ficha Rendimentos Sujeitos à Tributação Exclusiva (código 11).",
      },
    ],
    need: [
      "Informe de rendimentos da empresa com PLR destacada em campo próprio",
    ],
    watch_out_for: [
      "Se você receber PLR de duas empresas no mesmo ano, cada uma aplica a tabela exclusiva separadamente, mas a Receita considera o total anual recebido na mesma fonte.",
      "Bônus sem acordo formal de PLR é tratado como salário comum (paga até 27,5% de IR + INSS).",
    ],
    related: ["isencao-irpf-5000", "pat-vale-alimentacao", "abono-pecuniario-ferias"],
  },
  {
    slug: "pat-vale-alimentacao",
    name: "Vale-alimentação e vale-refeição (PAT) isentos de IR e INSS",
    short_name: "VA / VR isentos (PAT)",
    summary:
      "Benefícios de alimentação concedidos por empresas inscritas no PAT (cartão VA/VR ou refeitório) são 100% isentos de IRPF e INSS para o empregado.",
    answer:
      "Em 2026: economiza até R$ 4.950/ano para quem recebe R$ 1.500/mês em VA/VR na faixa de 27,5%.",
    topic: "clt-e-trabalho",
    kind: "isencao",
    done_by: "empregador",
    up_to: 4950,
    worked_on: "sobre R$ 18.000/ano de VA/VR a 27,5%",
    rate: 0.275,
    worth: "Até R$ 4.950/ano",
    deadline: null,
    deadline_words: "Mensal na folha",
    deadline_bucket: "mensal",
    status: "open",
    for: ["clt"],
    who: "Trabalhadores CLT que recebem vale-refeição, vale-alimentação ou cesta via empresa cadastrada no PAT.",
    law: "Lei nº 6.321/1976; CLT art. 457, § 2º",
    law_url: "https://www.planalto.gov.br/ccivil_03/leis/l6321.htm",
    source: "https://www.gov.br/trabalho-e-emprego/pt-br/servicos/empregador/programa-de-alimentacao-do-trabalhador-pat",
    source_label: "MTE — Programa de Alimentação do Trabalhador",
    steps: [
      {
        step: "Confirmar que o benefício é pago via cartão/ticket (não em dinheiro)",
        detail:
          "A CLT veda o pagamento em dinheiro para manter a natureza não salarial; cartões de benefícios multiuso/PAT garantem a isenção.",
      },
      {
        step: "Negociar pacote de remuneração total",
        detail:
          "Em ofertas CLT, um VA/VR robusto entrega valor líquido equivalente a até 38% a mais de salário bruto (considerando IR + INSS).",
      },
    ],
    need: ["Empresa cadastrada no PAT ou convenção coletiva prevendo auxílio-alimentação não salarial"],
    watch_out_for: [
      "Auxílio-alimentação pago em dinheiro na conta corrente sem respaldo legal/coletivo pode ser reclassificado como salário tributável.",
    ],
    related: ["pat-empresas-lucro-real", "plr-tabela-exclusiva", "abono-pecuniario-ferias"],
  },
  {
    slug: "abono-pecuniario-ferias",
    name: "Venda de 10 dias de férias (abono pecuniário) isenta de IR e INSS",
    short_name: "Abono de férias (10 dias)",
    summary:
      "Converter até 1/3 das férias CLT em dinheiro (abono pecuniário + 1/3 constitucional sobre ele) tem isenção total de Imposto de Renda e INSS.",
    answer:
      "Em 2026: economiza até R$ 2.444 por ano para salário de R$ 20.000/mês na faixa de 27,5%.",
    topic: "clt-e-trabalho",
    kind: "isencao",
    done_by: "empregador",
    up_to: 2444,
    worked_on: "10 dias + 1/3 sobre salário de R$ 20 mil a 27,5%",
    rate: 0.275,
    worth: "Até R$ 2.444/ano",
    deadline: null,
    deadline_words: "Pedir até 15 dias antes do período aquisitivo",
    deadline_bucket: "qualquer-dia",
    status: "open",
    for: ["clt"],
    who: "Empregados CLT com direito a férias que optam por vender até 10 dias.",
    law: "CLT art. 143; Súmula 386 STJ; Solução de Consulta RFB",
    law_url: "https://www.planalto.gov.br/ccivil_03/decreto-lei/del5452.htm",
    source: "https://www.gov.br/receitafederal/pt-br/assuntos/meu-imposto-de-renda",
    source_label: "Receita Federal — Rendimentos Isentos",
    steps: [
      {
        step: "Solicitar o abono pecuniário ao RH",
        detail:
          "Formalize o pedido de conversão de até 10 dias de férias até 15 dias antes do término do período aquisitivo.",
      },
      {
        step: "Conferir o recibo de férias",
        detail:
          "O valor dos 10 dias vendidos e o 1/3 correspondente não devem entrar na base do IRRF das férias.",
      },
    ],
    need: ["Solicitação formal de férias ao RH"],
    watch_out_for: [
      "Apenas os 10 dias vendidos são isentos — os outros 20 dias gozados e o 1/3 sobre eles sofrem IRRF normalmente.",
    ],
    related: ["plr-tabela-exclusiva", "fgts-multa-isencao", "isencao-irpf-5000"],
  },
  {
    slug: "fgts-multa-isencao",
    name: "Saque de FGTS, multa de 40%, aviso prévio indenizado e PDV isentos",
    short_name: "FGTS, multa 40% e PDV",
    summary:
      "Saques do FGTS (rescisão, saque-aniversário, compra de imóvel), multa rescisória de 40%, aviso prévio indenizado e indenizações de PDV são 100% isentos de IRPF.",
    answer:
      "Em 2026: economiza até R$ 27.500 em uma rescisão/saque de R$ 100.000 comparado a rendimento tributável.",
    topic: "clt-e-trabalho",
    kind: "isencao",
    done_by: "empregador",
    up_to: 27500,
    worked_on: "exemplo sobre R$ 100.000 de verbas indenizatórias/FGTS a 27,5%",
    rate: 0.275,
    worth: "100% isento na rescisão/saque",
    deadline: null,
    deadline_words: "No evento de saque/rescisão",
    deadline_bucket: "qualquer-dia",
    status: "open",
    for: ["clt"],
    who: "Trabalhadores CLT em desligamento sem justa causa, adesão a PDV ou modalidades autorizadas de saque do FGTS.",
    law: "Lei nº 7.713/1988, art. 6º, V; Súmula 215 STJ",
    law_url: "https://www.planalto.gov.br/ccivil_03/leis/l7713.htm",
    source: "https://www.gov.br/receitafederal/pt-br/assuntos/meu-imposto-de-renda",
    source_label: "Receita Federal — Indenizações Trabalhistas",
    steps: [
      {
        step: "Conferir o Termo de Rescisão (TRCT)",
        detail:
          "Verifique se aviso prévio indenizado, férias indenizadas e multa de 40% ficaram fora da base de IRRF.",
      },
      {
        step: "Declarar em Rendimentos Isentos (código 04)",
        detail:
          "Mesmo isento, declare o valor sacado do FGTS (fonte pagadora: Caixa Econômica Federal) para justificar a evolução patrimonial.",
      },
    ],
    need: [
      "Termo de Rescisão do Contrato de Trabalho (TRCT)",
      "Extrato de saques do aplicativo FGTS",
    ],
    watch_out_for: [
      "Saldo de salário e 13º proporcional pagos na rescisão continuam tributáveis.",
      "Não declarar o saque do FGTS pode gerar inconsistência patrimonial se você usar o valor para comprar imóvel ou investir.",
    ],
    related: ["abono-pecuniario-ferias", "plr-tabela-exclusiva", "isencao-imovel-440k"],
  },
  {
    slug: "bolsa-pesquisa-isenta",
    name: "Isenção de IR em bolsas de estudo e pesquisa (CAPES, CNPq, FAPs)",
    short_name: "Bolsas de estudo e pesquisa",
    summary:
      "Bolsas de estudo e pesquisa caracterizadas como doação, sem contraprestação de serviços nem vantagem direta para o doador, são isentas de Imposto de Renda.",
    answer:
      "Em 2026: economiza até R$ 8.500/ano para bolsistas de doutorado/pós-doutorado frente a renda tributável equivalente.",
    topic: "familia-e-educacao",
    kind: "isencao",
    done_by: "voce",
    up_to: 8500,
    worked_on: "bolsa de pós-doutorado (~R$ 5.200–7.000/mês) isenta de IR",
    rate: 0.275,
    worth: "100% isento de IRPF",
    deadline: "2027-05-31",
    deadline_words: "Declarar em Rendimentos Isentos até 31 mai",
    deadline_bucket: "31-mai",
    status: "open",
    for: ["estudante"],
    who: "Estudantes de iniciação científica, mestrado, doutorado, pós-doutorado e médicos residentes (Lei 12.514/2011).",
    law: "Lei nº 9.250/1995, art. 26",
    law_url: "https://www.planalto.gov.br/ccivil_03/leis/l9250.htm",
    source: "https://www.gov.br/receitafederal/pt-br/assuntos/meu-imposto-de-renda",
    source_label: "Receita Federal — Bolsas Isentas",
    steps: [
      {
        step: "Confirmar o enquadramento de doação sem vínculo",
        detail:
          "Bolsas CAPES, CNPq, FAPESP/FAPs e bolsas de residência médica possuem isenção legal expressa.",
      },
      {
        step: "Declarar na ficha Rendimentos Isentos (código 01)",
        detail:
          "Informe o CNPJ do órgão fomentador e o total recebido no ano.",
      },
    ],
    need: [
      "Informe de rendimentos emitido pela agência de fomento ou universidade",
    ],
    watch_out_for: [
      "Bolsas de estágio (Lei 11.788/2008) não são isentas por natureza: entram como rendimento tributável (mas ficam isentas se até R$ 5.000/mês pela nova regra de 2026).",
    ],
    related: ["deducao-educacao-irpf", "isencao-irpf-5000"],
  },
  {
    slug: "veiculo-pcd-ipi-iof",
    name: "Isenção de IPI e IOF na compra de carro zero para PcD",
    short_name: "Carro PcD (IPI e IOF zero)",
    summary:
      "Pessoas com deficiência física, visual, auditiva, mental severa ou autismo (condutor ou não condutor) podem comprar veículo zero km até R$ 200 mil com isenção total de IPI (e IOF no financiamento).",
    answer:
      "Em 2026: economiza até R$ 22.000 em IPI federal (e até R$ 40.000+ somando ICMS e IPVA do seu estado), renovável a cada 3 anos.",
    topic: "saude-e-pcd",
    kind: "isencao",
    done_by: "voce",
    up_to: 22000,
    worked_on: "IPI federal sobre veículo até R$ 200.000 (antes de ICMS/IPVA)",
    rate: null,
    worth: "Até R$ 22.000 (IPI) + ICMS/IPVA",
    deadline: null,
    deadline_words: "Qualquer época (a cada 3 anos)",
    deadline_bucket: "qualquer-dia",
    status: "open",
    for: ["saude-pcd", "familia"],
    who: "Pessoas com deficiência física, visual, auditiva, intelectual/mental severa ou TEA (inclusive menores representados por pais/tutores).",
    law: "Lei nº 8.989/1995 (prorrogada pela Lei nº 14.287/2021 até 31/12/2026)",
    law_url: "https://www.planalto.gov.br/ccivil_03/leis/l8989.htm",
    source: "https://www.gov.br/receitafederal/pt-br/assuntos/orientacao-tributaria/isencoes/sisen",
    source_label: "Receita Federal — SISEN PcD",
    steps: [
      {
        step: "Obter laudo médico padrão SUS ou clínica credenciada",
        detail:
          "O laudo precisa seguir o formulário da Receita Federal (Anexo da IN RFB) com CID e assinatura de dois profissionais, conforme a deficiência.",
      },
      {
        step: "Protocolar o pedido digital no sistema SISEN",
        detail:
          "Acesse o SISEN com conta Gov.br; a autorização de isenção de IPI costuma sair em poucos minutos ou dias.",
      },
      {
        step: "Solicitar também ICMS e IPVA na SEFAZ estadual",
        detail:
          "Após o IPI, peça a isenção estadual de ICMS (para veículos até R$ 120 mil na maioria dos estados, com isenção integral até R$ 70 mil) e IPVA PcD.",
      },
    ],
    need: [
      "Laudo médico no padrão SISEN / Detran",
      "CNH especial (se condutor) ou indicação de até 3 condutores autorizados (se não condutor)",
      "Conta Gov.br",
    ],
    watch_out_for: [
      "O carro comprado com isenção de IPI precisa permanecer com o beneficiário por no mínimo 3 anos (ou 4 anos para ICMS em diversos estados), sob pena de recolher o imposto dispensado.",
      "O teto federal de R$ 200 mil é superior ao teto estadual de ICMS (geralmente R$ 120 mil); verifique o limite do seu estado.",
    ],
    related: ["isencao-doenca-grave", "despesas-medicas-irpf"],
  },
  {
    slug: "doacao-fia-idoso",
    name: "Destinação de até 6% do IRPF para FIA, Fundo do Idoso e Leis de Incentivo",
    short_name: "Destinação de 6% do IRPF",
    summary:
      "Em vez de pagar 100% do IR devido ao Tesouro, você pode destinar até 6% do imposto devido (ou 7% incluindo PRONON/PRONAS-PCD) para fundos da criança, do idoso, cultura e esporte — sem custo extra.",
    answer:
      "Em 2026: direciona 100% do valor destinado como dedução direta do IR devido (até R$ 6.000 para quem tem R$ 100 mil de IR devido); prazo de 6% fecha em 31 de dezembro.",
    topic: "doacoes-e-incentivos",
    kind: "destinacao",
    done_by: "voce",
    up_to: 6000,
    worked_on: "6% sobre R$ 100.000 de IR devido (reduz imposto ou aumenta restituição)",
    rate: 0.06,
    worth: "Até 6% do IR devido (+1% PRONON/PRONAS)",
    deadline: "2026-12-31",
    deadline_words: "Até 31 de dezembro (6%) ou 31 mai (3%+3%)",
    deadline_bucket: "31-dez",
    status: "open",
    for: ["doador", "alta-renda", "clt", "autonomo", "aposentado"],
    who: "Qualquer pessoa física que entregue a Declaração Completa do IRPF e tenha imposto devido (mesmo que já tenha tido tudo retido na fonte e vá receber restituição).",
    law: "Lei nº 8.069/1990 (ECA); Lei nº 12.213/2010; Lei nº 8.313/1991",
    law_url: "https://www.planalto.gov.br/ccivil_03/leis/l8069.htm",
    source: "https://www.gov.br/receitafederal/pt-br/assuntos/meu-imposto-de-renda/pagamento/destinacao",
    source_label: "Receita Federal — Destinação do IR",
    steps: [
      {
        step: "Estimar o imposto devido do ano",
        detail:
          "Use o simulador da Receita ou sua última declaração (linha “Imposto Devido”, não “Imposto a Pagar”). Calcule 6% desse valor.",
      },
      {
        step: "Escolher o fundo ou projeto até 31 de dezembro",
        detail:
          "Para Lei Rouanet, Esporte, Audiovisual e até 6% em um único fundo, o depósito precisa ocorrer até 31 de dezembro. Se preferir, pode destinar até 3% para FIA + 3% para Fundo do Idoso direto no programa do IRPF em maio via DARF específico.",
      },
      {
        step: "Guardar o recibo com CNPJ do fundo",
        detail:
          "Na declaração completa, lance em “Doações Efetuadas” (se feitas até 31 dez) ou “Doações Diretamente na Declaração” (em maio). O valor abate real por real do imposto a pagar ou soma à sua restituição corrigida pela Selic.",
      },
    ],
    need: [
      "Declaração no modelo Completo",
      "Recibo oficial emitido pelo conselho/fundo ou projeto cultural/esportivo aprovado",
    ],
    watch_out_for: [
      "Não funciona no modelo Simplificado: se você optar pelo desconto simplificado de R$ 17.640, a destinação não gera abatimento.",
      "Na destinação direta em maio, o limite é de até 3% para FIA e até 3% para Fundo do Idoso (total 6%), e o DARF precisa ser pago até o último dia do prazo do IRPF (não pode parcelar).",
    ],
    related: ["doacao-pronon-pronas", "pgbl-12-porcento", "pat-empresas-lucro-real"],
    providers: [
      {
        name: "Doação Direta na DIRPF (Receita Federal)",
        type: "Oficial / Gratuito",
        cost: "R$ 0 — DARF gerado no próprio programa",
        tags: ["Sem intermediário", "Prazo até maio"],
        note: "Permite destinar 3% ao FIA + 3% ao Fundo do Idoso municipal, estadual ou nacional.",
        url: "https://www.gov.br/receitafederal/pt-br/assuntos/meu-imposto-de-renda/pagamento/destinacao",
      },
      {
        name: "Incentiv / Prosas / Fundos Municipais",
        type: "Curadoria de projetos",
        cost: "Gratuito para pessoa física doadora",
        tags: ["Rouanet", "Esporte", "Prazo 31 dez"],
        note: "Facilita encontrar projetos aprovados na Lei Rouanet, Audiovisual e Esporte até 31/12.",
        url: "https://www.gov.br/cultura/pt-br",
      },
    ],
  },
  {
    slug: "doacao-pronon-pronas",
    name: "Destinação extra de +1% para PRONON (oncologia) e +1% para PRONAS-PCD",
    short_name: "PRONON e PRONAS-PCD (+2%)",
    summary:
      "Além do teto de 6% do IRPF para FIA/Idoso/Rouanet, você pode destinar mais 1% para projetos oncológicos (PRONON) e mais 1% para atendimento a PcD (PRONAS-PCD), chegando a 8% do IR devido.",
    answer:
      "Em 2026: direciona até 2% extras do IRPF devido (ex.: R$ 2.000 sobre R$ 100 mil de IR), com depósito até 31 de dezembro.",
    topic: "doacoes-e-incentivos",
    kind: "destinacao",
    done_by: "voce",
    up_to: 2000,
    worked_on: "2% extras (1% PRONON + 1% PRONAS) sobre R$ 100 mil de IR devido",
    rate: 0.02,
    worth: "+1% PRONON e +1% PRONAS-PCD",
    deadline: "2026-12-31",
    deadline_words: "Até 31 de dezembro",
    deadline_bucket: "31-dez",
    status: "open",
    for: ["doador", "alta-renda", "saude-pcd"],
    who: "Pessoas físicas na Declaração Completa (e empresas no Lucro Real, também com 1% + 1% extras).",
    law: "Lei nº 12.715/2012 (prorrogada pela Lei nº 14.564/2023 até 2026)",
    law_url: "https://www.planalto.gov.br/ccivil_03/_ato2011-2014/2012/lei/l12715.htm",
    source: "https://www.gov.br/saude/pt-br/acesso-a-informacao/acoes-e-programas/pronon-e-pronas-pcd",
    source_label: "Ministério da Saúde — PRONON / PRONAS-PCD",
    steps: [
      {
        step: "Escolher instituição credenciada pelo Ministério da Saúde",
        detail:
          "Hospitais filantrópicos de câncer (ex.: Hospital de Amor, GRAACC, Boldrini) e APAEs credenciadas publicam contas bancárias oficiais de captação.",
      },
      {
        step: "Fazer o depósito identificado até 31 de dezembro",
        detail:
          "O benefício é separado da cesta de 6% (não compete com FIA, Idoso ou Rouanet).",
      },
      {
        step: "Declarar em Doações Efetuadas na DIRPF",
        detail:
          "Use os códigos específicos de PRONON (45) e PRONAS-PCD (46) com o recibo emitido pela instituição.",
      },
    ],
    need: [
      "Recibo oficial da instituição contendo número da Portaria do Ministério da Saúde",
      "Declaração Completa do IRPF",
    ],
    watch_out_for: [
      "Não é possível fazer destinação PRONON/PRONAS direto na declaração em maio — o depósito precisa ocorrer obrigatoriamente até 31 de dezembro.",
    ],
    related: ["doacao-fia-idoso", "despesas-medicas-irpf"],
  },
  {
    slug: "livro-caixa-autonomo",
    name: "Dedução de despesas profissionais no Livro-Caixa (Carnê-Leão)",
    short_name: "Livro-Caixa do autônomo",
    summary:
      "Profissionais liberais e autônomos PF (médicos, psicólogos, dentistas, advogados, arquitetos) podem abater aluguel do consultório, luz, internet, secretária, material técnico e conselho de classe antes de pagar IR.",
    answer:
      "Em 2026: economiza até R$ 26.400/ano sobre R$ 8.000/mês de despesas dedutíveis a 27,5%, escriturado mensalmente no Carnê-Leão Web.",
    topic: "autonomos-e-mei",
    kind: "deducao",
    done_by: "voce",
    up_to: 26400,
    worked_on: "sobre R$ 96.000/ano de despesas de consultório a 27,5%",
    rate: 0.275,
    worth: "Até 27,5% das despesas do negócio",
    deadline: "2026-12-31",
    deadline_words: "Apuração mensal (Carnê-Leão) / fecha 31 dez",
    deadline_bucket: "mensal",
    status: "open",
    for: ["autonomo"],
    who: "Profissionais autônomos que recebem de pessoas físicas (ou do exterior) e recolhem IR pelo Carnê-Leão Web.",
    law: "Lei nº 8.134/1990, art. 6º; Decreto nº 9.580/2018 (RIR), art. 68",
    law_url: "https://www.planalto.gov.br/ccivil_03/leis/l8134.htm",
    source: "https://www.gov.br/receitafederal/pt-br/assuntos/meu-imposto-de-renda/pagamento/carne-leao",
    source_label: "Receita Federal — Carnê-Leão Web",
    steps: [
      {
        step: "Acessar o Carnê-Leão Web no e-CAC",
        detail:
          "Toda a escrituração do Livro-Caixa é online dentro do portal e-CAC (Meu Imposto de Renda).",
      },
      {
        step: "Lançar receitas e despesas mês a mês",
        detail:
          "Deduzem: aluguel do local de trabalho, água/luz/internet do consultório, salários e encargos de funcionários, material de consumo (luvas, papel, insumos), anuidade de conselho (CRM/CRP/OAB/CRO) e congressos da área.",
      },
      {
        step: "Carregar excesso de despesas para os meses seguintes",
        detail:
          "Se em março suas despesas superarem a receita, o saldo negativo pode ser compensado nos meses seguintes até dezembro do mesmo ano (não passa para o ano seguinte).",
      },
    ],
    need: [
      "Notas fiscais, contratos de locação e recibos em nome do profissional",
      "Recibos emitidos via Receita Saúde (para profissionais de saúde)",
    ],
    watch_out_for: [
      "Despesas com automóvel (combustível, IPVA, seguro, manutenção) e depreciação de equipamentos não são dedutíveis no Livro-Caixa PF.",
      "Em home office, só pode deduzir 1/5 (20%) das despesas de aluguel/condomínio/luz/internet da residência quando não houver separação física.",
      "Se o faturamento superar ~R$ 10 mil–12 mil/mês com poucas despesas, abrir CNPJ no Simples (Fator R) costuma ser mais barato que pagar 27,5% na PF.",
    ],
    related: ["simples-fator-r", "mei-regime-simplificado", "despesas-medicas-irpf"],
  },
  {
    slug: "reforma-cashback-cadunico",
    name: "Cashback tributário (CBS e IBS) para famílias do CadÚnico",
    short_name: "Cashback Reforma Tributária",
    summary:
      "A Reforma Tributária (LC 214/2025) devolve 100% da CBS e pelo menos 20% do IBS sobre botijão de gás, energia elétrica, água, esgoto e telecomunicações (e 20% nos demais bens) para famílias com renda até meio salário mínimo per capita.",
    answer:
      "Previsto na LC 214/2025: alívio automático na fatura ou devolução para inscritos no CadÚnico, com implementação escalonada a partir da transição do IVA Dual (2027).",
    topic: "reforma-e-consumo",
    kind: "credito",
    done_by: "voce",
    up_to: 1200,
    worked_on: "estimativa anual de devolução de CBS/IBS em contas essenciais e consumo",
    rate: null,
    worth: "Devolução de 20% a 100% do tributo",
    deadline: null,
    deadline_words: "Manter CadÚnico atualizado",
    deadline_bucket: "qualquer-dia",
    status: "open",
    for: ["baixa-renda", "familia"],
    who: "Famílias inscritas no Cadastro Único (CadÚnico) com renda mensal per capita de até meio salário mínimo (R$ 810,50 em 2026) e CPF regular.",
    law: "EC nº 132/2023; LC nº 214/2025, arts. 112 a 124",
    law_url: "https://www.planalto.gov.br/ccivil_03/leis/lcp/Lcp214.htm",
    source: "https://www.gov.br/fazenda/pt-br/acesso-a-informacao/acoes-e-programas/reforma-tributaria",
    source_label: "Ministério da Fazenda — Reforma Tributária",
    new_in_2025_law: true,
    in_2027: {
      line: "Início da cobrança cheia da CBS e operacionalização do cashback federal de 100% no gás e 50% em luz/água/telecom.",
      amount: "2027 (CBS) e 2029–2033 (IBS)",
      cite: "LC nº 214/2025",
      source: "https://www.planalto.gov.br/ccivil_03/leis/lcp/Lcp214.htm",
    },
    steps: [
      {
        step: "Manter o CadÚnico atualizado no CRAS",
        detail:
          "A elegibilidade é verificada automaticamente pelo CPF do responsável familiar cadastrado no CadÚnico.",
      },
      {
        step: "Colocar contas de luz, água e gás no CPF cadastrado",
        detail:
          "Na energia elétrica, água, esgoto e gás encanado, o cashback será aplicado como desconto direto na fatura.",
      },
      {
        step: "Informar o CPF na nota fiscal de supermercado",
        detail:
          "Para compras gerais no varejo, o CPF na NFC-e garante a apuração automática da devolução de 20%.",
      },
    ],
    need: [
      "Inscrição ativa e atualizada no CadÚnico",
      "CPF regular na Receita Federal",
    ],
    watch_out_for: [
      "2026 é o ano-teste da Reforma Tributária (alíquotas-teste de 0,9% CBS e 0,1% IBS compensáveis); o cashback efetivo começa com a entrada plena da CBS em 2027 e do IBS em 2029.",
    ],
    related: ["reforma-cesta-basica-zero", "isencao-irpf-5000"],
  },
  {
    slug: "reforma-cesta-basica-zero",
    name: "Alíquota zero na Cesta Básica Nacional de Alimentos e medicamentos essenciais",
    short_name: "Cesta Básica alíquota zero",
    summary:
      "A LC 214/2025 zera integralmente CBS e IBS sobre os 26 grupos de alimentos da Cesta Básica Nacional (arroz, feijão, carnes, leite, café, frutas, legumes, ovos) e centenas de medicamentos essenciais e dispositivos médicos.",
    answer:
      "Regulamentada pela LC 214/2025: alíquota zero definitiva na transição do IVA Dual (2026–2033), aplicada direto no preço de prateleira.",
    topic: "reforma-e-consumo",
    kind: "isencao",
    done_by: "voce",
    up_to: null,
    worked_on: "depende do consumo anual da família",
    rate: 0,
    worth: "Alíquota zero (0%)",
    deadline: null,
    deadline_words: "Automático no varejo (transição 2026–2033)",
    deadline_bucket: "qualquer-dia",
    status: "open",
    for: ["baixa-renda", "familia", "saude-pcd"],
    who: "Todos os consumidores brasileiros — benefício universal na compra de alimentos da Cesta Básica Nacional e medicamentos listados no Anexo XIV da LC 214/2025.",
    law: "LC nº 214/2025, arts. 125 e 146 (Anexos I e XIV)",
    law_url: "https://www.planalto.gov.br/ccivil_03/leis/lcp/Lcp214.htm",
    source: "https://www.gov.br/fazenda/pt-br/acesso-a-informacao/acoes-e-programas/reforma-tributaria",
    source_label: "Ministério da Fazenda — Anexos LC 214/2025",
    new_in_2025_law: true,
    steps: [
      {
        step: "Nenhuma ação exigida do consumidor",
        detail:
          "Os produtos listados por NCM nos anexos da LC 214/2025 terão alíquota zero automática na emissão da nota fiscal eletrônica.",
      },
      {
        step: "Empresas varejistas precisam atualizar o cadastro NCM",
        detail:
          "Supermercados e farmácias devem revisar a classificação fiscal (NCM/cClassTrib) já durante o período de testes de 2026.",
      },
    ],
    need: ["Nenhum cadastro necessário para o consumidor"],
    watch_out_for: [
      "Produtos ultraprocessados e itens fora dos NCMs da Cesta Básica Nacional sofrem alíquota padrão (ou Imposto Seletivo em bebidas açucaradas/alcoólicas).",
    ],
    related: ["reforma-cashback-cadunico", "reforma-reducao-60-30"],
  },
];
