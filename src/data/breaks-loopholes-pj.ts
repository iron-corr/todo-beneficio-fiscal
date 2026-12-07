import type { TaxBreak } from "./types";

export const BREAKS_LOOPHOLES_PJ: TaxBreak[] = [
  {
    slug: "ret-incorporacao-4-e-1-porcento",
    name: "RET na Incorporação Imobiliária — Alíquota única de 4% (ou 1% no Minha Casa Minha Vida)",
    short_name: "RET Incorporação (4% ou 1%)",
    summary:
      "Incorporadoras que instituem Patrimônio de Afetação substituem IRPJ, CSLL, PIS e COFINS por uma guia mensal única de apenas 4% da receita recebida — ou 1% para habitações de interesse social (MCMV Faixa 1), podendo coexistir 1% e 4% no mesmo prédio!",
    answer:
      "Em 2026: reduz a carga federal da incorporação de ~6,73%–14% para 4% (ou 1% no MCMV), economizando de R$ 270.000 a R$ 570.000 em um VGV de R$ 10 milhões.",
    topic: "imoveis",
    kind: "regime",
    done_by: "contador",
    up_to: 273000,
    worked_on: "diferença de 6,73% (Presumido) para 4% (RET) sobre R$ 10 milhões de VGV",
    rate: 0.04,
    worth: "4% unificado (ou 1% no MCMV)",
    deadline: null,
    deadline_words: "Adesão por empreendimento (Patrimônio de Afetação)",
    deadline_bucket: "qualquer-dia",
    status: "open",
    for: ["socio-empresa", "imovel"],
    who: "Construtoras e incorporadoras imobiliárias (mesmo pequenas SPEs de casas/prédios residenciais) que averbam Patrimônio de Afetação na matrícula do terreno.",
    law: "Lei nº 10.931/2004, arts. 1º a 8º; Lei nº 14.620/2023; LC nº 214/2025",
    law_url: "https://www.planalto.gov.br/ccivil_03/_ato2004-2006/2004/lei/l10.931.htm",
    source: "https://www.gov.br/receitafederal/pt-br/assuntos/orientacao-tributaria/regimes-especiais",
    source_label: "Receita Federal — RET Incorporação",
    steps: [
      {
        step: "Averbar o Termo de Constituição de Patrimônio de Afetação no cartório de imóveis",
        detail:
          "A afetação segrega o terreno, contas bancárias e contabilidade da obra, protegendo os compradores e liberando o RET.",
      },
      {
        step: "Obter CNPJ filial/próprio da incorporação e protocolar o Termo de Opção no e-CAC",
        detail:
          "A adesão exige regularidade fiscal (CND) e é irretratável enquanto durarem as vendas daquele empreendimento (mesmo após o Habite-se, conforme Lei 13.970/2019!).",
      },
      {
        step: "Usar simultaneamente 1% e 4% em empreendimentos mistos (SC Cosit RFB)",
        detail:
          "A Receita Federal confirmou que projetos com unidades da Faixa 1 do MCMV e unidades comerciais/médio padrão no mesmo CNPJ podem recolher 1% nas primeiras e 4% nas demais.",
      },
    ],
    need: [
      "Registro da incorporação imobiliária e Patrimônio de Afetação na matrícula",
      "Contabilidade segregada por obra e CND federal",
    ],
    watch_out_for: [
      "A Reforma Tributária (LC 214/2025) preservou o RET com regras de transição específicas — confira os percentuais de IBS/CBS aplicáveis a incorporações iniciadas a partir de 2027.",
    ],
    related: ["itbi-imunidade-holding-tema-1348", "permuta-imoveis-sem-torna", "simples-anexo-iv-servicos"],
  },
  {
    slug: "sociedade-uniprofissional-iss-fixo",
    name: "Sociedade Uniprofissional (SUP) — ISS Fixo por sócio em vez de 2% a 5% do faturamento (STJ Tema 1323)",
    short_name: "ISS Fixo Uniprofissional (STJ)",
    summary:
      "Sociedades formadas por profissionais da mesma categoria regulamentada (médicos, advogados, engenheiros, arquitetos, contadores, dentistas, psicólogos) — inclusive constituídas como Ltda. (STJ Tema 1323!) — pagam ISS fixo trimestral/anual por sócio em vez de 2%–5% do faturamento!",
    answer:
      "Em 2026: corta o ISS de uma clínica ou escritório faturando R$ 3 milhões/ano de R$ 150.000 (5%) para cerca de R$ 6.000–R$ 15.000/ano — economia superior a R$ 135.000/ano!",
    topic: "empresas-e-lucro",
    kind: "regime",
    done_by: "advogado",
    up_to: 135000,
    worked_on: "5% de ISS sobre R$ 3M (R$ 150k) vs. ISS fixo anual por sócio",
    rate: 0,
    worth: "ISS fixo por sócio (economiza 2%–5% do bruto)",
    deadline: null,
    deadline_words: "Cadastramento / recadastramento na Prefeitura",
    deadline_bucket: "qualquer-dia",
    status: "open",
    for: ["socio-empresa", "autonomo"],
    who: "Sociedades uniprofissionais (médicos, advogados, contadores, engenheiros, arquitetos, dentistas, veterinários, psicólogos, economistas) no Lucro Presumido/Real com atuação pessoal dos sócios.",
    law: "Decreto-Lei nº 406/1968, art. 9º, §§ 1º e 3º; STJ — Tema 1323",
    law_url: "https://www.planalto.gov.br/ccivil_03/decreto-lei/del0406.htm",
    source: "https://www.stj.jus.br/",
    source_label: "STJ — Tema 1323 / DL 406/1968",
    new_in_2025_law: true,
    steps: [
      {
        step: "Revisar o contrato social (todos os sócios na mesma profissão + responsabilidade técnica pessoal)",
        detail:
          "O contrato não pode ter sócio pessoa jurídica, sócio de outra profissão nem objeto social comercial/empresarial alheio à atividade intelectual.",
      },
      {
        step: "Protocolar o enquadramento SUP na prefeitura (mesmo sendo Ltda.)",
        detail:
          "Com o Tema 1323 do STJ, prefeituras (como São Paulo) não podem mais desenquadrar automaticamente clínicas e escritórios apenas pelo uso da sigla 'Ltda.', desde que os sócios atuem pessoalmente sem caráter empresarial impessoal.",
      },
      {
        step: "Renovar a declaração anual SUP (D-SUP em SP e equivalentes)",
        detail:
          "Perder o prazo anual de recadastramento na prefeitura provoca o desenquadramento automático para o ISS percentual.",
      },
    ],
    need: [
      "Contrato social uniprofissional com registro no conselho de classe (OAB, CRM, CRC, CREA, CAU, CRO, CRP)",
      "Acompanhamento do prazo anual de recadastramento municipal",
    ],
    watch_out_for: [
      "Sociedades Uniprofissionais têm incompatibilidade com o Simples Nacional (o Simples já tem tabela própria de ISS) e exigem atenção na transição da Reforma Tributária (onde contam com redução de 30% ou 60% na CBS/IBS pela LC 214/2025).",
    ],
    related: ["equiparacao-hospitalar-presumido", "reforma-reducao-60-30", "simples-anexo-iv-servicos"],
  },
  {
    slug: "simples-limite-extra-exportacao",
    name: "Simples Nacional — Limite extra de +R$ 4,8 milhões para exportação (Teto total de R$ 9,6 milhões/ano)",
    short_name: "Simples Nacional até R$ 9,6M (Exportação)",
    summary:
      "Poucos empresários sabem: o teto de R$ 4,8 milhões do Simples Nacional vale para o mercado interno — a LC 123/2006 concede um teto ADICIONAL de mais R$ 4,8 milhões exclusivo para exportação de mercadorias ou serviços (total R$ 9,6 milhões/ano)!",
    answer:
      "Em 2026: permite que empresas exportadoras de software, consultoria ou produtos faturem até R$ 9,6 milhões/ano mantendo o regime simplificado e a imunidade de PIS/COFINS/ISS/ICMS na parcela exportada.",
    topic: "agro-e-exterior",
    kind: "regime",
    done_by: "contador",
    up_to: 180000,
    worked_on: "economia de carga/conformidade ao permanecer no Simples com R$ 4,8M internos + R$ 4,8M exportados",
    rate: null,
    worth: "Dobra o teto do Simples para R$ 9,6M/ano",
    deadline: null,
    deadline_words: "Controle mensal separado no PGDAS-D",
    deadline_bucket: "mensal",
    status: "open",
    for: ["pj-simples", "socio-empresa", "exterior"],
    who: "Software houses, agências digitais, indústrias e comércios no Simples Nacional que faturam tanto no Brasil quanto para clientes no exterior.",
    law: "LC nº 123/2006, art. 3º, § 14",
    law_url: "https://www.planalto.gov.br/ccivil_03/leis/lcp/lcp123.htm",
    source: "https://www8.receita.fazenda.gov.br/SimplesNacional/",
    source_label: "Portal do Simples Nacional — Limite de Exportação",
    steps: [
      {
        step: "Segregar rigorosamente as receitas internas e externas no PGDAS-D",
        detail:
          "No PGDAS-D, o sistema mantém dois contadores separados de R$ 4,8 milhões (RBT12 mercado interno e RBT12 mercado externo) — um não consome o limite do outro.",
      },
      {
        step: "Aproveitar simultaneamente a imunidade de exportação e o Acredita Exportação",
        detail:
          "Além de dobrar o limite, a receita de exportação tem PIS, COFINS, ISS e ICMS zerados no DAS (e mercadorias ainda geram Reintegra de 3% até 31/12/2026 pela LC 216/2025!).",
      },
    ],
    need: [
      "Emissão de notas fiscais de exportação (NF-e / NFS-e) e contratos de câmbio PJ",
      "Monitoramento mensal dos dois tetos no PGDAS-D",
    ],
    watch_out_for: [
      "Nenhum dos dois compartimentos pode ultrapassar isoladamente R$ 4,8 milhões (por exemplo, R$ 5,0M no mercado interno + R$ 1,0M no exterior desenquadra do Simples).",
    ],
    related: ["exportacao-servicos-imunidade", "acredita-exportacao-reintegra-3", "simples-fator-r"],
  },
  {
    slug: "simples-locacao-bens-moveis-sv31",
    name: "Locação de bens móveis sem ISS — Súmula Vinculante 31 STF (inclusive no Simples Nacional!)",
    short_name: "Locação de bens móveis (ISS zero)",
    summary:
      "Pela Súmula Vinculante 31 do STF, é inconstitucional cobrar ISS sobre locação de bens móveis (máquinas, veículos, equipamentos, containers, áudio/vídeo, andaimes). No Simples Nacional, segrega-se o ISS fora do Anexo III — e é possível recuperar os últimos 5 anos!",
    answer:
      "Em 2026: derruba a alíquota do Simples em 2% a 5% direto sobre a receita bruta (ex.: R$ 50.000/ano economizados em uma locadora faturando R$ 1,5 milhão + restituição de 5 anos).",
    topic: "empresas-e-lucro",
    kind: "isencao",
    done_by: "contador",
    up_to: 50000,
    worked_on: "parcela de ISS (~3,35%) excluída do Anexo III sobre R$ 1.500.000/ano",
    rate: 0,
    worth: "ISS 0% no DAS + restituição de 5 anos",
    deadline: null,
    deadline_words: "Segregar mensalmente no PGDAS-D",
    deadline_bucket: "mensal",
    status: "open",
    for: ["pj-simples", "socio-empresa"],
    who: "Locadoras de veículos, máquinas pesadas, equipamentos médicos/TI, geradores, estruturas de eventos, brinquedos e bens móveis em geral (Simples, Presumido ou Real).",
    law: "STF — Súmula Vinculante nº 31; LC nº 123/2006, art. 18, § 5º-B",
    law_url: "https://portal.stf.jus.br/",
    source: "https://www8.receita.fazenda.gov.br/SimplesNacional/",
    source_label: "STF SV 31 / PGDAS-D",
    steps: [
      {
        step: "Emitir fatura/recibo de locação em vez de NFS-e tributada pelo ISS",
        detail:
          "Locação pura de bem móvel não é fato gerador de ISS; utilize contrato e fatura de locação (ou nota de locação sem incidência de ISS conforme o município).",
      },
      {
        step: "Selecionar “Locação de bens móveis” no PGDAS-D (Anexo III sem ISS)",
        detail:
          "O PGDAS-D tem opção nativa para locação de bens móveis que abate automaticamente toda a fatia de ISS da tabela do Anexo III (a alíquota inicial cai de 6% para apenas 4%!).",
      },
      {
        step: "Segregar locação de serviço em contratos mistos",
        detail:
          "Se você aluga equipamento COM operador/montagem, separe claramente o valor da locação (sem ISS) do valor da mão de obra (com ISS) no contrato e nas faturas.",
      },
    ],
    need: [
      "CNAE de locação de bens móveis no CNPJ",
      "Contratos de locação segregando eventual prestação de serviço",
    ],
    watch_out_for: [
      "Na Reforma Tributária (LC 214/2025), a locação de bens móveis passará a integrar a base de IBS/CBS no regime regular (preservando a sistemática própria do Simples Nacional).",
    ],
    related: ["simples-monofasico", "lei-salao-parceiro-13352", "regime-de-caixa-simples-presumido"],
  },
  {
    slug: "lei-salao-parceiro-13352",
    name: "Lei do Salão-Parceiro — Exclusão da cota-parte do profissional da receita bruta do salão",
    short_name: "Lei do Salão-Parceiro (sem bitributação)",
    summary:
      "Salões de beleza, barbearias e clínicas de estética que formalizam contrato de parceria com profissionais (MEI/PJ) excluem a cota-parte repassada ao profissional da base de cálculo do Simples Nacional, Lucro Presumido e ISS — evitando pagar imposto em dobro!",
    answer:
      "Em 2026: corta pela metade (50% a 70%) o imposto mensal pago pelo salão/barbearia (economia de R$ 48.000/ano em um salão faturando R$ 1 milhão bruto com 60% de repasse).",
    topic: "empresas-e-lucro",
    kind: "deducao",
    done_by: "contador",
    up_to: 48000,
    worked_on: "8% de Simples evitados sobre R$ 600.000/ano de cota-parte repassada aos parceiros",
    rate: null,
    worth: "Corta 50%–70% da base tributável do salão",
    deadline: null,
    deadline_words: "Apuração mensal no PGDAS-D / NFS-e",
    deadline_bucket: "mensal",
    status: "open",
    for: ["pj-simples", "mei", "socio-empresa"],
    who: "Salões de beleza, barbearias, esmalterias e centros de estética (Lei 13.352/2016) e profissionais-parceiros (cabeleireiros, barbeiros, manicures, maquiadores, esteticistas, depiladores).",
    law: "Lei nº 13.352/2016; LC nº 123/2006, art. 18, § 4º-A; Resolução CGSN nº 140/2018",
    law_url: "https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2016/lei/l13352.htm",
    source: "https://www8.receita.fazenda.gov.br/SimplesNacional/",
    source_label: "Lei 13.352/2016 / Resolução CGSN 140/2018",
    steps: [
      {
        step: "Assinar Contrato de Parceria homologado pelo sindicato (ou Ministério do Trabalho/2 testemunhas)",
        detail:
          "O contrato precisa especificar o percentual de retenção do salão e a cota-parte do profissional-parceiro (que atua com CNPJ MEI ou ME).",
      },
      {
        step: "Emitir nota fiscal unificada discriminando a cota-parte do profissional",
        detail:
          "Na nota ao cliente final, informe o valor total e destaque no corpo a cota-parte do profissional-parceiro com o CNPJ dele; o profissional emite nota contra o salão pela sua parte.",
      },
      {
        step: "Lançar no PGDAS-D apenas a cota-parte que pertence ao salão",
        detail:
          "A cota-parte do profissional também NÃO entra no limite de faturamento do Simples Nacional do salão!",
      },
    ],
    need: [
      "Contrato escrito de Salão-Parceiro regularizado",
      "Profissionais-parceiros inscritos no CNPJ (MEI/Simples)",
      "Sistema de caixa / PDV com split de pagamento e nota fiscal compatível",
    ],
    watch_out_for: [
      "Sem contrato formal nos moldes da Lei 13.352/2016, a Receita cobra imposto sobre 100% do valor passado na maquininha de cartão do salão — e há risco de reconhecimento de vínculo CLT.",
    ],
    related: ["mei-regime-simplificado", "simples-monofasico", "simples-locacao-bens-moveis-sv31"],
  },
  {
    slug: "acredita-exportacao-reintegra-3",
    name: "Programa Acredita Exportação — Crédito de 3% (Reintegra) para MEI, ME e EPP exportadoras (LC 216/2025)",
    short_name: "Acredita Exportação (Reintegra 3%)",
    summary:
      "A LC 216/2025 incluiu micro e pequenas empresas (inclusive optantes pelo Simples Nacional e MEI!) no Reintegra com alíquota turbinada de 3% sobre o valor das exportações de bens industriais — janela aberta até 31 de dezembro de 2026!",
    answer:
      "Em 2026: devolve R$ 30.000 em créditos tributários federais (compensáveis ou ressarcíveis em dinheiro!) a cada R$ 1 milhão exportado — embarques válidos até 31 de dezembro de 2026.",
    topic: "agro-e-exterior",
    kind: "credito",
    done_by: "contador",
    up_to: 144000,
    worked_on: "3% de Reintegra sobre o teto extra de R$ 4,8 milhões de exportação no Simples",
    rate: 0.03,
    worth: "3% de volta em crédito/dinheiro (até 31/12/2026)",
    deadline: "2026-12-31",
    deadline_words: "Embarques até 31 de dezembro de 2026",
    deadline_bucket: "31-dez",
    status: "open",
    for: ["pj-simples", "mei", "socio-empresa", "exterior"],
    who: "Microempreendedores Individuais (MEI), Microempresas (ME) e Empresas de Pequeno Porte (EPP) — inclusive no Simples Nacional — que exportam bens manufaturados.",
    law: "LC nº 216/2025 (Programa Acredita Exportação); Lei nº 13.043/2014",
    law_url: "https://www.planalto.gov.br/ccivil_03/leis/lcp/Lcp216.htm",
    source: "https://www.gov.br/mdic/pt-br",
    source_label: "MDIC / LC 216/2025 — Acredita Exportação",
    new_in_2025_law: true,
    in_2027: {
      line: "A alíquota especial de 3% do Acredita Exportação cobre saídas ocorridas entre 1º/08/2025 e 31/12/2026; com a entrada plena da CBS em 2027, o Reintegra é substituído pela não cumulatividade plena do IVA Dual.",
      amount: "Janela de 3% encerra em 31/12/2026",
      cite: "LC nº 216/2025",
      source: "https://www.planalto.gov.br/ccivil_03/leis/lcp/Lcp216.htm",
    },
    steps: [
      {
        step: "Checar se os bens exportados atendem às regras do Reintegra (custo de insumos importados)",
        detail:
          "Inclui exportação direta ou via comercial exportadora / trading (inclusive remessas postais/courier exportadas formalmente via DU-E).",
      },
      {
        step: "Apurar os 3% sobre a receita de exportação averbada até 31/12/2026",
        detail:
          "Para exportações realizadas entre agosto/2025 e dezembro/2026, o crédito é de 3% — 30× maior que a alíquota antiga de 0,1%!",
      },
      {
        step: "Solicitar compensação com tributos federais ou ressarcimento em conta via PER/DCOMP Web",
        detail:
          "Se a empresa é do Simples Nacional e não tem débitos federais fora do DAS para compensar, pede o ressarcimento em espécie.",
      },
    ],
    need: [
      "Declaração Única de Exportação (DU-E) averbada no Portal Único Siscomex",
      "Regularidade fiscal (CND) para ressarcimento via PER/DCOMP Web",
    ],
    watch_out_for: [
      "O benefício é para exportação de BENS (produtos industrializados elegíveis) — não se aplica à exportação de serviços (que já possui imunidade de PIS/COFINS/ISS).",
    ],
    related: ["simples-limite-extra-exportacao", "drawback-ex-tarifario", "exportacao-servicos-imunidade"],
  },
  {
    slug: "regime-de-caixa-simples-presumido",
    name: "Opção pelo Regime de Caixa no Simples Nacional e Lucro Presumido (tributar só o que entrou na conta)",
    short_name: "Regime de Caixa (Simples / Presumido)",
    summary:
      "Em vez de pagar impostos no mês em que emite a nota fiscal (regime de competência) — bancando tributo de clientes parcelados ou inadimplentes — empresas do Simples Nacional e do Lucro Presumido podem optar pelo Regime de Caixa e pagar só sobre o dinheiro efetivamente recebido.",
    answer:
      "Em 2026: preserva até R$ 40.000+/ano de capital de giro e elimina imposto sobre vendas não pagas (inadimplência), com opção anual irretratável em janeiro.",
    topic: "empresas-e-lucro",
    kind: "diferimento",
    done_by: "contador",
    up_to: 40000,
    worked_on: "capital de giro preservado e tributo evitado sobre recebíveis parcelados/inadimplência",
    rate: null,
    worth: "Zero imposto sobre inadimplência e vendas a prazo",
    deadline: "2027-01-31",
    deadline_words: "Opção anual irretratável em janeiro (ou na abertura)",
    deadline_bucket: "31-jan",
    status: "open",
    for: ["pj-simples", "socio-empresa"],
    who: "Empresas no Simples Nacional ou Lucro Presumido que vendem parcelado (cartão, boleto 30/60/90 dias, obras/contratos longos) ou sofrem com inadimplência.",
    law: "LC nº 123/2006, art. 18, § 3º; IN RFB nº 1.700/2017, art. 223",
    law_url: "https://www.planalto.gov.br/ccivil_03/leis/lcp/lcp123.htm",
    source: "https://www8.receita.fazenda.gov.br/SimplesNacional/",
    source_label: "Simples Nacional / IN RFB 1.700/2017",
    steps: [
      {
        step: "Fazer a opção no PGDAS-D (Simples) ou na 1ª DCTF/apuração do ano (Presumido)",
        detail:
          "No Simples Nacional, a escolha do Regime de Caixa para o ano seguinte ocorre na janela de novembro/dezembro (ou na primeira apuração de janeiro/abertura) e vale para o ano inteiro.",
      },
      {
        step: "Manter o Registro de Valores a Receber conciliado com extratos bancários",
        detail:
          "A Receita exige controle mensal vinculando cada nota fiscal emitida às datas de efetivo recebimento no banco/adquirente.",
      },
    ],
    need: [
      "Conciliação bancária e financeira mensal (contas a receber)",
      "Opção formalizada pelo contador no início do ano-calendário",
    ],
    watch_out_for: [
      "No Simples Nacional, se você mudar de volta para Competência ou sair do Simples no ano seguinte, as parcelas pendentes a receber são tributadas na virada.",
      "Não confundir com antecipação de recebíveis: se você antecipar o cartão no banco, o recebimento considera-se ocorrido na data da antecipação.",
    ],
    related: ["simples-fator-r", "presumido-16-porcento-120k", "lucro-presumido-contabilidade-lucros"],
  },
  {
    slug: "presumido-16-porcento-120k",
    name: "Lucro Presumido com base reduzida de 16% para serviços até R$ 120.000/ano (Lei 9.250/95, art. 40)",
    short_name: "Lucro Presumido 16% (até R$ 120k)",
    summary:
      "Pequenas prestadoras de serviços em geral (não regulamentados) no Lucro Presumido com receita bruta anual até R$ 120.000 cortam a base de cálculo presumida do IRPJ pela metade — de 32% para apenas 16% (reduzindo o IRPJ de 4,8% para 2,4% sobre o faturamento)!",
    answer:
      "Em 2026: economiza R$ 2.880/ano no IRPJ de pequenas PJs de serviço até R$ 120k/ano que não podem ou não querem estar no Simples Nacional (ex.: sócio com outra empresa).",
    topic: "empresas-e-lucro",
    kind: "aliquota-reduzida",
    done_by: "contador",
    up_to: 2880,
    worked_on: "IRPJ cai de 4,8% para 2,4% sobre R$ 120.000/ano",
    rate: 0.024,
    worth: "IRPJ cai pela metade (4,8% → 2,4%)",
    deadline: null,
    deadline_words: "Apuração trimestral (Lucro Presumido)",
    deadline_bucket: "qualquer-dia",
    status: "open",
    for: ["socio-empresa"],
    who: "Empresas no Lucro Presumido que prestam serviços não caracterizados como profissão legalmente regulamentada (ex.: agências pequenas, gestão, produção de conteúdo, tecnologia sem conselho) com faturamento até R$ 120 mil/ano — além de transporte de passageiros (16% sem limite de receita) e transporte de cargas (8%).",
    law: "Lei nº 9.250/1995, art. 40; IN RFB nº 1.700/2017, art. 33, § 7º",
    law_url: "https://www.planalto.gov.br/ccivil_03/leis/l9250.htm",
    source: "https://normas.receita.fazenda.gov.br/",
    source_label: "Lei 9.250/1995, art. 40 / IN RFB 1.700",
    steps: [
      {
        step: "Confirmar que a atividade NÃO é profissão regulamentada",
        detail:
          "Serviços de profissões regulamentadas (medicina, advocacia, engenharia, contabilidade, arquitetura) ficam excluídos do art. 40 — continuam em 32% (salvo equiparação hospitalar).",
      },
      {
        step: "Aplicar 16% no IRPJ trimestral (a CSLL continua em 32%)",
        detail:
          "O benefício reduz especificamente o IRPJ (15% × 16% = 2,4% do bruto).",
      },
    ],
    need: ["Apuração no Lucro Presumido e controle da receita anual acumulada"],
    watch_out_for: [
      "Se a receita acumulada no ano passar de R$ 120.000, a empresa precisa recolher a diferença retroativa dos trimestres anteriores do mesmo ano (sem juros/multa se paga até o último dia útil do mês subsequente ao excesso).",
    ],
    related: ["equiparacao-hospitalar-presumido", "regime-de-caixa-simples-presumido", "simples-fator-r"],
  },
  {
    slug: "inss-patronal-salario-maternidade-auxilio",
    name: "Exclusão do salário-maternidade e dos 15 dias de afastamento do INSS Patronal (STF Tema 72 e STJ Tema 738)",
    short_name: "INSS Patronal zero (Maternidade / 15 dias)",
    summary:
      "O STF (Tema 72) e o STJ (Tema 738) decidiram definitivamente que NÃO incide INSS patronal (20%), RAT nem Sistema S (~5,8%) sobre o salário-maternidade nem sobre os 15 primeiros dias de afastamento por doença/acidente — com recuperação dos últimos 5 anos!",
    answer:
      "Em 2026: economiza ~28% de encargos patronais sobre todas as licenças-maternidade e atestados iniciais da folha (economia típica de R$ 20.000 a R$ 150.000+/ano em médias empresas + restituição de 60 meses).",
    topic: "empresas-e-lucro",
    kind: "isencao",
    done_by: "contador",
    up_to: 60000,
    worked_on: "~28% de encargos patronais poupados sobre R$ 215.000/ano de folha afastada",
    rate: 0,
    worth: "~28% de folha zerados + 5 anos retroativos",
    deadline: null,
    deadline_words: "Parametrizar no eSocial / recuperar últimos 5 anos",
    deadline_bucket: "mensal",
    status: "open",
    for: ["socio-empresa"],
    who: "Todas as empresas que pagam INSS patronal sobre a folha (Lucro Presumido, Lucro Real e Anexo IV do Simples Nacional).",
    law: "STF — RE 576.967 (Tema 72); STJ — REsp 1.230.957 (Tema 738); Parecer SEI PGFN nº 18.361/2020",
    law_url: "https://portal.stf.jus.br/",
    source: "https://www.gov.br/receitafederal/pt-br",
    source_label: "STF Tema 72 / STJ Tema 738 / eSocial",
    steps: [
      {
        step: "Conferir a parametrização das rubricas no software de folha / eSocial",
        detail:
          "A própria Receita Federal já adaptou o eSocial após o Parecer da PGFN para afastar INSS patronal, RAT e Terceiros sobre o salário-maternidade (Tema 72), os 15 primeiros dias de auxílio-doença (Tema 738) e o aviso prévio indenizado.",
      },
      {
        step: "Auditar os últimos 60 meses de folha e compensar via PER/DCOMP Web",
        detail:
          "Empresas que ainda tinham rubricas antigas configuradas erroneamente podem retificar a DCTFWeb e compensar os créditos dos últimos 5 anos corrigidos pela Selic!",
      },
    ],
    need: [
      "Arquivos de folha de pagamento / eSocial dos últimos 5 anos",
      "Revisão das incidências tributárias das rubricas pelo contador",
    ],
    watch_out_for: [
      "Não confundir com o 1/3 constitucional de férias gozadas: no Tema 985, o STF decidiu que INCIDE INSS patronal sobre o terço de férias.",
    ],
    related: ["empresa-cidada-irpj", "compensacao-cruzada-inss-perdcomp", "pat-empresas-lucro-real"],
  },
  {
    slug: "selic-indebito-tema-962-stf",
    name: "Exclusão da taxa Selic em restituições tributárias do IRPJ e da CSLL (STF Tema 962)",
    short_name: "Selic de restituição sem IRPJ/CSLL",
    summary:
      "O STF definiu com repercussão geral (Tema 962) que é inconstitucional cobrar IRPJ e CSLL (34%) sobre a taxa Selic recebida por empresas na restituição ou compensação de tributos pagos a maior (repetição de indébito) ou levantamento de depósitos judiciais.",
    answer:
      "Em 2026: economiza 34% sobre toda a correção pela Selic de créditos tributários recuperados (ex.: R$ 170.000 poupados sobre R$ 500 mil de juros Selic em uma restituição).",
    topic: "empresas-e-lucro",
    kind: "isencao",
    done_by: "contador",
    up_to: 170000,
    worked_on: "34% (IRPJ+CSLL) zerados sobre R$ 500.000 de taxa Selic recebida em créditos fiscais",
    rate: 0,
    worth: "34% zerados sobre juros Selic recuperados",
    deadline: null,
    deadline_words: "Excluir na ECF/LALUR no trimestre do crédito",
    deadline_bucket: "qualquer-dia",
    status: "open",
    for: ["socio-empresa"],
    who: "Empresas no Lucro Real ou Lucro Presumido que recuperam créditos tributários (via PER/DCOMP Web ou ação judicial, ex.: Tema 69 ICMS no PIS/COFINS) acrescidos de taxa Selic.",
    law: "STF — RE 1.063.187 (Tema 962 de Repercussão Geral)",
    law_url: "https://portal.stf.jus.br/",
    source: "https://portal.stf.jus.br/",
    source_label: "STF — Tema 962",
    steps: [
      {
        step: "Segregar o principal da taxa Selic na contabilidade ao reconhecer o crédito fiscal",
        detail:
          "Ao habilitar um crédito via PER/DCOMP Web ou trânsito em julgado, contabilize a atualização Selic em conta específica de receita financeira não tributável.",
      },
      {
        step: "Excluir a Selic na apuração do IRPJ e da CSLL (LALUR/LACS ou receita financeira no Presumido)",
        detail:
          "Também é possível recuperar IRPJ/CSLL pagos indevidamente sobre a Selic nos últimos 5 anos.",
      },
    ],
    need: [
      "Memória de cálculo dos créditos habilitados separando principal e Selic",
      "Escrituração na ECF (LALUR/LACS)",
    ],
    watch_out_for: [
      "Atenção ao PIS/COFINS sobre a Selic: o Tema 962 do STF tratou especificamente de IRPJ e CSLL — a incidência de PIS/COFINS (4,65% sobre receitas financeiras no Lucro Real) ainda é objeto de discussão judicial específica (Tema 1237 STJ foi desfavorável ao contribuinte quanto a PIS/COFINS).",
    ],
    related: ["exclusao-icms-pis-cofins", "pis-cofins-insumos-lucro-real", "juros-mora-irpf-tema-808"],
  },
  {
    slug: "compensacao-cruzada-inss-perdcomp",
    name: "Compensação Cruzada via PER/DCOMP Web — Quitar INSS Patronal com créditos de PIS, COFINS e IRPJ",
    short_name: "Compensação Cruzada (INSS via PER/DCOMP)",
    summary:
      "Empresas que utilizam eSocial e DCTFWeb podem usar saldos credores de PIS/COFINS, saldo negativo de IRPJ/CSLL ou créditos de Reintegra/Lei do Bem/MOVER para quitar diretamente a guia mensal de INSS patronal, transformando crédito parado em caixa imediato!",
    answer:
      "Em 2026: desbloqueia 100% do fluxo de caixa de créditos federais acumulados (especialmente em exportadoras, agroindústrias e indústrias com saldo credor de PIS/COFINS).",
    topic: "empresas-e-lucro",
    kind: "credito",
    done_by: "contador",
    up_to: 150000,
    worked_on: "monetização imediata de R$ 150.000/ano de créditos federais contra folha INSS",
    rate: null,
    worth: "Transforma crédito fiscal parado em caixa",
    deadline: null,
    deadline_words: "Mensal até o vencimento da DCTFWeb (dia 20)",
    deadline_bucket: "mensal",
    status: "open",
    for: ["socio-empresa"],
    who: "Empresas no Lucro Real ou Lucro Presumido com créditos federais acumulados (saldo negativo IRPJ/CSLL, PIS/COFINS de exportação/alíquota zero, Reintegra, créditos judiciais transitados em julgado).",
    law: "Lei nº 13.670/2018; IN RFB nº 2.055/2021, arts. 64 a 76",
    law_url: "https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/L13670.htm",
    source: "https://www.gov.br/receitafederal/pt-br/servicos/restituicao-e-compensacao",
    source_label: "Receita Federal — PER/DCOMP Web",
    steps: [
      {
        step: "Confirmar que crédito e débito são posteriores à entrada da empresa no eSocial",
        detail:
          "A compensação cruzada exige respeito ao marco temporal do eSocial/DCTFWeb (não mistura períodos pré-eSocial com pós-eSocial).",
      },
      {
        step: "Transmitir a DCOMP no portal e-CAC antes do vencimento do DARF da DCTFWeb",
        detail:
          "Após encerrar a folha na DCTFWeb, importe os débitos previdenciários direto no PER/DCOMP Web e abata com o crédito federal.",
      },
    ],
    need: [
      "eSocial, EFD-Reinf e DCTFWeb regularmente transmitidos",
      "Crédito líquido e certo escriturado (ECF / EFD-Contribuições ou habilitação judicial)",
    ],
    watch_out_for: [
      "Respeite o limite mensal de compensação de créditos judiciais acima de R$ 10 milhões introduzido pela Lei 14.873/2024.",
      "Nunca compense créditos duvidosos: DCOMP não homologada sofre multa isolada de 50% (embora o STF tenha derrubado a multa isolada no Tema 736, há juros/multa de mora sobre o débito não quitado).",
    ],
    related: ["pis-cofins-insumos-lucro-real", "inss-patronal-salario-maternidade-auxilio", "selic-indebito-tema-962-stf"],
  },
  {
    slug: "subvencao-investimento-credito-25",
    name: "Crédito fiscal de 25% sobre subvenções estaduais de ICMS para investimento (Lei 14.789/2023)",
    short_name: "Subvenção ICMS (Crédito 25%)",
    summary:
      "Empresas no Lucro Real que recebem incentivos estaduais de ICMS destinados à implantação ou expansão de empreendimento econômico podem se habilitar na Receita Federal e apurar um crédito fiscal de 25% sobre a receita de subvenção (compensável ou ressarcível em dinheiro!).",
    answer:
      "Em 2026: gera R$ 250.000 de crédito fiscal federal (isento de IRPJ/CSLL/PIS/COFINS!) a cada R$ 1 milhão de subvenção estadual vinculada à expansão do projeto.",
    topic: "empresas-e-lucro",
    kind: "credito",
    done_by: "contador",
    up_to: 250000,
    worked_on: "25% de crédito fiscal sobre R$ 1.000.000 de subvenção de ICMS habilitada",
    rate: 0.25,
    worth: "Crédito fiscal de 25% (ressarcível em dinheiro)",
    deadline: null,
    deadline_words: "Habilitação prévia na RFB + apuração na ECF",
    deadline_bucket: "qualquer-dia",
    status: "open",
    for: ["socio-empresa"],
    who: "Indústrias, centros de distribuição e empresas no Lucro Real beneficiárias de incentivos estaduais de ICMS (crédito presumido, redução de base ou isenção condicionada) voltados à implantação ou expansão.",
    law: "Lei nº 14.789/2023, arts. 1º a 12; IN RFB nº 2.170/2023",
    law_url: "https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2023/lei/L14789.htm",
    source: "https://www.gov.br/receitafederal/pt-br",
    source_label: "Receita Federal — Habilitação Subvenção",
    steps: [
      {
        step: "Requerer a habilitação prévia no portal e-CAC (IN RFB 2.170/2023)",
        detail:
          "Apresente o ato concessivo estadual do incentivo de ICMS demonstrando o nexo com a implantação ou expansão econômica e a contrapartida de investimentos.",
      },
      {
        step: "Apurar o crédito de 25% limitado às despesas de depreciação/amortização/locação do projeto",
        detail:
          "O crédito fiscal de 25% em si NÃO é tributado por IRPJ, CSLL, PIS ou COFINS e pode ser compensado via PER/DCOMP Web ou ressarcido em dinheiro (em até 24 meses se não compensado).",
      },
    ],
    need: [
      "Regime de Lucro Real e regularidade fiscal (CND)",
      "Ato concessivo estadual publicado + habilitação deferida pela RFB",
    ],
    watch_out_for: [
      "Não se aplica ao Lucro Presumido nem ao Simples Nacional. Além disso, incentivos puramente de custeio (sem projeto de implantação/expansão) não geram o crédito de 25% (embora créditos presumidos de ICMS sigam em disputa judicial com base no pacto federativo — EREsp 1.517.492 STJ).",
    ],
    related: ["sudene-sudam-75-irpj", "depreciacao-acelerada-maquinas", "compensacao-cruzada-inss-perdcomp"],
  },
  {
    slug: "investidor-anjo-inova-simples",
    name: "Investidor-Anjo (LC 155/2016) e Inova Simples — Aporte sem sair do Simples + blindagem patrimonial",
    short_name: "Investidor-Anjo e Inova Simples",
    summary:
      "Startups podem receber aportes via Contrato de Participação (Investidor-Anjo) sem que o valor entre no capital social, sem somar no teto do Simples Nacional e sem expor o investidor a dívidas trabalhistas/fiscais — e o Inova Simples agiliza CNPJ e registro de marca/patente no INPI.",
    answer:
      "Em 2026: preserva a startup no Simples Nacional (evitando saltar de ~6% para ~14%–16% no Presumido após captar capital-semente) e tributa o retorno do anjo na tabela regressiva de 22,5% até 15%.",
    topic: "autonomos-e-mei",
    kind: "estrutura",
    done_by: "advogado",
    up_to: 45000,
    worked_on: "economia anual por manter startup no Simples + tabela regressiva de 15% no resgate",
    rate: 0.15,
    worth: "Aporte fora do capital/Simples + 15% após 2 anos",
    deadline: null,
    deadline_words: "Na captação de investimento / abertura da startup",
    deadline_bucket: "qualquer-dia",
    status: "open",
    for: ["socio-empresa", "pj-simples", "investidor"],
    who: "Founders de startups early-stage no Simples Nacional e investidores-anjo (PF, PJ ou fundos) que investem via Contrato de Participação.",
    law: "LC nº 155/2016 (arts. 61-A a 61-D da LC 123/2006); LC nº 167/2019 (Inova Simples)",
    law_url: "https://www.planalto.gov.br/ccivil_03/leis/lcp/lcp155.htm",
    source: "https://www.gov.br/empresas-e-negocios/pt-br/redesim/inova-simples",
    source_label: "Redesim / Gov.br — Inova Simples",
    steps: [
      {
        step: "Usar Contrato de Participação da LC 155/2016 (em vez de colocar investidor PJ no contrato social)",
        detail:
          "Colocar um investidor pessoa jurídica (ou fundo) diretamente no quadro societário exclui imediatamente a startup do Simples Nacional! Pelo Contrato de Participação, a startup continua no Simples mesmo recebendo aporte de outra PJ ou fundo.",
      },
      {
        step: "Respeitar a tabela regressiva do IR no resgate (22,5% até 180 dias → 15% acima de 720 dias)",
        detail:
          "Pela IN RFB 1.719/2017, os rendimentos e o resgate do investidor-anjo seguem a tabela regressiva da renda fixa (chegando a 15% após 2 anos) — ou conversão futura em equity.",
      },
      {
        step: "Usar o Inova Simples na fase pré-operacional",
        detail:
          "Abre CNPJ automático pela Redesim com rito sumário e integração direta com o INPI para exame prioritário de marca/patente (podendo faturar na fase de validação até o teto do MEI).",
      },
    ],
    need: [
      "Contrato de Participação redigido nos termos dos arts. 61-A a 61-D da LC 123/2006",
      "Prazo máximo de vigência de até 7 anos (resgate a partir de 2 anos)",
    ],
    watch_out_for: [
      "O investidor-anjo não pode exercer cargo de administração nem ter direito a voto gerencial — sob pena de perder a blindagem patrimonial prevista na LC 155/2016.",
    ],
    related: ["stock-options-tema-1226-stj", "simples-fator-r", "lei-do-bem-pd"],
  },
  {
    slug: "doacao-oscip-ensino-lucro-real",
    name: "Doações dedutíveis no Lucro Real — Até 2% do lucro operacional para OSCIPs e 1,5% para Ensino e Pesquisa",
    short_name: "Doação OSCIP (2%) e Ensino (1,5%) — PJ",
    summary:
      "Empresas no Lucro Real podem abater como despesa operacional (economia direta de 34% de IRPJ+CSLL!) doações de até 2% do lucro operacional para OSCIPs/entidades civis sem fins lucrativos e até 1,5% para instituições de ensino e pesquisa — cumulável com Rouanet, FIA e Esporte!",
    answer:
      "Em 2026: o governo financia 34% da doação social/educacional da empresa (ex.: R$ 119.000 de IRPJ+CSLL abatidos em uma empresa com R$ 10 milhões de lucro operacional doando 3,5%).",
    topic: "doacoes-e-incentivos",
    kind: "deducao",
    done_by: "contador",
    up_to: 119000,
    worked_on: "34% (IRPJ+CSLL) sobre 3,5% (2% OSCIP + 1,5% ensino) de R$ 10M de lucro operacional",
    rate: 0.34,
    worth: "34% pagos pelo Fisco (além das leis de incentivo)",
    deadline: "2026-12-31",
    deadline_words: "Efetuar depósito até 31 de dezembro",
    deadline_bucket: "31-dez",
    status: "open",
    for: ["socio-empresa", "doador"],
    who: "Empresas tributadas pelo Lucro Real com lucro operacional positivo (bancos, varejo, indústrias, tech) com programas de ESG ou filantropia corporativa.",
    law: "Lei nº 9.249/1995, art. 13, § 2º, II e III",
    law_url: "https://www.planalto.gov.br/ccivil_03/leis/l9249.htm",
    source: "https://www.gov.br/receitafederal/pt-br",
    source_label: "Lei 9.249/1995, art. 13, § 2º",
    steps: [
      {
        step: "Validar a qualificação da entidade (OSCIP / entidade civil art. 13 ou instituição de ensino federal)",
        detail:
          "Solicite da entidade beneficiária a declaração formal prevista na IN RFB 1.700/2017 comprometendo-se a aplicar integralmente os recursos nos objetivos sociais sem distribuir lucros.",
      },
      {
        step: "Fazer transferência bancária identificada até 31/12 (ou fim do trimestre no Real Trimestral)",
        detail:
          "A dedução entra direto na base do IRPJ e da CSLL (34%) — e é independente das destinações diretas do imposto (Rouanet 4%, FIA 1%, Idoso 1%, Esporte 2%, PRONON 1%, PRONAS 1%).",
      },
    ],
    need: [
      "Regime de Lucro Real",
      "Declaração formal da entidade beneficiária + recibo e comprovante bancário",
    ],
    watch_out_for: [
      "Exclusivo do Lucro Real — doações feitas por empresas do Simples Nacional ou Lucro Presumido não geram dedução tributária.",
    ],
    related: ["doacao-fia-idoso", "doacao-esporte-rouanet", "pat-empresas-lucro-real"],
  },
  {
    slug: "transacao-tributaria-pgfn-70",
    name: "Transação Tributária PGFN — Descontos de até 70% em multas, juros e encargos + uso de prejuízo fiscal",
    short_name: "Transação PGFN (até 70% desconto)",
    summary:
      "Pessoas físicas, MEIs, MPEs e empresas com débitos inscritos em Dívida Ativa da União podem negociar descontos oficiais de até 65%–70% sobre multas, juros e encargos legais (parcelamento em até 145 meses!) e ainda usar prejuízo fiscal ou precatórios conforme os editais da PGFN.",
    answer:
      "Em 2026: reduz em até 70% o custo de dívidas federais inscritas (ex.: R$ 140.000 abatidos sobre R$ 200 mil de juros/multas em um passivo de R$ 400 mil), regularizando a CND na hora.",
    topic: "empresas-e-lucro",
    kind: "credito",
    done_by: "advogado",
    up_to: 140000,
    worked_on: "até 70% de desconto sobre juros, multas e encargos em Dívida Ativa da União",
    rate: null,
    worth: "Até 70% de desconto + até 145 parcelas",
    deadline: null,
    deadline_words: "Conforme editais abertos no portal Regularize",
    deadline_bucket: "qualquer-dia",
    status: "open",
    for: ["socio-empresa", "pj-simples", "mei", "autonomo"],
    who: "Contribuintes (PF ou PJ) com débitos inscritos na Dívida Ativa da União (ou contencioso administrativo no Programa Litígio Zero / Receita Federal) cuja capacidade de pagamento (CAPAG) seja classificada como C ou D, ou elegíveis a editais de pequeno valor.",
    law: "Lei nº 13.988/2020 (alterada pela Lei nº 14.375/2022)",
    law_url: "https://www.planalto.gov.br/ccivil_03/_ato2019-2022/2020/lei/l13988.htm",
    source: "https://www.regularize.pgfn.gov.br/",
    source_label: "PGFN — Portal Regularize",
    steps: [
      {
        step: "Consultar sua nota de Capacidade de Pagamento (CAPAG) no portal Regularize",
        detail:
          "A PGFN classifica o contribuinte de A a D; notas C e D (e débitos irrecuperáveis ou de pequeno valor até 60 salários mínimos) desbloqueiam automaticamente descontos de até 65% (empresas gerais) ou 70% (PF, MEI, ME, EPP, Santas Casas e cooperativas).",
      },
      {
        step: "Pedir revisão da CAPAG se o balanço real for pior que o estimado pelo sistema",
        detail:
          "Muitas empresas aparecem como CAPAG A ou B por dados defasados — um pedido administrativo de revisão da CAPAG com balanço atualizado frequentemente destrava descontos de 50% a 70%!",
      },
      {
        step: "Avaliar uso de Prejuízo Fiscal (até 70% do saldo após descontos) e Precatórios Federais",
        detail:
          "Na transação individual ou editais específicos, a Lei 14.375/2022 autorizou abater o saldo remanescente com créditos de prejuízo fiscal e base negativa de CSLL.",
      },
    ],
    need: [
      "Acesso ao portal Regularize (PGFN)",
      "Balanço patrimonial atualizado (se for pedir revisão de CAPAG)",
    ],
    watch_out_for: [
      "Débitos previdenciários (INSS) têm limite constitucional máximo de 60 parcelas (mesmo quando outros tributos chegam a 120 ou 145 meses).",
      "Atrasar 3 parcelas consecutivas (ou 6 alternadas) rescinde a transação e faz perder todos os descontos obtidos.",
    ],
    related: ["compensacao-cruzada-inss-perdcomp", "inss-patronal-salario-maternidade-auxilio"],
  },
  {
    slug: "reidi-infraestrutura-solar",
    name: "REIDI — Alíquota zero de PIS/COFINS (e CBS/IBS) em obras de infraestrutura, usinas solares e baterias",
    short_name: "REIDI (Infraestrutura e Solar)",
    summary:
      "Projetos aprovados de energia (usinas solares fotovoltaicas, eólicas, transmissão, armazenamento em baterias e hidrogênio verde), saneamento, transportes e portos têm suspensão convertida em ALÍQUOTA ZERO de PIS/COFINS (9,25%) na compra/importação de máquinas, materiais e obras.",
    answer:
      "Em 2026: corta 9,25% do CAPEX de implantação do projeto (ex.: R$ 925.000 economizados em uma usina solar ou obra de infraestrutura de R$ 10 milhões) — preservado na Reforma Tributária!",
    topic: "empresas-e-lucro",
    kind: "isencao",
    done_by: "advogado",
    up_to: 925000,
    worked_on: "9,25% de PIS/COFINS zerados sobre R$ 10.000.000 de CAPEX habilitado",
    rate: 0,
    worth: "9,25% do CAPEX zerados (PIS/COFINS/CBS/IBS)",
    deadline: null,
    deadline_words: "Aprovação ministerial antes das compras (prazo 5 anos)",
    deadline_bucket: "qualquer-dia",
    status: "open",
    for: ["socio-empresa"],
    who: "Empresas e SPEs (mesmo minigeração distribuída solar / fazendas solares enquadradas na Lei 14.300/2022!) que implantam projetos de infraestrutura aprovados pelo ministério setorial (MME, MT, MCID, etc.).",
    law: "Lei nº 11.488/2007; Lei nº 14.300/2022 (Solar GD); LC nº 214/2025",
    law_url: "https://www.planalto.gov.br/ccivil_03/_ato2007-2010/2007/lei/l11488.htm",
    source: "https://www.gov.br/mme/pt-br",
    source_label: "MME / RFB — REIDI",
    steps: [
      {
        step: "Protocolar o projeto no ministério competente (ex.: ANEEL/MME para energia solar)",
        detail:
          "Após a portaria de enquadramento publicada no DOU, a empresa solicita a habilitação (e coabilitação de empreiteiras EPC!) junto à Receita Federal.",
      },
      {
        step: "Comprar equipamentos e serviços com suspensão de PIS/COFINS na nota fiscal",
        detail:
          "Válido por 5 anos a partir da habilitação; quando os bens são incorporados ao ativo imobilizado da obra, a suspensão vira alíquota zero definitiva (e a LC 214/2025 garantiu a continuidade do REIDI para CBS e IBS!).",
      },
    ],
    need: [
      "Portaria de aprovação do projeto no Ministério setorial",
      "Ato Declaratório Executivo de habilitação na Receita Federal",
      "CND federal (não pode estar no Simples Nacional)",
    ],
    watch_out_for: [
      "Equipamentos comprados ANTES da publicação da habilitação na Receita Federal não aproveitam a suspensão do REIDI — comece o enquadramento antes de fechar os pedidos de compra.",
    ],
    related: ["drawback-ex-tarifario", "sudene-sudam-75-irpj", "depreciacao-acelerada-maquinas"],
  },
  {
    slug: "drawback-ex-tarifario",
    name: "Drawback (0% em insumos de exportação) e Ex-Tarifário (0% de Imposto de Importação em máquinas)",
    short_name: "Drawback e Ex-Tarifário (0% II)",
    summary:
      "O Drawback suspende ou isenta II, IPI, PIS/COFINS-Importação, AFRMM e ICMS sobre insumos usados na fabricação de produtos exportados; já o Ex-Tarifário zera o Imposto de Importação (de até 16%) de máquinas, robôs e servidores de TI sem similar nacional!",
    answer:
      "Em 2026: corta em até 35%–45% o custo de importação de insumos exportados (Drawback) ou economiza até R$ 160.000 em II na importação de R$ 1 milhão em maquinário/hardware (Ex-Tarifário).",
    topic: "agro-e-exterior",
    kind: "isencao",
    done_by: "contador",
    up_to: 160000,
    worked_on: "16% de Imposto de Importação zerado sobre R$ 1.000.000 em máquinas/insumos",
    rate: 0,
    worth: "0% de II, IPI, PIS/COFINS e AFRMM",
    deadline: null,
    deadline_words: "Solicitar no Siscomex / MDIC antes do embarque",
    deadline_bucket: "qualquer-dia",
    status: "open",
    for: ["socio-empresa", "exterior"],
    who: "Indústrias importadoras de máquinas/equipamentos de alta tecnologia (Ex-Tarifário) e empresas exportadoras (incluindo Drawback Serviços da Lei 14.440/2022!).",
    law: "Decreto-Lei nº 37/1966; Lei nº 14.440/2022 (Drawback Serviços); Resolução Gecex/MDIC",
    law_url: "https://www.planalto.gov.br/ccivil_03/_ato2019-2022/2022/lei/L14440.htm",
    source: "https://www.gov.br/mdic/pt-br/assuntos/comercio-exterior",
    source_label: "MDIC / Siscomex — Drawback e Ex-Tarifário",
    steps: [
      {
        step: "Ex-Tarifário: consultar a lista vigente do MDIC ou protocolar novo pleito",
        detail:
          "Antes de importar qualquer máquina industrial, equipamento médico ou servidor/GPU sem produção nacional equivalente, verifique se já existe Ex-Tarifário vigente para aquele NCM (ou solicite gratuitamente pelo portal Gov.br — sai em ~60–90 dias).",
      },
      {
        step: "Drawback Integrado (Suspensão ou Isenção): registrar o Ato Concessório no Siscomex",
        detail:
          "Abrange tanto insumos importados quanto comprados no mercado interno — e desde a Lei 14.440/2022 inclui serviços diretamente vinculados à exportação (frete, armazenagem, seguro)!",
      },
    ],
    need: [
      "Habilitação no Radar Siscomex",
      "Especificação técnica do equipamento (Ex-Tarifário) ou compromisso de exportação em até 1–2 anos (Drawback)",
    ],
    watch_out_for: [
      "No Drawback Suspensão, não cumprir o compromisso de exportação no prazo exige recolher todos os tributos suspensos com juros e multa.",
    ],
    related: ["acredita-exportacao-reintegra-3", "reidi-infraestrutura-solar", "depreciacao-acelerada-maquinas"],
  },
  {
    slug: "mover-lei-informatica-padis",
    name: "Programa MOVER (Lei 14.902/2024), Lei de Informática e PADIS — Créditos financeiros de P&D industrial",
    short_name: "MOVER, Lei de Informática e PADIS",
    summary:
      "Indústrias de mobilidade/autopeças (MOVER), tecnologia/hardware (Lei de Informática) e semicondutores/painéis solares (PADIS) convertem investimentos em P&D em créditos financeiros multiplicados (compensáveis com qualquer tributo federal!) além de IPI reduzido/zero.",
    answer:
      "Em 2026: gera de R$ 200.000 a milhões/ano em créditos financeiros diretos para indústrias de tecnologia, semicondutores, painéis fotovoltaicos e cadeia automotiva habilitadas no MDIC/MCTI.",
    topic: "empresas-e-lucro",
    kind: "credito",
    done_by: "contador",
    up_to: 500000,
    worked_on: "crédito financeiro de P&D (~2× a 2,7× o investido, limitado a % do faturamento)",
    rate: null,
    worth: "Crédito financeiro compensável + IPI reduzido",
    deadline: "2026-12-31",
    deadline_words: "Habilitação MDIC/MCTI + apuração trimestral/anual",
    deadline_bucket: "31-dez",
    status: "open",
    for: ["socio-empresa"],
    who: "Fabricantes de eletrônicos/TI/automação (Lei de Informática), montadoras e fornecedores de autopeças/mobilidade verde (MOVER) e fabricantes de chips/displays/células solares (PADIS).",
    law: "Lei nº 14.902/2024 (MOVER); Lei nº 8.248/1991 e 13.969/2019 (TICs); Lei nº 11.484/2007 (PADIS)",
    law_url: "https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2024/lei/L14902.htm",
    source: "https://www.gov.br/mdic/pt-br/assuntos/competitividade-industrial/mover",
    source_label: "MDIC / MCTI — MOVER, TICs e PADIS",
    steps: [
      {
        step: "Habilitar a empresa no MCTI (Lei de Informática/PADIS) ou MDIC (MOVER)",
        detail:
          "Cada programa exige cumprimento de Processo Produtivo Básico (PPB) ou compromissos de eficiência energética/P&D.",
      },
      {
        step: "Utilizar os créditos financeiros para quitar qualquer tributo federal (inclusive INSS)",
        detail:
          "Após a conversão do antigo desconto de IPI em crédito financeiro (Lei 13.969/2019 e MOVER), os créditos são compensados via PER/DCOMP Web ou ressarcidos em espécie.",
      },
    ],
    need: [
      "Habilitação ministerial (MCTI/MDIC) e regularidade fiscal (CND)",
      "Contabilidade auditada dos dispêndios em P&D (RDAs anuais)",
    ],
    watch_out_for: [
      "Os créditos da Lei de Informática e do MOVER são restritos ao Lucro Real e exigem prestação de contas auditada anualmente.",
    ],
    related: ["lei-do-bem-pd", "depreciacao-acelerada-maquinas", "compensacao-cruzada-inss-perdcomp"],
  },
  {
    slug: "reforma-produtor-rural-36m",
    name: "Produtor Rural até R$ 3,6 milhões/ano — Não contribuinte de IBS/CBS + Crédito Presumido (LC 214/2025)",
    short_name: "Produtor Rural até R$ 3,6M (Reforma)",
    summary:
      "Na Reforma Tributária (LC 214/2025), produtores rurais PF ou PJ com receita anual abaixo de R$ 3,6 milhões (corrigido pelo IPCA) e produtores integrados ficam dispensados de recolher IBS e CBS — e quem compra deles ainda recebe crédito presumido!",
    answer:
      "Regulamentado pela LC 214/2025: mantém a maioria dos produtores rurais fora da burocracia e cobrança do novo IVA Dual (IBS/CBS), com opção facultativa pelo regime regular caso vendam muito para indústrias ou invistam pesado em máquinas.",
    topic: "agro-e-exterior",
    kind: "isencao",
    done_by: "contador",
    up_to: 180000,
    worked_on: "isenção operacional de IBS/CBS + transferência de crédito presumido em receita até R$ 3,6M",
    rate: 0,
    worth: "Não contribuinte até R$ 3,6M/ano (IPCA)",
    deadline: null,
    deadline_words: "Opção facultativa anual na transição 2026–2027",
    deadline_bucket: "qualquer-dia",
    status: "open",
    for: ["produtor-rural"],
    who: "Produtores rurais pessoa física ou jurídica com faturamento anual inferior a R$ 3,6 milhões (e produtores rurais integrados a cooperativas/agroindústrias, independentemente do teto).",
    law: "LC nº 214/2025, arts. 164 a 168",
    law_url: "https://www.planalto.gov.br/ccivil_03/leis/lcp/Lcp214.htm",
    source: "https://www.gov.br/fazenda/pt-br/acesso-a-informacao/acoes-e-programas/reforma-tributaria",
    source_label: "Ministério da Fazenda — Agro na LC 214/2025",
    new_in_2025_law: true,
    in_2027: {
      line: "Entrada plena da CBS em 2027: produtores até R$ 3,6 milhões (atualizados pelo IPCA) permanecem não contribuintes, com direito de opção pelo regime regular para tomar créditos de insumos/máquinas.",
      amount: "Teto R$ 3,6M + IPCA (CBS plena em 2027)",
      cite: "LC nº 214/2025",
      source: "https://www.planalto.gov.br/ccivil_03/leis/lcp/Lcp214.htm",
    },
    steps: [
      {
        step: "Avaliar o enquadramento automático como não contribuinte (< R$ 3,6M)",
        detail:
          "Abaixo de R$ 3,6 milhões/ano, você não precisa apurar nem recolher IBS/CBS nas suas vendas — e ainda transfere um crédito presumido legal à agroindústria/cooperativa que compra sua produção.",
      },
      {
        step: "Simular se compensa optar voluntariamente pelo regime regular em anos de alto CAPEX",
        detail:
          "Se você vai comprar colheitadeiras, pivôs ou insumos caros (que agora geram 100% de crédito financeiro de IBS/CBS e ressarcimento rápido), optar pelo regime regular pode gerar saldo credor em dinheiro!",
      },
    ],
    need: [
      "Controle da receita bruta rural anual (LCDPR / NF-e de produtor)",
      "Simulação contábil antes de optar pelo regime regular",
    ],
    watch_out_for: [
      "O limite de R$ 3,6 milhões considera a receita integrada de produtores em condomínio/parceria proporcionalmente à cota de cada produtor.",
    ],
    related: ["produtor-rural-base-20", "produtor-rural-lcdpr-investimentos", "reforma-reducao-60-30"],
  },
];
