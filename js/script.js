// === 1. DADOS DAS CARTAS (JSON) ===
    /* - imagem: caminho da foto (ex: "fotos/dezembro.jpg") ou "" para usar a ilustração lunar.
     * - audioUrl: caminho do MP3 (ex: "musicas/nossa-musica.mp3") ou "" para usar a melodia suave integrada.
     * - bloqueada: mude de true para false quando chegar o dia 12 do mês correspondente.
     * - ps: recadinho extra opcional no rodapé da carta (deixe "" para ocultar).
     */
    let cartasData = [
      {
        id: "mes-01",
        mesNumero: "01",
        mesCurto: "Dez",
        dataExibicao: "12 de dezembro de 2026",
        dataDesbloqueio: "2026-12-12",
        bloqueada: false,
        destinataria: "Para meu amor,",
        remetente: "Seu namorado",
        titulo: "Nosso primeiro mês",
        subtitulo: "Onde tudo começou",
        imagem: "./assets/images/primeiroMesfoto.jpg",
        imagemLegenda: "Contando os dias para o nosso abraço.",
        local: "Para guardar no coração",
        audioUrl: "./assets/audios/primeiroMesMusica.mp3",
        audioTitulo: "Aliança",
        audioArtista: "Tribalistas",
        paragrafos: [
          "Eu sei que os últimos dias não têm sido fáceis e que, às vezes, os pensamentos pesam mais do que qualquer palavra consegue explicar. Por isso, quis criar este cantinho só para você, leve, tranquilo e feito com todo o cuidado do mundo, para você abrir quando precisar respirar fundo.",
          "Completamos o nosso primeiro mês no dia 12 e, mesmo atravessando um momento delicado, eu não queria deixar essa data passar em branco sem te lembrar do quanto você é valiosa e querida. Você não precisa se cobrar tanto nem carregar tudo sozinha.",
          "Tudo bem desacelerar, tudo bem ir no seu tempo. Eu te olho com muita ternura e admiro quem você é de verdade, inclusive nos dias mais nublados em que parece difícil enxergar a própria luz.",
          "Minha promessa é atualizar este site todo dia 12 com uma carta nova, uma foto e uma música escolhida especialmente para você, até o dia em que a gente estiver junto pessoalmente e eu puder te dar o abraço que você merece."
        ],
        despedida: "Com todo o meu carinho,",
        assinatura: "Coelhinho",
        ps: "Se hoje o dia estiver pesado, ouve a musiquinha acima com calma e lembra que tem alguém aqui torcendo muito por você."
      },

      {
        id: "mes-02",
        mesNumero: "02",
        mesCurto: "Jan",
        dataExibicao: "12 de janeiro de 2027",
        dataDesbloqueio: "2027-01-12",
        bloqueada: true,
        destinataria: "Para meu amor,",
        remetente: "Seu namorado",
        titulo: "A próxima página",
        subtitulo: "Em breve, mais um capítulo nosso",
        imagem: "",
        imagemLegenda: "Reservado para nossa próxima lembrança.",
        local: "12 de janeiro de 2027",
        audioUrl: "",
        audioTitulo: "Em breve",
        audioArtista: "12 de janeiro de 2027",
        paragrafos: [
          "Espaço reservado para escrever a carta do segundo mês."
        ],
        despedida: "Com carinho,",
        assinatura: "Sempre seu",
        ps: ""
      },

      {
        id: "mes-03",
        mesNumero: "03",
        mesCurto: "Fev",
        dataExibicao: "12 de fevereiro de 2027",
        dataDesbloqueio: "2027-02-12",
        bloqueada: true,
        destinataria: "Para meu amor,",
        remetente: "Seu namorado",
        titulo: "Três meses sob o mesmo céu",
        subtitulo: "Mais perto do nosso encontro",
        imagem: "",
        imagemLegenda: "Reservado para mais uma foto especial.",
        local: "12 de fevereiro de 2027",
        audioUrl: "",
        audioTitulo: "Em breve",
        audioArtista: "12 de fevereiro de 2027",
        paragrafos: [
          "Espaço reservado para escrever a carta do terceiro mês."
        ],
        despedida: "Com carinho,",
        assinatura: "Sempre seu",
        ps: ""
      }
    ];

    /* Ilustração artística noturna (fallback quando imagem está vazia ou falha) */
    const moonArtSVG = `
      <svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Lua crescente dourada sobre o mar sob céu estrelado">
        <defs>
          <linearGradient id="skyGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stop-color="#080d1a"/>
            <stop offset="68%" stop-color="#14223d"/>
            <stop offset="100%" stop-color="#1b2d52"/>
          </linearGradient>
        </defs>
        <rect width="400" height="300" fill="url(#skyGrad)"/>
        <circle cx="66" cy="56" r="1.4" fill="#f3f5fa" opacity="0.8"/>
        <circle cx="128" cy="34" r="1.8" fill="#e8cfa0" opacity="0.9"/>
        <circle cx="274" cy="44" r="1.4" fill="#f3f5fa" opacity="0.75"/>
        <circle cx="332" cy="84" r="1.6" fill="#e8cfa0" opacity="0.85"/>
        <circle cx="92" cy="118" r="1.1" fill="#f3f5fa" opacity="0.6"/>
        <circle cx="308" cy="142" r="1.2" fill="#f3f5fa" opacity="0.65"/>
        <circle cx="200" cy="112" r="32" fill="#e8cfa0"/>
        <circle cx="213" cy="103" r="28" fill="#101b32"/>
        <path d="M0 218 Q100 206 200 218 T400 218 L400 300 L0 300 Z" fill="#080d1a"/>
        <ellipse cx="200" cy="234" rx="40" ry="2.2" fill="#e8cfa0" opacity="0.45"/>
        <ellipse cx="200" cy="248" rx="24" ry="1.6" fill="#e8cfa0" opacity="0.28"/>
        <ellipse cx="200" cy="262" rx="12" ry="1.2" fill="#e8cfa0" opacity="0.18"/>
      </svg>
    `;

    // === 2. CONFIGURAÇÃO E ESTADO ===
    let currentIndex = 0;
    let isOpen = false;
    let isAnimating = false;
    let timelineTimers = [];

    const elMonthBar = document.getElementById('month-bar');
    const elChipUnlocked = document.getElementById('chip-unlocked');
    const elChipCountdown = document.getElementById('chip-countdown');

    const elEnvelope = document.getElementById('envelope');
    const elFlapOpen = document.getElementById('flap-open');
    const elFlapClosed = document.getElementById('flap-closed');
    const elEnvLetter = document.getElementById('env-letter');
    const elSeal = document.getElementById('wax-seal');
    const elSealHeart = document.getElementById('seal-icon-heart');
    const elSealLock = document.getElementById('seal-icon-lock');
    const elMiniTitle = document.getElementById('mini-title');
    const elPocketEdition = document.getElementById('pocket-edition');
    const elPocketPostmark = document.getElementById('pocket-postmark');
    const elStageCaption = document.getElementById('stage-caption');
    const elStageHint = document.getElementById('stage-hint');

    const elOverlay = document.getElementById('reader-overlay');
    const elScroll = document.getElementById('reader-scroll');
    const elEdition = document.getElementById('reader-edition');
    const elTitle = document.getElementById('letter-title');
    const elSubtitle = document.getElementById('letter-subtitle');
    const elGreeting = document.getElementById('letter-greeting');
    const elPhoto = document.getElementById('letter-photo');
    const elPhotoCaption = document.getElementById('letter-photo-caption');
    const elPhotoLocation = document.getElementById('letter-photo-location');
    const elBody = document.getElementById('letter-body');
    const elClosing = document.getElementById('letter-closing');
    const elSignature = document.getElementById('letter-signature');
    const elPsBox = document.getElementById('ps-box');
    const elPsText = document.getElementById('ps-text');

    const btnCloseTop = document.getElementById('btn-close-top');
    const btnGuard = document.getElementById('btn-guard');
    const btnPrev = document.getElementById('btn-prev');
    const btnNext = document.getElementById('btn-next');

    // === 3. UTILITÁRIOS (DATAS/CONTADOR) ===
    function clearTimers() {
      timelineTimers.forEach(clearTimeout);
      timelineTimers = [];
    }

    function schedule(ms, fn) {
      timelineTimers.push(setTimeout(fn, ms));
    }

    function getDaysUntilNextTwelfth() {
      const today = new Date();
      const current = new Date(today.getFullYear(), today.getMonth(), today.getDate());
      let next = new Date(today.getFullYear(), today.getMonth(), 12);
      if (current.getDate() >= 12) {
        next = new Date(today.getFullYear(), today.getMonth() + 1, 12);
      }
      const diffMs = next.getTime() - current.getTime();
      return Math.max(0, Math.round(diffMs / 86400000));
    }

    function getPostmark(isoDate) {
      if (!isoDate || !isoDate.includes('-')) return '12/12';
      const parts = isoDate.split('-');
      return `${parts[2]}/${parts[1]}`;
    }

    function formatTime(sec) {
      if (!isFinite(sec) || sec < 0) return '00:00';
      const m = Math.floor(sec / 60);
      const s = Math.floor(sec % 60);
      return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
    }

    function updateStatusChips() {
      const unlockedCount = cartasData.filter((c) => !c.bloqueada).length;
      elChipUnlocked.textContent = `${unlockedCount} de ${cartasData.length} disponíveis`;
      const days = getDaysUntilNextTwelfth();
      elChipCountdown.textContent = days === 0
        ? 'Hoje é dia 12!'
        : `Próxima em ${days} ${days === 1 ? 'dia' : 'dias'}`;
    }

    function findAdjacentUnlocked(direction) {
      for (let i = currentIndex + direction; i >= 0 && i < cartasData.length; i += direction) {
        if (!cartasData[i].bloqueada) return i;
      }
      return -1;
    }

    // === 4. RENDERIZAÇÃO ===
    function renderMonths() {
      elMonthBar.innerHTML = '';
      cartasData.forEach((carta, idx) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = `month-pill${idx === currentIndex ? ' active' : ''}${carta.bloqueada ? ' locked' : ''}`;
        btn.innerHTML = carta.bloqueada
          ? `<span aria-hidden="true">🔒</span><span>Mês ${carta.mesNumero} • ${carta.mesCurto}</span>`
          : `<span>Mês ${carta.mesNumero} • ${carta.mesCurto}</span>`;

        btn.addEventListener('click', () => {
          if (idx === currentIndex || isAnimating) return;
          if (isOpen) {
            closeEnvelope(() => selectMonth(idx));
          } else {
            selectMonth(idx);
          }
        });
        elMonthBar.appendChild(btn);
      });
    }

    function selectMonth(idx) {
      stopAudioImmediate();
      currentIndex = idx;
      renderMonths();
      loadLetter(cartasData[idx]);
    }

    function loadLetter(carta) {
      const locked = Boolean(carta.bloqueada);

      // Envelope exterior
      elEnvelope.classList.toggle('is-locked', locked);
      elSeal.classList.toggle('is-locked-seal', locked);
      elSealHeart.classList.toggle('hidden', locked);
      elSealLock.classList.toggle('hidden', !locked);
      elMiniTitle.textContent = carta.titulo;
      elPocketEdition.textContent = `Nº ${carta.mesNumero}`;
      elPocketPostmark.textContent = `${getPostmark(carta.dataDesbloqueio)} ✦`;

      elStageCaption.textContent = `Mês ${carta.mesNumero} • ${carta.dataExibicao}`;
      if (locked) {
        elStageHint.textContent = `Disponível em ${carta.dataExibicao}`;
        elStageHint.classList.add('is-muted');
      } else {
        elStageHint.textContent = 'Toque no selo para abrir a carta';
        elStageHint.classList.remove('is-muted');
      }

      // Conteúdo do modal
      elEdition.textContent = `CARTA ${carta.mesNumero} • ${carta.dataExibicao.toUpperCase()}`;
      elTitle.textContent = carta.titulo;
      elSubtitle.textContent = carta.subtitulo || '';
      elGreeting.textContent = carta.destinataria || '';
      elPhotoCaption.textContent = carta.imagemLegenda || '';
      elPhotoLocation.textContent = carta.local || '';
      elPhotoLocation.classList.toggle('hidden', !carta.local);

      if (carta.imagem && carta.imagem.trim() !== '') {
        const img = document.createElement('img');
        img.src = carta.imagem;
        img.alt = carta.imagemLegenda || carta.titulo;
        img.onerror = () => { elPhoto.innerHTML = moonArtSVG; };
        elPhoto.innerHTML = '';
        elPhoto.appendChild(img);
      } else {
        elPhoto.innerHTML = moonArtSVG;
      }

      elBody.innerHTML = '';
      (carta.paragrafos || []).forEach((text) => {
        const p = document.createElement('p');
        p.textContent = text;
        elBody.appendChild(p);
      });

      elClosing.textContent = carta.despedida || '';
      elSignature.textContent = carta.assinatura || '';

      if (carta.ps && carta.ps.trim() !== '') {
        elPsText.textContent = carta.ps;
        elPsBox.classList.remove('hidden');
      } else {
        elPsBox.classList.add('hidden');
      }

      // Botões Anterior / Próxima
      btnPrev.disabled = findAdjacentUnlocked(-1) === -1;
      btnNext.disabled = findAdjacentUnlocked(1) === -1;

      elScroll.scrollTop = 0;
      setupAudio(carta);
    }

    // === 5. ANIMAÇÃO DO ENVELOPE (SEQUÊNCIA ~0.78s / FECHAR ~0.60s) ===
    function shakeLockedSeal(carta) {
      elSeal.classList.remove('shake');
      void elSeal.offsetWidth;
      elSeal.classList.add('shake');
      elStageHint.textContent = `Esta carta abre em ${carta.dataExibicao}`;
      elStageHint.classList.remove('is-muted');
    }

    function openEnvelope() {
      if (isAnimating || isOpen) return;
      const carta = cartasData[currentIndex];
      if (!carta) return;

      if (carta.bloqueada) {
        shakeLockedSeal(carta);
        return;
      }

      clearTimers();
      isAnimating = true;
      elEnvelope.classList.remove('is-closed');
      elStageHint.textContent = 'Abrindo sua carta...';

      // 1) 0ms: selo recolhe suavemente
      elSeal.classList.add('is-gone');

      // 2) 130ms: aba fechada dobra para cima (scaleY 1 -> 0, 210ms)
      schedule(130, () => {
        elFlapClosed.classList.remove('is-unfolding');
        elFlapClosed.classList.add('is-folding');
      });

      // 3) 340ms: aba aberta desdobra para cima (scaleY 0 -> 1, 220ms)
      schedule(340, () => {
        elFlapClosed.classList.add('is-hidden');
        elFlapOpen.classList.remove('is-collapsing');
        elFlapOpen.classList.add('is-shown');
        void elFlapOpen.offsetWidth;
        elFlapOpen.classList.add('is-expanded');
      });

      // 4) 400ms: miniatura da carta sobe (translateY(-58%), 300ms)
      schedule(400, () => {
        elEnvLetter.classList.remove('is-tucking');
        elEnvLetter.classList.add('is-up');
      });

      // 5) 780ms: modal surge suavemente
      schedule(780, () => {
        document.body.classList.add('modal-open');
        elOverlay.classList.remove('is-closing');
        elOverlay.classList.add('is-open');
        elStageHint.textContent = 'Clique para guardar';
        isOpen = true;
        isAnimating = false;
      });
    }

    function closeEnvelope(onComplete) {
      if (isAnimating || !isOpen) return;
      clearTimers();
      isAnimating = true;

      // 1) 0ms: modal fecha + fade-out suave do áudio
      fadeOutAudio();
      elOverlay.classList.add('is-closing');
      elOverlay.classList.remove('is-open');
      document.body.classList.remove('modal-open');

      // 2) 160ms: carta volta para o bolso
      schedule(160, () => {
        elOverlay.classList.remove('is-closing');
        elEnvLetter.classList.remove('is-up');
        elEnvLetter.classList.add('is-tucking');
      });

      // 3) 320ms: aba aberta fecha (scaleY 1 -> 0)
      schedule(320, () => {
        elFlapOpen.classList.remove('is-expanded');
        elFlapOpen.classList.add('is-collapsing');
      });

      // 4) 460ms: aba fechada retorna (scaleY 0 -> 1)
      schedule(460, () => {
        elFlapOpen.classList.remove('is-shown', 'is-collapsing');
        elFlapClosed.classList.remove('is-folding', 'is-hidden');
        elFlapClosed.classList.add('is-unfolding');
      });

      // 5) 600ms: selo volta suavemente
      schedule(600, () => {
        elSeal.classList.remove('is-gone');
        elEnvelope.classList.add('is-closed');
        elStageHint.textContent = 'Toque no selo para abrir a carta';
        isOpen = false;
        isAnimating = false;
        if (typeof onComplete === 'function') onComplete();
      });
    }

    elEnvelope.addEventListener('click', (e) => {
      if (e.target.closest('#wax-seal')) return;
      openEnvelope();
    });

    elSeal.addEventListener('click', (e) => {
      e.stopPropagation();
      openEnvelope();
    });

    elEnvelope.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openEnvelope();
      }
    });

    btnCloseTop.addEventListener('click', () => closeEnvelope());
    btnGuard.addEventListener('click', () => closeEnvelope());
    elOverlay.addEventListener('click', (e) => {
      if (e.target === elOverlay) closeEnvelope();
    });

    btnPrev.addEventListener('click', () => {
      const target = findAdjacentUnlocked(-1);
      if (target !== -1) {
        stopAudioImmediate();
        currentIndex = target;
        renderMonths();
        loadLetter(cartasData[target]);
      }
    });

    btnNext.addEventListener('click', () => {
      const target = findAdjacentUnlocked(1);
      if (target !== -1) {
        stopAudioImmediate();
        currentIndex = target;
        renderMonths();
        loadLetter(cartasData[target]);
      }
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && isOpen) closeEnvelope();
    });

    // === 6. REPRODUTOR DE ÁUDIO + MELODIA FALLBACK (WEB AUDIO API) ===
    const htmlAudio = document.getElementById('html-audio');
    const elVinyl = document.getElementById('vinyl');
    const elEq = document.getElementById('eq');
    const elPreviewBadge = document.getElementById('preview-badge');
    const elAudioTitle = document.getElementById('audio-title');
    const elAudioArtist = document.getElementById('audio-artist');
    const btnPlay = document.getElementById('btn-play');
    const iconPlay = document.getElementById('icon-play');
    const iconPause = document.getElementById('icon-pause');
    const seekBar = document.getElementById('seek-bar');
    const timeNow = document.getElementById('time-now');
    const timeTotal = document.getElementById('time-total');
    const btnRepeat = document.getElementById('btn-repeat');
    const btnMute = document.getElementById('btn-mute');
    const iconVolOn = document.getElementById('icon-vol-on');
    const iconVolOff = document.getElementById('icon-vol-off');
    const volSlider = document.getElementById('vol-slider');

    let useFallback = true;
    let isPlaying = false;
    let isRepeat = true;
    let isMuted = false;
    let volume = 0.85;

    let audioCtx = null;
    let masterGain = null;
    let melodyTimer = null;
    let tickTimer = null;
    let simSec = 0;
    const SIM_TOTAL = 48;

    function setPlayUI(playing) {
      isPlaying = playing;
      elVinyl.classList.toggle('is-playing', playing);
      elEq.classList.toggle('is-playing', playing);
      iconPlay.classList.toggle('hidden', playing);
      iconPause.classList.toggle('hidden', !playing);
      btnPlay.setAttribute('aria-label', playing ? 'Pausar música' : 'Tocar música');
    }

    function setupAudio(carta) {
      stopAudioImmediate();
      elAudioTitle.textContent = carta.audioTitulo || 'Nossa música';
      elAudioArtist.textContent = carta.audioArtista || '';
      seekBar.value = 0;
      timeNow.textContent = '00:00';
      simSec = 0;
      htmlAudio.loop = isRepeat;
      htmlAudio.muted = isMuted;
      htmlAudio.volume = volume;

      if (carta.audioUrl && carta.audioUrl.trim() !== '') {
        useFallback = false;
        elPreviewBadge.classList.add('hidden');
        htmlAudio.src = carta.audioUrl;
        timeTotal.textContent = '00:00';
      } else {
        useFallback = true;
        elPreviewBadge.classList.remove('hidden');
        htmlAudio.removeAttribute('src');
        timeTotal.textContent = formatTime(SIM_TOTAL);
      }
    }

    function ensureAudioCtx() {
      if (!audioCtx) {
        const AC = window.AudioContext || window.webkitAudioContext;
        if (!AC) return false;
        audioCtx = new AC();
        masterGain = audioCtx.createGain();
        masterGain.gain.value = 0.0001;
        masterGain.connect(audioCtx.destination);
      }
      if (audioCtx.state === 'suspended') audioCtx.resume();
      return true;
    }

    function startFallbackMelody() {
      if (!ensureAudioCtx()) return;
      const now = audioCtx.currentTime;
      masterGain.gain.cancelScheduledValues(now);
      masterGain.gain.setValueAtTime(0.0001, now);
      masterGain.gain.exponentialRampToValueAtTime(isMuted ? 0.0001 : Math.max(0.04, volume), now + 0.45);

      const chords = [
        [261.63, 329.63, 392.00, 493.88],
        [220.00, 261.63, 329.63, 392.00],
        [174.61, 220.00, 261.63, 329.63],
        [196.00, 246.94, 293.66, 392.00]
      ];
      let step = Math.floor(simSec / 4);

      const playChord = () => {
        const notes = chords[step % chords.length];
        step++;
        const t0 = audioCtx.currentTime;
        notes.forEach((freq, i) => {
          const osc = audioCtx.createOscillator();
          const gain = audioCtx.createGain();
          osc.type = i === 0 ? 'sine' : 'triangle';
          osc.frequency.setValueAtTime(freq, t0 + i * 0.28);
          gain.gain.setValueAtTime(0.0001, t0 + i * 0.28);
          gain.gain.exponentialRampToValueAtTime(i === 0 ? 0.05 : 0.022, t0 + i * 0.28 + 0.08);
          gain.gain.exponentialRampToValueAtTime(0.0001, t0 + i * 0.28 + 3.0);
          osc.connect(gain);
          gain.connect(masterGain);
          osc.start(t0 + i * 0.28);
          osc.stop(t0 + i * 0.28 + 3.2);
        });
      };

      playChord();
      melodyTimer = setInterval(playChord, 3500);
      tickTimer = setInterval(() => {
        simSec += 0.25;
        if (simSec >= SIM_TOTAL) {
          if (isRepeat) simSec = 0;
          else { stopAudioImmediate(); return; }
        }
        timeNow.textContent = formatTime(simSec);
        seekBar.value = (simSec / SIM_TOTAL) * 100;
      }, 250);
      setPlayUI(true);
    }

    function stopAudioImmediate() {
      clearInterval(melodyTimer);
      clearInterval(tickTimer);
      melodyTimer = null;
      tickTimer = null;
      htmlAudio.pause();
      setPlayUI(false);
    }

    function fadeOutAudio() {
      if (!isPlaying) return;
      if (useFallback && audioCtx && masterGain) {
        const now = audioCtx.currentTime;
        masterGain.gain.cancelScheduledValues(now);
        masterGain.gain.setValueAtTime(Math.max(0.0002, masterGain.gain.value), now);
        masterGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.22);
        setTimeout(stopAudioImmediate, 230);
      } else {
        stopAudioImmediate();
      }
    }

    btnPlay.addEventListener('click', () => {
      if (useFallback) {
        if (isPlaying) fadeOutAudio();
        else startFallbackMelody();
      } else {
        if (htmlAudio.paused) {
          htmlAudio.play()
            .then(() => setPlayUI(true))
            .catch(() => {
              useFallback = true;
              elPreviewBadge.classList.remove('hidden');
              timeTotal.textContent = formatTime(SIM_TOTAL);
              startFallbackMelody();
            });
        } else {
          htmlAudio.pause();
          setPlayUI(false);
        }
      }
    });

    seekBar.addEventListener('input', () => {
      const ratio = parseFloat(seekBar.value) / 100;
      if (useFallback) {
        simSec = ratio * SIM_TOTAL;
        timeNow.textContent = formatTime(simSec);
      } else if (htmlAudio.duration) {
        htmlAudio.currentTime = ratio * htmlAudio.duration;
      }
    });

    btnRepeat.addEventListener('click', () => {
      isRepeat = !isRepeat;
      htmlAudio.loop = isRepeat;
      btnRepeat.classList.toggle('is-active', isRepeat);
    });

    function syncVolume() {
      htmlAudio.muted = isMuted;
      htmlAudio.volume = volume;
      if (masterGain && audioCtx) {
        masterGain.gain.setTargetAtTime(isMuted ? 0.0001 : Math.max(0.04, volume), audioCtx.currentTime, 0.04);
      }
      const silent = isMuted || volume === 0;
      iconVolOn.classList.toggle('hidden', silent);
      iconVolOff.classList.toggle('hidden', !silent);
    }

    btnMute.addEventListener('click', () => {
      isMuted = !isMuted;
      syncVolume();
    });

    volSlider.addEventListener('input', () => {
      volume = parseFloat(volSlider.value);
      isMuted = volume === 0;
      syncVolume();
    });

    htmlAudio.addEventListener('loadedmetadata', () => {
      timeTotal.textContent = formatTime(htmlAudio.duration);
    });
    htmlAudio.addEventListener('timeupdate', () => {
      if (!htmlAudio.duration) return;
      timeNow.textContent = formatTime(htmlAudio.currentTime);
      seekBar.value = (htmlAudio.currentTime / htmlAudio.duration) * 100;
    });
    htmlAudio.addEventListener('ended', () => {
      if (!isRepeat) setPlayUI(false);
    });

    // === 7. INICIALIZAÇÃO ===
    function init() {
      updateStatusChips();
      renderMonths();
      loadLetter(cartasData[currentIndex]);
    }

    init();