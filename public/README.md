# Pré-Formação Docente · Mentes que Aprendem Diferente (Front-end)

Front-end leve e acessível desenvolvido em **HTML5, Tailwind CSS e Alpine.js**, pronto para rodar no navegador em **Android, iOS e Desktop** e estruturado para integração direta com **Node.js + PostgreSQL**.

## Estrutura de Arquivos

```
public/
├── index.html
├── css/
│   └── styles.css
├── js/
│   ├── data/
│   │   ├── escolas-cursos.js         # 19 Unidades + 3 Modalidades (Presencial: 59, Semipresencial: 25, EAD: 45)
│   │   └── estacoes-data.js          # Zorps, Gangorra, áudio/imagem de referência da Estação 3 e mocks do Mural
│   ├── services/
│   │   └── storage-service.js        # Persistência local isolada para futura troca por fetch()
│   ├── utils/
│   │   ├── canvas-helper.js          # Desenho com Pointer Events (Android, iOS e Desktop)
│   │   └── audio-recorder.js         # Gravador 30s (iOS/Android) + compressão de foto
│   └── app.js
└── assets/
    ├── audio/
    │   └── COLOQUE_AQUI_estacao-3.txt
    └── img/
        └── COLOQUE_AQUI_estacao-3-resultado.txt
```

## Como conectar o áudio e a imagem oficial da Estação 3

1. Salve o áudio oficial em: `public/assets/audio/estacao-3.mp3`
2. Salve a imagem de como o desenho deveria ficar em: `public/assets/img/estacao-3-resultado.png`

Enquanto esses arquivos não estiverem nas pastas, a Estação 3 usa automaticamente o áudio de demonstração em português e o desenho de referência em SVG correspondente.
