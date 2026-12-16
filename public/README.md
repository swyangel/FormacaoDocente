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
│   │   ├── escolas-cursos.js         # 19 Unidades (12 Campi + 6 Faculdades de Medicina + EAD) + 3 Modalidades separadas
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
2. **Recomendado (para testar o microfone na Estação 4 e no celular):** use **Live Server** do VS Code ou rode:
   ```bash
   npx serve public
   ```

## Unidades e Múltiplos Cursos (SGBD)

- **Unidade (`unidade_id`):** seleção obrigatória entre os 12 campi ULBRA, as 6 Faculdades ULBRA Medicina (Canoas, Porto Alegre, Manaus, Palmas, Santarém e São Jerônimo) e `ULBRA Digital / EAD (Polos)`.
- **Cursos (`curso_ids`):** seleção múltipla com busca instantânea e agrupamento pelas 8 Escolas, contendo todos os **65 cursos em atividade** (mais opção para revelar os **13 cursos em extinção** com turmas em andamento). Não aceita texto livre para cadastro.

## Payload JSON enviado para o futuro Back-end

Em `public/js/services/storage-service.js`, o método `salvarEnvioFinal(payload)` monta o JSON pronto para `POST /api/passaporte` (compatível com tabela associativa N:N `passaporte_cursos`):

```json
{
  "protocolo": "FD-2026-48219",
  "criado_em": "2026-12-15T16:10:00.000Z",
  "nome": "Nome do Docente",
  "unidade_id": 1,
  "unidade_nome": "ULBRA Canoas (RS)",
  "cod_ies": 449,
  "escola_ids": [1, 4],
  "curso_ids": [101, 102, 405],
  "cursos": [
    { "id": 101, "nome": "Análise e Desenvolvimento de Sistemas", "grau": "Tecnológico", "escola_id": 1, "escola_nome": "Tecnologia e Computação" }
  ],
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
