/**
 * Dados estáticos das 4 estações, opções de reflexão, escala emocional e
 * registros iniciais fictícios para demonstração do Mural do Grupo.
 */
window.AppData = window.AppData || {};

window.AppData.EMOJIS_SENTIMENTO = [
  { valor: 1, emoji: '😟', label: 'Muito desconfortável ou frustrado' },
  { valor: 2, emoji: '😕', label: 'Um pouco desconfortável' },
  { valor: 3, emoji: '😐', label: 'Neutro' },
  { valor: 4, emoji: '🙂', label: 'Confortável' },
  { valor: 5, emoji: '😄', label: 'Muito bem ou animado' }
];

// Metadados das 4 estações (cores e textos fiéis ao protótipo)
window.AppData.ESTACOES_META = [
  {
    id: 'estacao1',
    numero: 1,
    tempo: '3 MIN',
    titulo: 'Aprender sem explicação',
    tags: 'Visual · padrões · imagens',
    corBg: '#122D7B',
    corTexto: '#FFFFFF',
    corTint: '#EEF2FA'
  },
  {
    id: 'estacao2',
    numero: 2,
    tempo: '4 MIN',
    titulo: 'Mão na massa',
    tags: 'Tátil · concreto · tentativa e erro',
    corBg: '#007A2F',
    corTexto: '#FFFFFF',
    corTint: '#EBF6EE'
  },
  {
    id: 'estacao3',
    numero: 3,
    tempo: '4 MIN',
    titulo: 'Só ouvindo',
    tags: 'Auditivo · sem imagem, sem texto',
    corBg: '#A60B0B',
    corTexto: '#FFFFFF',
    corTint: '#FCEEEE'
  },
  {
    id: 'estacao4',
    numero: 4,
    tempo: '3 MIN',
    titulo: 'Outras formas de responder',
    tags: 'Texto · voz · desenho · objeto',
    corBg: '#FFCB05',
    corTexto: '#1F1B18',
    corTint: '#FFF9DB'
  }
];

// =========================================================================
// ESTAÇÃO 1: ZORPS (SVGs grandes e acessíveis)
// Regra: Figura fechada com exatamente 1 ponto dentro. Cor e tamanho não importam.
// =========================================================================
window.AppData.ZORP_EXEMPLOS_SIM = [
  {
    id: 'ex-s1',
    shape: 'circle',
    dots: 1,
    stroke: '#16337E',
    fill: '#DCE6F7',
    alt: 'Círculo azul fechado com um ponto no centro'
  },
  {
    id: 'ex-s2',
    shape: 'triangle',
    dots: 1,
    stroke: '#A60B0B',
    fill: '#F8DFDF',
    alt: 'Triângulo vermelho fechado com um ponto no centro'
  },
  {
    id: 'ex-s3',
    shape: 'star',
    dots: 1,
    stroke: '#D99B00',
    fill: '#FDF2C8',
    alt: 'Estrela amarela fechada com um ponto no centro'
  }
];

window.AppData.ZORP_EXEMPLOS_NAO = [
  {
    id: 'ex-n1',
    shape: 'circle',
    dots: 2,
    stroke: '#16337E',
    fill: '#DCE6F7',
    alt: 'Círculo azul fechado com dois pontos dentro'
  },
  {
    id: 'ex-n2',
    shape: 'triangle',
    dots: 0,
    stroke: '#A60B0B',
    fill: '#F8DFDF',
    alt: 'Triângulo vermelho fechado sem nenhum ponto'
  },
  {
    id: 'ex-n3',
    shape: 'open-c',
    dots: 1,
    stroke: '#007A2F',
    fill: 'none',
    alt: 'Círculo verde aberto em formato de C com um ponto'
  },
  {
    id: 'ex-n4',
    shape: 'square',
    dots: 3,
    stroke: '#6B1D3B',
    fill: '#F3DDE5',
    alt: 'Quadrado vinho fechado com três pontos dentro'
  }
];

window.AppData.ZORP_DESAFIOS = [
  {
    id: 'z1',
    shape: 'hexagon',
    dots: 1,
    stroke: '#007A2F',
    fill: '#DCF2E4',
    isZorp: true,
    alt: 'Hexágono verde fechado com um ponto no centro'
  },
  {
    id: 'z2',
    shape: 'open-v',
    dots: 1,
    stroke: '#A60B0B',
    fill: 'none',
    isZorp: false,
    alt: 'Figura vermelha aberta em formato de V com um ponto'
  },
  {
    id: 'z3',
    shape: 'star',
    dots: 2,
    stroke: '#16337E',
    fill: '#DCE6F7',
    isZorp: false,
    alt: 'Estrela azul fechada com dois pontos dentro'
  },
  {
    id: 'z4',
    shape: 'square',
    dots: 1,
    stroke: '#D99B00',
    fill: '#FDF2C8',
    isZorp: true,
    alt: 'Quadrado amarelo fechado com um ponto no centro'
  },
  {
    id: 'z5',
    shape: 'circle',
    dots: 0,
    stroke: '#6B1D3B',
    fill: '#F3DDE5',
    isZorp: false,
    alt: 'Círculo vinho fechado sem nenhum ponto'
  },
  {
    id: 'z6',
    shape: 'open-u',
    dots: 1,
    stroke: '#0D9488',
    fill: 'none',
    isZorp: false,
    alt: 'Figura verde-água aberta em formato de U com um ponto'
  },
  {
    id: 'z7',
    shape: 'triangle',
    dots: 1,
    stroke: '#16337E',
    fill: '#DCE6F7',
    isZorp: true,
    alt: 'Triângulo azul fechado com um ponto no centro'
  },
  {
    id: 'z8',
    shape: 'circle',
    dots: 3,
    stroke: '#A60B0B',
    fill: '#F8DFDF',
    isZorp: false,
    alt: 'Círculo vermelho fechado com três pontos dentro'
  }
];

/**
 * Gera o markup SVG grande e nítido para qualquer figura Zorp.
 */
window.AppData.renderZorpSVG = function (item, sizeClass = 'w-20 h-20') {
  const s = item.stroke;
  const f = item.fill;
  let shapeMarkup = '';

  switch (item.shape) {
    case 'circle':
      shapeMarkup = `<circle cx="50" cy="50" r="36" fill="${f}" stroke="${s}" stroke-width="6" />`;
      break;
    case 'triangle':
      shapeMarkup = `<polygon points="50,14 86,82 14,82" fill="${f}" stroke="${s}" stroke-width="6" stroke-linejoin="round" />`;
      break;
    case 'star':
      shapeMarkup = `<polygon points="50,11 61,37 89,39 67,58 74,86 50,71 26,86 33,58 11,39 39,37" fill="${f}" stroke="${s}" stroke-width="5.5" stroke-linejoin="round" />`;
      break;
    case 'square':
      shapeMarkup = `<rect x="17" y="17" width="66" height="66" rx="10" fill="${f}" stroke="${s}" stroke-width="6" />`;
      break;
    case 'hexagon':
      shapeMarkup = `<polygon points="50,12 83,31 83,69 50,88 17,69 17,31" fill="${f}" stroke="${s}" stroke-width="6" stroke-linejoin="round" />`;
      break;
    case 'open-c':
      shapeMarkup = `<path d="M 76 26 A 35 35 0 1 0 76 74" fill="none" stroke="${s}" stroke-width="6.5" stroke-linecap="round" />`;
      break;
    case 'open-v':
      shapeMarkup = `<path d="M 18 18 L 50 82 L 82 18" fill="none" stroke="${s}" stroke-width="6.5" stroke-linecap="round" stroke-linejoin="round" />`;
      break;
    case 'open-u':
      shapeMarkup = `<path d="M 22 18 L 22 54 A 28 28 0 0 0 78 54 L 78 18" fill="none" stroke="${s}" stroke-width="6.5" stroke-linecap="round" />`;
      break;
  }

  let dotsMarkup = '';
  const cyCenter = item.shape === 'triangle' ? 60 : item.shape === 'open-v' ? 54 : 50;

  if (item.dots === 1) {
    dotsMarkup = `<circle cx="50" cy="${cyCenter}" r="6" fill="${s}" />`;
  } else if (item.dots === 2) {
    dotsMarkup = `
      <circle cx="38" cy="${cyCenter}" r="5.5" fill="${s}" />
      <circle cx="62" cy="${cyCenter}" r="5.5" fill="${s}" />
    `;
  } else if (item.dots === 3) {
    dotsMarkup = `
      <circle cx="50" cy="${cyCenter - 10}" r="5" fill="${s}" />
      <circle cx="38" cy="${cyCenter + 8}" r="5" fill="${s}" />
      <circle cx="62" cy="${cyCenter + 8}" r="5" fill="${s}" />
    `;
  }

  return `<svg viewBox="0 0 100 100" class="${sizeClass} mx-auto shrink-0" role="img" aria-label="${item.alt}">
    ${shapeMarkup}
    ${dotsMarkup}
  </svg>`;
};

// =========================================================================
// ESTAÇÃO 2: GANGORRA (4 Níveis com física real de torque: peso × distância)
// Posições: esquerda (-4, -3, -2, -1) | direita (+1, +2, +3, +4)
// =========================================================================
window.AppData.GANGORRA_NIVEIS = [
  {
    nivel: 1,
    dica: 'Coloque o bloco verde na posição certa para nivelar a barra.',
    fixos: [{ pos: -2, weight: 2 }],
    pecasUsuario: [{ id: 'n1-p1', weight: 2 }]
  },
  {
    nivel: 2,
    dica: 'Agora o peso mudou! Distância também faz diferença.',
    fixos: [{ pos: -3, weight: 2 }],
    pecasUsuario: [{ id: 'n2-p1', weight: 3 }]
  },
  {
    nivel: 3,
    dica: 'Use os dois blocos verdes para compensar os pesos da esquerda.',
    fixos: [
      { pos: -4, weight: 1 },
      { pos: -2, weight: 2 }
    ],
    pecasUsuario: [
      { id: 'n3-p1', weight: 2 },
      { id: 'n3-p2', weight: 1 }
    ]
  },
  {
    nivel: 4,
    dica: 'Último desafio: distribua os dois blocos para zerar o equilíbrio.',
    fixos: [{ pos: -4, weight: 3 }],
    pecasUsuario: [
      { id: 'n4-p1', weight: 2 },
      { id: 'n4-p2', weight: 2 }
    ]
  }
];

// =========================================================================
// ESTAÇÃO 3: SÓ OUVINDO (Áudio oficial + imagem do resultado esperado)
// =========================================================================
window.AppData.ESTACAO3_AUDIO_PATH = './assets/audio/estacao-3.mp3';
window.AppData.ESTACAO3_RESULTADO_IMG_PATH = './assets/img/estacao-3-resultado.png';

// Roteiro falado caso o arquivo estacao-3.mp3 ainda não tenha sido colocado na pasta
window.AppData.ESTACAO3_DEMO_ROTEIRO = [
  'Prepare-se para desenhar seguindo apenas a minha voz. Você pode pausar se precisar, mas não poderá voltar.',
  'Passo um: no centro da área de desenho, faça um quadrado médio.',
  'Passo dois: exatamente em cima desse quadrado, desenhe um triângulo apontando para cima, encostando na borda superior.',
  'Passo três: do lado esquerdo do quadrado, bem próximo a ele, desenhe um círculo pequeno.',
  'Passo quatro: dentro do quadrado, na parte inferior direita, desenhe um retângulo vertical estreito.',
  'Passo cinco: no canto superior direito da tela, longe das outras formas, faça um sol com cinco traços ao redor.',
  'Fim das instruções. Agora você pode concluir o seu desenho e comparar com o resultado esperado.'
];

/**
 * SVG de referência que corresponde exatamente ao roteiro de demonstração acima.
 * Quando você salvar a imagem oficial em public/assets/img/estacao-3-resultado.png,
 * ela será exibida automaticamente no lugar deste SVG.
 */
window.AppData.renderEstacao3ReferenciaSVG = function () {
  return `<svg viewBox="0 0 320 220" class="w-full h-full max-h-60 mx-auto" role="img" aria-label="Desenho de referência esperado: um quadrado médio no centro, um triângulo apontando para cima encostado na borda superior do quadrado, um círculo pequeno ao lado esquerdo do quadrado, um retângulo vertical estreito na parte inferior direita dentro do quadrado e um sol com cinco traços no canto superior direito.">
    <rect x="0" y="0" width="320" height="220" fill="#FFFFFF" />
    <rect x="115" y="102" width="90" height="90" fill="none" stroke="#1F1B18" stroke-width="4" stroke-linejoin="round" />
    <polygon points="160,36 205,102 115,102" fill="none" stroke="#1F1B18" stroke-width="4" stroke-linejoin="round" />
    <circle cx="80" cy="147" r="22" fill="none" stroke="#1F1B18" stroke-width="4" />
    <rect x="172" y="142" width="22" height="50" fill="none" stroke="#1F1B18" stroke-width="3.5" />
    <g stroke="#A60B0B" stroke-width="3.5" stroke-linecap="round">
      <circle cx="268" cy="52" r="14" fill="none" />
      <line x1="268" y1="24" x2="268" y2="33" />
      <line x1="294" y1="43" x2="285" y2="46" />
      <line x1="284" y1="74" x2="278" y2="66" />
      <line x1="252" y1="74" x2="258" y2="66" />
      <line x1="242" y1="43" x2="251" y2="46" />
    </g>
  </svg>`;
};

// =========================================================================
// MURAL DO GRUPO: Exemplos iniciais com Unidade, Modalidade e múltiplos cursos
// =========================================================================
window.AppData.MURAL_MOCKS = [
  {
    protocolo: 'FD-2026-10421',
    nome: 'Profa. Mariana Silveira',
    unidade_id: 1,
    unidade_nome: 'ULBRA Canoas (RS)',
    escola_ids: [1],
    curso_ids: [2001, 1002, 3002],
    cursos: [
      { id: 2001, nome: 'Análise e Desenvolvimento de Sistemas', modalidade: 'EAD', escola_id: 1, escola_nome: 'Tecnologia e Computação' },
      { id: 1002, nome: 'Ciência da Computação', modalidade: 'Presencial', escola_id: 1, escola_nome: 'Tecnologia e Computação' },
      { id: 3002, nome: 'Engenharia de Software', modalidade: 'Semipresencial', escola_id: 1, escola_nome: 'Tecnologia e Computação' }
    ],
    mudanca_caminho: 'Antes de mostrar a sintaxe formal de SQL, vou trazer exemplos visuais de tabelas reais para os alunos deduzirem as chaves por conta própria.',
    avaliacao_estacoes: { estacao1: 'facil', estacao2: 'facil', estacao3: 'dificil', estacao4: 'neutro' },
    criado_em: '2026-12-10T14:20:00.000Z'
  },
  {
    protocolo: 'FD-2026-10438',
    nome: 'Prof. Ricardo Alencar',
    unidade_id: 10,
    unidade_nome: 'CEULP / ULBRA Palmas (TO)',
    escola_ids: [2],
    curso_ids: [3008, 3004],
    cursos: [
      { id: 3008, nome: 'Fisioterapia', modalidade: 'Semipresencial', escola_id: 2, escola_nome: 'Saúde e Bem-Estar' },
      { id: 3004, nome: 'Educação Física (Bacharelado)', modalidade: 'Semipresencial', escola_id: 2, escola_nome: 'Saúde e Bem-Estar' }
    ],
    mudanca_caminho: 'Vou disponibilizar os estudos de caso clínicos também em áudio curto de 2 minutos, além do PDF tradicional, mantendo o mesmo nível de exigência na análise.',
    avaliacao_estacoes: { estacao1: 'neutro', estacao2: 'facil', estacao3: 'neutro', estacao4: 'facil' },
    criado_em: '2026-12-11T09:45:00.000Z'
  },
  {
    protocolo: 'FD-2026-10452',
    nome: 'Profa. Camila Nogueira',
    unidade_id: 8,
    unidade_nome: 'ULBRA Torres (RS)',
    escola_ids: [5, 3],
    curso_ids: [1039, 2009],
    cursos: [
      { id: 1039, nome: 'Direito', modalidade: 'Presencial', escola_id: 5, escola_nome: 'Direito e Ciências Jurídicas' },
      { id: 2009, nome: 'Administração', modalidade: 'EAD', escola_id: 3, escola_nome: 'Negócios e Gestão' }
    ],
    mudanca_caminho: 'Em uma das atividades avaliativas, vou permitir entregar um fluxograma visual comentado em áudio de 1 minuto no lugar de uma resenha longa.',
    avaliacao_estacoes: { estacao1: 'dificil', estacao2: 'neutro', estacao3: 'facil', estacao4: 'facil' },
    criado_em: '2026-12-12T18:10:00.000Z'
  },
  {
    protocolo: 'FD-2026-10467',
    nome: 'Prof. Eduardo Tavares',
    unidade_id: 9,
    unidade_nome: 'CEULM / ULBRA Manaus (AM)',
    escola_ids: [4],
    curso_ids: [3013, 3014],
    cursos: [
      { id: 3013, nome: 'Engenharia de Produção', modalidade: 'Semipresencial', escola_id: 4, escola_nome: 'Engenharias, Arquitetura e Aviação' },
      { id: 3014, nome: 'Engenharia Mecânica', modalidade: 'Semipresencial', escola_id: 4, escola_nome: 'Engenharias, Arquitetura e Aviação' }
    ],
    mudanca_caminho: 'Na aula de resistência dos materiais, vou começar com 10 minutos de simulação interativa para os estudantes testarem cargas antes da dedução das fórmulas.',
    avaliacao_estacoes: { estacao1: 'facil', estacao2: 'facil', estacao3: 'dificil', estacao4: 'neutro' },
    criado_em: '2026-12-13T11:30:00.000Z'
  },
  {
    protocolo: 'FD-2026-10489',
    nome: 'Profa. Helena Duarte',
    unidade_id: 13,
    unidade_nome: 'ULBRA Digital / EAD (Polos)',
    escola_ids: [8],
    curso_ids: [3024, 3022],
    cursos: [
      { id: 3024, nome: 'Pedagogia', modalidade: 'Semipresencial', escola_id: 8, escola_nome: 'Humanidades, Educação e Teologia' },
      { id: 3022, nome: 'Letras — Português', modalidade: 'Semipresencial', escola_id: 8, escola_nome: 'Humanidades, Educação e Teologia' }
    ],
    mudanca_caminho: 'Vou revisar minhas orientações faladas em aula e sempre deixar os passos principais visíveis em tópicos curtos na tela para não sobrecarregar a memória auditiva.',
    avaliacao_estacoes: { estacao1: 'neutro', estacao2: 'neutro', estacao3: 'dificil', estacao4: 'facil' },
    criado_em: '2026-12-14T16:05:00.000Z'
  }
];
