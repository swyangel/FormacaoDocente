/**
 * Camada de serviço de persistência.
 * Atualmente salva no localStorage do navegador para funcionar sem back-end.
 * Quando o servidor Node.js + PostgreSQL estiver pronto, basta substituir os
 * métodos `salvarEnvioFinal` e `listarMural` por chamadas `fetch('/api/...')`.
 */
window.AppServices = window.AppServices || {};

(function () {
  const KEY_PROGRESSO = 'fd_passaporte_progresso_v3';
  const KEY_MURAL = 'fd_mural_envios_v3';
  const KEY_ULTIMO_COMPROVANTE = 'fd_ultimo_comprovante_v3';

  function gerarProtocolo() {
    const ano = new Date().getFullYear();
    const aleatorio = Math.floor(10000 + Math.random() * 90000);
    return `FD-${ano}-${aleatorio}`;
  }

  window.AppServices.Storage = {
    carregarProgresso() {
      try {
        const raw = localStorage.getItem(KEY_PROGRESSO);
        return raw ? JSON.parse(raw) : null;
      } catch (e) {
        console.warn('Não foi possível ler progresso local:', e);
        return null;
      }
    },

    salvarProgresso(estado) {
      try {
        localStorage.setItem(KEY_PROGRESSO, JSON.stringify(estado));
      } catch (e) {
        console.warn('Limite do localStorage atingido ou bloqueado:', e);
      }
    },

    limparProgresso() {
      localStorage.removeItem(KEY_PROGRESSO);
      localStorage.removeItem(KEY_ULTIMO_COMPROVANTE);
    },

    carregarComprovante() {
      try {
        const raw = localStorage.getItem(KEY_ULTIMO_COMPROVANTE);
        return raw ? JSON.parse(raw) : null;
      } catch (e) {
        return null;
      }
    },

    /**
     * Monta e persiste o payload final normalizado (pronto para API REST + PostgreSQL N:N).
     */
    async salvarEnvioFinal(payload) {
      const registro = {
        protocolo: gerarProtocolo(),
        criado_em: new Date().toISOString(),
        ...payload
      };

      // FUTURO BACK-END (Node.js + Express/Fastify + PostgreSQL):
      // const resp = await fetch('/api/passaporte', {
      //   method: 'POST',
      //   headers: { 'Content-Type': 'application/json' },
      //   body: JSON.stringify(registro)
      // });
      // return await resp.json();

      try {
        localStorage.setItem(KEY_ULTIMO_COMPROVANTE, JSON.stringify(registro));

        // Adiciona também ao mural local do grupo
        const muralAtual = this.listarMuralLocal();
        muralAtual.unshift({
          protocolo: registro.protocolo,
          nome: registro.nome,
          unidade_id: registro.unidade_id,
          unidade_nome: registro.unidade_nome,
          escola_ids: registro.escola_ids,
          curso_ids: registro.curso_ids,
          cursos: registro.cursos,
          mudanca_caminho: registro.mudanca_caminho,
          avaliacao_estacoes: registro.avaliacao_estacoes,
          criado_em: registro.criado_em,
          proprio: true
        });
        localStorage.setItem(KEY_MURAL, JSON.stringify(muralAtual));
      } catch (e) {
        console.warn('Erro ao salvar comprovante localmente:', e);
      }

      return registro;
    },

    listarMuralLocal() {
      try {
        const raw = localStorage.getItem(KEY_MURAL);
        return raw ? JSON.parse(raw) : [];
      } catch (e) {
        return [];
      }
    },

    listarMuralCompleto() {
      const locais = this.listarMuralLocal();
      const mocks = window.AppData.MURAL_MOCKS || [];
      return [...locais, ...mocks];
    }
  };
})();
