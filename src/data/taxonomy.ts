import type {
  BreakKind,
  DeadlineBucket,
  DoneBy,
  FaqItem,
  PersonaSlug,
  TaxMyth,
  TopicSlug,
} from "./types";

export interface TopicMeta {
  slug: TopicSlug;
  name: string;
  description: string;
}

export const TOPICS: TopicMeta[] = [
  {
    slug: "clt-e-trabalho",
    name: "CLT e renda",
    description:
      "Isenção até R$ 5.000/mês, desconto simplificado, PLR, vale-alimentação, FGTS e verbas indenizatórias.",
  },
  {
    slug: "autonomos-e-mei",
    name: "Autônomos e MEI",
    description:
      "DAS fixo do MEI, livro-caixa no Carnê-Leão, Fator R no Simples Nacional e planejamento para quem atua por conta própria.",
  },
  {
    slug: "investimentos",
    name: "Investimentos",
    description:
      "Isenção mensal de ações até R$ 20 mil, LCI/LCA, CRI/CRA, debêntures incentivadas, FIIs, Fiagros e compensação de prejuízos.",
  },
  {
    slug: "previdencia",
    name: "Previdência",
    description:
      "Dedução de até 12% no PGBL, tabela regressiva de 10% no VGBL/PGBL e parcela isenta para aposentados 65+.",
  },
  {
    slug: "saude-e-pcd",
    name: "Saúde e PcD",
    description:
      "Despesas médicas sem teto no IRPF, isenção total por doença grave (Lei 7.713/88) e compra de veículo PcD com IPI/IOF zerados.",
  },
  {
    slug: "familia-e-educacao",
    name: "Família e educação",
    description:
      "Deduções por dependentes, ensino formal, pensão alimentícia judicial, declaração em conjunto ou separado e bolsas de pesquisa.",
  },
  {
    slug: "imoveis",
    name: "Imóveis e aluguéis",
    description:
      "Isenção de imóvel único até R$ 440 mil, reinvestimento residencial em 180 dias, fatores de redução e abatimentos em aluguéis.",
  },
  {
    slug: "empresas-e-lucro",
    name: "Empresas e lucro",
    description:
      "Lucro Presumido hospitalar, distribuição de lucros até R$ 50 mil/mês, JCP, Lei do Bem, PAT, SUDENE/SUDAM e créditos de PIS/COFINS.",
  },
  {
    slug: "doacoes-e-incentivos",
    name: "Doações e incentivos",
    description:
      "Destinação de até 6% do IRPF devido para FIA, Fundo do Idoso, Lei Rouanet, Esporte, Audiovisual, PRONON e PRONAS-PCD.",
  },
  {
    slug: "agro-e-exterior",
    name: "Agro e exterior",
    description:
      "Atividade rural com base de 20%, LCDPR, imunidade em exportação de serviços e compensação de imposto pago no exterior.",
  },
  {
    slug: "heranca-e-sucessao",
    name: "Herança e sucessão",
    description:
      "VGBL/PGBL sem ITCMD (Tema 1214 STF), doação em vida com usufruto, faixas de isenção de ITCMD e seguro de vida isento.",
  },
  {
    slug: "reforma-e-consumo",
    name: "Reforma e consumo",
    description:
      "Cashback tributário para CadÚnico, Cesta Básica Nacional alíquota zero e reduções de 60% e 30% no IVA Dual (LC 214/2025).",
  },
];

export interface PersonaMeta {
  slug: PersonaSlug;
  name: string;
  description: string;
}

export const PERSONAS: PersonaMeta[] = [
  {
    slug: "clt",
    name: "CLT",
    description: "Assalariados com carteira assinada e rendimentos na fonte.",
  },
  {
    slug: "autonomo",
    name: "Autônomo / Liberal",
    description: "Médicos, psicólogos, advogados, arquitetos e prestadores PF.",
  },
  {
    slug: "mei",
    name: "MEI",
    description: "Microempreendedores individuais com receita até R$ 81 mil em 2026.",
  },
  {
    slug: "pj-simples",
    name: "PJ / Simples Nacional",
    description: "Prestadores de serviço, comércios e pequenas empresas no Simples.",
  },
  {
    slug: "socio-empresa",
    name: "Sócio / Fundador",
    description: "Sócios de empresas no Presumido ou Real, startups e dividendos.",
  },
  {
    slug: "investidor",
    name: "Investidor",
    description: "Quem investe em ações, FIIs, renda fixa incentivada ou cripto.",
  },
  {
    slug: "alta-renda",
    name: "Alta renda",
    description: "Rendimentos acima de R$ 50 mil/mês ou R$ 600 mil/ano (regras IRPFM).",
  },
  {
    slug: "imovel",
    name: "Imóveis / Aluguel",
    description: "Proprietários que vendem, compram, reformam ou alugam imóveis.",
  },
  {
    slug: "familia",
    name: "Pai / Mãe / Família",
    description: "Contribuintes com dependentes, gastos escolares ou pensão judicial.",
  },
  {
    slug: "saude-pcd",
    name: "Saúde / PcD",
    description: "Despesas médicas, doenças graves da Lei 7.713/88 ou pessoa com deficiência.",
  },
  {
    slug: "aposentado",
    name: "Aposentado / 65+",
    description: "Beneficiários do INSS, RPPS e previdência privada com 65 anos ou mais.",
  },
  {
    slug: "doador",
    name: "Quero destinar IR",
    description: "Quem prefere direcionar parte do IR devido a fundos e projetos culturais/sociais.",
  },
  {
    slug: "produtor-rural",
    name: "Produtor rural",
    description: "Atividade rural PF com LCDPR, maquinário ou opção pela base de 20%.",
  },
  {
    slug: "exterior",
    name: "Exterior / Exportação",
    description: "Devs e empresas que exportam serviços ou possuem renda/ativos fora do Brasil.",
  },
  {
    slug: "estudante",
    name: "Estudante / Pesquisador",
    description: "Ensino superior, pós-graduação e bolsas de pesquisa/estágio.",
  },
  {
    slug: "baixa-renda",
    name: "Baixa renda / CadÚnico",
    description: "Isenção IRPF até R$ 5 mil/mês, Tarifa Social e Cashback da Reforma Tributária.",
  },
];

export const KIND_LABELS: Record<BreakKind, string> = {
  deducao: "Dedução na base",
  isencao: "Renda isenta",
  credito: "Crédito / Restituição",
  "aliquota-reduzida": "Alíquota reduzida",
  diferimento: "Imposto depois",
  regime: "Regime tributário",
  destinacao: "Destinação do IR",
  compensacao: "Compensação de prejuízo",
  estrutura: "Estrutura societária",
};

export const DONE_BY_LABELS: Record<DoneBy, string> = {
  voce: "Feito por você",
  empregador: "Pelo empregador / RH",
  contador: "Com contador",
  advogado: "Com advogado tributarista",
};

export const DONE_BY_SHORT: Record<DoneBy, string> = {
  voce: "Você",
  empregador: "Empregador",
  contador: "Contador",
  advogado: "Advogado",
};

export interface DeadlineBucketMeta {
  slug: DeadlineBucket;
  label: string;
  shortLabel: string;
  isoDate: string | null;
  description: string;
  urgent?: boolean;
}

export const DEADLINE_BUCKETS: DeadlineBucketMeta[] = [
  {
    slug: "31-dez",
    label: "Até 31 de dezembro",
    shortLabel: "31 Dez",
    isoDate: "2026-12-31",
    description: "fecham no fim do ano-calendário",
    urgent: true,
  },
  {
    slug: "31-jan",
    label: "Até 31 de janeiro",
    shortLabel: "31 Jan",
    isoDate: "2027-01-31",
    description: "janela de opção de regime (Simples/MEI)",
  },
  {
    slug: "mensal",
    label: "Último dia do mês",
    shortLabel: "Fim do mês",
    isoDate: null,
    description: "regras apuradas mês a mês",
  },
  {
    slug: "31-mai",
    label: "Até 31 de maio (DIRPF)",
    shortLabel: "31 Mai",
    isoDate: "2027-05-31",
    description: "prazo da Declaração do IRPF",
  },
  {
    slug: "180-dias",
    label: "Em até 180 dias",
    shortLabel: "180 dias",
    isoDate: null,
    description: "prazo contado da operação (imóveis)",
  },
  {
    slug: "qualquer-dia",
    label: "Qualquer época do ano",
    shortLabel: "Qualquer época",
    isoDate: null,
    description: "isenções e regras contínuas",
  },
];

export const TAX_MYTHS: TaxMyth[] = [
  {
    id: "pix-5000",
    claim: "“Pix acima de R$ 5.000 paga imposto automático”",
    reality:
      "Não existe imposto sobre o Pix. O monitoramento de movimentação financeira (e-Financeira) serve apenas para cruzamento de renda incompatível com o declarado, nunca como fato gerador de tributo.",
    sourceLabel: "Receita Federal — Esclarecimento e-Financeira",
    sourceUrl: "https://www.gov.br/receitafederal/pt-br/assuntos/noticias",
  },
  {
    id: "dividendos-degrau",
    claim: "“Acima de R$ 50 mil/mês em dividendos, os 10% incidem só sobre o que passar”",
    reality:
      "Atenção ao efeito degrau da Lei nº 15.270/2025: se uma mesma PJ pagar R$ 51.000 no mês para a mesma PF, a retenção de 10% incide sobre os R$ 51.000 inteiros (R$ 5.100), e não apenas sobre os R$ 1.000 excedentes.",
    sourceLabel: "Lei nº 15.270/2025 (Planalto)",
    sourceUrl: "https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2025/lei/L15270.htm",
  },
  {
    id: "academia-farmacia-ingles",
    claim: "“Academia, remédios de farmácia e curso de inglês deduzem no IRPF”",
    reality:
      "Nenhum dos três é dedutível. Despesas médicas só valem para consultas, exames, internações e planos de saúde (medicamentos apenas se integrarem a conta hospitalar). Educação exige ensino formal reconhecido pelo MEC.",
    sourceLabel: "Receita Federal — Perguntas e Respostas IRPF",
    sourceUrl: "https://www.gov.br/receitafederal/pt-br/centrais-de-conteudo/publicacoes/perguntas-e-respostas/dirpf",
  },
  {
    id: "pgbl-sempre-melhor",
    claim: "“PGBL sempre dá 27,5% de desconto grátis no imposto”",
    reality:
      "O PGBL difere o imposto — não o elimina. No resgate, o IR incide sobre o valor total (aporte + rendimento). Só compensa de verdade para quem faz declaração completa, contribui para o INSS e escolhe a tabela regressiva mantendo o dinheiro por mais de 10 anos (alíquota de 10%).",
    sourceLabel: "Lei nº 9.250/1995 e Lei nº 11.053/2004",
    sourceUrl: "https://www.planalto.gov.br/ccivil_03/leis/l9250.htm",
  },
  {
    id: "mei-nao-declara-irpf",
    claim: "“Quem é MEI nunca precisa declarar IRPF”",
    reality:
      "A DASN-SIMEI não substitui o IRPF. A parcela isenta do MEI é limitada a 8% (comércio), 16% (transporte) ou 32% (serviços) da receita bruta — salvo se houver contabilidade regular com balanço patrimonial. O restante é rendimento tributável na pessoa física.",
    sourceLabel: "Portal do Empreendedor / RFB",
    sourceUrl: "https://www.gov.br/empresas-e-negocios/pt-br/empreendedor",
  },
  {
    id: "doacao-qualquer-ong",
    claim: "“Doar para qualquer ONG ou igreja abate até 6% do IRPF”",
    reality:
      "Doações diretas a ONGs comuns, vaquinhas ou instituições religiosas não geram dedução. Apenas destinações a fundos oficiais (FIA, Fundo do Idoso) ou projetos aprovados nas leis federais de incentivo (Rouanet, Audiovisual, Esporte, PRONON/PRONAS) permitem abatimento.",
    sourceLabel: "Receita Federal — Doações Incentivadas",
    sourceUrl: "https://www.gov.br/receitafederal/pt-br/assuntos/meu-imposto-de-renda/pagamento/destinacao",
  },
  {
    id: "acoes-prejuizo-nao-declara",
    claim: "“Tive prejuízo na bolsa, então não preciso declarar”",
    reality:
      "Se você não informar o prejuízo na aba de Renda Variável do IRPF no ano em que ocorreu, perde o direito legal de compensar esse prejuízo contra lucros futuros — pagando 15% (ou 20% em day trade) sem necessidade.",
    sourceLabel: "IN RFB nº 1.585/2015",
    sourceUrl: "https://www.gov.br/receitafederal/pt-br",
  },
  {
    id: "abrir-cnpj-sempre-economiza",
    claim: "“Abrir CNPJ sempre reduz o imposto em relação à CLT”",
    reality:
      "Para salários até R$ 5.000/mês, a CLT tem IRPF zerado desde 2026 (Lei 15.270/2025) mais FGTS, 13º e férias. Acima disso, abrir PJ no Simples Anexo V (15,5% inicial) sem aplicar o Fator R ou pagar contabilidade pode sair mais caro que o planejado.",
    sourceLabel: "LC nº 123/2006 e Lei nº 15.270/2025",
    sourceUrl: "https://www.planalto.gov.br/ccivil_03/leis/lcp/lcp123.htm",
  },
  {
    id: "holding-zera-itcmd",
    claim: "“Abrir holding familiar elimina o ITCMD automaticamente na doação de quotas”",
    reality:
      "Embora o STF tenha garantido em out/2026 (Tema 1348) a imunidade de ITBI na integralização de imóveis ao capital social mesmo em holdings imobiliárias (desde que sem ágio em reserva — Tema 796), a LC nº 227/2026 definiu que a doação de quotas de holdings fechadas sofre ITCMD progressivo (até 8%) sobre o valor de mercado dos imóveis + goodwill, não mais pelo valor histórico contábil.",
    sourceLabel: "STF Temas 796 e 1348 · LC nº 227/2026",
    sourceUrl: "https://portal.stf.jus.br/",
  },
  {
    id: "doenca-grave-isenta-salario",
    claim: "“A isenção por doença grave vale também para salário da ativa”",
    reality:
      "A Súmula 627 e a jurisprudência consolidada do STJ determinam que a isenção da Lei 7.713/88 alcança apenas proventos de aposentadoria, reforma ou pensão — não isenta salários ou pró-labore de quem continua na ativa.",
    sourceLabel: "Lei nº 7.713/1988, art. 6º, XIV / STJ",
    sourceUrl: "https://www.planalto.gov.br/ccivil_03/leis/l7713.htm",
  },
  {
    id: "etf-e-fii-20k",
    claim: "“A isenção mensal de R$ 20 mil na bolsa vale para FIIs, BDRs, ETFs e day trade”",
    reality:
      "A isenção de vendas mensais até R$ 20.000 vale exclusivamente para operações comuns (swing trade) com ações brasileiras e ouro ativo financeiro. FIIs (20%), ETFs de ações (15%), BDRs (15%) e day trade (20%) pagam imposto sobre qualquer lucro.",
    sourceLabel: "Lei nº 11.033/2004, art. 3º, I",
    sourceUrl: "https://www.planalto.gov.br/ccivil_03/_ato2004-2006/2004/lei/l11033.htm",
  },
  {
    id: "180-dias-imovel-comercial",
    claim: "“A isenção de 180 dias vale ao vender terreno ou sala comercial”",
    reality:
      "A regra do art. 39 da Lei nº 11.196/2005 aplica-se apenas à venda de imóvel residencial seguida da compra de outro(s) imóvel(is) residencial(is) no Brasil em 180 dias — e só pode ser usada uma vez a cada 5 anos.",
    sourceLabel: "Lei nº 11.196/2005, art. 39",
    sourceUrl: "https://www.planalto.gov.br/ccivil_03/_ato2004-2006/2005/lei/l11196.htm",
  },
  {
    id: "cripto-exterior-35k",
    claim: "“Criptomoedas em corretora no exterior continuam isentas até R$ 35 mil/mês”",
    reality:
      "Desde a Lei nº 14.754/2023, ganhos com criptoativos mantidos em exchanges no exterior passaram à regra de aplicações financeiras no exterior: tributação anual de 15% na DIRPF sem a faixa de isenção de R$ 35 mil/mês (que permanece apenas para corretoras nacionais).",
    sourceLabel: "Lei nº 14.754/2023",
    sourceUrl: "https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2023/lei/L14754.htm",
  },
  {
    id: "pensao-informal-deduz",
    claim: "“Pensão alimentícia combinada de boca deduz no IRPF”",
    reality:
      "A Receita Federal glosa automaticamente pensões pagas por acordo informal. A dedução integral exige decisão judicial, acordo homologado por juiz ou escritura pública de divórcio/dissolução em cartório.",
    sourceLabel: "Decreto nº 9.580/2018 (RIR), art. 78",
    sourceUrl: "https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/decreto/D9580.htm",
  },
  {
    id: "aluguel-desconto-reforma",
    claim: "“Posso descontar reformas ou mobília do imposto sobre aluguéis recebidos”",
    reality:
      "Você só pode excluir da base tributável do aluguel os valores pagos pelo locador a título de IPTU, condomínio (quando incluído no recibo), taxa de administração imobiliária e cobrança — nunca reformas ou compra de móveis.",
    sourceLabel: "Decreto nº 9.580/2018 (RIR), art. 42",
    sourceUrl: "https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/decreto/D9580.htm",
  },
  {
    id: "desconto-simplificado-acumula",
    claim: "“Posso usar o desconto simplificado de R$ 17.640 e ainda deduzir médico e PGBL”",
    reality:
      "O desconto simplificado de 20% (teto de R$ 17.640 em 2026) substitui todas as deduções legais (saúde, educação, dependentes, previdência oficial e PGBL). Na hora de declarar, o programa da Receita mostra qual dos dois modelos gera menos imposto.",
    sourceLabel: "Lei nº 9.250/1995, art. 10",
    sourceUrl: "https://www.planalto.gov.br/ccivil_03/leis/l9250.htm",
  },
  {
    id: "tust-tusd-icms",
    claim: "“Posso excluir a TUST e a TUSD da conta de luz para recuperar ICMS”",
    reality:
      "Essa tese perdeu no STJ: no Tema 986, o Superior Tribunal de Justiça decidiu definitivamente que as tarifas de transmissão e distribuição (TUST e TUSD) integram a base de cálculo do ICMS sobre energia elétrica.",
    sourceLabel: "STJ — Tema 986",
    sourceUrl: "https://www.stj.jus.br/",
  },
  {
    id: "iss-materiais-construcao-terceiros",
    claim: "“Construtoras podem abater qualquer material comprado de terceiros da base do ISS”",
    reality:
      "O STJ reviu o entendimento antigo: hoje, só é possível excluir da base do ISS na construção civil (LC 116/2003) os materiais produzidos pelo próprio prestador fora do local da obra (sujeitos ao ICMS). Materiais comprados de fornecedores terceiros compõem a base do ISS.",
    sourceLabel: "STJ — Jurisprudência LC 116/2003",
    sourceUrl: "https://www.stj.jus.br/",
  },
  {
    id: "motorista-app-ipi-taxista",
    claim: "“Motoristas de aplicativo (Uber/99) têm isenção de IPI igual a taxistas”",
    reality:
      "A Lei nº 8.989/1995 concede isenção de IPI apenas a taxistas com autorização/permissão municipal e PcD — motoristas de aplicativo não estão incluídos. A boa notícia para apps é a Reforma Tributária (LC 214/2025): entra apenas 25% da receita bruta no teto do Nanoempreendedor (R$ 40.500/ano).",
    sourceLabel: "Lei nº 8.989/1995 e LC nº 214/2025",
    sourceUrl: "https://www.planalto.gov.br/ccivil_03/leis/l8989.htm",
  },
  {
    id: "morar-fora-sem-dsdp",
    claim: "“Se eu mudar para outro país, paro automaticamente de dever imposto ao Brasil”",
    reality:
      "Sem entregar a Comunicação e a Declaração de Saída Definitiva (DSDP), você continua sendo residente fiscal brasileiro nos primeiros 12 meses (sujeito a tributação sobre toda sua renda global) e pode sofrer bitributação e malha fina.",
    sourceLabel: "Receita Federal — IN SRF nº 208/2002",
    sourceUrl: "https://www.gov.br/receitafederal/pt-br/assuntos/meu-imposto-de-renda/declaracao/saida-definitiva",
  },
  {
    id: "stock-options-275-no-exercicio",
    claim: "“Stock Options sempre pagam 27,5% de IR na fonte e INSS no exercício”",
    reality:
      "O STJ derrubou essa cobrança da Receita Federal nos Temas 1226 (IRPF) e 1379 (INSS): planos legítimos com pagamento oneroso pelo beneficiário e risco de mercado têm natureza mercantil e pagam apenas 15% de ganho de capital na revenda das ações.",
    sourceLabel: "STJ — Temas 1226 e 1379",
    sourceUrl: "https://www.stj.jus.br/",
  },
  {
    id: "terco-ferias-isento-inss-patronal",
    claim: "“Empresas não pagam INSS patronal sobre o terço constitucional de férias”",
    reality:
      "No Tema 985, o STF decidiu que INCIDE INSS patronal sobre o 1/3 constitucional de férias gozadas (modulando efeitos para frente). O que realmente é isento de INSS patronal são o salário-maternidade (Tema 72 STF) e os 15 primeiros dias de auxílio-doença (Tema 738 STJ).",
    sourceLabel: "STF — Tema 985 e Tema 72",
    sourceUrl: "https://portal.stf.jus.br/",
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    q: "O que entra neste catálogo como benefício fiscal?",
    a: "Tudo o que está expressamente previsto na legislação brasileira — deduções na base de cálculo do IRPF/IRPJ, rendimentos isentos, regimes tributários favorecidos (MEI, Simples Nacional, Fator R, Lucro Presumido), diferimentos (PGBL), compensações de prejuízos, destinações de imposto devido e isenções estaduais (IPVA, ICMS, ITCMD e programas de nota fiscal). Não incluímos teses agressivas nem esquemas sem respaldo legal.",
  },
  {
    q: "O que significa o valor “até R$ X/ano” na escala?",
    a: "É a economia tributária estimada no ano-calendário 2026 aplicando a alíquota marginal aplicável (por exemplo, 27,5% no IRPF, 15% no ganho de capital ou 34% no IRPJ+CSLL) sobre o teto legal ou sobre uma base de referência transparente — sempre explicada logo abaixo do número (ex.: “sobre R$ 36.000 de aporte a 27,5%”). Benefícios sem teto legal fixo (como despesas médicas ou isenção por doença grave) mostram uma base ilustrativa clara ou aparecem como “Depende”.",
  },
  {
    q: "Por que o site não soma todos os benefícios em um total único?",
    a: "Porque vários benefícios competem entre si ou dependem da sua faixa de renda. Por exemplo, quem usa o desconto simplificado (R$ 17.640) não acumula deduções de saúde e PGBL; quem abre empresa no Simples Nacional não usa livro-caixa de autônomo sobre a mesma receita. Em vez de um número inflado, mostramos cada regra isoladamente e permitimos exportar sua lista para um contador ou agente de IA simular seu cenário exato.",
  },
  {
    q: "Os números já refletem a isenção até R$ 5.000 e a Reforma Tributária?",
    a: "Sim. O catálogo está atualizado para o ano-calendário 2026, incorporando a Lei nº 15.270/2025 (isenção do IRPF até R$ 5.000/mês, redução gradual até R$ 7.350/mês, retenção de 10% sobre dividendos acima de R$ 50 mil/mês e IRPFM), a LC nº 214/2025 (Reforma Tributária — Cashback, Cesta Básica e reduções de alíquota) e a LC nº 238/2026 (novo teto do MEI a partir de 2027).",
  },
  {
    q: "Preciso criar conta para salvar minha lista?",
    a: "Não. Sua lista fica salva localmente no navegador (localStorage), sem login, sem rastreadores e sem envio de dados pessoais. Você pode baixar um arquivo .ics para importar os prazos no Google Agenda, Apple Calendar ou Outlook, além de gerar um link compartilhável ou um prompt pronto para Claude e ChatGPT.",
  },
  {
    q: "Posso usar os dados em projetos ou no meu agente de IA?",
    a: "Sim. Todo o catálogo é publicado sob licença aberta CC BY 4.0 em formatos legíveis por máquina: /beneficios.json, /beneficios.md, /llms.txt e arquivos Markdown individuais (/md/<slug>.md). Este projeto tem caráter exclusivamente informativo e educacional — não substitui aconselhamento contábil ou jurídico individualizado.",
  },
];
