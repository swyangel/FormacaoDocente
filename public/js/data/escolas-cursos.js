/**
 * Catálogo oficial normalizado de Unidades, Escolas, Modalidades e Cursos da ULBRA S.A.
 * Inclui os 12 Campi ULBRA, as 6 Faculdades ULBRA Medicina e ULBRA Digital / EAD.
 *
 * Modalidades estritamente separadas conforme a planilha oficial:
 * - Presencial: 59 cursos (35 em atividade · 24 em extinção)
 * - Semipresencial: 25 cursos (25 em atividade · 0 em extinção)
 * - EAD: 52 cursos (24 em atividade · 28 em extinção)
 */
window.AppData = window.AppData || {};

window.AppData.UNIDADES = [
  {
    "id": 1,
    "cod_ies": 449,
    "grupo": "Campi ULBRA",
    "nome": "ULBRA Canoas (RS)",
    "municipio": "Canoas",
    "uf": "RS"
  },
  {
    "id": 2,
    "cod_ies": 449,
    "grupo": "Campi ULBRA",
    "nome": "ULBRA Cachoeira do Sul (RS)",
    "municipio": "Cachoeira do Sul",
    "uf": "RS"
  },
  {
    "id": 3,
    "cod_ies": 449,
    "grupo": "Campi ULBRA",
    "nome": "ULBRA Carazinho (RS)",
    "municipio": "Carazinho",
    "uf": "RS"
  },
  {
    "id": 4,
    "cod_ies": 449,
    "grupo": "Campi ULBRA",
    "nome": "ULBRA Gravataí (RS)",
    "municipio": "Gravataí",
    "uf": "RS"
  },
  {
    "id": 5,
    "cod_ies": 449,
    "grupo": "Campi ULBRA",
    "nome": "ULBRA Guaíba (RS)",
    "municipio": "Guaíba",
    "uf": "RS"
  },
  {
    "id": 6,
    "cod_ies": 449,
    "grupo": "Campi ULBRA",
    "nome": "ULBRA Santa Maria (RS)",
    "municipio": "Santa Maria",
    "uf": "RS"
  },
  {
    "id": 7,
    "cod_ies": 449,
    "grupo": "Campi ULBRA",
    "nome": "ULBRA São Jerônimo (RS)",
    "municipio": "São Jerônimo",
    "uf": "RS"
  },
  {
    "id": 8,
    "cod_ies": 449,
    "grupo": "Campi ULBRA",
    "nome": "ULBRA Torres (RS)",
    "municipio": "Torres",
    "uf": "RS"
  },
  {
    "id": 9,
    "cod_ies": 452,
    "grupo": "Campi ULBRA",
    "nome": "CEULM / ULBRA Manaus (AM)",
    "municipio": "Manaus",
    "uf": "AM"
  },
  {
    "id": 10,
    "cod_ies": 453,
    "grupo": "Campi ULBRA",
    "nome": "CEULP / ULBRA Palmas (TO)",
    "municipio": "Palmas",
    "uf": "TO"
  },
  {
    "id": 11,
    "cod_ies": 451,
    "grupo": "Campi ULBRA",
    "nome": "CEULS / ULBRA Santarém (PA)",
    "municipio": "Santarém",
    "uf": "PA"
  },
  {
    "id": 12,
    "cod_ies": 1426,
    "grupo": "Campi ULBRA",
    "nome": "ILES / ULBRA Itumbiara (GO)",
    "municipio": "Itumbiara",
    "uf": "GO"
  },
  {
    "id": 14,
    "cod_ies": null,
    "grupo": "Faculdades ULBRA Medicina",
    "nome": "Faculdade ULBRA Medicina Canoas (RS)",
    "municipio": "Canoas",
    "uf": "RS"
  },
  {
    "id": 15,
    "cod_ies": null,
    "grupo": "Faculdades ULBRA Medicina",
    "nome": "Faculdade ULBRA Medicina Porto Alegre (RS)",
    "municipio": "Porto Alegre",
    "uf": "RS"
  },
  {
    "id": 16,
    "cod_ies": null,
    "grupo": "Faculdades ULBRA Medicina",
    "nome": "Faculdade ULBRA Medicina Manaus (AM)",
    "municipio": "Manaus",
    "uf": "AM"
  },
  {
    "id": 17,
    "cod_ies": null,
    "grupo": "Faculdades ULBRA Medicina",
    "nome": "Faculdade ULBRA Medicina Palmas (TO)",
    "municipio": "Palmas",
    "uf": "TO"
  },
  {
    "id": 18,
    "cod_ies": null,
    "grupo": "Faculdades ULBRA Medicina",
    "nome": "Faculdade ULBRA Medicina Santarém (PA)",
    "municipio": "Santarém",
    "uf": "PA"
  },
  {
    "id": 19,
    "cod_ies": null,
    "grupo": "Faculdades ULBRA Medicina",
    "nome": "Faculdade ULBRA Medicina São Jerônimo (RS)",
    "municipio": "São Jerônimo",
    "uf": "RS"
  },
  {
    "id": 13,
    "cod_ies": 449,
    "grupo": "EAD / Polos",
    "nome": "ULBRA Digital / EAD (Polos)",
    "municipio": "EAD",
    "uf": "BR"
  }
];

window.AppData.ESCOLAS = [
  {
    "id": 1,
    "codigo": "ESC_TEC",
    "nome": "Tecnologia e Computação"
  },
  {
    "id": 2,
    "codigo": "ESC_SAU",
    "nome": "Saúde e Bem-Estar"
  },
  {
    "id": 3,
    "codigo": "ESC_NEG",
    "nome": "Negócios e Gestão"
  },
  {
    "id": 4,
    "codigo": "ESC_ENG",
    "nome": "Engenharias, Arquitetura e Aviação"
  },
  {
    "id": 5,
    "codigo": "ESC_DIR",
    "nome": "Direito e Ciências Jurídicas"
  },
  {
    "id": 6,
    "codigo": "ESC_AGR",
    "nome": "Ciências Agrárias e Veterinária"
  },
  {
    "id": 7,
    "codigo": "ESC_COM",
    "nome": "Comunicação, Design e Marketing"
  },
  {
    "id": 8,
    "codigo": "ESC_HUM",
    "nome": "Humanidades, Educação e Teologia"
  }
];

window.AppData.MODALIDADES = ['Presencial', 'Semipresencial', 'EAD'];

window.AppData.CURSOS_POR_MODALIDADE = {
  Presencial: [
    { id: 1001, escola_id: 1, nome: "Análise e Desenvolvimento de Sistemas", grau: "Tecnológico", modalidade: "Presencial", ativo: true },
    { id: 1002, escola_id: 1, nome: "Ciência da Computação", grau: "Bacharelado", modalidade: "Presencial", ativo: true },
    { id: 1003, escola_id: 1, nome: "Engenharia de Software", grau: "Bacharelado", modalidade: "Presencial", ativo: true },
    { id: 1004, escola_id: 1, nome: "Sistemas de Informação", grau: "Bacharelado", modalidade: "Presencial", ativo: true },
    { id: 1005, escola_id: 2, nome: "Biomedicina", grau: "Bacharelado", modalidade: "Presencial", ativo: true },
    { id: 1006, escola_id: 2, nome: "Educação Física (Bacharelado)", grau: "Bacharelado", modalidade: "Presencial", ativo: true },
    { id: 1007, escola_id: 2, nome: "Educação Física (Licenciatura)", grau: "Licenciatura", modalidade: "Presencial", ativo: true },
    { id: 1008, escola_id: 2, nome: "Enfermagem", grau: "Bacharelado", modalidade: "Presencial", ativo: true },
    { id: 1009, escola_id: 2, nome: "Estética", grau: "Bacharelado", modalidade: "Presencial", ativo: true },
    { id: 1010, escola_id: 2, nome: "Estética e Cosmética", grau: "Tecnológico", modalidade: "Presencial", ativo: true },
    { id: 1011, escola_id: 2, nome: "Farmácia", grau: "Bacharelado", modalidade: "Presencial", ativo: true },
    { id: 1012, escola_id: 2, nome: "Fisioterapia", grau: "Bacharelado", modalidade: "Presencial", ativo: true },
    { id: 1013, escola_id: 2, nome: "Fonoaudiologia", grau: "Bacharelado", modalidade: "Presencial", ativo: true },
    { id: 1014, escola_id: 2, nome: "Medicina", grau: "Bacharelado", modalidade: "Presencial", ativo: true },
    { id: 1015, escola_id: 2, nome: "Nutrição", grau: "Bacharelado", modalidade: "Presencial", ativo: true },
    { id: 1016, escola_id: 2, nome: "Odontologia", grau: "Bacharelado", modalidade: "Presencial", ativo: true },
    { id: 1017, escola_id: 2, nome: "Psicologia", grau: "Bacharelado", modalidade: "Presencial", ativo: true },
    { id: 1018, escola_id: 2, nome: "Terapia Ocupacional", grau: "Bacharelado", modalidade: "Presencial", ativo: true },
    { id: 1019, escola_id: 3, nome: "Administração", grau: "Bacharelado", modalidade: "Presencial", ativo: true },
    { id: 1020, escola_id: 3, nome: "Ciências Contábeis", grau: "Bacharelado", modalidade: "Presencial", ativo: true },
    { id: 1021, escola_id: 3, nome: "Agronegócio", grau: "Tecnológico", modalidade: "Presencial", ativo: false },
    { id: 1022, escola_id: 3, nome: "Gestão Comercial", grau: "Tecnológico", modalidade: "Presencial", ativo: false },
    { id: 1023, escola_id: 3, nome: "Gestão da Qualidade", grau: "Tecnológico", modalidade: "Presencial", ativo: false },
    { id: 1024, escola_id: 3, nome: "Gestão de Recursos Humanos", grau: "Tecnológico", modalidade: "Presencial", ativo: false },
    { id: 1025, escola_id: 3, nome: "Logística", grau: "Tecnológico", modalidade: "Presencial", ativo: false },
    { id: 1026, escola_id: 3, nome: "Processos Gerenciais", grau: "Tecnológico", modalidade: "Presencial", ativo: false },
    { id: 1027, escola_id: 3, nome: "Secretariado Executivo Trilíngue", grau: "Bacharelado", modalidade: "Presencial", ativo: false },
    { id: 1028, escola_id: 4, nome: "Arquitetura e Urbanismo", grau: "Bacharelado", modalidade: "Presencial", ativo: true },
    { id: 1029, escola_id: 4, nome: "Engenharia Ambiental e Sanitária", grau: "Bacharelado", modalidade: "Presencial", ativo: true },
    { id: 1030, escola_id: 4, nome: "Engenharia Civil", grau: "Bacharelado", modalidade: "Presencial", ativo: true },
    { id: 1031, escola_id: 4, nome: "Engenharia de Produção", grau: "Bacharelado", modalidade: "Presencial", ativo: true },
    { id: 1032, escola_id: 4, nome: "Engenharia Elétrica", grau: "Bacharelado", modalidade: "Presencial", ativo: true },
    { id: 1033, escola_id: 4, nome: "Engenharia Mecânica", grau: "Bacharelado", modalidade: "Presencial", ativo: true },
    { id: 1034, escola_id: 4, nome: "Engenharia Mecânica Automotiva", grau: "Bacharelado", modalidade: "Presencial", ativo: true },
    { id: 1035, escola_id: 4, nome: "Engenharia Química", grau: "Bacharelado", modalidade: "Presencial", ativo: true },
    { id: 1036, escola_id: 4, nome: "Design de Interiores", grau: "Tecnológico", modalidade: "Presencial", ativo: false },
    { id: 1037, escola_id: 4, nome: "Engenharia de Minas", grau: "Bacharelado", modalidade: "Presencial", ativo: false },
    { id: 1038, escola_id: 4, nome: "Química Industrial", grau: "Bacharelado", modalidade: "Presencial", ativo: false },
    { id: 1039, escola_id: 5, nome: "Direito", grau: "Bacharelado", modalidade: "Presencial", ativo: true },
    { id: 1040, escola_id: 6, nome: "Agronomia", grau: "Bacharelado", modalidade: "Presencial", ativo: true },
    { id: 1041, escola_id: 6, nome: "Medicina Veterinária", grau: "Bacharelado", modalidade: "Presencial", ativo: true },
    { id: 1042, escola_id: 7, nome: "Comunicação Social — Publicidade e Propaganda", grau: "Bacharelado", modalidade: "Presencial", ativo: true },
    { id: 1043, escola_id: 7, nome: "Jornalismo", grau: "Bacharelado", modalidade: "Presencial", ativo: true },
    { id: 1044, escola_id: 7, nome: "Design", grau: "Bacharelado", modalidade: "Presencial", ativo: false },
    { id: 1045, escola_id: 7, nome: "Design de Moda", grau: "Tecnológico", modalidade: "Presencial", ativo: false },
    { id: 1046, escola_id: 7, nome: "Design Gráfico", grau: "Tecnológico", modalidade: "Presencial", ativo: false },
    { id: 1047, escola_id: 7, nome: "Fotografia", grau: "Tecnológico", modalidade: "Presencial", ativo: false },
    { id: 1048, escola_id: 7, nome: "Marketing", grau: "Tecnológico", modalidade: "Presencial", ativo: false },
    { id: 1049, escola_id: 8, nome: "Ciências Biológicas (Bacharelado)", grau: "Bacharelado", modalidade: "Presencial", ativo: true },
    { id: 1050, escola_id: 8, nome: "Pedagogia", grau: "Licenciatura", modalidade: "Presencial", ativo: true },
    { id: 1051, escola_id: 8, nome: "Ciências Biológicas (Licenciatura)", grau: "Licenciatura", modalidade: "Presencial", ativo: false },
    { id: 1052, escola_id: 8, nome: "Física", grau: "Licenciatura", modalidade: "Presencial", ativo: false },
    { id: 1053, escola_id: 8, nome: "Geografia", grau: "Licenciatura", modalidade: "Presencial", ativo: false },
    { id: 1054, escola_id: 8, nome: "História", grau: "Licenciatura", modalidade: "Presencial", ativo: false },
    { id: 1055, escola_id: 8, nome: "Letras — Inglês", grau: "Licenciatura", modalidade: "Presencial", ativo: false },
    { id: 1056, escola_id: 8, nome: "Matemática", grau: "Licenciatura", modalidade: "Presencial", ativo: false },
    { id: 1057, escola_id: 8, nome: "Química", grau: "Licenciatura", modalidade: "Presencial", ativo: false },
    { id: 1058, escola_id: 8, nome: "Serviço Social", grau: "Bacharelado", modalidade: "Presencial", ativo: false },
    { id: 1059, escola_id: 8, nome: "Teologia", grau: "Bacharelado", modalidade: "Presencial", ativo: false }
  ],

  Semipresencial: [
    { id: 3001, escola_id: 1, nome: "Ciência da Computação", grau: "Bacharelado", modalidade: "Semipresencial", ativo: true },
    { id: 3002, escola_id: 1, nome: "Engenharia de Software", grau: "Bacharelado", modalidade: "Semipresencial", ativo: true },
    { id: 3003, escola_id: 2, nome: "Biomedicina", grau: "Bacharelado", modalidade: "Semipresencial", ativo: true },
    { id: 3004, escola_id: 2, nome: "Educação Física (Bacharelado)", grau: "Bacharelado", modalidade: "Semipresencial", ativo: true },
    { id: 3005, escola_id: 2, nome: "Educação Física (Licenciatura)", grau: "Licenciatura", modalidade: "Semipresencial", ativo: true },
    { id: 3006, escola_id: 2, nome: "Estética e Cosmética", grau: "Tecnológico", modalidade: "Semipresencial", ativo: true },
    { id: 3007, escola_id: 2, nome: "Farmácia", grau: "Bacharelado", modalidade: "Semipresencial", ativo: true },
    { id: 3008, escola_id: 2, nome: "Fisioterapia", grau: "Bacharelado", modalidade: "Semipresencial", ativo: true },
    { id: 3009, escola_id: 2, nome: "Nutrição", grau: "Bacharelado", modalidade: "Semipresencial", ativo: true },
    { id: 3010, escola_id: 3, nome: "Gestão Ambiental", grau: "Tecnológico", modalidade: "Semipresencial", ativo: true },
    { id: 3011, escola_id: 3, nome: "Gestão Hospitalar", grau: "Tecnológico", modalidade: "Semipresencial", ativo: true },
    { id: 3012, escola_id: 4, nome: "Arquitetura e Urbanismo", grau: "Bacharelado", modalidade: "Semipresencial", ativo: true },
    { id: 3013, escola_id: 4, nome: "Engenharia de Produção", grau: "Bacharelado", modalidade: "Semipresencial", ativo: true },
    { id: 3014, escola_id: 4, nome: "Engenharia Mecânica", grau: "Bacharelado", modalidade: "Semipresencial", ativo: true },
    { id: 3015, escola_id: 4, nome: "Engenharia Mecânica Automotiva", grau: "Bacharelado", modalidade: "Semipresencial", ativo: true },
    { id: 3016, escola_id: 6, nome: "Agronomia", grau: "Bacharelado", modalidade: "Semipresencial", ativo: true },
    { id: 3017, escola_id: 8, nome: "Ciências Biológicas", grau: "Licenciatura", modalidade: "Semipresencial", ativo: true },
    { id: 3018, escola_id: 8, nome: "Ciências Sociais", grau: "Licenciatura", modalidade: "Semipresencial", ativo: true },
    { id: 3019, escola_id: 8, nome: "Física", grau: "Licenciatura", modalidade: "Semipresencial", ativo: true },
    { id: 3020, escola_id: 8, nome: "Geografia", grau: "Licenciatura", modalidade: "Semipresencial", ativo: true },
    { id: 3021, escola_id: 8, nome: "História", grau: "Licenciatura", modalidade: "Semipresencial", ativo: true },
    { id: 3022, escola_id: 8, nome: "Letras — Português", grau: "Licenciatura", modalidade: "Semipresencial", ativo: true },
    { id: 3023, escola_id: 8, nome: "Matemática", grau: "Licenciatura", modalidade: "Semipresencial", ativo: true },
    { id: 3024, escola_id: 8, nome: "Pedagogia", grau: "Licenciatura", modalidade: "Semipresencial", ativo: true },
    { id: 3025, escola_id: 8, nome: "Serviço Social", grau: "Bacharelado", modalidade: "Semipresencial", ativo: true }
  ],

  EAD: [
    { id: 2001, escola_id: 1, nome: "Análise e Desenvolvimento de Sistemas", grau: "Tecnológico", modalidade: "EAD", ativo: true },
    { id: 2002, escola_id: 1, nome: "Gestão da Tecnologia da Informação", grau: "Tecnológico", modalidade: "EAD", ativo: true },
    { id: 2003, escola_id: 1, nome: "Inteligência Artificial", grau: "Tecnológico", modalidade: "EAD", ativo: true },
    { id: 2004, escola_id: 1, nome: "Segurança da Informação", grau: "Tecnológico", modalidade: "EAD", ativo: true },
    { id: 2005, escola_id: 1, nome: "Sistemas para Internet", grau: "Tecnológico", modalidade: "EAD", ativo: false },
    { id: 2006, escola_id: 2, nome: "Educação Física (Bacharelado)", grau: "Bacharelado", modalidade: "EAD", ativo: false },
    { id: 2007, escola_id: 2, nome: "Educação Física (Licenciatura)", grau: "Licenciatura", modalidade: "EAD", ativo: false },
    { id: 2008, escola_id: 2, nome: "Fisioterapia", grau: "Bacharelado", modalidade: "EAD", ativo: false },
    { id: 2009, escola_id: 3, nome: "Administração", grau: "Bacharelado", modalidade: "EAD", ativo: true },
    { id: 2010, escola_id: 3, nome: "Ciências Contábeis", grau: "Bacharelado", modalidade: "EAD", ativo: true },
    { id: 2011, escola_id: 3, nome: "Comércio Exterior", grau: "Tecnológico", modalidade: "EAD", ativo: true },
    { id: 2012, escola_id: 3, nome: "Gestão Comercial", grau: "Tecnológico", modalidade: "EAD", ativo: true },
    { id: 2013, escola_id: 3, nome: "Gestão de Recursos Humanos", grau: "Tecnológico", modalidade: "EAD", ativo: true },
    { id: 2014, escola_id: 3, nome: "Gestão do Agronegócio", grau: "Tecnológico", modalidade: "EAD", ativo: true },
    { id: 2015, escola_id: 3, nome: "Gestão Financeira", grau: "Tecnológico", modalidade: "EAD", ativo: true },
    { id: 2016, escola_id: 3, nome: "Gestão Pública", grau: "Tecnológico", modalidade: "EAD", ativo: true },
    { id: 2017, escola_id: 3, nome: "Logística", grau: "Tecnológico", modalidade: "EAD", ativo: true },
    { id: 2018, escola_id: 3, nome: "Processos Gerenciais", grau: "Tecnológico", modalidade: "EAD", ativo: true },
    { id: 2019, escola_id: 3, nome: "Gestão Ambiental", grau: "Tecnológico", modalidade: "EAD", ativo: false },
    { id: 2020, escola_id: 3, nome: "Gestão de Negócios Imobiliários", grau: "Tecnológico", modalidade: "EAD", ativo: false },
    { id: 2021, escola_id: 3, nome: "Gestão Hospitalar", grau: "Tecnológico", modalidade: "EAD", ativo: false },
    { id: 2022, escola_id: 4, nome: "Design de Interiores", grau: "Tecnológico", modalidade: "EAD", ativo: true },
    { id: 2023, escola_id: 4, nome: "Gestão da Produção Industrial", grau: "Tecnológico", modalidade: "EAD", ativo: true },
    { id: 2024, escola_id: 4, nome: "Pilotagem Profissional de Aeronaves", grau: "Tecnológico", modalidade: "EAD", ativo: true },
    { id: 2025, escola_id: 4, nome: "Transporte Aéreo", grau: "Tecnológico", modalidade: "EAD", ativo: true },
    { id: 2026, escola_id: 4, nome: "Arquitetura e Urbanismo", grau: "Bacharelado", modalidade: "EAD", ativo: false },
    { id: 2027, escola_id: 4, nome: "Engenharia de Produção", grau: "Bacharelado", modalidade: "EAD", ativo: false },
    { id: 2028, escola_id: 4, nome: "Engenharia Mecânica", grau: "Bacharelado", modalidade: "EAD", ativo: false },
    { id: 2029, escola_id: 4, nome: "Engenharia Mecânica Automotiva", grau: "Bacharelado", modalidade: "EAD", ativo: false },
    { id: 2030, escola_id: 5, nome: "Serviços Jurídicos e Notariais", grau: "Tecnológico", modalidade: "EAD", ativo: true },
    { id: 2031, escola_id: 6, nome: "Agronomia", grau: "Bacharelado", modalidade: "EAD", ativo: false },
    { id: 2032, escola_id: 7, nome: "Design Digital", grau: "Tecnológico", modalidade: "EAD", ativo: true },
    { id: 2033, escola_id: 7, nome: "Jornalismo", grau: "Bacharelado", modalidade: "EAD", ativo: true },
    { id: 2034, escola_id: 7, nome: "Marketing", grau: "Tecnológico", modalidade: "EAD", ativo: true },
    { id: 2035, escola_id: 7, nome: "Mídias Sociais Digitais", grau: "Tecnológico", modalidade: "EAD", ativo: true },
    { id: 2036, escola_id: 8, nome: "Teologia", grau: "Bacharelado", modalidade: "EAD", ativo: true },
    { id: 2037, escola_id: 8, nome: "Ciências Biológicas (Licenciatura)", grau: "Licenciatura", modalidade: "EAD", ativo: false },
    { id: 2038, escola_id: 8, nome: "Ciências Biológicas (Segunda Licenciatura)", grau: "Segunda Licenciatura (SL)", modalidade: "EAD", ativo: false },
    { id: 2039, escola_id: 8, nome: "Ciências Sociais", grau: "Licenciatura", modalidade: "EAD", ativo: false },
    { id: 2040, escola_id: 8, nome: "Física (Licenciatura)", grau: "Licenciatura", modalidade: "EAD", ativo: false },
    { id: 2041, escola_id: 8, nome: "Física (Segunda Licenciatura)", grau: "Segunda Licenciatura (SL)", modalidade: "EAD", ativo: false },
    { id: 2042, escola_id: 8, nome: "Geografia (Licenciatura)", grau: "Licenciatura", modalidade: "EAD", ativo: false },
    { id: 2043, escola_id: 8, nome: "Geografia (Segunda Licenciatura)", grau: "Segunda Licenciatura (SL)", modalidade: "EAD", ativo: false },
    { id: 2044, escola_id: 8, nome: "História (Licenciatura)", grau: "Licenciatura", modalidade: "EAD", ativo: false },
    { id: 2045, escola_id: 8, nome: "História (Segunda Licenciatura)", grau: "Segunda Licenciatura (SL)", modalidade: "EAD", ativo: false },
    { id: 2046, escola_id: 8, nome: "Letras — Português (Licenciatura)", grau: "Licenciatura", modalidade: "EAD", ativo: false },
    { id: 2047, escola_id: 8, nome: "Letras — Português (Segunda Licenciatura)", grau: "Segunda Licenciatura (SL)", modalidade: "EAD", ativo: false },
    { id: 2048, escola_id: 8, nome: "Matemática (Licenciatura)", grau: "Licenciatura", modalidade: "EAD", ativo: false },
    { id: 2049, escola_id: 8, nome: "Matemática (Segunda Licenciatura)", grau: "Segunda Licenciatura (SL)", modalidade: "EAD", ativo: false },
    { id: 2050, escola_id: 8, nome: "Pedagogia (Licenciatura)", grau: "Licenciatura", modalidade: "EAD", ativo: false },
    { id: 2051, escola_id: 8, nome: "Pedagogia (Segunda Licenciatura)", grau: "Segunda Licenciatura (SL)", modalidade: "EAD", ativo: false },
    { id: 2052, escola_id: 8, nome: "Serviço Social", grau: "Bacharelado", modalidade: "EAD", ativo: false }
  ]
};

// Índice plano por ID para lookup rápido (chips, comprovante, mural e JSON do SGBD)
window.AppData.CURSOS_MAP = {};
const _escolasById = {};
window.AppData.ESCOLAS.forEach((e) => {
  _escolasById[e.id] = e.nome;
});

Object.keys(window.AppData.CURSOS_POR_MODALIDADE).forEach((mod) => {
  window.AppData.CURSOS_POR_MODALIDADE[mod].forEach((curso) => {
    window.AppData.CURSOS_MAP[curso.id] = {
      ...curso,
      escola_nome: _escolasById[curso.escola_id] || ''
    };
  });
});
