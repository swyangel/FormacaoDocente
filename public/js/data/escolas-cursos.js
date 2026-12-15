/**
 * Catálogo normalizado de Escolas e Cursos.
 * Os IDs seguem padrão pronto para mapeamento direto em tabelas relacionais
 * no PostgreSQL (tabela `escolas` e tabela `cursos` com FK `escola_id`).
 *
 * Para atualizar com a lista oficial da instituição, basta editar este arquivo
 * mantendo o formato { id, nome, cursos: [{ id, nome }] }.
 */
window.AppData = window.AppData || {};

window.AppData.ESCOLAS = [
  {
    id: 1,
    codigo: 'ESC_TEC',
    nome: 'Escola de Tecnologia e Computação',
    cursos: [
      { id: 101, nome: 'Análise e Desenvolvimento de Sistemas' },
      { id: 102, nome: 'Ciência da Computação' },
      { id: 103, nome: 'Engenharia de Software' },
      { id: 104, nome: 'Sistemas de Informação' },
      { id: 105, nome: 'Redes de Computadores e Cibersegurança' },
      { id: 106, nome: 'Ciência de Dados e Inteligência Artificial' }
    ]
  },
  {
    id: 2,
    codigo: 'ESC_SAU',
    nome: 'Escola de Saúde e Bem-Estar',
    cursos: [
      { id: 201, nome: 'Biomedicina' },
      { id: 202, nome: 'Educação Física' },
      { id: 203, nome: 'Enfermagem' },
      { id: 204, nome: 'Farmácia' },
      { id: 205, nome: 'Fisioterapia' },
      { id: 206, nome: 'Medicina' },
      { id: 207, nome: 'Medicina Veterinária' },
      { id: 208, nome: 'Nutrição' },
      { id: 209, nome: 'Odontologia' },
      { id: 210, nome: 'Psicologia' }
    ]
  },
  {
    id: 3,
    codigo: 'ESC_DIR_NEG',
    nome: 'Escola de Direito, Gestão e Negócios',
    cursos: [
      { id: 301, nome: 'Administração' },
      { id: 302, nome: 'Ciências Contábeis' },
      { id: 303, nome: 'Direito' },
      { id: 304, nome: 'Economia' },
      { id: 305, nome: 'Gestão Comercial' },
      { id: 306, nome: 'Gestão de Recursos Humanos' },
      { id: 307, nome: 'Logística' },
      { id: 308, nome: 'Marketing' }
    ]
  },
  {
    id: 4,
    codigo: 'ESC_ENG',
    nome: 'Escola de Engenharias e Arquitetura',
    cursos: [
      { id: 401, nome: 'Arquitetura e Urbanismo' },
      { id: 402, nome: 'Engenharia Civil' },
      { id: 403, nome: 'Engenharia de Produção' },
      { id: 404, nome: 'Engenharia Elétrica' },
      { id: 405, nome: 'Engenharia Mecânica' },
      { id: 406, nome: 'Engenharia Química' }
    ]
  },
  {
    id: 5,
    codigo: 'ESC_HUM_EDU',
    nome: 'Escola de Humanidades e Educação',
    cursos: [
      { id: 501, nome: 'Ciências Biológicas (Licenciatura)' },
      { id: 502, nome: 'História' },
      { id: 503, nome: 'Letras' },
      { id: 504, nome: 'Matemática (Licenciatura)' },
      { id: 505, nome: 'Pedagogia' },
      { id: 506, nome: 'Serviço Social' },
      { id: 507, nome: 'Teologia' }
    ]
  },
  {
    id: 6,
    codigo: 'ESC_COM_ART',
    nome: 'Escola de Comunicação, Design e Artes',
    cursos: [
      { id: 601, nome: 'Design' },
      { id: 602, nome: 'Design Gráfico' },
      { id: 603, nome: 'Jornalismo' },
      { id: 604, nome: 'Produção Audiovisual' },
      { id: 605, nome: 'Publicidade e Propaganda' },
      { id: 606, nome: 'Relações Públicas' }
    ]
  }
];
