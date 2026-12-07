import type { StateInfo } from "./types";

interface StateSeed {
  uf: string;
  slug: string;
  name: string;
  region: StateInfo["region"];
  itcmdRange: string;
  ipvaStandard: string;
  notaFiscalProgram: string | null;
  ipvaOldAge: string;
  ipvaEvRule: string;
  itcmdExemptNote: string;
  sefazUrl: string;
  extraItems?: StateInfo["items"];
  federalNotes?: Record<string, string>;
}

const STATE_SEEDS: StateSeed[] = [
  {
    uf: "SP",
    slug: "sao-paulo",
    name: "São Paulo",
    region: "Sudeste",
    itcmdRange: "4% (em transição p/ progressiva até 8%)",
    ipvaStandard: "4% carros / 2% motos",
    notaFiscalProgram: "Nota Fiscal Paulista",
    ipvaOldAge: "20 anos de fabricação",
    ipvaEvRule: "Isenção de IPVA para veículos movidos a hidrogênio e híbridos flex fabricados em SP (Lei 18.065/2024)",
    itcmdExemptNote: "Isenção anual de ITCMD em doações até 2.500 UFESPs por donatário/ano (~R$ 92 mil).",
    sefazUrl: "https://portal.fazenda.sp.gov.br/",
    extraItems: [
      {
        id: "sp-nfp",
        name: "Nota Fiscal Paulista — Crédito em conta ou abatimento de IPVA",
        summary:
          "CPF na nota devolve parte do ICMS recolhido pelo estabelecimento (e permite destinar cupons sem CPF a entidades sociais), resgatável via Pix/conta ou abatimento direto do IPVA.",
        kind: "Crédito estadual",
        worth: "Créditos + sorteios de até R$ 1 milhão",
        deadline_words: "Resgate contínuo / abatimento IPVA em out",
        law: "Lei Estadual SP nº 12.685/2007",
        source: "https://www.nfp.fazenda.sp.gov.br/",
      },
      {
        id: "sp-ipva-pcd",
        name: "Isenção de IPVA PcD em São Paulo (teto de R$ 120 mil)",
        summary:
          "Isenção total de IPVA para veículos até R$ 70 mil e isenção parcial (paga apenas sobre o excedente de R$ 70 mil) para veículos entre R$ 70 mil e R$ 120 mil.",
        kind: "Isenção estadual",
        worth: "Até R$ 2.800/ano em IPVA",
        deadline_words: "Pedido no SIVEI (SEFAZ-SP)",
        law: "Lei Estadual SP nº 13.296/2008",
        source: "https://portal.fazenda.sp.gov.br/servicos/ipva",
      },
    ],
    federalNotes: {
      "doacao-em-vida-itcmd":
        "Em São Paulo, cada doador tem isenção anual de ITCMD de até 2.500 UFESPs (~R$ 92 mil) por donatário — ideal para doações anuais fracionadas antes da adequação estadual à LC 227/2026.",
      "veiculo-pcd-ipi-iof":
        "Em SP, o ICMS e o IPVA PcD cobrem isenção total até R$ 70 mil e parcial até R$ 120 mil (abaixo do teto federal de R$ 200 mil do IPI).",
      "itcmd-previdencia-privada":
        "O STF (Tema 1214) afastou definitivamente a tentativa de cobrança de ITCMD sobre VGBL/PGBL em São Paulo.",
      "sociedade-uniprofissional-iss-fixo":
        "Na cidade de São Paulo, a Prefeitura exige a entrega anual da D-SUP — e com o Tema 1323 do STJ, sociedades uniprofissionais Ltda. têm respaldo contra desenquadramentos automáticos.",
      "itbi-imunidade-holding-tema-1348":
        "Em São Paulo (ITBI de 3%), o Tema 1348 do STF (out/2026) reforça a imunidade de ITBI na integralização ao capital social mesmo para holdings imobiliárias (com o TJSP barrando cobrança sobre diferença de valor venal quando 100% vai para o capital).",
    },
  },
  {
    uf: "RJ",
    slug: "rio-de-janeiro",
    name: "Rio de Janeiro",
    region: "Sudeste",
    itcmdRange: "4% a 8% (progressiva)",
    ipvaStandard: "4% flex / 1,5% GNV / 0,5% elétricos",
    notaFiscalProgram: "Nota Carioca (município do RJ)",
    ipvaOldAge: "15 anos de fabricação",
    ipvaEvRule: "Alíquota reduzida de IPVA para 0,5% em veículos 100% elétricos e 1,5% em veículos com GNV regularizado",
    itcmdExemptNote: "Alíquota progressiva de 4% até 8% conforme faixa em UFIR-RJ; isenção para imóvel residencial de pequeno valor.",
    sefazUrl: "https://portal.fazenda.rj.gov.br/",
    extraItems: [
      {
        id: "rj-ipva-ev-gnv",
        name: "IPVA reduzido no RJ para veículos elétricos (0,5%) e GNV (1,5%)",
        summary:
          "Enquanto carros flex pagam 4% de IPVA no Rio de Janeiro, veículos 100% elétricos pagam apenas 0,5% e veículos convertidos a GNV regularizados pagam 1,5%.",
        kind: "Alíquota reduzida",
        worth: "Economia de até 87,5% no IPVA anual",
        deadline_words: "Automático no licenciamento anual",
        law: "Lei Estadual RJ nº 2.877/1997",
        source: "https://portal.fazenda.rj.gov.br/",
      },
      {
        id: "rj-nota-carioca",
        name: "Nota Carioca — Abatimento de até 100% do IPTU no Rio",
        summary:
          "Serviços com CPF na nota no município do Rio acumulam créditos de ISS que podem ser transferidos em setembro para abater até 100% do IPTU do ano seguinte.",
        kind: "Crédito municipal",
        worth: "Até 100% do IPTU",
        deadline_words: "Indicação do imóvel em setembro",
        law: "Lei Municipal RJ nº 5.098/2009",
        source: "https://notacarioca.rio.gov.br/",
      },
    ],
    federalNotes: {
      "doacao-em-vida-itcmd":
        "O RJ já aplica tabela progressiva de ITCMD de 4% a 8% — antecipar doações em faixas menores evita saltar para 8% no inventário.",
      "veiculo-pcd-ipi-iof":
        "No RJ, o IPVA PcD garante isenção mediante requerimento na SEFAZ-RJ e laudo Detran/SUS.",
      "sociedade-uniprofissional-iss-fixo":
        "No município do Rio de Janeiro, o ISS Fixo para Sociedades Uniprofissionais reduz drasticamente a carga frente aos 5% sobre faturamento — cheque os requisitos municipais e o Tema 1323 do STJ.",
      "itbi-imunidade-holding-tema-1348":
        "No município do Rio (ITBI de 3%), a imunidade do Tema 1348 do STF (out/2026) protege a integralização de imóveis ao capital social de holdings imobiliárias.",
    },
  },
  {
    uf: "MG",
    slug: "minas-gerais",
    name: "Minas Gerais",
    region: "Sudeste",
    itcmdRange: "5% (desconto de 50% em doações até 90 mil UFEMGs)",
    ipvaStandard: "4% carros / 2% motos",
    notaFiscalProgram: "Nota Fiscal Mineira",
    ipvaOldAge: "Sem isenção geral por idade (apenas placa preta / coleção)",
    ipvaEvRule: "Isenção de IPVA para veículos elétricos/híbridos fabricados em MG e desconto do programa Bom Pagador (3%)",
    itcmdExemptNote: "Desconto de 50% no ITCD de doações até 90.000 UFEMGs e isenção para doações até 10.000 UFEMGs (a cada 3 anos).",
    sefazUrl: "https://www.fazenda.mg.gov.br/",
    extraItems: [
      {
        id: "mg-nfm",
        name: "Nota Fiscal Mineira — Prêmios e apoio a entidades",
        summary:
          "Programa estadual de cidadania fiscal de Minas Gerais com sorteios em dinheiro para consumidores que incluem CPF na NFC-e/NF-e.",
        kind: "Incentivo estadual",
        worth: "Sorteios estaduais mensais e anuais",
        deadline_words: "Cadastro único no app Nota Fiscal Mineira",
        law: "Decreto MG nº 48.867/2024",
        source: "https://notafiscalmineira.fazenda.mg.gov.br/",
      },
      {
        id: "mg-bom-pagador",
        name: "Desconto Bom Pagador (3%) + Cota Única (3%) no IPVA MG",
        summary:
          "Quem quitou em dia o IPVA e licenciamento nos dois anos anteriores acumula 3% do Bom Pagador com mais 3% na cota única.",
        kind: "Desconto estadual",
        worth: "Até 6% de desconto no IPVA",
        deadline_words: "Pagamento em cota única (jan/fev)",
        law: "Lei Estadual MG nº 14.937/2003",
        source: "https://www.fazenda.mg.gov.br/",
      },
    ],
    federalNotes: {
      "sudene-sudam-75-irpj":
        "Municípios do Norte de Minas, Vale do Jequitinhonha e Vale do Mucuri fazem parte da área da SUDENE — elegíveis à redução de 75% do IRPJ!",
      "doacao-em-vida-itcmd":
        "Em Minas Gerais, doações até 10.000 UFEMGs a cada 3 anos são isentas de ITCD, e doações até 90.000 UFEMGs têm desconto de 50% na alíquota.",
    },
  },
  {
    uf: "RS",
    slug: "rio-grande-do-sul",
    name: "Rio Grande do Sul",
    region: "Sul",
    itcmdRange: "0% a 6% (progressiva)",
    ipvaStandard: "3% carros / 2% motos",
    notaFiscalProgram: "Nota Fiscal Gaúcha + Receita Certa",
    ipvaOldAge: "20 anos de fabricação",
    ipvaEvRule: "Desconto Bom Cidadão (até 5% via NFG) + Bom Motorista (até 15%) acumulados no IPVA",
    itcmdExemptNote: "Tabela progressiva de 3% a 4% em doações e até 6% em causa mortis, com isenção para faixas iniciais em UPF-RS.",
    sefazUrl: "https://receita.fazenda.rs.gov.br/",
    extraItems: [
      {
        id: "rs-nfg-ipva",
        name: "Nota Fiscal Gaúcha + Bom Motorista — Até 20%+ de desconto no IPVA",
        summary:
          "O RS permite acumular até 15% de desconto Bom Motorista (3 anos sem multas) + até 5% Bom Cidadão (notas fiscais com CPF) + desconto de antecipação e Receita Certa trimestral.",
        kind: "Crédito / Desconto estadual",
        worth: "Até 25%+ de desconto no IPVA + cashback trimestral",
        deadline_words: "Notas acumuladas até 31 out",
        law: "Lei Estadual RS nº 14.020/2012",
        source: "https://nfg.sefaz.rs.gov.br/",
      },
    ],
    federalNotes: {
      "doacao-em-vida-itcmd":
        "No RS, a alíquota de ITCD em doação (3% a 4%) é menor que a alíquota máxima de inventário (6%), premiando a antecipação em vida.",
    },
  },
  {
    uf: "PR",
    slug: "parana",
    name: "Paraná",
    region: "Sul",
    itcmdRange: "4% (em adequação à EC 132/2023)",
    ipvaStandard: "3,5% carros (ou alíquota reduzida conforme lei anual) / 2% motos",
    notaFiscalProgram: "Nota Paraná",
    ipvaOldAge: "20 anos de fabricação",
    ipvaEvRule: "Isenção de IPVA para motos até 170cc e abatimento integral via créditos do Nota Paraná",
    itcmdExemptNote: "Isenção de ITCMD para imóvel urbano único de pequeno valor e faixas previstas na Lei 18.573/2015.",
    sefazUrl: "https://www.fazenda.pr.gov.br/",
    extraItems: [
      {
        id: "pr-nota-parana",
        name: "Nota Paraná — Devolução de ICMS em conta ou abatimento do IPVA",
        summary:
          "Devolve créditos de ICMS nas compras com CPF no varejo paranaense, transferíveis via Pix ou para abater diretamente o IPVA em novembro.",
        kind: "Crédito estadual",
        worth: "Cashback de ICMS + sorteios de até R$ 1 milhão",
        deadline_words: "Transferência para IPVA em novembro",
        law: "Lei Estadual PR nº 18.451/2015",
        source: "https://www.notaparana.pr.gov.br/",
      },
      {
        id: "pr-motos-170cc",
        name: "Isenção de IPVA no Paraná para motocicletas até 170 cilindradas",
        summary:
          "Motos de até 170cc registradas no Paraná possuem isenção total de IPVA.",
        kind: "Isenção estadual",
        worth: "100% do IPVA da moto",
        deadline_words: "Automático no Detran-PR",
        law: "Lei Estadual PR nº 22.262/2024",
        source: "https://www.fazenda.pr.gov.br/",
      },
    ],
  },
  {
    uf: "SC",
    slug: "santa-catarina",
    name: "Santa Catarina",
    region: "Sul",
    itcmdRange: "1% a 8% (progressiva)",
    ipvaStandard: "2% carros / 1% motos (uma das menores do Brasil)",
    notaFiscalProgram: null,
    ipvaOldAge: "30 anos de fabricação",
    ipvaEvRule: "Alíquota padrão de IPVA já reduzida (2% carros e 1% motos) e isenção para motos até 200cc sem infrações",
    itcmdExemptNote: "Tabela progressiva de 1%, 3%, 5%, 7% e 8% (8% para parentes colaterais/não parentes); doações fracionadas aproveitam faixas de 1% e 3%.",
    sefazUrl: "https://www.sef.sc.gov.br/",
    federalNotes: {
      "doacao-em-vida-itcmd":
        "Em SC, o ITCMD começa em 1% até R$ 20 mil e 3% até R$ 50 mil (subindo até 7% para herdeiros diretos e 8% para terceiros).",
    },
  },
  {
    uf: "DF",
    slug: "distrito-federal",
    name: "Distrito Federal",
    region: "Centro-Oeste",
    itcmdRange: "4% a 6% (progressiva)",
    ipvaStandard: "3,5% carros / 2% motos",
    notaFiscalProgram: "Nota Legal DF",
    ipvaOldAge: "15 anos de fabricação",
    ipvaEvRule: "Isenção de IPVA para veículos 100% elétricos e híbridos (conforme lei distrital vigente) + desconto de 10% em cota única",
    itcmdExemptNote: "Progressiva de 4% (até R$ 1M), 5% (até R$ 2M) e 6% (acima de R$ 2M).",
    sefazUrl: "https://www.receita.fazenda.df.gov.br/",
    extraItems: [
      {
        id: "df-nota-legal",
        name: "Nota Legal DF — Abatimento de IPTU/IPVA ou resgate em dinheiro",
        summary:
          "Créditos de ICMS e ISS acumulados no CPF podem abater IPTU e IPVA em janeiro ou ser sacados em conta bancária em junho.",
        kind: "Crédito distrital",
        worth: "Até 100% do IPVA/IPTU ou saque",
        deadline_words: "Indicação em janeiro / saque em junho",
        law: "Lei Distrital nº 4.159/2008",
        source: "https://www.notalegal.df.gov.br/",
      },
      {
        id: "df-ipva-ev",
        name: "Isenção de IPVA no DF para veículos elétricos e híbridos",
        summary:
          "Veículos elétricos e híbridos licenciados no Distrito Federal contam com isenção de IPVA (verifique a renovação anual na Receita do DF).",
        kind: "Isenção distrital",
        worth: "3,5% do valor FIPE/ano",
        deadline_words: "Automático / requerimento Receita DF",
        law: "Lei Distrital nº 6.466/2019",
        source: "https://www.receita.fazenda.df.gov.br/",
      },
    ],
  },
  {
    uf: "BA",
    slug: "bahia",
    name: "Bahia",
    region: "Nordeste",
    itcmdRange: "3,5% a 8% (progressiva)",
    ipvaStandard: "2,5% carros / 2,5% motos",
    notaFiscalProgram: "Nota Premiada Bahia",
    ipvaOldAge: "15 anos de fabricação",
    ipvaEvRule: "Isenção de IPVA para veículos 100% elétricos até R$ 300 mil e desconto de 15% na antecipação do IPVA",
    itcmdExemptNote: "Alíquota de 3,5% em doações (contra até 8% em causa mortis) e isenção para heranças até R$ 100 mil.",
    sefazUrl: "https://www.sefaz.ba.gov.br/",
    extraItems: [
      {
        id: "ba-nota-premiada",
        name: "Nota Premiada Bahia + Isenção IPVA elétricos até R$ 300 mil",
        summary:
          "Sorteios mensais com CPF na nota + isenção de IPVA para veículos 100% elétricos até R$ 300 mil e 15% de desconto para pagamento antecipado.",
        kind: "Isenção / Incentivo estadual",
        worth: "Até R$ 7.500/ano (elétricos) + sorteios",
        deadline_words: "Antecipação IPVA até fevereiro",
        law: "Lei Estadual BA nº 6.348/1991",
        source: "https://www.notapremiadabahia.ba.gov.br/",
      },
    ],
    federalNotes: {
      "sudene-sudam-75-irpj":
        "Toda a Bahia está na área da SUDENE — empresas no Lucro Real em setores prioritários podem pleitear redução de 75% do IRPJ por 10 anos.",
    },
  },
  {
    uf: "CE",
    slug: "ceara",
    name: "Ceará",
    region: "Nordeste",
    itcmdRange: "2% a 8% (progressiva)",
    ipvaStandard: "3% carros / 2% motos",
    notaFiscalProgram: "Sua Nota Tem Valor",
    ipvaOldAge: "15 anos de fabricação",
    ipvaEvRule: "Desconto de até 5% no IPVA pelo Sua Nota Tem Valor + 5% cota única",
    itcmdExemptNote: "Progressiva de 2% a 8%, com faixas reduzidas para doações de menor valor.",
    sefazUrl: "https://www.sefaz.ce.gov.br/",
    extraItems: [
      {
        id: "ce-sua-nota",
        name: "Sua Nota Tem Valor — Até 5% de desconto no IPVA + sorteios",
        summary:
          "Acumula pontos com CPF na nota para desconto direto de até 5% no IPVA (cumulável com cota única) e prêmios mensais.",
        kind: "Desconto estadual",
        worth: "Até 10% no IPVA (acumulado)",
        deadline_words: "Notas até novembro",
        law: "Lei Estadual CE nº 17.184/2020",
        source: "https://suanotatemvalor.sefaz.ce.gov.br/",
      },
    ],
    federalNotes: {
      "sudene-sudam-75-irpj":
        "Empresas industriais, de energia renovável e TI no Ceará podem pleitear 75% de redução no IRPJ pela SUDENE.",
    },
  },
  {
    uf: "PE",
    slug: "pernambuco",
    name: "Pernambuco",
    region: "Nordeste",
    itcmdRange: "2% a 8% (progressiva)",
    ipvaStandard: "2,4% carros / 2% motos",
    notaFiscalProgram: null,
    ipvaOldAge: "Sem isenção geral por idade",
    ipvaEvRule: "Isenção de IPVA para veículos 100% elétricos e redução geral de alíquota padrão para 2,4%",
    itcmdExemptNote: "Tabela progressiva de 2% a 8% em faixas definidas em lei estadual.",
    sefazUrl: "https://www.sefaz.pe.gov.br/",
    federalNotes: {
      "sudene-sudam-75-irpj":
        "Pernambuco é integralmente abrangido pela SUDENE (redução de 75% do IRPJ no Lucro Real).",
    },
  },
  {
    uf: "GO",
    slug: "goias",
    name: "Goiás",
    region: "Centro-Oeste",
    itcmdRange: "2% a 8% (progressiva)",
    ipvaStandard: "3,75% carros / 3% motos",
    notaFiscalProgram: "Nota Fiscal Goiana",
    ipvaOldAge: "15 anos de fabricação",
    ipvaEvRule: "Desconto de até 10% no IPVA pelo programa Nota Fiscal Goiana + 50% de redução para carros 1.0 e motos até 100cc sem multas",
    itcmdExemptNote: "Progressiva de 2% a 8% conforme valor do quinhão.",
    sefazUrl: "https://goias.gov.br/economia/",
    extraItems: [
      {
        id: "go-nfg",
        name: "Nota Fiscal Goiana — Até 10% de desconto no IPVA",
        summary:
          "Incluir CPF na nota em Goiás gera bilhetes de sorteio e desconto progressivo de 5% a 10% direto no boleto do IPVA.",
        kind: "Desconto estadual",
        worth: "5% a 10% no IPVA",
        deadline_words: "Automático para cadastrados",
        law: "Lei Estadual GO nº 18.679/2014",
        source: "https://goias.gov.br/economia/nota-fiscal-goiana/",
      },
    ],
  },
  {
    uf: "ES",
    slug: "espirito-santo",
    name: "Espírito Santo",
    region: "Sudeste",
    itcmdRange: "4% (em adequação à EC 132/2023)",
    ipvaStandard: "2% carros / 1% motos (uma das menores do país)",
    notaFiscalProgram: "Nota Premiada Capixaba",
    ipvaOldAge: "15 anos de fabricação",
    ipvaEvRule: "Alíquota padrão já reduzida para 2% (carros) e 1% (motos) + 15% de desconto na cota única",
    itcmdExemptNote: "Isenção para único imóvel residencial de pequeno valor transmitido por herança.",
    sefazUrl: "https://sefaz.es.gov.br/",
    federalNotes: {
      "sudene-sudam-75-irpj":
        "O norte do Espírito Santo integra a área da SUDENE — elegível à redução de 75% do IRPJ no Lucro Real.",
    },
  },
  {
    uf: "AM",
    slug: "amazonas",
    name: "Amazonas",
    region: "Norte",
    itcmdRange: "2% a 4%",
    ipvaStandard: "3% carros / 2% motos",
    notaFiscalProgram: "Nota Fiscal Amazonense",
    ipvaOldAge: "15 anos de fabricação",
    ipvaEvRule: "Desconto Bom Condutor no IPVA (até 20% sem multas nos últimos anos)",
    itcmdExemptNote: "Alíquota de 2% para transmissões em linha reta/doações em faixas iniciais.",
    sefazUrl: "https://www.sefaz.am.gov.br/",
    extraItems: [
      {
        id: "am-zfm",
        name: "Zona Franca de Manaus — Isenção de IPI, redução de II e créditos de ICMS",
        summary:
          "Empresas industriais e comerciais habilitadas na SUFRAMA (ZFM) possuem isenção de IPI, alíquota zero de PIS/COFINS em vendas para a ZFM e redução de até 88% no Imposto de Importação.",
        kind: "Regime especial constitucional",
        worth: "Preservado até 2073 (EC 132/2023)",
        deadline_words: "Projeto aprovado na SUFRAMA",
        law: "ADCT art. 40 e art. 92-B; Decreto-Lei nº 288/1967",
        source: "https://www.gov.br/suframa/pt-br",
      },
    ],
    federalNotes: {
      "sudene-sudam-75-irpj":
        "O Amazonas combina benefícios da Zona Franca de Manaus (SUFRAMA) com redução de 75% do IRPJ via SUDAM.",
    },
  },
  {
    uf: "PA",
    slug: "para",
    name: "Pará",
    region: "Norte",
    itcmdRange: "2% a 6% (progressiva)",
    ipvaStandard: "2,5% carros / 1% motos",
    notaFiscalProgram: "Nota Fiscal Cidadã",
    ipvaOldAge: "15 anos de fabricação",
    ipvaEvRule: "Desconto de até 15% na antecipação do IPVA para motoristas sem multas (2 anos)",
    itcmdExemptNote: "Tabela progressiva com isenção em doações de menor valor conforme UPF-PA.",
    sefazUrl: "https://www.sefa.pa.gov.br/",
    federalNotes: {
      "sudene-sudam-75-irpj":
        "Todo o Pará integra a área da SUDAM — empresas no Lucro Real podem reduzir em 75% o IRPJ por 10 anos.",
    },
  },
  {
    uf: "MT",
    slug: "mato-grosso",
    name: "Mato Grosso",
    region: "Centro-Oeste",
    itcmdRange: "2% a 8% (progressiva)",
    ipvaStandard: "3% carros / 1%–3,5% motos",
    notaFiscalProgram: "Nota MT",
    ipvaOldAge: "18 anos de fabricação",
    ipvaEvRule: "Isenção de IPVA para motos até 170cc de pessoa física (até 1 por CPF)",
    itcmdExemptNote: "Progressiva de 2% a 8% (doações a partir de 2% nas faixas iniciais).",
    sefazUrl: "https://www5.sefaz.mt.gov.br/",
    federalNotes: {
      "sudene-sudam-75-irpj":
        "O Mato Grosso faz parte da Amazônia Legal (SUDAM), permitindo redução de 75% do IRPJ em projetos elegíveis no Lucro Real.",
    },
  },
  {
    uf: "MS",
    slug: "mato-grosso-do-sul",
    name: "Mato Grosso do Sul",
    region: "Centro-Oeste",
    itcmdRange: "3% (doação) / 6% (causa mortis)",
    ipvaStandard: "3,5% carros / 2% motos",
    notaFiscalProgram: "Nota MS Premiada",
    ipvaOldAge: "15 anos de fabricação",
    ipvaEvRule: "Desconto de 15% para pagamento em cota única do IPVA e isenção para veículos movidos a gás/elétricos conforme decreto",
    itcmdExemptNote: "Alíquota de doação (3%) é metade da alíquota de inventário (6%).",
    sefazUrl: "https://www.sefaz.ms.gov.br/",
    federalNotes: {
      "doacao-em-vida-itcmd":
        "No MS, a doação em vida recolhe 3% contra 6% na transmissão causa mortis — economia direta de 50% no imposto estadual.",
    },
  },
  {
    uf: "MA",
    slug: "maranhao",
    name: "Maranhão",
    region: "Nordeste",
    itcmdRange: "1% a 7% (progressiva)",
    ipvaStandard: "2,5% carros / 2% motos",
    notaFiscalProgram: "Nota Legal MA",
    ipvaOldAge: "15 anos de fabricação",
    ipvaEvRule: "Isenção de IPVA para veículos 100% elétricos e 10% de desconto na cota única",
    itcmdExemptNote: "Alíquota inicial de 1% em doações até a primeira faixa estadual.",
    sefazUrl: "https://sistemas1.sefaz.ma.gov.br/",
    federalNotes: {
      "sudene-sudam-75-irpj":
        "O Maranhão integra simultaneamente áreas da SUDENE e SUDAM (redução de 75% do IRPJ).",
    },
  },
  {
    uf: "PB",
    slug: "paraiba",
    name: "Paraíba",
    region: "Nordeste",
    itcmdRange: "2% a 8% (progressiva)",
    ipvaStandard: "2,5% carros / 2,5% motos",
    notaFiscalProgram: "Nota Cidadã PB",
    ipvaOldAge: "15 anos de fabricação",
    ipvaEvRule: "Isenção de IPVA para motos até 170cc e desconto de 10% na cota única",
    itcmdExemptNote: "Progressiva de 2% a 8% em UFR-PB.",
    sefazUrl: "https://www.sefaz.pb.gov.br/",
  },
  {
    uf: "RN",
    slug: "rio-grande-do-norte",
    name: "Rio Grande do Norte",
    region: "Nordeste",
    itcmdRange: "3% a 6% (progressiva)",
    ipvaStandard: "3% carros / 2% motos",
    notaFiscalProgram: "Nota Potiguar",
    ipvaOldAge: "10 anos de fabricação (uma das menores do Brasil)",
    ipvaEvRule: "Isenção de IPVA para veículos 100% elétricos + veículos com mais de 10 anos de fabricação",
    itcmdExemptNote: "Progressiva de 3% a 6% conforme lei estadual.",
    sefazUrl: "https://www.set.rn.gov.br/",
  },
  {
    uf: "AL",
    slug: "alagoas",
    name: "Alagoas",
    region: "Nordeste",
    itcmdRange: "2% a 4%",
    ipvaStandard: "3% a 3,25% carros / 2% motos",
    notaFiscalProgram: "Nota Fiscal Cidadã AL",
    ipvaOldAge: "Veículos fabricados até 2002 (regra específica)",
    ipvaEvRule: "Isenção no 1º ano de emplacamento para veículos 100% elétricos e 0,5%–1% nos anos seguintes",
    itcmdExemptNote: "Alíquotas entre 2% e 4% conforme grau de parentesco.",
    sefazUrl: "https://www.sefaz.al.gov.br/",
  },
  {
    uf: "SE",
    slug: "sergipe",
    name: "Sergipe",
    region: "Nordeste",
    itcmdRange: "2% a 8% (progressiva)",
    ipvaStandard: "2,5% carros / 2% motos",
    notaFiscalProgram: "Nota da Gente",
    ipvaOldAge: "15 anos de fabricação",
    ipvaEvRule: "Isenção de IPVA para motos até 50cc e desconto de 10% na cota única",
    itcmdExemptNote: "Progressiva de 2% a 8% em faixas estaduais.",
    sefazUrl: "https://www.sefaz.se.gov.br/",
  },
  {
    uf: "PI",
    slug: "piaui",
    name: "Piauí",
    region: "Nordeste",
    itcmdRange: "2% a 6% (progressiva)",
    ipvaStandard: "2,5% carros / 2% motos",
    notaFiscalProgram: "Nota Piauiense",
    ipvaOldAge: "15 anos de fabricação",
    ipvaEvRule: "Desconto de até 15% na cota única antecipada do IPVA",
    itcmdExemptNote: "Progressiva de 2% a 6% em UFR-PI.",
    sefazUrl: "https://portal.sefaz.pi.gov.br/",
  },
  {
    uf: "RO",
    slug: "rondonia",
    name: "Rondônia",
    region: "Norte",
    itcmdRange: "2% a 4%",
    ipvaStandard: "3% carros / 2% motos",
    notaFiscalProgram: "Nota Legal Rondoniense",
    ipvaOldAge: "15 anos de fabricação",
    ipvaEvRule: "Desconto de até 10% na cota única antecipada do IPVA",
    itcmdExemptNote: "Alíquota inicial de 2% nas faixas inferiores.",
    sefazUrl: "https://www.sefin.ro.gov.br/",
  },
  {
    uf: "TO",
    slug: "tocantins",
    name: "Tocantins",
    region: "Norte",
    itcmdRange: "2% a 8% (progressiva)",
    ipvaStandard: "2% carros / 2% motos",
    notaFiscalProgram: null,
    ipvaOldAge: "30 anos de fabricação",
    ipvaEvRule: "Alíquota padrão de 2% + 10% de desconto na cota única",
    itcmdExemptNote: "Progressiva de 2% a 8%.",
    sefazUrl: "https://www.to.gov.br/sefaz",
  },
  {
    uf: "AC",
    slug: "acre",
    name: "Acre",
    region: "Norte",
    itcmdRange: "2% (doação) / 4% (causa mortis)",
    ipvaStandard: "2% carros / 1% motos",
    notaFiscalProgram: null,
    ipvaOldAge: "20 anos de fabricação",
    ipvaEvRule: "Alíquota padrão reduzida (2% carros e 1% motos) + 10% cota única",
    itcmdExemptNote: "Doação paga 2% contra 4% em herança.",
    sefazUrl: "https://sefaz.ac.gov.br/",
  },
  {
    uf: "AP",
    slug: "amapa",
    name: "Amapá",
    region: "Norte",
    itcmdRange: "3% (doação) / 4% (causa mortis)",
    ipvaStandard: "3% carros / 1,5% motos",
    notaFiscalProgram: null,
    ipvaOldAge: "10 anos de fabricação",
    ipvaEvRule: "Isenção de IPVA para veículos com mais de 10 anos e 20% de desconto na cota única",
    itcmdExemptNote: "3% em doações e 4% em transmissão causa mortis.",
    sefazUrl: "https://www.sefaz.ap.gov.br/",
  },
  {
    uf: "RR",
    slug: "roraima",
    name: "Roraima",
    region: "Norte",
    itcmdRange: "4%",
    ipvaStandard: "3% carros / 2% motos",
    notaFiscalProgram: null,
    ipvaOldAge: "10 anos de fabricação",
    ipvaEvRule: "Isenção de IPVA para veículos com mais de 10 anos e 10% de desconto na cota única",
    itcmdExemptNote: "Alíquota padrão estadual em adequação à progressividade da EC 132/2023.",
    sefazUrl: "https://www.sefaz.rr.gov.br/",
  },
];

export const STATES: StateInfo[] = STATE_SEEDS.map((s) => {
  const baseItems: StateInfo["items"] = [
    ...(s.extraItems || []),
    {
      id: `${s.uf.toLowerCase()}-ipva-antigos`,
      name: `Isenção de IPVA por tempo de fabricação em ${s.name}`,
      summary: `Regra estadual de isenção por idade do veículo: ${s.ipvaOldAge}. ${s.ipvaEvRule}.`,
      kind: "Isenção estadual",
      worth: `100% do IPVA (${s.ipvaStandard})`,
      deadline_words: "Automático no calendário anual do IPVA",
      law: `Lei Estadual do IPVA — ${s.uf}`,
      source: s.sefazUrl,
    },
    {
      id: `${s.uf.toLowerCase()}-icms-pcd-solar`,
      name: `Isenção estadual de ICMS para PcD e energia solar (GD) em ${s.name}`,
      summary: `Convênios CONFAZ 38/2012 (veículo PcD até R$ 120 mil, isenção total até R$ 70 mil) e 16/2015 (isenção de ICMS sobre a energia injetada em micro e minigeração solar).`,
      kind: "Isenção estadual (CONFAZ)",
      worth: "ICMS zerado (até 18%–20%)",
      deadline_words: "Qualquer época do ano",
      law: "Convênios ICMS CONFAZ nº 38/2012 e nº 16/2015",
      source: s.sefazUrl,
    },
    {
      id: `${s.uf.toLowerCase()}-itcmd`,
      name: `Regras e faixas de ITCMD em ${s.name} (${s.itcmdRange})`,
      summary: s.itcmdExemptNote,
      kind: "Imposto estadual",
      worth: s.itcmdRange,
      deadline_words: "Na doação ou abertura de inventário",
      law: `Legislação ITCMD — ${s.uf} / EC nº 132/2023`,
      source: s.sefazUrl,
    },
  ];

  const defaultNotes: Record<string, string> = {
    "doacao-em-vida-itcmd": `Em ${s.name} (${s.uf}), a alíquota estadual de ITCMD é ${s.itcmdRange}. ${s.itcmdExemptNote}`,
    "veiculo-pcd-ipi-iof": `Além do IPI federal, em ${s.name} você pode cumular isenção estadual de ICMS (Convênio CONFAZ 38/2012) e IPVA PcD na SEFAZ-${s.uf}.`,
    ...(s.federalNotes || {}),
  };

  return {
    uf: s.uf,
    slug: s.slug,
    name: s.name,
    region: s.region,
    itcmdRange: s.itcmdRange,
    ipvaStandard: s.ipvaStandard,
    notaFiscalProgram: s.notaFiscalProgram,
    summary: `ITCMD: ${s.itcmdRange} · IPVA: ${s.ipvaStandard}${s.notaFiscalProgram ? ` · Programa: ${s.notaFiscalProgram}` : ""}`,
    sefazUrl: s.sefazUrl,
    items: baseItems,
    federalNotes: defaultNotes,
  };
});

export function getStateByUf(ufOrSlug: string): StateInfo | undefined {
  const key = ufOrSlug.trim().toLowerCase();
  return STATES.find(
    (s) => s.uf.toLowerCase() === key || s.slug.toLowerCase() === key
  );
}
