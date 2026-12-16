/**
 * Aplicação Principal - Pré-Formação Docente: Mentes que Aprendem Diferente
 * Framework leve: Alpine.js 3
 */
function formacaoApp() {
  return {
    // Navegação: 'home' | 'estacao1' | 'estacao2' | 'estacao3' | 'estacao4' | 'ultima' | 'comprovante' | 'mural'
    view: 'home',
    liveAnnouncement: '',

    // Referências de dados estáticos
    unidades: window.AppData.UNIDADES,
    escolas: window.AppData.ESCOLAS,
    modalidades: window.AppData.MODALIDADES,
    estacoesMeta: window.AppData.ESTACOES_META,
    emojis: window.AppData.EMOJIS_SENTIMENTO,
    zorpExemplosSim: window.AppData.ZORP_EXEMPLOS_SIM,
    zorpExemplosNao: window.AppData.ZORP_EXEMPLOS_NAO,
    demoRoteiroEst3: window.AppData.ESTACAO3_DEMO_ROTEIRO,

    // Controle de carimbos do Passaporte
    carimbos: {
      estacao1: false,
      estacao2: false,
      estacao3: false,
      estacao4: false
    },

    // =====================================================================
    // ESTADO ESTAÇÃO 1: APRENDER SEM EXPLICAÇÃO (ZORPS)
    // =====================================================================
    est1: {
      itens: [],
      iniciadoEm: null,
      tempoSegundos: 0,
      tentativasErradas: 0,
      desistiu: false,
      concluidoDesafio: false,
      erroCardId: null,
      palavra: '',
      reacao: '',
      sentimento: null
    },

    // =====================================================================
    // ESTADO ESTAÇÃO 2: MÃO NA MASSA (GANGORRA)
    // =====================================================================
    est2: {
      nivelAtualIdx: 0,
      pecasColocadas: {}, // { [slotPos]: { id, weight } }
      pecaSelecionadaId: null,
      iniciadoEm: null,
      tempoSegundos: 0,
      abriuManual: 0,
      modalManualAberto: false,
      nivelEquilibrado: false,
      concluidoDesafio: false,
      escalaIntuitivo: null,
      quandoTeoria: '',
      sentimento: null
    },

    // =====================================================================
    // ESTADO ESTAÇÃO 3: SÓ OUVINDO (ÁUDIO SEM VOLTAR + DESENHO)
    // =====================================================================
    est3: {
      usandoDemoTTS: false,
      audioStatus: 'idle', // 'idle' | 'playing' | 'paused' | 'ended'
      progressoPercent: 0,
      tempoAtualTexto: '00:00',
      duracaoTexto: '--:--',
      ultimoTempoSeguro: 0,
      pausas: 0,
      demoPassoAtual: 0,
      mostrarTranscricaoPcD: false,
      desenhouNoPapel: false,
      canvasTemTraco: false,
      corPincel: '#1F1B18',
      borrachaAtiva: false,
      desenhoPreview: '',
      concluidoDesafio: false,
      escalaDificuldade: null,
      oQueFaltou: '',
      sentimento: null,
      _pad: null,
      _audioEl: null,
      _ttsTimer: null
    },

    // =====================================================================
    // ESTADO ESTAÇÃO 4: OUTRAS FORMAS DE RESPONDER
    // =====================================================================
    est4: {
      conceito: '',
      modo: '', // 'falando' | 'desenhando' | 'escrevendo' | 'mostrando'
      // Falando (30s)
      gravando: false,
      segundosRestantes: 30,
      audioUrl: '',
      audioDuracao: 0,
      erroMicrofone: '',
      _recorder: null,
      _recInterval: null,
      // Desenhando
      canvasTemTraco: false,
      corPincel: '#1F1B18',
      borrachaAtiva: false,
      desenhoDataUrl: '',
      _pad: null,
      // Escrevendo
      textoResposta: '',
      // Mostrando
      fotoDataUrl: '',
      fotoNome: '',
      // Pós-resposta e reflexão
      concluidoDesafio: false,
      motivoEscolha: '',
      sentimento: null
    },

    // =====================================================================
    // ESTADO ÚLTIMA PARADA: PENSE NA SUA DISCIPLINA
    // =====================================================================
    ultima: {
      avaliacoes: {
        estacao1: '',
        estacao2: '',
        estacao3: '',
        estacao4: ''
      },
      mudancaCaminho: '',
      nome: '',
      unidadeId: '',
      modalidadeAba: window.AppData.MODALIDADES[0] || 'Presencial',
      cursoIds: [],
      buscaCurso: '',
      filtroEscolaForm: '',
      mostrarExtincao: false,
      precisaApoioPcD: false,
      detalhesApoioPcD: '',
      aceiteLgpd: false,
      erroValidacao: '',
      enviando: false
    },

    // Comprovante e Mural
    comprovante: null,
    muralItens: [],
    muralFiltroUnidadeId: '',
    muralFiltroEscolaId: '',

    // =====================================================================
    // INICIALIZAÇÃO
    // =====================================================================
    init() {
      this.resetarItensZorp();

      const salvo = window.AppServices.Storage.carregarProgresso();
      if (salvo) {
        if (salvo.carimbos) this.carimbos = { ...this.carimbos, ...salvo.carimbos };
        if (salvo.est1) this.est1 = { ...this.est1, ...salvo.est1, erroCardId: null };
        if (salvo.est2) {
          this.est2 = {
            ...this.est2,
            ...salvo.est2,
            modalManualAberto: false,
            pecaSelecionadaId: null
          };
        }
        if (salvo.est3) {
          this.est3 = {
            ...this.est3,
            ...salvo.est3,
            audioStatus: salvo.est3.concluidoDesafio ? 'ended' : 'idle',
            _pad: null,
            _audioEl: null,
            _ttsTimer: null
          };
        }
        if (salvo.est4) {
          this.est4 = {
            ...this.est4,
            ...salvo.est4,
            gravando: false,
            _pad: null,
            _recorder: null,
            _recInterval: null
          };
        }
        if (salvo.ultima) {
          this.ultima = { ...this.ultima, ...salvo.ultima, erroValidacao: '', enviando: false };
        }
      }

      this.comprovante = window.AppServices.Storage.carregarComprovante();
      this.atualizarMural();
    },

    anunciar(mensagem) {
      this.liveAnnouncement = '';
      setTimeout(() => {
        this.liveAnnouncement = mensagem;
      }, 40);
    },

    persistir() {
      const snapshot = {
        carimbos: this.carimbos,
        est1: {
          itens: this.est1.itens,
          tempoSegundos: this.est1.tempoSegundos,
          tentativasErradas: this.est1.tentativasErradas,
          desistiu: this.est1.desistiu,
          concluidoDesafio: this.est1.concluidoDesafio,
          palavra: this.est1.palavra,
          reacao: this.est1.reacao,
          sentimento: this.est1.sentimento
        },
        est2: {
          nivelAtualIdx: this.est2.nivelAtualIdx,
          tempoSegundos: this.est2.tempoSegundos,
          abriuManual: this.est2.abriuManual,
          concluidoDesafio: this.est2.concluidoDesafio,
          escalaIntuitivo: this.est2.escalaIntuitivo,
          quandoTeoria: this.est2.quandoTeoria,
          sentimento: this.est2.sentimento
        },
        est3: {
          pausas: this.est3.pausas,
          desenhouNoPapel: this.est3.desenhouNoPapel,
          desenhoPreview: this.est3.desenhoPreview,
          concluidoDesafio: this.est3.concluidoDesafio,
          escalaDificuldade: this.est3.escalaDificuldade,
          oQueFaltou: this.est3.oQueFaltou,
          sentimento: this.est3.sentimento
        },
        est4: {
          conceito: this.est4.conceito,
          modo: this.est4.modo,
          textoResposta: this.est4.textoResposta,
          desenhoDataUrl: this.est4.desenhoDataUrl,
          fotoDataUrl: this.est4.fotoDataUrl,
          fotoNome: this.est4.fotoNome,
          audioDuracao: this.est4.audioDuracao,
          concluidoDesafio: this.est4.concluidoDesafio,
          motivoEscolha: this.est4.motivoEscolha,
          sentimento: this.est4.sentimento
        },
        ultima: {
          avaliacoes: this.ultima.avaliacoes,
          mudancaCaminho: this.ultima.mudancaCaminho,
          nome: this.ultima.nome,
          unidadeId: this.ultima.unidadeId,
          cursoIds: this.ultima.cursoIds,
          precisaApoioPcD: this.ultima.precisaApoioPcD,
          detalhesApoioPcD: this.ultima.detalhesApoioPcD,
          aceiteLgpd: this.ultima.aceiteLgpd
        }
      };
      window.AppServices.Storage.salvarProgresso(snapshot);
    },

    // =====================================================================
    // NAVEGAÇÃO
    // =====================================================================
    get totalCarimbos() {
      return Object.values(this.carimbos).filter(Boolean).length;
    },

    irPara(destino) {
      // Interrompe áudio/gravação ao sair das estações 3 e 4
      if (this.view === 'estacao3' && destino !== 'estacao3') {
        this.pausarAudioEst3(true);
      }
      if (this.view === 'estacao4' && destino !== 'estacao4' && this.est4.gravando) {
        this.pararGravacaoEst4();
      }

      this.view = destino;
      window.scrollTo({ top: 0, behavior: 'smooth' });

      if (destino === 'estacao1' && !this.est1.iniciadoEm && !this.est1.concluidoDesafio) {
        this.est1.iniciadoEm = Date.now();
      }

      if (destino === 'estacao2' && !this.est2.iniciadoEm && !this.est2.concluidoDesafio) {
        this.est2.iniciadoEm = Date.now();
      }

      if (destino === 'estacao3') {
        this.$nextTick(() => {
          setTimeout(() => this.inicializarEstacao3(), 60);
        });
      }

      if (destino === 'estacao4' && this.est4.modo === 'desenhando') {
        this.$nextTick(() => {
          setTimeout(() => this.inicializarCanvasEst4(), 60);
        });
      }

      if (destino === 'mural') {
        this.atualizarMural();
      }

      this.$nextTick(() => {
        const heading = document.getElementById('heading-' + destino);
        if (heading) heading.focus();
      });
    },

    // =====================================================================
    // LÓGICA ESTAÇÃO 1: ZORPS
    // =====================================================================
    resetarItensZorp() {
      this.est1.itens = window.AppData.ZORP_DESAFIOS.map((item) => ({
        ...item,
        resolvido: false
      }));
    },

    renderZorp(item, sizeClass) {
      return window.AppData.renderZorpSVG(item, sizeClass);
    },

    get est1ResolvidosCount() {
      return this.est1.itens.filter((i) => i.resolvido).length;
    },

    responderZorp(itemId, palpiteIsZorp) {
      if (this.est1.concluidoDesafio) return;
      if (!this.est1.iniciadoEm) this.est1.iniciadoEm = Date.now();

      const item = this.est1.itens.find((i) => i.id === itemId);
      if (!item || item.resolvido) return;

      if (item.isZorp === palpiteIsZorp) {
        item.resolvido = true;
        this.est1.erroCardId = null;
        this.anunciar(`Acertou! ${item.isZorp ? 'É um Zorp' : 'Não é um Zorp'}. ${this.est1ResolvidosCount} de 8.`);

        if (this.est1ResolvidosCount === this.est1.itens.length) {
          this.est1.tempoSegundos = Math.max(1, Math.round((Date.now() - this.est1.iniciadoEm) / 1000));
          this.est1.concluidoDesafio = true;
          this.anunciar('Parabéns! Você completou todas as 8 figuras e descobriu a regra dos Zorps.');
        }
        this.persistir();
      } else {
        this.est1.tentativasErradas += 1;
        this.est1.erroCardId = itemId;
        this.anunciar('Resposta incorreta. Observe os exemplos acima e tente novamente.');
        setTimeout(() => {
          if (this.est1.erroCardId === itemId) {
            this.est1.erroCardId = null;
          }
        }, 650);
        this.persistir();
      }
    },

    desistirZorp() {
      if (!this.est1.iniciadoEm) this.est1.iniciadoEm = Date.now();
      this.est1.tempoSegundos = Math.max(1, Math.round((Date.now() - this.est1.iniciadoEm) / 1000));
      this.est1.desistiu = true;
      this.est1.itens.forEach((i) => {
        i.resolvido = true;
      });
      this.est1.concluidoDesafio = true;
      this.anunciar('A regra dos Zorps foi revelada abaixo.');
      this.persistir();
    },

    get podeCarimbarEst1() {
      return (
        this.est1.concluidoDesafio &&
        this.est1.palavra.trim().length > 0 &&
        this.est1.reacao !== '' &&
        this.est1.sentimento !== null
      );
    },

    carimbarEst1() {
      if (!this.podeCarimbarEst1) return;
      this.carimbos.estacao1 = true;
      this.persistir();
      this.anunciar('Estação 1 carimbada no seu passaporte!');
      this.irPara('home');
    },

    // =====================================================================
    // LÓGICA ESTAÇÃO 2: MÃO NA MASSA (GANGORRA)
    // =====================================================================
    get nivelGangorraAtual() {
      return window.AppData.GANGORRA_NIVEIS[this.est2.nivelAtualIdx] || window.AppData.GANGORRA_NIVEIS[0];
    },

    get pecasNaBandeja() {
      const colocadasIds = Object.values(this.est2.pecasColocadas).map((p) => p.id);
      return this.nivelGangorraAtual.pecasUsuario.filter((p) => !colocadasIds.includes(p.id));
    },

    get pesoFixoNaPosicao() {
      const mapa = {};
      this.nivelGangorraAtual.fixos.forEach((f) => {
        mapa[f.pos] = f.weight;
      });
      return mapa;
    },

    get torqueAtual() {
      let torque = 0;
      this.nivelGangorraAtual.fixos.forEach((f) => {
        torque += f.pos * f.weight;
      });
      Object.entries(this.est2.pecasColocadas).forEach(([posStr, peca]) => {
        torque += Number(posStr) * peca.weight;
      });
      return torque;
    },

    get anguloGangorra() {
      const t = this.torqueAtual;
      return Math.max(-14, Math.min(14, t * 2.1));
    },

    selecionarPecaBandeja(pecaId) {
      if (this.est2.nivelEquilibrado) return;
      this.est2.pecaSelecionadaId = this.est2.pecaSelecionadaId === pecaId ? null : pecaId;
      if (this.est2.pecaSelecionadaId) {
        this.anunciar('Bloco selecionado. Agora toque ou clique em uma das posições da gangorra.');
      }
    },

    interagirSlotGangorra(pos) {
      if (this.est2.nivelEquilibrado) return;
      if (!this.est2.iniciadoEm) this.est2.iniciadoEm = Date.now();

      // Não permite alterar posição de bloco fixo
      if (this.pesoFixoNaPosicao[pos]) {
        this.anunciar('Esta posição já possui um peso fixo.');
        return;
      }

      // Se já tem uma peça do usuário nesse slot:
      if (this.est2.pecasColocadas[pos]) {
        const removida = this.est2.pecasColocadas[pos];
        delete this.est2.pecasColocadas[pos];
        this.est2.pecasColocadas = { ...this.est2.pecasColocadas };
        this.est2.pecaSelecionadaId = removida.id;
        this.anunciar(`Bloco removido da posição ${pos > 0 ? pos + ' à direita' : Math.abs(pos) + ' à esquerda'}.`);
        return;
      }

      // Se nenhuma peça estiver selecionada, seleciona automaticamente a primeira da bandeja (UX mobile fluida!)
      let pecaParaColocar = null;
      if (this.est2.pecaSelecionadaId) {
        pecaParaColocar = this.nivelGangorraAtual.pecasUsuario.find((p) => p.id === this.est2.pecaSelecionadaId);
      } else if (this.pecasNaBandeja.length > 0) {
        pecaParaColocar = this.pecasNaBandeja[0];
      }

      if (!pecaParaColocar) {
        this.anunciar('Toque em um bloco verde já colocado na barra para movê-lo.');
        return;
      }

      // Remove a peça de qualquer outro slot se estiver lá
      Object.keys(this.est2.pecasColocadas).forEach((k) => {
        if (this.est2.pecasColocadas[k].id === pecaParaColocar.id) {
          delete this.est2.pecasColocadas[k];
        }
      });

      this.est2.pecasColocadas = {
        ...this.est2.pecasColocadas,
        [pos]: pecaParaColocar
      };
      this.est2.pecaSelecionadaId = null;

      this.verificarEquilibrioGangorra();
    },

    // Suporte adicional a Drag & Drop no desktop além do toque/clique acessível
    iniciarDragPeca(event, pecaId) {
      if (event.dataTransfer) {
        event.dataTransfer.setData('text/plain', pecaId);
      }
      this.est2.pecaSelecionadaId = pecaId;
    },

    soltarNoSlot(event, pos) {
      event.preventDefault();
      const pecaId = event.dataTransfer ? event.dataTransfer.getData('text/plain') : this.est2.pecaSelecionadaId;
      if (pecaId) {
        this.est2.pecaSelecionadaId = pecaId;
        this.interagirSlotGangorra(pos);
      }
    },

    verificarEquilibrioGangorra() {
      const todasColocadas = this.pecasNaBandeja.length === 0;
      if (todasColocadas && this.torqueAtual === 0) {
        this.est2.nivelEquilibrado = true;
        this.anunciar(`Nível ${this.est2.nivelAtualIdx + 1} equilibrado!`);

        setTimeout(() => {
          if (this.est2.nivelAtualIdx < window.AppData.GANGORRA_NIVEIS.length - 1) {
            this.est2.nivelAtualIdx += 1;
            this.est2.pecasColocadas = {};
            this.est2.pecaSelecionadaId = null;
            this.est2.nivelEquilibrado = false;
            this.anunciar(`Avançando para o nível ${this.est2.nivelAtualIdx + 1} de 4.`);
          } else {
            this.est2.tempoSegundos = Math.max(1, Math.round((Date.now() - this.est2.iniciadoEm) / 1000));
            this.est2.concluidoDesafio = true;
            this.est2.nivelEquilibrado = false;
            this.anunciar('Todos os 4 níveis equilibrados! Agora responda às perguntas abaixo.');
          }
          this.persistir();
        }, 1100);
      }
    },

    recomecarNivelGangorra() {
      this.est2.pecasColocadas = {};
      this.est2.pecaSelecionadaId = null;
      this.est2.nivelEquilibrado = false;
      this.anunciar('Nível reiniciado.');
    },

    abrirManualGangorra() {
      this.est2.abriuManual += 1;
      this.est2.modalManualAberto = true;
      this.persistir();
    },

    get podeCarimbarEst2() {
      return (
        this.est2.concluidoDesafio &&
        this.est2.escalaIntuitivo !== null &&
        this.est2.quandoTeoria !== '' &&
        this.est2.sentimento !== null
      );
    },

    carimbarEst2() {
      if (!this.podeCarimbarEst2) return;
      this.carimbos.estacao2 = true;
      this.persistir();
      this.anunciar('Estação 2 carimbada no seu passaporte!');
      this.irPara('home');
    },

    // =====================================================================
    // LÓGICA ESTAÇÃO 3: SÓ OUVINDO (ÁUDIO SEM VOLTAR + DESENHO)
    // =====================================================================
    inicializarEstacao3() {
      // Inicializa canvas de desenho da Estação 3 se ainda não concluiu
      if (!this.est3.concluidoDesafio) {
        const canvasEl = document.getElementById('canvas-estacao-3');
        if (canvasEl && !this.est3._pad) {
          this.est3._pad = window.AppUtils.createDrawingPad(canvasEl, {
            color: this.est3.corPincel,
            lineWidth: 4,
            onChange: (temTraco) => {
              this.est3.canvasTemTraco = temTraco;
            }
          });
        } else if (this.est3._pad) {
          this.est3._pad.resize();
        }
      }

      // Configura elemento <audio> oficial (sem controles nativos, proibido voltar!)
      if (!this.est3._audioEl) {
        const audio = new Audio(window.AppData.ESTACAO3_AUDIO_PATH);
        audio.preload = 'metadata';

        audio.addEventListener('loadedmetadata', () => {
          this.est3.usandoDemoTTS = false;
          this.est3.duracaoTexto = this.formatarTempo(audio.duration);
        });

        audio.addEventListener('timeupdate', () => {
          // Proteção rigorosa: impede retroceder o áudio
          if (audio.currentTime < this.est3.ultimoTempoSeguro - 0.5) {
            audio.currentTime = this.est3.ultimoTempoSeguro;
            return;
          }
          this.est3.ultimoTempoSeguro = Math.max(this.est3.ultimoTempoSeguro, audio.currentTime);
          this.est3.tempoAtualTexto = this.formatarTempo(audio.currentTime);
          if (audio.duration > 0) {
            this.est3.progressoPercent = Math.min(100, Math.round((audio.currentTime / audio.duration) * 100));
          }
        });

        audio.addEventListener('ended', () => {
          this.est3.audioStatus = 'ended';
          this.est3.progressoPercent = 100;
          this.anunciar('Áudio finalizado. Quando terminar seu desenho, clique em Concluir desenho.');
        });

        audio.addEventListener('error', () => {
          // Se o arquivo .mp3 ainda não existir na pasta, ativa modo demonstração falado
          this.est3.usandoDemoTTS = true;
          this.est3.duracaoTexto = 'Demo guiada';
        });

        this.est3._audioEl = audio;
      }
    },

    formatarTempo(segundos) {
      if (!segundos || isNaN(segundos)) return '00:00';
      const min = Math.floor(segundos / 60);
      const seg = Math.floor(segundos % 60);
      return `${String(min).padStart(2, '0')}:${String(seg).padStart(2, '0')}`;
    },

    alternarAudioEst3() {
      if (this.est3.audioStatus === 'ended') return;

      if (this.est3.audioStatus === 'playing') {
        this.pausarAudioEst3(false);
      } else {
        this.tocarAudioEst3();
      }
    },

    tocarAudioEst3() {
      if (this.est3.audioStatus === 'ended') return;

      if (!this.est3.usandoDemoTTS && this.est3._audioEl) {
        const playPromise = this.est3._audioEl.play();
        if (playPromise !== undefined) {
          playPromise
            .then(() => {
              this.est3.audioStatus = 'playing';
              this.anunciar('Reproduzindo áudio de instruções.');
            })
            .catch(() => {
              // Fallback automático para narração de demonstração se o arquivo não existir
              this.est3.usandoDemoTTS = true;
              this.est3.duracaoTexto = 'Demo guiada';
              this.tocarDemoTTSEst3();
            });
        }
      } else {
        this.tocarDemoTTSEst3();
      }
    },

    tocarDemoTTSEst3() {
      const passos = window.AppData.ESTACAO3_DEMO_ROTEIRO;
      this.est3.audioStatus = 'playing';

      const falarPasso = () => {
        if (this.est3.audioStatus !== 'playing') return;

        if (this.est3.demoPassoAtual >= passos.length) {
          this.est3.audioStatus = 'ended';
          this.est3.progressoPercent = 100;
          this.est3.tempoAtualTexto = 'Concluído';
          this.anunciar('Instruções de áudio concluídas.');
          return;
        }

        const texto = passos[this.est3.demoPassoAtual];
        this.est3.progressoPercent = Math.round(((this.est3.demoPassoAtual + 0.5) / passos.length) * 100);
        this.est3.tempoAtualTexto = `Parte ${this.est3.demoPassoAtual + 1}/${passos.length}`;

        if ('speechSynthesis' in window) {
          window.speechSynthesis.cancel();
          const utter = new SpeechSynthesisUtterance(texto);
          utter.lang = 'pt-BR';
          utter.rate = 0.96;
          utter.onend = () => {
            if (this.est3.audioStatus !== 'playing') return;
            this.est3.demoPassoAtual += 1;
            this.est3._ttsTimer = setTimeout(falarPasso, 1600);
          };
          utter.onerror = () => {
            if (this.est3.audioStatus !== 'playing') return;
            this.est3.demoPassoAtual += 1;
            this.est3._ttsTimer = setTimeout(falarPasso, 3500);
          };
          window.speechSynthesis.speak(utter);
        } else {
          // Caso o dispositivo não tenha síntese de voz, avança por temporizador
          this.est3._ttsTimer = setTimeout(() => {
            if (this.est3.audioStatus !== 'playing') return;
            this.est3.demoPassoAtual += 1;
            falarPasso();
          }, 4200);
        }
      };

      falarPasso();
    },

    pausarAudioEst3(silencioso = false) {
      if (this.est3.audioStatus !== 'playing') return;

      this.est3.audioStatus = 'paused';
      if (!silencioso) {
        this.est3.pausas += 1;
        this.anunciar('Áudio pausado. Toque em continuar quando quiser retomar de onde parou.');
      }

      if (this.est3._audioEl && !this.est3._audioEl.paused) {
        this.est3._audioEl.pause();
      }
      if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
      if (this.est3._ttsTimer) {
        clearTimeout(this.est3._ttsTimer);
        this.est3._ttsTimer = null;
      }
    },

    selecionarCorEst3(cor) {
      this.est3.corPincel = cor;
      this.est3.borrachaAtiva = false;
      if (this.est3._pad) this.est3._pad.setColor(cor);
    },

    alternarBorrachaEst3() {
      this.est3.borrachaAtiva = !this.est3.borrachaAtiva;
      if (this.est3._pad) this.est3._pad.setEraser(this.est3.borrachaAtiva);
    },

    desfazerEst3() {
      if (this.est3._pad) this.est3._pad.undo();
    },

    limparEst3() {
      if (this.est3._pad) this.est3._pad.clear();
    },

    get podeConcluirDesenhoEst3() {
      const ouviuAlgo = this.est3.audioStatus !== 'idle' || this.est3.mostrarTranscricaoPcD;
      return ouviuAlgo && (this.est3.canvasTemTraco || this.est3.desenhouNoPapel);
    },

    concluirDesenhoEst3() {
      if (!this.podeConcluirDesenhoEst3) return;
      this.pausarAudioEst3(true);
      if (this.est3._pad && this.est3.canvasTemTraco && !this.est3.desenhouNoPapel) {
        this.est3.desenhoPreview = this.est3._pad.toDataURL();
      }
      this.est3.concluidoDesafio = true;
      this.anunciar('Desenho registrado! Agora responda às perguntas de reflexão abaixo.');
      this.persistir();
    },

    get podeCarimbarEst3() {
      return (
        this.est3.concluidoDesafio &&
        this.est3.escalaDificuldade !== null &&
        this.est3.oQueFaltou !== '' &&
        this.est3.sentimento !== null
      );
    },

    carimbarEst3() {
      if (!this.podeCarimbarEst3) return;
      this.carimbos.estacao3 = true;
      this.persistir();
      this.anunciar('Estação 3 carimbada no seu passaporte!');
      this.irPara('home');
    },

    // =====================================================================
    // LÓGICA ESTAÇÃO 4: OUTRAS FORMAS DE RESPONDER
    // =====================================================================
    escolherModoEst4(modo) {
      if (this.est4.gravando) this.pararGravacaoEst4();
      this.est4.modo = modo;
      this.est4.erroMicrofone = '';

      if (modo === 'desenhando') {
        this.$nextTick(() => {
          this.inicializarCanvasEst4();
        });
      }
      this.persistir();
    },

    inicializarCanvasEst4() {
      const canvasEl = document.getElementById('canvas-estacao-4');
      if (!canvasEl) return;
      if (this.est4._pad) {
        this.est4._pad.destroy();
        this.est4._pad = null;
      }
      this.est4._pad = window.AppUtils.createDrawingPad(canvasEl, {
        color: this.est4.corPincel,
        lineWidth: 4,
        onChange: (temTraco) => {
          this.est4.canvasTemTraco = temTraco;
        }
      });
    },

    selecionarCorEst4(cor) {
      this.est4.corPincel = cor;
      this.est4.borrachaAtiva = false;
      if (this.est4._pad) this.est4._pad.setColor(cor);
    },

    alternarBorrachaEst4() {
      this.est4.borrachaAtiva = !this.est4.borrachaAtiva;
      if (this.est4._pad) this.est4._pad.setEraser(this.est4.borrachaAtiva);
    },

    async iniciarGravacaoEst4() {
      this.est4.erroMicrofone = '';
      if (!this.est4._recorder) {
        this.est4._recorder = window.AppUtils.createVoiceRecorder();
      }
      try {
        await this.est4._recorder.start();
        this.est4.gravando = true;
        this.est4.segundosRestantes = 30;
        this.est4.audioUrl = '';
        this.anunciar('Gravação iniciada. Você tem até 30 segundos.');

        this.est4._recInterval = setInterval(() => {
          this.est4.segundosRestantes -= 1;
          if (this.est4.segundosRestantes <= 0) {
            this.pararGravacaoEst4();
          }
        }, 1000);
      } catch (err) {
        this.est4.erroMicrofone =
          'Não foi possível acessar o microfone. Verifique as permissões do navegador (ou abra via HTTPS/localhost) ou escolha outro formato.';
        this.anunciar(this.est4.erroMicrofone);
      }
    },

    async pararGravacaoEst4() {
      if (this.est4._recInterval) {
        clearInterval(this.est4._recInterval);
        this.est4._recInterval = null;
      }
      this.est4.gravando = false;

      if (this.est4._recorder) {
        try {
          const resultado = await this.est4._recorder.stop();
          if (resultado) {
            this.est4.audioUrl = resultado.url;
            this.est4.audioDuracao = 30 - this.est4.segundosRestantes;
            this.anunciar(`Áudio gravado com sucesso (${this.est4.audioDuracao} segundos).`);
          }
        } catch (err) {
          this.est4.erroMicrofone = 'Houve um erro ao finalizar a gravação. Tente novamente.';
        }
      }
    },

    async processarFotoEst4(event) {
      const file = event.target.files && event.target.files[0];
      if (!file) return;
      try {
        const comprimida = await window.AppUtils.compressImageFile(file, 900);
        this.est4.fotoDataUrl = comprimida;
        this.est4.fotoNome = file.name;
        this.anunciar('Foto carregada com sucesso.');
        this.persistir();
      } catch (err) {
        this.anunciar('Não foi possível ler a imagem selecionada.');
      }
    },

    get podeConfirmarRespostaEst4() {
      if (!this.est4.conceito.trim() || !this.est4.modo) return false;
      if (this.est4.modo === 'falando') return !this.est4.gravando && (this.est4.audioUrl !== '' || this.est4.audioDuracao > 0);
      if (this.est4.modo === 'desenhando') return this.est4.canvasTemTraco || this.est4.desenhoDataUrl !== '';
      if (this.est4.modo === 'escrevendo') return this.est4.textoResposta.trim().length >= 5;
      if (this.est4.modo === 'mostrando') return this.est4.fotoDataUrl !== '';
      return false;
    },

    confirmarRespostaEst4() {
      if (!this.podeConfirmarRespostaEst4) return;
      if (this.est4.modo === 'desenhando' && this.est4._pad && this.est4.canvasTemTraco) {
        this.est4.desenhoDataUrl = this.est4._pad.toDataURL();
      }
      this.est4.concluidoDesafio = true;
      this.anunciar('Resposta registrada! Agora responda às duas perguntas finais para carimbar.');
      this.persistir();
    },

    get podeCarimbarEst4() {
      return (
        this.est4.concluidoDesafio &&
        this.est4.motivoEscolha !== '' &&
        this.est4.sentimento !== null
      );
    },

    carimbarEst4() {
      if (!this.podeCarimbarEst4) return;
      this.carimbos.estacao4 = true;
      this.persistir();
      this.anunciar('Estação 4 carimbada no seu passaporte!');
      this.irPara('home');
    },

    // =====================================================================
    // LÓGICA ÚLTIMA PARADA: UNIDADE + MÚLTIPLOS CURSOS (SGBD NORMALIZADO N:N)
    // =====================================================================
    get unidadesCampi() {
      return this.unidades.filter((u) => u.grupo === 'Campi ULBRA');
    },

    get unidadesMedicina() {
      return this.unidades.filter((u) => u.grupo === 'Faculdades ULBRA Medicina');
    },

    get unidadesEad() {
      return this.unidades.filter((u) => u.grupo === 'EAD / Polos');
    },

    get totalCursosVisiveisAba() {
      return this.escolasFiltradasForm.reduce((acc, esc) => acc + esc.cursos.length, 0);
    },

    aoTrocarUnidade() {
      const uni = this.unidades.find((u) => String(u.id) === String(this.ultima.unidadeId));
      if (uni) {
        if (uni.grupo === 'Faculdades ULBRA Medicina') {
          this.ultima.modalidadeAba = 'Presencial';
        } else if (uni.grupo === 'EAD / Polos') {
          this.ultima.modalidadeAba = 'EAD';
        }
      }
      this.persistir();
    },

    normalizarTexto(str) {
      return String(str || '')
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .toLowerCase()
        .trim();
    },

    cursoSelecionado(cursoId) {
      return this.ultima.cursoIds.includes(Number(cursoId));
    },

    alternarCurso(cursoId) {
      const id = Number(cursoId);
      if (this.ultima.cursoIds.includes(id)) {
        this.ultima.cursoIds = this.ultima.cursoIds.filter((c) => c !== id);
      } else {
        this.ultima.cursoIds = [...this.ultima.cursoIds, id];
      }
      this.persistir();
    },

    removerCurso(cursoId) {
      const id = Number(cursoId);
      this.ultima.cursoIds = this.ultima.cursoIds.filter((c) => c !== id);
      this.persistir();
    },

    limparCursosSelecionados() {
      this.ultima.cursoIds = [];
      this.persistir();
    },

    get cursosSelecionadosDetalhes() {
      const mapa = window.AppData.CURSOS_MAP || {};
      return this.ultima.cursoIds
        .map((id) => mapa[id])
        .filter(Boolean);
    },

    contarSelecionadosNaModalidade(mod) {
      const lista = window.AppData.CURSOS_POR_MODALIDADE[mod] || [];
      return lista.filter((c) => this.ultima.cursoIds.includes(c.id)).length;
    },

    contarSelecionadosNaEscola(escolaId) {
      const lista = window.AppData.CURSOS_POR_MODALIDADE[this.ultima.modalidadeAba] || [];
      return lista.filter((c) => c.escola_id === escolaId && this.ultima.cursoIds.includes(c.id)).length;
    },

    get escolasFiltradasForm() {
      const termo = this.normalizarTexto(this.ultima.buscaCurso);
      const escolaFiltro = this.ultima.filtroEscolaForm;
      const incluirExtincao = this.ultima.mostrarExtincao || termo.length > 0;
      const cursosDaModalidade = window.AppData.CURSOS_POR_MODALIDADE[this.ultima.modalidadeAba] || [];

      return this.escolas
        .filter((esc) => !escolaFiltro || String(esc.id) === String(escolaFiltro))
        .map((esc) => {
          const cursosFiltrados = cursosDaModalidade.filter((c) => {
            if (c.escola_id !== esc.id) return false;
            const jaMarcado = this.ultima.cursoIds.includes(c.id);
            if (!c.ativo && !incluirExtincao && !jaMarcado) return false;
            if (!termo) return true;
            const alvo = this.normalizarTexto(`${c.nome} ${c.grau} ${esc.nome}`);
            return alvo.includes(termo);
          });
          return { ...esc, cursos: cursosFiltrados };
        })
        .filter((esc) => esc.cursos.length > 0);
    },

    get podeEnviarUltimaParada() {
      const av = this.ultima.avaliacoes;
      const avaliacoesOk = av.estacao1 && av.estacao2 && av.estacao3 && av.estacao4;
      return (
        avaliacoesOk &&
        this.ultima.mudancaCaminho.trim().length >= 5 &&
        this.ultima.nome.trim().length >= 2 &&
        this.ultima.unidadeId !== '' &&
        this.ultima.cursoIds.length > 0 &&
        this.ultima.aceiteLgpd
      );
    },

    async enviarPassaporte() {
      this.ultima.erroValidacao = '';

      const av = this.ultima.avaliacoes;
      if (!av.estacao1 || !av.estacao2 || !av.estacao3 || !av.estacao4) {
        this.ultima.erroValidacao = 'Avalie as 4 estações (Mais fácil, Neutro ou Mais difícil) antes de enviar.';
        this.anunciar(this.ultima.erroValidacao);
        return;
      }
      if (this.ultima.mudancaCaminho.trim().length < 5) {
        this.ultima.erroValidacao = 'Escreva qual pequena mudança de caminho você testaria nesta temporada.';
        this.anunciar(this.ultima.erroValidacao);
        return;
      }
      if (this.ultima.nome.trim().length < 2) {
        this.ultima.erroValidacao = 'Informe seu nome completo (campo obrigatório).';
        this.anunciar(this.ultima.erroValidacao);
        return;
      }
      if (!this.ultima.unidadeId) {
        this.ultima.erroValidacao = 'Selecione a sua Unidade.';
        this.anunciar(this.ultima.erroValidacao);
        return;
      }
      if (this.ultima.cursoIds.length === 0) {
        this.ultima.erroValidacao = 'Marque pelo menos um Curso em que você atua.';
        this.anunciar(this.ultima.erroValidacao);
        return;
      }
      if (!this.ultima.aceiteLgpd) {
        this.ultima.erroValidacao = 'Marque o aceite da LGPD para concluir o envio.';
        this.anunciar(this.ultima.erroValidacao);
        return;
      }

      const unidadeObj = this.unidades.find((u) => String(u.id) === String(this.ultima.unidadeId));
      const cursosSelecionados = this.cursosSelecionadosDetalhes.map((c) => ({
        id: c.id,
        nome: c.nome,
        grau: c.grau,
        modalidade: c.modalidade,
        escola_id: c.escola_id,
        escola_nome: c.escola_nome
      }));
      const escolaIdsUnicos = [...new Set(cursosSelecionados.map((c) => c.escola_id))];

      this.ultima.enviando = true;

      // Payload normalizado (1:N com Unidade e N:N com Cursos para PostgreSQL)
      const payload = {
        nome: this.ultima.nome.trim(),
        unidade_id: Number(this.ultima.unidadeId),
        unidade_nome: unidadeObj ? unidadeObj.nome : '',
        cod_ies: unidadeObj ? unidadeObj.cod_ies : null,
        escola_ids: escolaIdsUnicos,
        curso_ids: cursosSelecionados.map((c) => c.id),
        cursos: cursosSelecionados,
        pcd: this.ultima.precisaApoioPcD,
        pcd_detalhes: this.ultima.precisaApoioPcD ? this.ultima.detalhesApoioPcD.trim() : '',
        aceite_lgpd: true,
        avaliacao_estacoes: { ...this.ultima.avaliacoes },
        mudanca_caminho: this.ultima.mudancaCaminho.trim(),
        carimbos_concluidos: this.totalCarimbos,
        respostas_estacoes: {
          estacao1: {
            tempo_seg: this.est1.tempoSegundos,
            tentativas_erradas: this.est1.tentativasErradas,
            desistiu: this.est1.desistiu,
            palavra: this.est1.palavra,
            reacao: this.est1.reacao,
            sentimento: this.est1.sentimento
          },
          estacao2: {
            tempo_seg: this.est2.tempoSegundos,
            abriu_manual: this.est2.abriuManual,
            escala_intuitivo: this.est2.escalaIntuitivo,
            quando_teoria: this.est2.quandoTeoria,
            sentimento: this.est2.sentimento
          },
          estacao3: {
            pausas: this.est3.pausas,
            desenhou_no_papel: this.est3.desenhouNoPapel,
            escala_dificuldade: this.est3.escalaDificuldade,
            o_que_faltou: this.est3.oQueFaltou,
            sentimento: this.est3.sentimento
          },
          estacao4: {
            conceito: this.est4.conceito,
            modo: this.est4.modo,
            motivo_escolha: this.est4.motivoEscolha,
            sentimento: this.est4.sentimento
          }
        }
      };

      const comprovanteSalvo = await window.AppServices.Storage.salvarEnvioFinal(payload);
      this.comprovante = comprovanteSalvo;
      this.ultima.enviando = false;
      this.atualizarMural();
      this.anunciar(`Passaporte enviado com sucesso! Seu protocolo é ${comprovanteSalvo.protocolo}.`);
      this.irPara('comprovante');
    },

    imprimirComprovante() {
      window.print();
    },

    // =====================================================================
    // MURAL DO GRUPO
    // =====================================================================
    atualizarMural() {
      this.muralItens = window.AppServices.Storage.listarMuralCompleto();
    },

    get muralFiltrado() {
      return this.muralItens.filter((item) => {
        if (this.muralFiltroUnidadeId && String(item.unidade_id) !== String(this.muralFiltroUnidadeId)) {
          return false;
        }
        if (this.muralFiltroEscolaId) {
          const eid = Number(this.muralFiltroEscolaId);
          const escolasItem = Array.isArray(item.escola_ids) ? item.escola_ids : [];
          if (!escolasItem.includes(eid)) return false;
        }
        return true;
      });
    },

    estatisticaEstacao(estacaoKey) {
      const lista = this.muralFiltrado;
      const total = lista.length || 1;
      const counts = { facil: 0, neutro: 0, dificil: 0 };
      lista.forEach((item) => {
        const val = item.avaliacao_estacoes && item.avaliacao_estacoes[estacaoKey];
        if (val && counts[val] !== undefined) counts[val] += 1;
      });
      return {
        facil: Math.round((counts.facil / total) * 100),
        neutro: Math.round((counts.neutro / total) * 100),
        dificil: Math.round((counts.dificil / total) * 100)
      };
    },

    formatarDataCurta(iso) {
      if (!iso) return '';
      try {
        return new Date(iso).toLocaleDateString('pt-BR', {
          day: '2-digit',
          month: '2-digit',
          year: 'numeric'
        });
      } catch (e) {
        return '';
      }
    },

    labelAvaliacao(val) {
      if (val === 'facil') return 'Mais fácil';
      if (val === 'neutro') return 'Neutro';
      if (val === 'dificil') return 'Mais difícil';
      return '—';
    },

    reiniciarTudo() {
      if (confirm('Deseja limpar o progresso local do seu passaporte para testar novamente?')) {
        window.AppServices.Storage.limparProgresso();
        window.location.reload();
      }
    }
  };
}
