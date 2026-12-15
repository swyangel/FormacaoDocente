# Pré-Formação Docente · Mentes que Aprendem Diferente (Front-end)

Front-end leve e acessível desenvolvido em **HTML5, Tailwind CSS e Alpine.js**, pronto para rodar no navegador em **Android, iOS e Desktop** e estruturado para integração direta com **Node.js + PostgreSQL**.

## Estrutura de Arquivos

```
public/
├── index.html                        # Aplicação única (Home, 4 Estações, Última Parada, Comprovante e Mural)
├── css/
│   └── styles.css                    # Cores do protótipo, fontes, acessibilidade (>=16px iOS) e @media print
├── js/
│   ├── data/
│   │   ├── escolas-cursos.js         # Catálogo normalizado de Escolas e Cursos (IDs prontos para o SGBD)
│   │   └── estacoes-data.js          # Zorps, níveis da Gangorra, caminho do áudio e exemplos do Mural
│   ├── services/
│   │   └── storage-service.js        # Persistência local (localStorage) isolada para futura troca por fetch()
│   ├── utils/
│   │   ├── canvas-helper.js          # Desenho com Pointer Events (Android, iOS e Desktop)
│   │   └── audio-recorder.js         # Gravador 30s (audio/mp4 no iOS e audio/webm no Android) + compressão de foto
│   └── app.js                        # Controlador Alpine.js
└── assets/
    └── audio/
        └── COLOQUE_AQUI_estacao-3.txt
```

## Como testar localmente

1. **Rápido:** abra `public/index.html` direto no navegador.
2. **Recomendado (para testar o microfone na Estação 4 e no celular):** use a extensão **Live Server** do VS Code ou rode:
   ```bash
   npx serve public
   ```

## Como conectar o áudio oficial da Estação 3

Salve o arquivo de áudio como `public/assets/audio/estacao-3.mp3`.
O player foi construído **sem barra de retrocesso**: permite apenas iniciar, pausar e continuar de onde parou.

## Como editar Escolas e Cursos (SGBD)

Edite `public/js/data/escolas-cursos.js`. O formulário da Última Parada não aceita texto livre para curso: o professor seleciona primeiro a **Escola** (`escola_id`) e depois o **Curso** (`curso_id`) correspondente.

## Payload JSON enviado para o futuro Back-end

Em `public/js/services/storage-service.js`, o método `salvarEnvioFinal(payload)` já monta o objeto pronto para `POST /api/passaporte`:

```json
{
  "protocolo": "FD-2026-48219",
  "criado_em": "2026-12-15T16:10:00.000Z",
  "nome": "Nome do Docente",
  "escola_id": 1,
  "escola_nome": "Escola de Tecnologia e Computação",
  "curso_id": 101,
  "curso_nome": "Análise e Desenvolvimento de Sistemas",
  "pcd": false,
  "pcd_detalhes": "",
  "aceite_lgpd": true,
  "avaliacao_estacoes": {
    "estacao1": "facil",
    "estacao2": "facil",
    "estacao3": "dificil",
    "estacao4": "neutro"
  },
  "mudanca_caminho": "Texto da mudança escolhida...",
  "carimbos_concluidos": 4,
  "respostas_estacoes": { "...": "..." }
}
```
