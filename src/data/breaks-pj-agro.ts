import type { TaxBreak } from "./types";

export const BREAKS_PJ_AGRO: TaxBreak[] = [
  {
    slug: "mei-regime-simplificado",
    name: "MEI — Microempreendedor Individual com DAS fixo mensal",
    short_name: "MEI (DAS fixo mensal)",
    summary:
      "Empresários individuais com faturamento de até R$ 81.000/ano em 2026 (subindo para R$ 110.000 em 2027 pela LC 238/2026) pagam tributo fixo mensal em torno de R$ 82 a R$ 87 (5% do salário mínimo + R$ 1 ICMS / R$ 5 ISS).",
    answer:
      "Em 2026: economiza até R$ 14.500/ano comparado à tributação autônoma de PF + INSS (carga efetiva abaixo de 1,3% no teto); opção anual fecha em 31 de janeiro.",
    topic: "autonomos-e-mei",
    kind: "regime",
    done_by: "voce",
    up_to: 14500,
    worked_on: "faturamento de R$ 81.000/ano no DAS-MEI vs. autônomo PF + INSS",
    rate: 0.013,
    worth: "Até R$ 14.500/ano (DAS ~R$ 86/mês)",
    deadline: "2027-01-31",
    deadline_words: "Opção até 31 jan / abertura qualquer época",
    deadline_bucket: "31-jan",
    status: "open",
    for: ["mei", "autonomo"],
    who: "Prestadores de serviço, comércios e indústrias cujas atividades constem na lista oficial do MEI, sem participação em outro CNPJ e faturamento até R$ 81.000 em 2026.",
    law: "LC nº 123/2006, art. 18-A; LC nº 238/2026",
    law_url: "https://www.planalto.gov.br/ccivil_03/leis/lcp/lcp123.htm",
    source: "https://www.gov.br/empresas-e-negocios/pt-br/empreendedor",
    source_label: "Portal do Empreendedor (Gov.br)",
    new_in_2025_law: true,
    in_2027: {
      line: "Teto anual do MEI sobe de R$ 81.000 para R$ 110.000 em 2027 (e R$ 140.000 em 2028), com permissão para até 2 empregados.",
      amount: "R$ 110.000/ano em 2027 (LC 238/2026)",
      cite: "Lei Complementar nº 238/2026",
      source: "https://www.gov.br/empresas-e-negocios/pt-br/empreendedor",
    },
    steps: [
      {
        step: "Verificar se sua atividade (CNAE) é permitida no MEI",
        detail:
          "Profissões regulamentadas (médicos, advogados, engenheiros, desenvolvedores de software sob certos CNAEs) não podem ser MEI — nesses casos, avalie o Simples Nacional com Fator R.",
      },
      {
        step: "Abrir gratuitamente pelo Portal do Empreendedor (Gov.br)",
        detail:
          "O CNPJ sai na hora sem taxa de abertura. Para quem já é ME/Simples e quer migrar para MEI, a janela vai até 31 de janeiro.",
      },
      {
        step: "Pagar o DAS mensal até o dia 20 e entregar a DASN-SIMEI até 31 de maio",
        detail:
          "Em 2026 (salário mínimo R$ 1.621), a parte do INSS no DAS-MEI é R$ 81,05 (+ R$ 1 ICMS e/ou R$ 5 ISS).",
      },
    ],
    need: [
      "Conta Gov.br nível prata ou ouro",
      "Controle mensal de receita bruta (Relatório Mensal das Receitas Brutas)",
    ],
    watch_out_for: [
      "O DAS-MEI não isenta automaticamente 100% do lucro no IRPF: sem escrituração contábil, a parcela isenta é de 8% (comércio), 16% (transporte) ou 32% (serviços) da receita bruta.",
      "Na Reforma Tributária (LC 214/2025), o regime simplificado do MEI foi integralmente preservado sem cobrança avulsa de CBS/IBS.",
    ],
    related: ["simples-fator-r", "livro-caixa-autonomo", "isencao-irpf-5000"],
    providers: [
      {
        name: "Portal do Empreendedor (Gov.br)",
        type: "Oficial / Gratuito",
        cost: "R$ 0 — abertura e DASN-SIMEI gratuitos",
        tags: ["Oficial", "Sem mensalidade"],
        note: "Nunca pague sites privados que cobram taxa para abrir MEI.",
        url: "https://www.gov.br/empresas-e-negocios/pt-br/empreendedor",
      },
      {
        name: "Emissor Nacional NFS-e / App MEI",
        type: "Oficial Receita Federal",
        cost: "R$ 0",
        tags: ["Emissão NFS-e", "Boleto DAS"],
        note: "Permite emitir nota fiscal de serviço nacional e gerar o DAS pelo celular.",
        url: "https://www.nfse.gov.br/",
      },
    ],
  },
  {
    slug: "simples-fator-r",
    name: "Simples Nacional com Fator R (cair do Anexo V de 15,5% para o Anexo III de 6%)",
    short_name: "Simples Nacional (Fator R)",
    summary:
      "Prestadores de serviços intelectuais (TI, medicina, psicologia, arquitetura, consultoria, engenharia) que mantêm folha + pró-labore ≥ 28% do faturamento dos últimos 12 meses migram do Anexo V (15,5%) para o Anexo III (a partir de 6%).",
    answer:
      "Em 2026: economiza até R$ 28.000/ano em uma PJ faturando R$ 360.000/ano (R$ 30 mil/mês), com ajuste controlado mês a mês.",
    topic: "autonomos-e-mei",
    kind: "aliquota-reduzida",
    done_by: "contador",
    up_to: 28000,
    worked_on: "diferença líquida Anexo V vs. Anexo III + INSS/IRRF em R$ 360 mil/ano",
    rate: 0.06,
    worth: "Alíquota inicial cai de 15,5% para 6%",
    deadline: "2027-01-31",
    deadline_words: "Opção Simples até 31 jan / cálculo mensal",
    deadline_bucket: "31-jan",
    status: "open",
    for: ["pj-simples", "socio-empresa", "autonomo"],
    who: "Empresas do Simples Nacional enquadradas no Anexo V (desenvolvedores, designers, médicos, dentistas, fisioterapeutas, engenheiros, consultores, publicitários).",
    law: "LC nº 123/2006, art. 18, §§ 5º-J e 5º-M (alterada pela LC 155/2016)",
    law_url: "https://www.planalto.gov.br/ccivil_03/leis/lcp/lcp123.htm",
    source: "https://www8.receita.fazenda.gov.br/SimplesNacional/",
    source_label: "Portal do Simples Nacional — RFB",
    steps: [
      {
        step: "Calcular o Fator R mensalmente (Folha 12m ÷ Receita Bruta 12m)",
        detail:
          "Entram na folha: salários de empregados, pró-labore dos sócios, 13º, férias, FGTS e CPP. Se o resultado for igual ou superior a 0,28 (28%), o DAS daquele mês é calculado pelo Anexo III.",
      },
      {
        step: "Calibrar o pró-labore com a nova faixa de isenção de R$ 5.000",
        detail:
          "Em 2026, um pró-labore de até R$ 5.000/mês paga zero de IRRF na PF (Lei 15.270/2025) e apenas 11% de INSS — tornando o Fator R ainda mais vantajoso para quem fatura até ~R$ 17.800/mês!",
      },
      {
        step: "Distribuir o saldo restante como lucro isento (até R$ 50 mil/mês)",
        detail:
          "Mantenha contabilidade regular para distribuir o lucro líquido com isenção de IR e INSS.",
      },
    ],
    need: [
      "Contador responsável pela folha (eSocial/DCTFWeb) e apuração no PGDAS-D",
      "Enquadramento no Simples Nacional (solicitar até 31/01 para empresas já abertas)",
    ],
    watch_out_for: [
      "O Fator R é recalculado todo mês com base nos últimos 12 meses; um mês sem pró-labore adequado pode derrubar a razão para 27,9% e dobrar o DAS.",
      "Compare sempre com Lucro Presumido (~11,33% a 16,33%) quando o faturamento superar ~R$ 60 mil–80 mil/mês, pois o Anexo III tem faixas progressivas e o INSS sobre pró-labore sobe até o teto de R$ 8.475,55.",
    ],
    related: ["mei-regime-simplificado", "dividendos-isentos-50k", "simples-monofasico", "exportacao-servicos-imunidade"],
    providers: [
      {
        name: "Contabilizei / Agilize / Adaflow",
        type: "Contabilidade digital",
        cost: "A partir de ~R$ 190–R$ 350/mês",
        tags: ["Cálculo Fator R", "PGDAS-D", "eSocial"],
        note: "Automatizam o ajuste mensal de pró-labore para manter o Fator R acima de 28%.",
        url: "https://www8.receita.fazenda.gov.br/SimplesNacional/",
      },
      {
        name: "Escritório contábil consultivo",
        type: "Contabilidade tradicional / especializada",
        cost: "A partir de ~R$ 500–R$ 1.500/mês",
        tags: ["Planejamento tributário", "Simples vs Presumido"],
        note: "Recomendado quando há sócios múltiplos, exportação ou faturamento acima de R$ 50 mil/mês.",
        url: "https://cfc.org.br/",
      },
    ],
  },
  {
    slug: "simples-monofasico",
    name: "Segregação de produtos monofásicos e ICMS-ST no Simples Nacional",
    short_name: "Monofásicos e ICMS-ST (Simples)",
    summary:
      "Comércios no Simples Nacional (farmácias, bares, restaurantes, mercados, autopeças, cosméticos, pet shops) não precisam pagar PIS, COFINS nem ICMS novamente sobre produtos que já recolheram imposto na indústria — e podem recuperar os últimos 5 anos.",
    answer:
      "Em 2026: reduz o DAS em até 30%–45% sobre a fatia monofásica (economia típica de R$ 18.000 a R$ 60.000/ano + restituição retroativa de 60 meses).",
    topic: "empresas-e-lucro",
    kind: "credito",
    done_by: "contador",
    up_to: 42000,
    worked_on: "economia anual em comércio faturando R$ 1,2 milhão com 50% de itens monofásicos/ST",
    rate: null,
    worth: "Reduz DAS + restituição de 5 anos",
    deadline: null,
    deadline_words: "Apuração mensal no PGDAS-D",
    deadline_bucket: "mensal",
    status: "open",
    for: ["pj-simples", "socio-empresa"],
    who: "Varejistas no Simples Nacional que vendem bebidas frias, medicamentos, perfumaria/cosméticos, autopeças, pneus, combustíveis ou itens sujeitos a ICMS-ST.",
    law: "LC nº 123/2006, art. 18, § 4º-A; Lei nº 10.147/2000",
    law_url: "https://www.planalto.gov.br/ccivil_03/leis/lcp/lcp123.htm",
    source: "https://www8.receita.fazenda.gov.br/SimplesNacional/",
    source_label: "Simples Nacional — Segregação PGDAS-D",
    steps: [
      {
        step: "Auditar o cadastro de NCM e CEST dos produtos no ERP/PDV",
        detail:
          "Classifique corretamente cada SKU entre tributação normal, PIS/COFINS monofásico e ICMS-ST.",
      },
      {
        step: "Segregar a receita mensal no PGDAS-D",
        detail:
          "Ao declarar o faturamento no PGDAS-D, marque “Tributação monofásica de PIS/COFINS” e “Substituição tributária de ICMS” sobre a parcela correspondente.",
      },
      {
        step: "Retificar os últimos 60 meses e pedir restituição em conta",
        detail:
          "Se você pagou em duplicidade nos últimos 5 anos, o contador retifica os PGDAS-D e solicita restituição eletrônica (cai direto na conta PJ em cerca de 60 dias).",
      },
    ],
    need: [
      "XMLs das notas fiscais de saída (NFC-e / NF-e) dos últimos 5 anos",
      "Revisão de NCM/CEST por contador ou sistema fiscal",
    ],
    watch_out_for: [
      "Erro de NCM na segregação pode gerar autuação da Receita Federal — sempre valide os códigos com tabela oficial atualizada.",
    ],
    related: ["simples-fator-r", "pis-cofins-insumos-lucro-real", "exclusao-icms-pis-cofins"],
  },
  {
    slug: "equiparacao-hospitalar-presumido",
    name: "Equiparação hospitalar no Lucro Presumido (IRPJ 8% e CSLL 12% em vez de 32%)",
    short_name: "Equiparação hospitalar (Clínicas)",
    summary:
      "Clínicas médicas, odontológicas e de diagnóstico organizadas como sociedade empresária que realizam procedimentos cirúrgicos, ambulatoriais ou exames (Anvisa) reduzem a presunção de lucro de 32% para 8% (IRPJ) e 12% (CSLL).",
    answer:
      "Em 2026: derruba a carga federal sobre serviços elegíveis de ~11,33% para ~5,93% — economizando cerca de R$ 108.000/ano em uma clínica faturando R$ 2 milhões.",
    topic: "empresas-e-lucro",
    kind: "aliquota-reduzida",
    done_by: "advogado",
    up_to: 108000,
    worked_on: "5,4 p.p. poupados sobre R$ 2.000.000/ano de procedimentos elegíveis",
    rate: 0.0593,
    worth: "Até R$ 108.000/ano (+ 5 anos retroativos)",
    deadline: null,
    deadline_words: "Apuração trimestral (Lucro Presumido)",
    deadline_bucket: "qualquer-dia",
    status: "open",
    for: ["socio-empresa"],
    who: "Clínicas médicas, oftalmológicas, odontológicas, dermatológicas, laboratórios e centros de imagem estruturados como sociedade empresária (Ltda) no Lucro Presumido.",
    law: "Lei nº 9.249/1995, art. 15, § 1º, III, a; STJ Tema 217",
    law_url: "https://www.planalto.gov.br/ccivil_03/leis/l9249.htm",
    source: "https://www.stj.jus.br/",
    source_label: "STJ — Tema 217 / IN RFB 1.700/2017",
    steps: [
      {
        step: "Adequação societária (Sociedade Empresária na Junta Comercial)",
        detail:
          "Sociedades simples puras não têm direito ao benefício — o contrato social precisa estar registrado como sociedade empresária (ex.: Ltda / SLU empresária).",
      },
      {
        step: "Cumprir as normas da Anvisa (RDC 50) e separar receitas",
        detail:
          "Consultas médicas simples permanecem na base de 32%; procedimentos cirúrgicos, exames de imagem, quimioterapia, hemodiálise e internações/day-clinic entram na base de 8%/12%.",
      },
      {
        step: "Avaliar recuperação dos últimos 5 anos",
        detail:
          "Clínicas que já cumpriam os requisitos podem recuperar o IRPJ/CSLL pagos a maior nos últimos 60 meses via PER/DCOMP ou ação judicial.",
      },
    ],
    need: [
      "Contrato social como sociedade empresária registrada na Junta Comercial",
      "Alvará sanitário em conformidade com a Anvisa",
      "Segregação contábil entre consultas simples e serviços hospitalares/procedimentos",
    ],
    watch_out_for: [
      "A Receita Federal exige rigor na separação entre consultas (32%) e procedimentos (8%/12%); misturar tudo na mesma nota fiscal gera glosa.",
    ],
    related: ["reforma-reducao-60-30", "dividendos-isentos-50k", "simples-fator-r"],
  },
  {
    slug: "lei-do-bem-pd",
    name: "Lei do Bem — Incentivo fiscal para P&D e inovação tecnológica",
    short_name: "Lei do Bem (P&D e Inovação)",
    summary:
      "Empresas no Lucro Real que investem em pesquisa, desenvolvimento de software inovador, novos produtos ou processos podem excluir de 60% até 100% extras dos gastos de P&D na base do IRPJ e da CSLL (34%).",
    answer:
      "Em 2026: devolve entre 20,4% e 34% de todo gasto em P&D como redução direta de IRPJ/CSLL (ex.: R$ 340.000 poupados sobre R$ 1 milhão em P&D); prazo do formulário MCTI em 31 de julho.",
    topic: "empresas-e-lucro",
    kind: "deducao",
    done_by: "contador",
    up_to: 340000,
    worked_on: "exclusão adicional de 60%–100% sobre R$ 1.000.000 de P&D a 34%",
    rate: 0.34,
    worth: "Retorno fiscal de 20,4% a 34% do P&D",
    deadline: "2026-12-31",
    deadline_words: "Gastos até 31 dez / FormP&D até 31 jul",
    deadline_bucket: "31-dez",
    status: "open",
    for: ["socio-empresa"],
    who: "Empresas tributadas pelo Lucro Real com lucro fiscal no ano, regularidade fiscal (CND) e projetos de inovação tecnológica (TI, indústria, agro, biotech, finanças).",
    law: "Lei nº 11.196/2005, arts. 17 a 26 (Capítulo III)",
    law_url: "https://www.planalto.gov.br/ccivil_03/_ato2004-2006/2005/lei/l11196.htm",
    source: "https://www.gov.br/mcti/pt-br/acompanhe-o-mcti/lei-do-bem",
    source_label: "MCTI — Portal da Lei do Bem",
    steps: [
      {
        step: "Mapear projetos e horas de engenheiros/pesquisadores no ano",
        detail:
          "Inclua salários e encargos da equipe técnica dedicada à inovação, contratação de ICTs/universidades, softwares técnicos e materiais de protótipos.",
      },
      {
        step: "Aplicar a exclusão de 60% (até 100%) no LALUR/LACS",
        detail:
          "60% padrão + 20% se ampliar o número de pesquisadores em mais de 5% + 20% em caso de patente concedida ou cultivar registrada. Também permite depreciação acelerada integral de equipamentos de P&D e redução de 50% no IPI.",
      },
      {
        step: "Submeter o FormP&D ao MCTI até 31 de julho do ano seguinte",
        detail:
          "Não exige aprovação prévia — a empresa aproveita no ano e presta contas anualmente ao MCTI.",
      },
    ],
    need: [
      "Regime de Lucro Real com lucro fiscal apurado",
      "Certidão Negativa de Débitos Federais (CND/CPEND)",
      "Contabilidade por centro de custo dos projetos de P&D",
    ],
    watch_out_for: [
      "A empresa precisa estar com CND federal regular no fechamento do período; pendências fiscais travam o benefício.",
      "Customizações rotineiras sem novidade tecnológica ou risco técnico podem ser glosadas pelo MCTI.",
    ],
    related: ["pat-empresas-lucro-real", "jcp-lucro-real", "depreciacao-acelerada-maquinas"],
  },
  {
    slug: "jcp-lucro-real",
    name: "Juros sobre Capital Próprio (JCP) dedutível no Lucro Real (IRRF 17,5% pela LC 224/2025)",
    short_name: "JCP (Juros sobre Capital Próprio)",
    summary:
      "Empresas no Lucro Real podem remunerar sócios via JCP (limitado à TJLP sobre o patrimônio líquido), deduzindo a despesa do IRPJ/CSLL (34%) mediante IRRF de 17,5% na fonte (alíquota atualizada em 1º/01/2026 pela LC 224/2025) — gerando arbitragem líquida de 16,5 p.p.",
    answer:
      "Em 2026: economiza até 16,5% líquidos sobre o valor distribuído como JCP (ex.: R$ 165.000 em R$ 1 milhão de JCP, já com o IRRF de 17,5% da LC 224/2025), deliberado até 31 de dezembro.",
    topic: "empresas-e-lucro",
    kind: "deducao",
    done_by: "contador",
    up_to: 165000,
    worked_on: "diferença de 34% (IRPJ+CSLL) menos 17,5% (IRRF LC 224/2025) sobre R$ 1 milhão de JCP",
    rate: 0.165,
    worth: "Economia líquida de 16,5% do JCP (2026)",
    deadline: "2026-12-31",
    deadline_words: "Deliberar e contabilizar até 31 dez",
    deadline_bucket: "31-dez",
    status: "open",
    for: ["socio-empresa", "alta-renda"],
    who: "Empresas no Lucro Real com patrimônio líquido positivo e lucro líquido ou reservas de lucros suficientes.",
    law: "Lei nº 9.249/1995, art. 9º; Lei nº 14.789/2023; LC nº 224/2025, art. 8º",
    law_url: "https://www.planalto.gov.br/ccivil_03/leis/l9249.htm",
    source: "https://github.com/ctresb/leis/blob/main/federal/leis-complementares/2025/lcp-224-2025-12-26.md",
    source_label: "LC 224/2025, art. 8º / Lei 9.249/1995",
    new_in_2025_law: true,
    steps: [
      {
        step: "Calcular o teto de JCP com base na TJLP e nas contas permitidas do PL",
        detail:
          "Após a Lei 14.789/2023, entram apenas capital social integralizado, reservas de capital (exceto certos ajustes), reservas de lucros (exceto incentivos fiscais) e ações em tesouraria. O valor também não pode exceder 50% do lucro líquido do exercício ou dos lucros acumulados.",
      },
      {
        step: "Aprovar em ata e contabilizar até 31 de dezembro",
        detail:
          "A dedução no LALUR/LACS exige deliberação societária e registro contábil dentro do exercício fiscal.",
      },
      {
        step: "Recolher o IRRF de 17,5% na data do pagamento ou crédito (LC 224/2025)",
        detail:
          "O art. 8º da LC nº 224/2025 elevou o IRRF sobre JCP de 15% para 17,5% a partir de 1º/01/2026 — ainda assim, a economia líquida de 16,5 p.p. (34% − 17,5%) continua muito superior à distribuição pura de dividendos.",
      },
    ],
    need: [
      "Apuração no Lucro Real",
      "Ata societária aprovando o crédito/pagamento de JCP",
      "Memória de cálculo do PL ajustado pela Lei 14.789/2023",
    ],
    watch_out_for: [
      "O JCP não pode ser usado por empresas do Simples Nacional ou Lucro Presumido.",
      "Não use a alíquota antiga de 15%: desde 1º de janeiro de 2026, o DARF de IRRF sobre JCP deve ser recolhido a 17,5% (LC 224/2025, art. 8º).",
    ],
    related: ["dividendos-isentos-50k", "excecoes-blindadas-lc224-2025", "lei-do-bem-pd", "pat-empresas-lucro-real"],
  },
  {
    slug: "pat-empresas-lucro-real",
    name: "PAT — Dedução direta de até 4% do IRPJ no Lucro Real",
    short_name: "PAT (Dedução de 4% do IRPJ)",
    summary:
      "Empresas no Lucro Real cadastradas no Programa de Alimentação do Trabalhador deduzem as despesas de VA/VR/refeitório como custo operacional E ainda abatem até 4% diretamente do IRPJ devido.",
    answer:
      "Em 2026: economiza até R$ 40.000 em IRPJ para cada R$ 1 milhão de IRPJ devido (fora a isenção de encargos trabalhistas sobre o benefício).",
    topic: "empresas-e-lucro",
    kind: "credito",
    done_by: "contador",
    up_to: 40000,
    worked_on: "4% de dedução direta sobre R$ 1.000.000 de IRPJ (15%)",
    rate: 0.04,
    worth: "Até 4% direto do IRPJ devido",
    deadline: "2026-12-31",
    deadline_words: "Gastos até 31 dez (Lucro Real)",
    deadline_bucket: "31-dez",
    status: "open",
    for: ["socio-empresa"],
    who: "Empresas no Lucro Real que fornecem vale-alimentação, vale-refeição ou refeitório próprio aos empregados.",
    law: "Lei nº 6.321/1976; Decreto nº 10.854/2021",
    law_url: "https://www.planalto.gov.br/ccivil_03/leis/l6321.htm",
    source: "https://www.gov.br/trabalho-e-emprego/pt-br/servicos/empregador/programa-de-alimentacao-do-trabalhador-pat",
    source_label: "MTE — PAT para Empresas",
    steps: [
      {
        step: "Inscrever a empresa no PAT no portal do MTE",
        detail: "O cadastro é gratuito e eletrônico no site do Ministério do Trabalho e Emprego.",
      },
      {
        step: "Calcular o incentivo dentro das regras de faixa salarial",
        detail:
          "O Decreto 10.854/2021 limita o incentivo fiscal do IRPJ à parcela paga a trabalhadores que recebem até 5 salários mínimos (ou valor equivalente a 1 salário mínimo nos casos de serviço próprio/convênio).",
      },
      {
        step: "Lançar na ECF e abater do IRPJ (15%)",
        detail:
          "O limite de 4% é sobre o IRPJ normal (15%, sem o adicional de 10%). Excedentes podem ser aproveitados nos 2 anos seguintes.",
      },
    ],
    need: [
      "Registro ativo no PAT (MTE)",
      "Contabilidade no Lucro Real",
    ],
    watch_out_for: [
      "O teto conjunto de PAT + Programa de Desenvolvimento Tecnológico Industrial não pode ultrapassar 4% do IRPJ normal.",
    ],
    related: ["pat-vale-alimentacao", "empresa-cidada-irpj", "lei-do-bem-pd"],
  },
  {
    slug: "empresa-cidada-irpj",
    name: "Programa Empresa Cidadã — Dedução integral da licença-maternidade/paternidade estendida",
    short_name: "Programa Empresa Cidadã",
    summary:
      "Empresas no Lucro Real que estendem a licença-maternidade em +60 dias (total 180 dias) e a licença-paternidade em +15 dias (total 20 dias) abatem 100% desses salários extras diretamente do IRPJ devido.",
    answer:
      "Em 2026: custo líquido próximo de zero de IRPJ — abate integralmente o salário bruto pago na prorrogação (ex.: R$ 24.000 em um salário de R$ 12 mil × 2 meses).",
    topic: "empresas-e-lucro",
    kind: "credito",
    done_by: "empregador",
    up_to: 24000,
    worked_on: "2 meses de prorrogação sobre salário de R$ 12.000 abatidos do IRPJ",
    rate: 1,
    worth: "100% da prorrogação abatida do IRPJ",
    deadline: null,
    deadline_words: "Adesão prévia no e-CAC antes da licença",
    deadline_bucket: "qualquer-dia",
    status: "open",
    for: ["socio-empresa", "familia"],
    who: "Empresas no Lucro Real (benefício direto de retenção de talentos sem custo de IRPJ) e empregados CLT que solicitam a prorrogação.",
    law: "Lei nº 11.770/2008",
    law_url: "https://www.planalto.gov.br/ccivil_03/_ato2007-2010/2008/lei/l11770.htm",
    source: "https://www.gov.br/receitafederal/pt-br/assuntos/orientacao-tributaria/isencoes/programa-empresa-cidada",
    source_label: "Receita Federal — Empresa Cidadã",
    steps: [
      {
        step: "Aderir ao programa pelo portal e-CAC",
        detail:
          "A adesão da empresa é digital e imediata no e-CAC (Menu Legislação e Processo -> Requerimentos Web / Empresa Cidadã).",
      },
      {
        step: "Empregado solicita a prorrogação dentro do prazo",
        detail:
          "Para maternidade: até o fim do 1º mês após o parto. Para paternidade: em até 2 dias úteis após o parto.",
      },
      {
        step: "Deduzir o valor total pago diretamente do IRPJ devido",
        detail:
          "A dedução entra diretamente sobre o IRPJ apurado (inclusive o adicional de 10% conforme regras da RFB; o valor não entra como despesa dedutível para evitar duplicidade).",
      },
    ],
    need: [
      "Adesão formal ao Programa Empresa Cidadã no e-CAC",
      "Regime tributário Lucro Real",
    ],
    watch_out_for: [
      "Empresas do Simples Nacional e Lucro Presumido podem aderir e conceder a licença estendida, mas não possuem o abatimento no IRPJ.",
    ],
    related: ["pat-empresas-lucro-real", "lei-do-bem-pd"],
  },
  {
    slug: "sudene-sudam-75-irpj",
    name: "SUDENE e SUDAM — Redução de 75% do IRPJ no Nordeste, Norte e Norte de MG/ES",
    short_name: "SUDENE / SUDAM (75% IRPJ)",
    summary:
      "Projetos de implantação, ampliação ou modernização em setores prioritários nas áreas da SUDENE e SUDAM obtêm redução de 75% do IRPJ (inclusive do adicional de 10%) por 10 anos — baixando o IRPJ de 25% para 6,25%.",
    answer:
      "Em 2026: economiza até R$ 750.000/ano para uma empresa no Lucro Real com R$ 4 milhões de lucro anual (por 10 anos renováveis).",
    topic: "empresas-e-lucro",
    kind: "aliquota-reduzida",
    done_by: "contador",
    up_to: 750000,
    worked_on: "75% de redução sobre R$ 1.000.000 de IRPJ anual (Lucro Real)",
    rate: 0.0625,
    worth: "Redução de 75% do IRPJ por 10 anos",
    deadline: "2028-12-31",
    deadline_words: "Protocolar projeto até 31 dez 2028",
    deadline_bucket: "qualquer-dia",
    status: "open",
    for: ["socio-empresa"],
    who: "Indústrias, projetos de infraestrutura, turismo, agronegócio, energia renovável e TI no Lucro Real instalados nas áreas de atuação da SUDENE ou SUDAM.",
    law: "MP nº 2.199-14/2001; Lei nº 14.789/2023 (prorrogado até 2028)",
    law_url: "https://www.planalto.gov.br/ccivil_03/mpv/2199-14.htm",
    source: "https://www.gov.br/sudene/pt-br/assuntos/incentivos-fiscais",
    source_label: "SUDENE / SUDAM — Incentivos Fiscais",
    steps: [
      {
        step: "Confirmar se o município e o CNAE são prioritários",
        detail:
          "Inclui todo o Nordeste, Norte, norte de Minas Gerais, norte do Espírito Santo e parte do Mato Grosso (conforme Decretos 4.212 e 4.213/2002).",
      },
      {
        step: "Protocolar o pleito na SUDENE/SUDAM e obter o laudo constitutivo",
        detail:
          "Após o laudo constitutivo, a empresa formaliza o pedido junto à Receita Federal para fruição do lucro da exploração.",
      },
      {
        step: "Manter o valor economizado em Reserva de Incentivos Fiscais",
        detail:
          "O valor da redução do IRPJ não pode ser distribuído diretamente como dividendos — precisa ficar em Reserva de Incentivos Fiscais no patrimônio líquido (para absorção de prejuízos ou aumento de capital).",
      },
    ],
    need: [
      "Regime de Lucro Real com apuração do Lucro da Exploração",
      "Laudo constitutivo aprovado pela SUDENE ou SUDAM",
      "Regularidade fiscal (CND)",
    ],
    watch_out_for: [
      "Distribuir a Reserva de Incentivos Fiscais aos sócios faz incidir integralmente o IRPJ que havia sido dispensado.",
    ],
    related: ["lei-do-bem-pd", "depreciacao-acelerada-maquinas", "pis-cofins-insumos-lucro-real"],
  },
  {
    slug: "depreciacao-acelerada-maquinas",
    name: "Depreciação acelerada incentivada de máquinas e equipamentos (Lei 14.871/2024)",
    short_name: "Depreciação acelerada (Indústria)",
    summary:
      "Indústrias no Lucro Real que adquirem máquinas, equipamentos e aparelhos novos elegíveis podem depreciar 50% já no 1º ano e 50% no 2º ano (em vez de 10 anos), antecipando forte economia de caixa de IRPJ e CSLL.",
    answer:
      "Em 2026: antecipa até R$ 272.000 de caixa em IRPJ+CSLL nos 2 primeiros anos sobre R$ 1 milhão em máquinas novas (comparado à depreciação linear de 10% a.a.).",
    topic: "empresas-e-lucro",
    kind: "diferimento",
    done_by: "contador",
    up_to: 136000,
    worked_on: "economia de caixa no 1º ano (40% extra depreciado × 34% sobre R$ 1M)",
    rate: 0.34,
    worth: "50% no Ano 1 + 50% no Ano 2",
    deadline: "2026-12-31",
    deadline_words: "Conforme habilitação e quotas do MDIC",
    deadline_bucket: "31-dez",
    status: "open",
    for: ["socio-empresa"],
    who: "Empresas industriais no Lucro Real enquadradas nos CNAEs prioritários habilitados pelo MDIC/MF.",
    law: "Lei nº 14.871/2024; Decreto nº 12.175/2024",
    law_url: "https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2024/lei/L14871.htm",
    source: "https://www.gov.br/mdic/pt-br",
    source_label: "MDIC — Depreciação Acelerada",
    steps: [
      {
        step: "Checar se o CNAE e a máquina estão nas portarias vigentes do MDIC",
        detail:
          "O benefício opera por janelas setoriais e limite orçamentário anual definido em decreto.",
      },
      {
        step: "Habilitar-se previamente na Receita Federal",
        detail:
          "A habilitação exige regularidade fiscal e escrituração no LALUR/LACS controlando a diferença entre depreciação contábil e fiscal.",
      },
    ],
    need: [
      "Habilitação prévia na Receita Federal",
      "Notas fiscais de aquisição de máquinas novas no ativo imobilizado",
    ],
    watch_out_for: [
      "Trata-se de diferimento (ganho de valor do dinheiro no tempo): a soma total depreciada nunca excede 100% do custo do bem.",
    ],
    related: ["lei-do-bem-pd", "sudene-sudam-75-irpj", "pis-cofins-insumos-lucro-real"],
  },
  {
    slug: "pis-cofins-insumos-lucro-real",
    name: "Créditos de PIS e COFINS sobre insumos (9,25%) no Lucro Real",
    short_name: "Créditos PIS/COFINS (9,25%)",
    summary:
      "Empresas no Lucro Real não cumulativo aproveitam crédito de 9,25% sobre bens e serviços essenciais ou relevantes ao processo produtivo/prestação de serviços (conceito amplo do STJ — Tema 779), além de energia, aluguel PJ, frete e depreciação.",
    answer:
      "Em 2026: abate R$ 92.500/ano para cada R$ 1 milhão em insumos e despesas creditáveis, com apuração mensal na EFD-Contribuições.",
    topic: "empresas-e-lucro",
    kind: "credito",
    done_by: "contador",
    up_to: 92500,
    worked_on: "9,25% sobre R$ 1.000.000/ano de insumos essenciais/relevantes",
    rate: 0.0925,
    worth: "9,25% dos insumos + 5 anos retroativos",
    deadline: null,
    deadline_words: "Apuração mensal (EFD-Contribuições)",
    deadline_bucket: "mensal",
    status: "open",
    for: ["socio-empresa"],
    who: "Indústrias, transportadoras, varejistas e prestadores de serviço com custos altos no Lucro Real.",
    law: "Leis nº 10.637/2002 e 10.833/2003; STJ Tema 779",
    law_url: "https://www.planalto.gov.br/ccivil_03/leis/2003/l10.833.htm",
    source: "https://www.stj.jus.br/",
    source_label: "STJ Tema 779 / RFB Parecer Normativo 5/2018",
    steps: [
      {
        step: "Aplicar o teste de essencialidade e relevância (STJ)",
        detail:
          "Inclui insumos indiretos indispensáveis (EPIs, manutenção de máquinas, tratamento de efluentes, fretes de compras, armazenagem, softwares operacionais críticos).",
      },
      {
        step: "Revisar os últimos 60 meses para créditos extemporâneos",
        detail:
          "Créditos não tomados nos últimos 5 anos podem ser levantados via revisão fiscal e compensados com outros tributos federais via PER/DCOMP.",
      },
    ],
    need: [
      "EFD-Contribuições e notas fiscais de entrada",
      "Laudo técnico/parecer mapeando a essencialidade dos insumos",
    ],
    watch_out_for: [
      "Com a substituição de PIS/COFINS pela CBS a partir de 2027 (LC 214/2025), o crédito financeiro se tornará pleno — revise saldos credores acumulados antes da transição.",
    ],
    related: ["exclusao-icms-pis-cofins", "simples-monofasico", "reforma-reducao-60-30"],
  },
  {
    slug: "exclusao-icms-pis-cofins",
    name: "Exclusão do ICMS da base de cálculo do PIS e da COFINS (Tema 69 STF)",
    short_name: "Exclusão do ICMS do PIS/COFINS",
    summary:
      "Por decisão definitiva do STF (Tese do Século — Tema 69), o ICMS destacado na nota fiscal de venda não compõe a receita bruta para cálculo de PIS e COFINS no Lucro Presumido e no Lucro Real.",
    answer:
      "Em 2026: reduz o PIS/COFINS em cerca de 18%–20% em operações com ICMS (ex.: R$ 54.000/ano para indústria/comércio no Lucro Real faturando R$ 3 milhões com ICMS de 18%).",
    topic: "empresas-e-lucro",
    kind: "deducao",
    done_by: "contador",
    up_to: 54000,
    worked_on: "9,25% × 18% de ICMS sobre R$ 3.240.000 de faturamento",
    rate: 0.01665,
    worth: "Reduz PIS/COFINS em ~18%–20%",
    deadline: null,
    deadline_words: "Automático mensal na EFD-Contribuições",
    deadline_bucket: "mensal",
    status: "open",
    for: ["socio-empresa"],
    who: "Empresas contribuintes de ICMS no Lucro Presumido (3,65%) ou no Lucro Real (9,25%).",
    law: "STF — RE 574.706 (Tema 69); IN RFB nº 2.121/2022",
    law_url: "https://portal.stf.jus.br/",
    source: "https://www.gov.br/receitafederal/pt-br",
    source_label: "STF Tema 69 / IN RFB 2.121/2022",
    steps: [
      {
        step: "Configurar o ERP/fiscal para excluir o ICMS destacado na nota",
        detail:
          "A exclusão já é reconhecida administrativamente pela Receita Federal na EFD-Contribuições — não precisa de ação judicial para operações correntes.",
      },
      {
        step: "Atenção à regra de créditos nas entradas (Lei 14.592/2023)",
        detail:
          "No Lucro Real, o ICMS incidente na aquisição também deixou de gerar crédito de PIS/COFINS nas entradas.",
      },
    ],
    need: [
      "XMLs das notas fiscais de saída com ICMS destacado",
      "Parametrização correta da EFD-Contribuições",
    ],
    watch_out_for: [
      "Não se aplica ao Simples Nacional (que possui alíquota unificada em lei própria).",
    ],
    related: ["pis-cofins-insumos-lucro-real", "simples-monofasico"],
  },
  {
    slug: "exportacao-servicos-imunidade",
    name: "Imunidade de PIS, COFINS e ISS na exportação de serviços (Devs, Agências e Consultorias)",
    short_name: "Exportação de serviços (PIS/COFINS/ISS 0%)",
    summary:
      "Empresas brasileiras (inclusive no Simples Nacional ou Lucro Presumido) que prestam serviços para clientes no exterior cujo resultado se verifique fora do Brasil têm imunidade de PIS, COFINS e ISS — podendo pagar ~3% a 3,5% no Simples com Fator R.",
    answer:
      "Em 2026: economiza até R$ 25.000/ano em um dev/consultor PJ faturando R$ 400 mil/ano (US$ 6 mil/mês) para o exterior comparado ao serviço doméstico.",
    topic: "agro-e-exterior",
    kind: "isencao",
    done_by: "contador",
    up_to: 25000,
    worked_on: "economia de PIS, COFINS e ISS sobre R$ 400.000/ano no Simples/Presumido",
    rate: 0.0305,
    worth: "Simples cai para ~3,05% (Anexo III)",
    deadline: null,
    deadline_words: "Segregar mensalmente no PGDAS-D / NFS-e",
    deadline_bucket: "mensal",
    status: "open",
    for: ["exterior", "pj-simples", "socio-empresa"],
    who: "Desenvolvedores de software, designers, consultores, agências digitais e empresas brasileiras faturando em dólar/euro para clientes no exterior.",
    law: "CF art. 149, § 2º, I; LC nº 116/2003, art. 2º, I; LC nº 123/2006",
    law_url: "https://www.planalto.gov.br/ccivil_03/leis/lcp/lcp116.htm",
    source: "https://www8.receita.fazenda.gov.br/SimplesNacional/",
    source_label: "Simples Nacional — Receita do Exterior",
    steps: [
      {
        step: "Emitir Invoice + NFS-e de exportação de serviços",
        detail:
          "Na prefeitura, emita a NFS-e indicando tomador domiciliado no exterior e natureza “Exportação de serviços — não incidência de ISS”.",
      },
      {
        step: "Fechar câmbio em conta PJ (IOF 0,38% ou 0% na entrada de exportação)",
        detail:
          "Receitas de exportação de serviços têm alíquota zero de IOF no ingresso de divisas (Decreto 6.306/2007, art. 15-B, I) — confira se sua plataforma de câmbio aplica IOF 0%!",
      },
      {
        step: "Segregar como “Receita decorrente de exportação” no PGDAS-D",
        detail:
          "O PGDAS-D zera automaticamente as parcelas de PIS, COFINS e ISS dentro da alíquota do Simples (no Anexo III inicial de 6%, a guia cai para ~3,05%!).",
      },
    ],
    need: [
      "Contrato de prestação de serviços com empresa estrangeira",
      "Invoice, contrato de câmbio PJ e NFS-e de exportação",
      "Fator R ≥ 28% (para cair no Anexo III)",
    ],
    watch_out_for: [
      "O benefício do ISS exige que o resultado do serviço se verifique no exterior (ex.: software usado pela empresa lá fora).",
      "Muitas fintechs cobram IOF de 0,38% por engano se você não classificar o fechamento de câmbio como natureza de “exportação de serviços” (que tem IOF 0%).",
    ],
    related: ["simples-fator-r", "dividendos-isentos-50k", "exterior-compensacao-imposto"],
  },
  {
    slug: "exterior-compensacao-imposto",
    name: "Compensação de imposto de renda pago no exterior (Acordos de Bitributação e Reciprocidade)",
    short_name: "Crédito de IR pago no exterior",
    summary:
      "Imposto retido na fonte nos EUA (ex.: 30% sobre dividendos), Reino Unido, Alemanha ou países com acordo/reciprocidade pode ser abatido do IR de 15% devido no Brasil sobre rendimentos no exterior (Lei 14.754/2023).",
    answer:
      "Em 2026: evita bitributação integral (economiza 15% sobre dividendos americanos já tributados em 30% nos EUA), apurado na ficha anual da DIRPF.",
    topic: "agro-e-exterior",
    kind: "credito",
    done_by: "voce",
    up_to: 15000,
    worked_on: "15% de IR brasileiro zerado sobre R$ 100.000 de dividendos/renda no exterior",
    rate: 0.15,
    worth: "Até 100% do IR brasileiro abatido",
    deadline: "2027-05-31",
    deadline_words: "Apurado uma vez ao ano na DIRPF (31 mai)",
    deadline_bucket: "31-mai",
    status: "open",
    for: ["exterior", "investidor", "alta-renda"],
    who: "Brasileiros residentes fiscais que recebem dividendos de stocks/REITs nos EUA, juros ou rendimentos de trabalho em países com acordo ou reciprocidade.",
    law: "Lei nº 14.754/2023, art. 4º; Ato Declaratório SRF nº 28/2000 (EUA)",
    law_url: "https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2023/lei/L14754.htm",
    source: "https://github.com/ctresb/leis/tree/main/tratados/bitributacao",
    source_label: "51 Acordos de Bitributação em Markdown (ctresb/leis)",
    steps: [
      {
        step: "Reunir o relatório anual da corretora estrangeira (Form 1042-S)",
        detail:
          "Nos EUA, corretoras retêm 30% na fonte sobre dividendos (ou 15% via ETFs irlandeses UCITS). Guarde o Form 1042-S ou extrato anual.",
      },
      {
        step: "Informar o imposto pago no exterior na ficha de Bens e Direitos / Aplicações no Exterior",
        detail:
          "Desde a Lei 14.754/2023, a apuração deixou de ser mensal (Carnê-Leão) e passou a ser anual na DIRPF (15%), compensando automaticamente o imposto pago lá fora até o limite do imposto devido no Brasil.",
      },
    ],
    need: [
      "Form 1042-S ou comprovante de retenção fiscal do país de origem",
      "Cotação PTAX oficial do Banco Central",
    ],
    watch_out_for: [
      "O excesso de imposto pago lá fora (ex.: 30% nos EUA vs 15% no Brasil) não gera restituição no Brasil, mas zera os 15% devidos aqui.",
      "ETFs domiciliados na Irlanda (UCITS de acumulação) pagam apenas 15% de imposto sobre dividendos americanos internamente (em vez de 30%) e evitam estate tax americano acima de US$ 60 mil.",
    ],
    related: ["compensacao-prejuizo-bolsa", "exportacao-servicos-imunidade"],
  },
  {
    slug: "produtor-rural-base-20",
    name: "Produtor rural PF — Opção pela base presumida de 20% da receita bruta no IRPF",
    short_name: "Produtor rural (base de 20%)",
    summary:
      "O produtor rural pessoa física pode escolher todo ano entre apurar o lucro real da fazenda (receita − despesas/investimentos) ou tributar apenas 20% da receita bruta — reduzindo a alíquota efetiva máxima para 5,5% sobre o faturamento.",
    answer:
      "Em 2026: limita o IRPF máximo a 5,5% da receita bruta (economiza até R$ 110.000/ano em uma margem de 40% sobre R$ 2 milhões de receita), escolhido na DIRPF até 31 de maio.",
    topic: "agro-e-exterior",
    kind: "regime",
    done_by: "contador",
    up_to: 110000,
    worked_on: "base 20% vs. margem real de 40% sobre R$ 2.000.000 a 27,5%",
    rate: 0.055,
    worth: "Alíquota efetiva máxima de 5,5%",
    deadline: "2027-05-31",
    deadline_words: "Escolha anual na DIRPF (até 31 mai)",
    deadline_bucket: "31-mai",
    status: "open",
    for: ["produtor-rural"],
    who: "Produtores rurais pessoa física (agricultura, pecuária, extração vegetal/animal) em anos de margem operacional superior a 20%.",
    law: "Lei nº 8.023/1990, art. 5º",
    law_url: "https://www.planalto.gov.br/ccivil_03/leis/l8023.htm",
    source: "https://www.gov.br/receitafederal/pt-br/assuntos/meu-imposto-de-renda/atividade-rural",
    source_label: "Receita Federal — Atividade Rural",
    steps: [
      {
        step: "Escriturar o Livro-Caixa da Atividade Rural (LCDPR se receita > R$ 4,8 milhões)",
        detail:
          "Lance todas as receitas, custeios e compras de máquinas/implementos/benfeitorias ao longo do ano.",
      },
      {
        step: "Simular os dois resultados no programa da DIRPF",
        detail:
          "Se o resultado real for maior que 20% da receita bruta, a opção pelo arbitramento de 20% corta o imposto imediatamente.",
      },
    ],
    need: [
      "Notas fiscais de produtor rural (NF-e / NFP-e)",
      "LCDPR (obrigatório para receita bruta anual acima de R$ 4,8 milhões)",
    ],
    watch_out_for: [
      "Ao escolher a base de 20% em um ano, você não pode usar prejuízo rural de anos anteriores naquele mesmo exercício (mas o prejuízo acumulado fica preservado para anos futuros em que usar o resultado real).",
    ],
    related: ["produtor-rural-lcdpr-investimentos", "lci-lca-isentas"],
  },
  {
    slug: "produtor-rural-lcdpr-investimentos",
    name: "Produtor rural PF — Dedução integral (100% no ano) de máquinas, tratores e benfeitorias",
    short_name: "Maquinário 100% dedutível (Agro)",
    summary:
      "Diferente de empresas que precisam depreciar máquinas em 10 anos, o produtor rural PF deduz 100% do valor pago em tratores, colheitadeiras, silos, cercas e matrizes no próprio ano da compra — e carrega eventual prejuízo para abater lucros futuros.",
    answer:
      "Em 2026: abate até R$ 275.000 de IRPF sobre R$ 1 milhão investido em maquinário/infraestrutura rural pago até 31 de dezembro.",
    topic: "agro-e-exterior",
    kind: "deducao",
    done_by: "contador",
    up_to: 275000,
    worked_on: "100% de R$ 1.000.000 em máquinas/benfeitorias deduzido a 27,5%",
    rate: 0.275,
    worth: "27,5% de todo investimento rural pago",
    deadline: "2026-12-31",
    deadline_words: "Pagamento até 31 dez (regime de caixa)",
    deadline_bucket: "31-dez",
    status: "open",
    for: ["produtor-rural"],
    who: "Produtores rurais pessoa física que apuram o resultado real no Livro-Caixa / LCDPR.",
    law: "Lei nº 8.023/1990, art. 4º e art. 6º",
    law_url: "https://www.planalto.gov.br/ccivil_03/leis/l8023.htm",
    source: "https://www.gov.br/receitafederal/pt-br/assuntos/meu-imposto-de-renda/atividade-rural",
    source_label: "Receita Federal — LCDPR e Investimentos",
    steps: [
      {
        step: "Planejar investimentos antes de 31 de dezembro (regime de caixa)",
        detail:
          "No LCDPR vale a data do efetivo pagamento (inclusive parcelas pagas no ano de financiamentos rurais como Moderfrota/Pronamp).",
      },
      {
        step: "Registrar o prejuízo rural na DIRPF para compensar sem limite",
        detail:
          "Ao contrário do Lucro Real (trava de 30%), o prejuízo da atividade rural PF compensa até 100% dos lucros rurais dos anos seguintes.",
      },
    ],
    need: [
      "Notas fiscais de máquinas, implementos e insumos em nome do produtor",
      "Comprovantes bancários de pagamento no ano-calendário",
    ],
    watch_out_for: [
      "A terra nua (compra do terreno da fazenda) não entra como despesa dedutível — apenas benfeitorias, maquinário, insumos e rebanho.",
    ],
    related: ["produtor-rural-base-20", "depreciacao-acelerada-maquinas"],
  },
  {
    slug: "reforma-reducao-60-30",
    name: "Redução de 60% e 30% no IVA Dual (CBS/IBS) para saúde, educação, cultura e profissões",
    short_name: "Alíquota reduzida 60% / 30% (Reforma)",
    summary:
      "A LC 214/2025 garante desconto de 60% na alíquota padrão de CBS/IBS para serviços de saúde, educação, cultura, transporte público, insumos agropecuários e produtos de higiene — e desconto de 30% para 18 profissões intelectuais regulamentadas.",
    answer:
      "Regulamentada pela LC 214/2025: reduz em 60% ou 30% a alíquota de CBS/IBS durante a transição 2026–2033 (aplicável a clínicas, escolas, advogados, contadores, arquitetos, engenheiros e agrônomos).",
    topic: "reforma-e-consumo",
    kind: "aliquota-reduzida",
    done_by: "contador",
    up_to: null,
    worked_on: "depende do faturamento e créditos do setor na transição 2026–2033",
    rate: null,
    worth: "Desconto de 60% ou 30% na CBS/IBS",
    deadline: null,
    deadline_words: "Transição 2026 (teste) a 2033",
    deadline_bucket: "qualquer-dia",
    status: "open",
    for: ["socio-empresa", "pj-simples", "autonomo", "produtor-rural"],
    who: "Empresas e profissionais de educação, saúde, cultura, agronegócio (60% de redução) e profissões regulamentadas como advocacia, medicina veterinária, contabilidade, engenharia, arquitetura e economia (30% de redução).",
    law: "LC nº 214/2025, arts. 127 a 143",
    law_url: "https://www.planalto.gov.br/ccivil_03/leis/lcp/Lcp214.htm",
    source: "https://www.gov.br/fazenda/pt-br/acesso-a-informacao/acoes-e-programas/reforma-tributaria",
    source_label: "Ministério da Fazenda — Regimes Diferenciados",
    new_in_2025_law: true,
    in_2027: {
      line: "Entrada plena da CBS (federal) em 2027 com aplicação efetiva das reduções de 60% e 30% (extinção de PIS/COFINS).",
      amount: "Início pleno CBS em 1º/01/2027",
      cite: "LC nº 214/2025",
      source: "https://www.planalto.gov.br/ccivil_03/leis/lcp/Lcp214.htm",
    },
    steps: [
      {
        step: "Validar o CNAE e o código de classificação tributária (cClassTrib)",
        detail:
          "Em 2026 (ano-teste com 0,9% CBS + 0,1% IBS compensáveis), os sistemas de emissão de NF-e e NFS-e precisam mapear corretamente o benefício de 60% ou 30%.",
      },
      {
        step: "Simular Simples Nacional vs. regime regular (híbrido)",
        detail:
          "Empresas do Simples que vendem para outras empresas (B2B) poderão optar por recolher CBS/IBS por fora para transferir crédito integral ao cliente.",
      },
    ],
    need: [
      "Revisão de CNAEs e objeto social",
      "Atualização do emissor fiscal para os campos de CBS/IBS em 2026",
    ],
    watch_out_for: [
      "Para profissões intelectuais (30%), o benefício exige que os sócios sejam habilitados no respectivo conselho profissional e atuem pessoalmente na sociedade.",
    ],
    related: ["reforma-cesta-basica-zero", "reforma-cashback-cadunico", "equiparacao-hospitalar-presumido"],
  },
  {
    slug: "perse-eventos-turismo",
    name: "PERSE — Alíquota zero de IRPJ, CSLL, PIS e COFINS para eventos e turismo (Encerrado)",
    short_name: "PERSE (Eventos e Turismo)",
    summary:
      "O Programa Emergencial de Retomada do Setor de Eventos zerava IRPJ, CSLL, PIS e COFINS para 30 CNAEs de eventos, hotelaria e turismo, mas atingiu o teto legal de R$ 15 bilhões definido pela Lei 14.859/2024 e foi encerrado pela Receita Federal.",
    answer:
      "Encerrado após atingir o teto de R$ 15 bilhões (Lei 14.859/2024); mantido no catálogo como referência para fiscalizações e discussões judiciais de períodos anteriores.",
    topic: "empresas-e-lucro",
    kind: "isencao",
    done_by: "advogado",
    up_to: null,
    worked_on: "benefício encerrado após atingimento do teto legal de R$ 15 bi",
    rate: 0,
    worth: "Encerrado",
    deadline: null,
    deadline_words: "Encerrado",
    deadline_bucket: "qualquer-dia",
    status: "ended",
    for: ["socio-empresa"],
    who: "Empresas de eventos, hotelaria, turismo e alimentação que fruíram o benefício entre 2022 e o encerramento do teto de R$ 15 bilhões.",
    law: "Lei nº 14.148/2021; Lei nº 14.859/2024",
    law_url: "https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2024/lei/L14859.htm",
    source: "https://www.gov.br/receitafederal/pt-br/assuntos/noticias",
    source_label: "Receita Federal — Demonstrativo PERSE",
    steps: [
      {
        step: "Revisar a habilitação e o CNAE nos períodos já aproveitados",
        detail:
          "Guarde comprovação de Cadastur (quando exigido) e habilitação no e-CAC pelo prazo decadencial de 5 anos.",
      },
      {
        step: "Replanejar o regime tributário para 2026/2027",
        detail:
          "Com o fim da alíquota zero, empresas que migraram para o Lucro Real apenas pelo PERSE devem reavaliar Lucro Presumido ou Simples Nacional antes de 31 de janeiro.",
      },
    ],
    need: ["Habilitação PERSE arquivada e escrituração ECF/EFD dos períodos anteriores"],
    watch_out_for: [
      "Não continue aplicando alíquota zero de PERSE sem decisão judicial específica e vigente — o encerramento por teto foi formalizado em Ato Declaratório Executivo da RFB.",
    ],
    related: ["pis-cofins-insumos-lucro-real", "simples-fator-r"],
  },
];
