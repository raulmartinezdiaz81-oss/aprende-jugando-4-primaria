/* =========================================================================
   MOTOR CENTRAL DE LA APLICACIÓN (app.js) · 4º PRIMARIA (ALICANTE / CV)
   - Conecta automáticamente todos los archivos de la carpeta asignaturas/
   - Gestiona puntos, medallas, tablas (1 al 12), modos de repaso y modales.
   - Soporta preguntas de elección ('choice'), numéricas ('numeric') y de
     escribir/rellenar ('fill' con palabra y tipo: aguda, llana o esdrújula).
   ========================================================================= */
document.addEventListener('DOMContentLoaded', function () {
  const STORAGE_KEY = 'aprende_jugando_4primaria_modular_v1';
  const AVATARS = ['🦁', '🐼', '🦊', '🐯', '🐸', '🦄', '🐶', '🐱', '🐵', '🦖', '🚀', '⚽'];

  const SUBJECT_ORDER = [
    'mates', 'lengua', 'valencia', 'ingles', 'lectura',
    'cmedio', 'musica', 'plastica', 'efisica', 'religion'
  ];

  const MODULES = window.ASIGNATURAS_MODULOS || {};
  const SUBJECTS = SUBJECT_ORDER
    .filter(function (id) { return !!MODULES[id]; })
    .map(function (id) { return MODULES[id]; });

  const MEDALS = [
    { id: 'first_100', icon: '🌟', name: 'Primeros 100 pts', req: 'Consigue 100 puntos', check: function (p) { return p.points >= 100; } },
    { id: 'daily_1', icon: '☀️', name: 'Constancia Diaria', req: 'Completa 1 Reto del Día', check: function (p) { return p.dailyCount >= 1; } },
    { id: 'level_3', icon: '🚀', name: 'Explorador Nivel 3', req: 'Llega al Nivel 3 en Aventura', check: function (p) { return p.level >= 3; } },
    { id: 'points_500', icon: '🏆', name: 'Campeón de 4º', req: 'Acumula 500 puntos', check: function (p) { return p.points >= 500; } },
    { id: 'daily_5', icon: '🔥', name: 'Súper Racha', req: 'Completa 5 Retos del Día', check: function (p) { return p.dailyCount >= 5; } },
    { id: 'all_subjects', icon: '🎓', name: 'Todoterreno 4º', req: 'Suma puntos en 6 asignaturas', check: function (p) {
      return Object.values(p.subjectPoints).filter(function (v) { return v > 0; }).length >= 6;
    }},
    { id: 'level_6', icon: '👑', name: 'Maestro Aventura', req: 'Llega al Nivel 6 en Aventura', check: function (p) { return p.level >= 6; } },
    { id: 'points_2000', icon: '💎', name: 'Leyenda 4º Primaria', req: 'Consigue 2.000 puntos', check: function (p) { return p.points >= 2000; } }
  ];

  function getQuestionForSubject(subjId) {
    const mod = MODULES[subjId];
    if (!mod) return null;

    if (typeof mod.generateQuestion === 'function') {
      const filterPayload = subjId === 'lengua'
        ? (state.lenguaTopicFilter || state.valenciaStudyCat || 'all')
        : state;
      return mod.generateQuestion(filterPayload);
    }

    const list = mod.questions || [];
    const { pick, shuffle } = window.APP_UTILS;
    const item = pick(list);
    const correctText = item.o[item.a];
    const shuffledOpts = shuffle(item.o);
    return {
      subject: subjId,
      type: 'choice',
      topic: item.t,
      q: item.q,
      options: shuffledOpts,
      answer: shuffledOpts.indexOf(correctText),
      explanation: item.e
    };
  }

  /* =======================================================================
     ESTADO PERSISTENTE Y PERFIL
     ======================================================================= */
  function getTodayKey() {
    const d = new Date();
    return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  }

  function createDefaultProfile() {
    const sp = {};
    SUBJECTS.forEach(function (s) { sp[s.id] = 0; });
    return {
      initialized: false,
      name: 'Campeón',
      avatar: '🦁',
      points: 0,
      level: 1,
      dailyCount: 0,
      lastDailyDate: '',
      subjectPoints: sp
    };
  }

  let profile = createDefaultProfile();

  const state = {
    activeTab: 'home',
    playMode: 'subject',
    currentSubject: 'mates',
    matesMode: 'suma',
    selectedMatesTable: 'all',
    valenciaMode: 'mixto',
    valenciaViewType: 'quiz',
    studySubjectId: 'valencia',
    valenciaStudyCat: 'accentuacio',
    lenguaTopicFilter: 'all',
    hideValenciaResults: false,
    revealedValenciaCells: {},
    selectedVideoSection: null,
    selectedVideoId: null,
    questions: [],
    qIndex: 0,
    correctInRound: 0,
    pointsInRound: 0,
    streak: 0,
    mistakes: [],
    isReviewingMistakes: false,
    answered: false,
    numericInput: '',
    viewTableNum: 2,
    hideTableResults: false,
    revealedCells: {},
    tempAvatar: '🦁'
  };

  function loadProfile() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        const def = createDefaultProfile();
        profile = Object.assign({}, def, parsed);
        profile.subjectPoints = Object.assign({}, def.subjectPoints, parsed.subjectPoints || {});
      }
    } catch (err) {
      profile = createDefaultProfile();
    }
  }

  function saveProfile() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(profile));
    } catch (err) {
      // Ignorar si está restringido
    }
    updateHeaderUI();
  }

  function updateHeaderUI() {
    document.getElementById('header-avatar').textContent = profile.avatar || '🦁';
    document.getElementById('header-greeting').textContent = '¡Hola, ' + (profile.name || 'Campeón') + '!';
    document.getElementById('header-level-tag').textContent = 'Nivel ' + profile.level + ' · 4º de Primaria';
    document.getElementById('header-points').textContent = profile.points;

    const doneToday = profile.lastDailyDate === getTodayKey();
    const dailyPill = document.getElementById('daily-status-pill');
    if (doneToday) {
      dailyPill.textContent = '✔ ¡Completado hoy!';
      dailyPill.style.background = '#dcfce7';
      dailyPill.style.color = '#15803d';
    } else {
      dailyPill.textContent = '⭐ +20 pts / acierto';
      dailyPill.style.background = 'rgba(255,255,255,0.85)';
      dailyPill.style.color = '#0f172a';
    }

    document.getElementById('adventure-level-pill').textContent = 'Nivel ' + profile.level;
  }

  /* =======================================================================
     VÍDEOS EDUCATIVOS (APARTADOS POR ASIGNATURA)
     ======================================================================= */
  function getVideoSections() {
    const raw = window.ASIGNATURAS_VIDEOS || window.VIDEOS_EDUCATIVOS;
    if (!raw) return [];

    if (Array.isArray(raw)) {
      return raw.filter(function (sec) {
        return sec && Array.isArray(sec.videos) && sec.videos.length > 0;
      });
    }

    const orderedKeys = SUBJECT_ORDER.filter(function (k) { return !!raw[k]; })
      .concat(Object.keys(raw).filter(function (k) { return SUBJECT_ORDER.indexOf(k) === -1; }));

    return orderedKeys.map(function (key) {
      const entry = raw[key];
      const mod = MODULES[key] || {};
      const videos = Array.isArray(entry) ? entry : (Array.isArray(entry && entry.videos) ? entry.videos : []);
      if (!videos.length) return null;

      return {
        id: (entry && entry.id) || key,
        name: (entry && entry.name) || mod.name || key,
        icon: (entry && entry.icon) || mod.icon || '🎬',
        desc: (entry && entry.desc) || ('Vídeos de repaso de ' + ((entry && entry.name) || mod.name || key)),
        bg: (entry && entry.bg) || mod.bg || '',
        videos: videos
      };
    }).filter(Boolean);
  }

  function renderVideosView(sectionId) {
    const view = document.getElementById('view-videos');
    if (!view) return;

    const sections = getVideoSections();
    const gridEl = document.getElementById('videos-sections-grid');
    const panelEl = document.getElementById('videos-player-panel');
    const subtitleEl = document.getElementById('videos-subtitle');

    if (!sections.length) {
      gridEl.style.display = 'none';
      panelEl.style.display = 'none';
      subtitleEl.textContent = 'Aún no hay vídeos añadidos en asignaturas/videos.js.';
      return;
    }

    if (typeof sectionId === 'string') {
      state.selectedVideoSection = sectionId;
    }

    const activeSection = sections.find(function (s) { return s.id === state.selectedVideoSection; }) || null;

    if (!activeSection) {
      subtitleEl.textContent = 'Elige un apartado por asignatura para ver sus vídeos de 4º de Primaria';
      gridEl.style.display = 'grid';
      panelEl.style.display = 'none';
      document.getElementById('videos-main-yt-player').src = '';

      gridEl.innerHTML = sections.map(function (sec) {
        const countLabel = sec.videos.length + (sec.videos.length === 1 ? ' vídeo' : ' vídeos');
        return (
          '<button type="button" class="subject-card ' + (sec.bg || '') + '" data-vsec="' + sec.id + '">' +
            '<div class="subj-top">' +
              '<div class="subj-icon">' + sec.icon + '</div>' +
              '<span class="subj-pts-tag">🎬 ' + countLabel + '</span>' +
            '</div>' +
            '<div>' +
              '<h3 class="subj-name">' + sec.name + '</h3>' +
              '<p class="subj-desc">' + sec.desc + '</p>' +
            '</div>' +
          '</button>'
        );
      }).join('');

      gridEl.querySelectorAll('[data-vsec]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          state.selectedVideoSection = btn.getAttribute('data-vsec');
          state.selectedVideoId = null;
          renderVideosView();
        });
      });
      return;
    }

    subtitleEl.textContent = 'Apartado de ' + activeSection.name;
    gridEl.style.display = 'none';
    panelEl.style.display = 'flex';

    const currentVideo = activeSection.videos.find(function (v) { return v.id === state.selectedVideoId; }) || activeSection.videos[0];
    state.selectedVideoId = currentVideo.id;

    document.getElementById('videos-active-section-title').textContent = activeSection.icon + ' ' + activeSection.name;
    document.getElementById('videos-active-caption').textContent = currentVideo.title || currentVideo.label || '';

    const listBtnsEl = document.getElementById('videos-list-buttons');
    listBtnsEl.innerHTML = activeSection.videos.map(function (v) {
      const isAct = v.id === currentVideo.id;
      return '<button type="button" class="mode-btn' + (isAct ? ' active-green' : '') + '" data-vid="' + v.id + '">' + v.label + '</button>';
    }).join('');

    const iframe = document.getElementById('videos-main-yt-player');
    const targetSrc = 'https://www.youtube.com/embed/' + currentVideo.id + '?rel=0&modestbranding=1&playsinline=1';
    if (iframe.getAttribute('src') !== targetSrc) {
      iframe.src = targetSrc;
    }

    listBtnsEl.querySelectorAll('[data-vid]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        state.selectedVideoId = btn.getAttribute('data-vid');
        renderVideosView();
      });
    });
  }

  function openEducationalVideos(sectionId) {
    state.activeTab = 'videos';
    if (typeof sectionId === 'string') {
      state.selectedVideoSection = sectionId;
      state.selectedVideoId = null;
    } else {
      state.selectedVideoSection = null;
      state.selectedVideoId = null;
    }
    document.querySelectorAll('.nav-btn').forEach(function (btn) {
      btn.classList.remove('active');
    });
    document.querySelectorAll('.view').forEach(function (v) {
      v.classList.remove('active');
    });
    const view = document.getElementById('view-videos');
    if (view) {
      view.classList.add('active');
      renderVideosView();
    }
  }

  function openEducationalGames(gameId) {
    state.activeTab = 'games';
    document.querySelectorAll('.nav-btn').forEach(function (btn) {
      btn.classList.toggle('active', btn.getAttribute('data-tab') === 'games');
    });
    document.querySelectorAll('.view').forEach(function (v) {
      v.classList.remove('active');
    });
    const view = document.getElementById('view-games');
    if (view) {
      view.classList.add('active');
    }
    if (typeof window.openEducationalGame === 'function') {
      window.openEducationalGame(gameId || null);
      return;
    }
    showToast('🎮 Cargando zona de juegos...');
  }

  /* =======================================================================
     NAVEGACIÓN Y MODOS DE REPASO (OCULTAR / VER EN CUALQUIER ASIGNATURA)
     ======================================================================= */
  function switchTab(tabName) {
    state.activeTab = tabName;
    document.querySelectorAll('.nav-btn').forEach(function (btn) {
      btn.classList.toggle('active', btn.getAttribute('data-tab') === tabName);
    });

    document.querySelectorAll('.view').forEach(function (v) {
      v.classList.remove('active');
    });

    if (tabName === 'home') {
      document.getElementById('view-home').classList.add('active');
    } else if (tabName === 'subjects') {
      renderSubjectsGrid();
      document.getElementById('view-subjects').classList.add('active');
    } else if (tabName === 'tables') {
      document.getElementById('view-tables').classList.add('active');
      renderTablesView();
    } else if (tabName === 'points') {
      renderPointsView();
      document.getElementById('view-points').classList.add('active');
    } else if (tabName === 'videos') {
      openEducationalVideos();
    }
  }

  function openSubjectStudyMode(subjId, catKey) {
    const targetSubj = subjId || state.currentSubject || 'valencia';
    const mod = MODULES[targetSubj];
    if (!mod || !mod.studyBlocks) return;

    const blockKeys = Object.keys(mod.studyBlocks);
    if (!blockKeys.length) return;

    state.playMode = 'subject';
    state.currentSubject = targetSubj;
    state.studySubjectId = targetSubj;
    state.valenciaStudyCat = (catKey && mod.studyBlocks[catKey]) ? catKey : blockKeys[0];
    state.valenciaViewType = 'study';
    state.revealedValenciaCells = {};

    document.getElementById('mates-toolbar').style.display = targetSubj === 'mates' ? 'flex' : 'none';
    document.getElementById('valencia-toolbar').style.display = targetSubj === 'valencia' ? 'flex' : 'none';
    document.getElementById('subject-study-toolbar').style.display = (targetSubj !== 'valencia' && targetSubj !== 'mates') ? 'flex' : 'none';
    document.getElementById('play-quiz-card').style.display = 'none';
    document.getElementById('valencia-study-card').style.display = 'flex';

    updateSubjectStudyToolbarUI();
    updateValenciaToolbarUI();
    updateMatesToolbarUI();

    document.querySelectorAll('.view').forEach(function (v) { v.classList.remove('active'); });
    document.getElementById('view-play').classList.add('active');
    renderSubjectStudyView();
  }

  function startRound(mode, subjectId) {
    state.playMode = mode;
    state.currentSubject = subjectId || 'mates';
    state.valenciaViewType = 'quiz';
    state.isReviewingMistakes = false;
    state.mistakes = [];
    state.qIndex = 0;
    state.correctInRound = 0;
    state.pointsInRound = 0;
    state.streak = 0;

    const matesBar = document.getElementById('mates-toolbar');
    const valBar = document.getElementById('valencia-toolbar');
    const genBar = document.getElementById('subject-study-toolbar');
    document.getElementById('valencia-study-card').style.display = 'none';
    document.getElementById('play-quiz-card').style.display = 'flex';

    const mod = MODULES[state.currentSubject];
    const hasStudyBlocks = mod && mod.studyBlocks && Object.keys(mod.studyBlocks).length > 0;

    if (mode === 'subject' && state.currentSubject === 'mates') {
      matesBar.style.display = 'flex';
      valBar.style.display = 'none';
      genBar.style.display = 'none';
      updateMatesToolbarUI();
    } else if (mode === 'subject' && state.currentSubject === 'valencia') {
      matesBar.style.display = 'none';
      valBar.style.display = 'flex';
      genBar.style.display = 'none';
      updateValenciaToolbarUI();
    } else if (mode === 'subject' && hasStudyBlocks) {
      matesBar.style.display = 'none';
      valBar.style.display = 'none';
      genBar.style.display = 'flex';
      updateSubjectStudyToolbarUI();
    } else {
      matesBar.style.display = 'none';
      valBar.style.display = 'none';
      genBar.style.display = 'none';
    }
    renderLenguaTopicBar(mode === 'subject' && state.currentSubject === 'lengua');

    const list = [];
    const allSubjIds = SUBJECTS.map(function (s) { return s.id; });
    for (let i = 0; i < 10; i++) {
      if (mode === 'subject') {
        list.push(getQuestionForSubject(state.currentSubject));
      } else {
        const pickSubj = allSubjIds[i % allSubjIds.length];
        list.push(getQuestionForSubject(pickSubj));
      }
    }
    state.questions = mode === 'subject' ? list : window.APP_UTILS.shuffle(list);

    document.querySelectorAll('.view').forEach(function (v) { v.classList.remove('active'); });
    document.getElementById('view-play').classList.add('active');
    renderCurrentQuestion();
  }

  function startMistakesReview() {
    if (!state.mistakes.length) return;
    state.isReviewingMistakes = true;
    state.valenciaViewType = 'quiz';
    state.questions = state.mistakes.slice();
    state.mistakes = [];
    state.qIndex = 0;
    state.correctInRound = 0;
    state.pointsInRound = 0;
    state.streak = 0;

    document.getElementById('mates-toolbar').style.display = 'none';
    document.getElementById('valencia-toolbar').style.display = 'none';
    document.getElementById('subject-study-toolbar').style.display = 'none';
    document.getElementById('valencia-study-card').style.display = 'none';
    document.getElementById('play-quiz-card').style.display = 'flex';
    document.querySelectorAll('.view').forEach(function (v) { v.classList.remove('active'); });
    document.getElementById('view-play').classList.add('active');
    renderCurrentQuestion();
  }

  function getMultiplier() {
    if (state.playMode !== 'adventure') return 1;
    if (state.streak >= 5) return 3;
    if (state.streak >= 3) return 2;
    return 1;
  }

  function ensureFillContainer(optGrid) {
    let fillBox = document.getElementById('play-fill-area');
    if (!fillBox) {
      fillBox = document.createElement('div');
      fillBox.id = 'play-fill-area';
      fillBox.style.display = 'none';
      fillBox.style.flexDirection = 'column';
      fillBox.style.gap = '10px';
      fillBox.style.marginTop = '8px';
      fillBox.innerHTML =
        '<div style="display:flex;flex-wrap:wrap;gap:8px;align-items:center;">' +
          '<input id="play-fill-word-input" type="text" autocomplete="off" autocorrect="off" autocapitalize="off" ' +
            'style="flex:1 1 180px;padding:10px 12px;border:1.5px solid #cbd5e1;border-radius:10px;font-size:15px;background:#ffffff;color:#0f172a;" />' +
          '<input id="play-fill-type-input" type="text" autocomplete="off" autocorrect="off" autocapitalize="off" ' +
            'style="flex:1 1 180px;padding:10px 12px;border:1.5px solid #cbd5e1;border-radius:10px;font-size:15px;background:#ffffff;color:#0f172a;" />' +
          '<button type="button" id="play-fill-submit-btn" class="mode-btn active-green" ' +
            'style="padding:10px 16px;border-radius:10px;font-weight:700;cursor:pointer;">Comprobar</button>' +
        '</div>';
      optGrid.parentNode.insertBefore(fillBox, optGrid.nextSibling);

      const submitBtn = document.getElementById('play-fill-submit-btn');
      const wordInp = document.getElementById('play-fill-word-input');
      const typeInp = document.getElementById('play-fill-type-input');

      submitBtn.addEventListener('click', function () {
        evaluateFillAnswer();
      });

      [wordInp, typeInp].forEach(function (inp) {
        inp.addEventListener('keydown', function (ev) {
          if (ev.key === 'Enter') {
            ev.preventDefault();
            if (!state.answered) {
              evaluateFillAnswer();
            } else {
              const nextBtn = document.getElementById('btn-play-next');
              if (nextBtn) nextBtn.click();
            }
          }
        });
      });
    }
    return fillBox;
  }

  function evaluateFillAnswer() {
    if (state.answered) return;
    const q = state.questions[state.qIndex];
    if (!q || q.type !== 'fill') return;

    const wordInp = document.getElementById('play-fill-word-input');
    const typeInp = document.getElementById('play-fill-type-input');
    const submitBtn = document.getElementById('play-fill-submit-btn');

    const userWord = wordInp ? wordInp.value.trim() : '';
    const userType = typeInp ? typeInp.value.trim() : '';

    const needsWord = Array.isArray(q.acceptWords) && q.acceptWords.length > 0;
    const needsType = Array.isArray(q.acceptTypes) && q.acceptTypes.length > 0;

    if ((needsWord && !userWord) || (needsType && !userType)) {
      showToast('✍️ Escribe la respuesta antes de comprobar');
      return;
    }

    state.answered = true;
    if (wordInp) wordInp.disabled = true;
    if (typeInp) typeInp.disabled = true;
    if (submitBtn) submitBtn.disabled = true;

    const mod = MODULES[q.subject];
    let isCorrect = false;
    if (mod && typeof mod.checkFillAnswer === 'function') {
      const res = mod.checkFillAnswer(q, userWord, userType);
      isCorrect = !!(res && res.correct);
    } else {
      const norm = function (v) {
        return String(v || '').trim().toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
      };
      const wOk = !needsWord || q.acceptWords.map(norm).includes(norm(userWord));
      const tOk = !needsType || q.acceptTypes.map(norm).includes(norm(userType));
      isCorrect = wOk && tOk;
    }

    completeQuestionStep(isCorrect, q, q.answer || q.ok || '');
  }

  function renderCurrentQuestion() {
    const total = state.questions.length;
    const q = state.questions[state.qIndex];
    state.answered = false;
    state.numericInput = '';

    const subjMeta = MODULES[q.subject] || SUBJECTS[0];
    let badgeLabel = subjMeta.icon + ' ' + subjMeta.name;
    if (state.playMode === 'daily') badgeLabel = '☀️ Reto del Día · ' + subjMeta.name;
    if (state.playMode === 'adventure') badgeLabel = '🚀 Aventura Nv.' + profile.level + ' · ' + subjMeta.name;
    if (state.isReviewingMistakes) badgeLabel = '🔁 Repaso · ' + subjMeta.name;

    document.getElementById('play-mode-badge').textContent = badgeLabel;
    const mult = getMultiplier();
    document.getElementById('play-streak-badge').textContent = '🔥 Racha: ' + state.streak + (state.playMode === 'adventure' ? (' (×' + mult + ')') : '');

    document.getElementById('play-step-text').textContent = 'Pregunta ' + (state.qIndex + 1) + ' de ' + total;
    document.getElementById('play-pts-round').textContent = '+' + state.pointsInRound + ' pts en esta ronda';
    document.getElementById('play-progress-fill').style.width = Math.max(8, Math.round((state.qIndex / total) * 100)) + '%';

    const storyBox = document.getElementById('play-story-box');
    if (q.story) {
      storyBox.classList.add('visible');
      document.getElementById('play-story-title').textContent = q.storyTitle || '📖 Lee con atención:';
      document.getElementById('play-story-text').textContent = q.story;
    } else {
      storyBox.classList.remove('visible');
    }

    document.getElementById('play-topic').textContent = q.topic || subjMeta.name;
    document.getElementById('play-question').textContent = q.q;

    document.getElementById('play-feedback').className = 'feedback-box';
    document.getElementById('btn-play-next').classList.remove('visible');

    const numArea = document.getElementById('play-numeric-area');
    const optGrid = document.getElementById('play-options-grid');
    const fillArea = ensureFillContainer(optGrid);

    if (q.type === 'numeric') {
      numArea.classList.add('visible');
      optGrid.style.display = 'none';
      fillArea.style.display = 'none';
      document.getElementById('play-math-expr').textContent = q.expr;
      const ansEl = document.getElementById('play-math-ans');
      ansEl.className = 'math-answer-box empty';
      ansEl.textContent = '?';
    } else if (q.type === 'fill') {
      numArea.classList.remove('visible');
      optGrid.style.display = 'none';
      fillArea.style.display = 'flex';

      const wordInp = document.getElementById('play-fill-word-input');
      const typeInp = document.getElementById('play-fill-type-input');
      const submitBtn = document.getElementById('play-fill-submit-btn');

      const needsWord = Array.isArray(q.acceptWords) && q.acceptWords.length > 0;
      const needsType = Array.isArray(q.acceptTypes) && q.acceptTypes.length > 0;

      if (wordInp) {
        wordInp.value = '';
        wordInp.disabled = false;
        wordInp.placeholder = q.placeholderWord || 'Escribe aquí';
        wordInp.style.display = needsWord || !needsType ? 'block' : 'none';
      }
      if (typeInp) {
        typeInp.value = '';
        typeInp.disabled = false;
        typeInp.placeholder = q.placeholderType || 'aguda, llana o esdrújula';
        typeInp.style.display = needsType ? 'block' : 'none';
      }
      if (submitBtn) {
        submitBtn.disabled = false;
      }
      if (q.prompt && !q.q.includes('"' + q.prompt + '"')) {
        document.getElementById('play-question').textContent = q.q + '  [' + q.prompt + ']';
      }
      if (wordInp && wordInp.style.display !== 'none') {
        setTimeout(function () { wordInp.focus(); }, 30);
      } else if (typeInp && typeInp.style.display !== 'none') {
        setTimeout(function () { typeInp.focus(); }, 30);
      }
    } else {
      numArea.classList.remove('visible');
      fillArea.style.display = 'none';
      optGrid.style.display = 'grid';
      const letters = ['A', 'B', 'C', 'D'];
      optGrid.innerHTML = q.options.map(function (opt, idx) {
        return (
          '<button type="button" class="option-btn" data-idx="' + idx + '">' +
            '<span class="option-letter">' + letters[idx] + '</span>' +
            '<span>' + opt + '</span>' +
          '</button>'
        );
      }).join('');

      optGrid.querySelectorAll('.option-btn').forEach(function (btn) {
        btn.addEventListener('click', function () {
          evaluateChoice(parseInt(btn.getAttribute('data-idx'), 10));
        });
      });
    }
  }

  function evaluateChoice(idx) {
    if (state.answered) return;
    state.answered = true;
    const q = state.questions[state.qIndex];
    const ok = idx === q.answer;

    document.querySelectorAll('#play-options-grid .option-btn').forEach(function (btn, i) {
      btn.disabled = true;
      if (i === q.answer) btn.classList.add('correct');
      else if (i === idx && !ok) btn.classList.add('wrong');
    });

    completeQuestionStep(ok, q, q.options[q.answer]);
  }

  function handleKeyInput(key) {
    if (state.answered) return;
    const ansEl = document.getElementById('play-math-ans');

    if (key === 'DEL') {
      state.numericInput = state.numericInput.slice(0, -1);
      ansEl.textContent = state.numericInput || '?';
      ansEl.classList.toggle('empty', state.numericInput === '');
      return;
    }

    if (key === 'OK') {
      if (state.numericInput === '') {
        showToast('✍️ Escribe primero tu respuesta');
        return;
      }
      state.answered = true;
      const q = state.questions[state.qIndex];
      const ok = parseInt(state.numericInput, 10) === q.answer;
      ansEl.classList.remove('empty');
      ansEl.classList.add(ok ? 'correct' : 'wrong', ok ? 'pop-anim' : 'shake-anim');
      completeQuestionStep(ok, q, String(q.answer));
      return;
    }

    if (state.numericInput.length < 6) {
      state.numericInput = state.numericInput === '0' ? key : (state.numericInput + key);
      ansEl.textContent = state.numericInput;
      ansEl.classList.remove('empty');
    }
  }

  function completeQuestionStep(isCorrect, q, correctLabel) {
    const fbBox = document.getElementById('play-feedback');
    const fbTitle = document.getElementById('play-feedback-title');
    const fbExpl = document.getElementById('play-feedback-expl');

    if (isCorrect) {
      state.correctInRound++;
      state.streak++;
      let earned = 10;
      if (state.playMode === 'daily') earned = 20;
      if (state.playMode === 'adventure') earned = 10 * getMultiplier();

      state.pointsInRound += earned;
      profile.points += earned;
      if (profile.subjectPoints[q.subject] !== undefined) {
        profile.subjectPoints[q.subject] += earned;
      }
      saveProfile();

      fbBox.className = 'feedback-box visible is-correct pop-anim';
      fbTitle.textContent = '🎉 ¡Genial! +' + earned + ' puntos';
      fbExpl.textContent = q.explanation || '¡Respuesta correcta!';
    } else {
      state.streak = 0;
      state.mistakes.push(q);
      fbBox.className = 'feedback-box visible is-wrong shake-anim';
      fbTitle.textContent = '💡 ¡Casi! La respuesta correcta es: ' + correctLabel;
      fbExpl.textContent = q.explanation || '';
    }

    const total = state.questions.length;
    const mult = getMultiplier();
    document.getElementById('play-streak-badge').textContent = '🔥 Racha: ' + state.streak + (state.playMode === 'adventure' ? (' (×' + mult + ')') : '');
    document.getElementById('play-pts-round').textContent = '+' + state.pointsInRound + ' pts en esta ronda';
    document.getElementById('play-progress-fill').style.width = Math.round(((state.qIndex + 1) / total) * 100) + '%';

    const nextBtn = document.getElementById('btn-play-next');
    nextBtn.querySelector('span').textContent = (state.qIndex + 1 < total) ? 'Siguiente pregunta' : 'Ver resultado final';
    nextBtn.classList.add('visible');
  }

  function finishCurrentRound() {
    const total = state.questions.length;
    let bonusMsg = '';

    if (!state.isReviewingMistakes) {
      if (state.playMode === 'daily') {
        const today = getTodayKey();
        if (profile.lastDailyDate !== today) {
          profile.lastDailyDate = today;
          profile.dailyCount++;
          profile.points += 100;
          state.pointsInRound += 100;
          bonusMsg = ' (+100 pts de bonus por Reto del Día)';
        }
      } else if (state.playMode === 'adventure' && state.correctInRound >= 6) {
        profile.level++;
        profile.points += 50;
        state.pointsInRound += 50;
        bonusMsg = ' ¡Subes al Nivel ' + profile.level + ' (+50 pts)!';
      }
      saveProfile();
    }

    const ratio = state.correctInRound / total;
    document.getElementById('summary-emoji').textContent = ratio >= 0.8 ? '🏆' : (ratio >= 0.5 ? '🌟' : '💪');
    document.getElementById('summary-title').textContent = ratio === 1 ? '¡Pleno de aciertos!' : (ratio >= 0.7 ? '¡Muy bien hecho!' : '¡Buen entrenamiento!');
    document.getElementById('summary-subtitle').textContent = 'Has terminado la ronda' + bonusMsg;

    document.getElementById('sum-correct').textContent = state.correctInRound + '/' + total;
    document.getElementById('sum-points').textContent = '+' + state.pointsInRound;
    document.getElementById('sum-level').textContent = 'Nv. ' + profile.level;

    const mBtn = document.getElementById('btn-sum-mistakes');
    if (state.mistakes.length > 0) {
      mBtn.style.display = 'block';
      document.getElementById('sum-mistakes-count').textContent = state.mistakes.length;
    } else {
      mBtn.style.display = 'none';
    }

    document.querySelectorAll('.view').forEach(function (v) { v.classList.remove('active'); });
    document.getElementById('view-summary').classList.add('active');
  }

  /* =======================================================================
     RENDERIZADO DE ASIGNATURAS, REPASO OCULTAR/VER, TABLAS Y PUNTOS
     ======================================================================= */
  function renderSubjectsGrid() {
    const grid = document.getElementById('subjects-grid');
    grid.innerHTML = SUBJECTS.map(function (s) {
      const pts = profile.subjectPoints[s.id] || 0;
      return (
        '<button type="button" class="subject-card ' + s.bg + '" data-subj="' + s.id + '">' +
          '<div class="subj-top">' +
            '<div class="subj-icon">' + s.icon + '</div>' +
            '<span class="subj-pts-tag">⭐ ' + pts + ' pts</span>' +
          '</div>' +
          '<div>' +
            '<h3 class="subj-name">' + s.name + '</h3>' +
            '<p class="subj-desc">' + s.desc + '</p>' +
          '</div>' +
        '</button>'
      );
    }).join('');

    grid.querySelectorAll('.subject-card').forEach(function (btn) {
      btn.addEventListener('click', function () {
        startRound('subject', btn.getAttribute('data-subj'));
      });
    });
  }

  function initMatesToolbar() {
    document.querySelectorAll('#mates-modes-grid .mode-btn[data-mmode]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        state.matesMode = btn.getAttribute('data-mmode');
        updateMatesToolbarUI();
        startRound('subject', 'mates');
      });
    });

    const pills = document.getElementById('mates-table-pills');
    let html = '<button type="button" class="pill-btn active" data-t="all">Todas</button>';
    for (let i = 1; i <= 12; i++) {
      html += '<button type="button" class="pill-btn" data-t="' + i + '">' + i + '</button>';
    }
    pills.innerHTML = html;

    pills.querySelectorAll('.pill-btn').forEach(function (b) {
      b.addEventListener('click', function () {
        state.selectedMatesTable = b.getAttribute('data-t');
        updateMatesToolbarUI();
        startRound('subject', 'mates');
      });
    });

    document.getElementById('btn-jump-tables').addEventListener('click', function () {
      switchTab('tables');
    });

    const btnMatesStudy = document.getElementById('btn-jump-mates-study');
    if (btnMatesStudy) {
      btnMatesStudy.addEventListener('click', function () {
        openSubjectStudyMode('mates');
      });
    }
  }

  function initValenciaToolbar() {
    document.querySelectorAll('#valencia-modes-grid .mode-btn[data-vmode]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        state.valenciaMode = btn.getAttribute('data-vmode');
        startRound('subject', 'valencia');
      });
    });

    document.getElementById('btn-jump-valencia-study').addEventListener('click', function () {
      openSubjectStudyMode('valencia');
    });

    document.getElementById('btn-mode-quiz-generic').addEventListener('click', function () {
      startRound('subject', state.currentSubject);
    });

    document.getElementById('btn-mode-study-generic').addEventListener('click', function () {
      openSubjectStudyMode(state.currentSubject);
    });

    document.getElementById('btn-toggle-hide-valencia').addEventListener('click', function () {
      state.hideValenciaResults = !state.hideValenciaResults;
      state.revealedValenciaCells = {};
      renderSubjectStudyView();
    });

    document.getElementById('btn-practice-selected-valencia').addEventListener('click', function () {
      const targetSubj = state.studySubjectId || 'valencia';
      const mod = MODULES[targetSubj];
      if (mod && mod.studyBlocks) {
        const catObj = mod.studyBlocks[state.valenciaStudyCat];
        if (targetSubj === 'valencia') {
          state.valenciaMode = (catObj && catObj.practiceMode) ? catObj.practiceMode : 'mixto';
        } else if (targetSubj === 'mates' && catObj && catObj.practiceMode) {
          state.matesMode = catObj.practiceMode;
        }
      }
      startRound('subject', targetSubj);
    });
  }

  function updateSubjectStudyToolbarUI() {
    const mod = MODULES[state.currentSubject];
    if (!mod) return;
    document.getElementById('subject-study-toolbar-title').textContent = mod.icon + ' ' + mod.name;
    const quizBtn = document.getElementById('btn-mode-quiz-generic');
    const studyBtn = document.getElementById('btn-mode-study-generic');

    if (state.valenciaViewType === 'study') {
      quizBtn.classList.remove('active-green');
      quizBtn.style.background = '#ffffff';
      quizBtn.style.color = '#334155';
      studyBtn.classList.add('active-green');
      studyBtn.style.background = '#15803d';
      studyBtn.style.color = '#ffffff';
    } else {
      quizBtn.classList.add('active-green');
      quizBtn.style.background = '#15803d';
      quizBtn.style.color = '#ffffff';
      studyBtn.classList.remove('active-green');
      studyBtn.style.background = '#dcfce7';
      studyBtn.style.color = '#14532d';
    }
  }

  function updateValenciaToolbarUI() {
    document.querySelectorAll('#valencia-modes-grid .mode-btn[data-vmode]').forEach(function (b) {
      const isMatch = state.valenciaViewType === 'quiz' && b.getAttribute('data-vmode') === state.valenciaMode;
      b.classList.toggle('active-green', isMatch);
    });
    const studyJumpBtn = document.getElementById('btn-jump-valencia-study');
    if (state.valenciaViewType === 'study') {
      studyJumpBtn.classList.add('active-green');
      studyJumpBtn.style.background = '#15803d';
      studyJumpBtn.style.color = '#ffffff';
    } else {
      studyJumpBtn.classList.remove('active-green');
      studyJumpBtn.style.background = '#dcfce7';
      studyJumpBtn.style.color = '#14532d';
    }
  }

  function renderSubjectStudyView() {
    const targetSubj = state.studySubjectId || 'valencia';
    const mod = MODULES[targetSubj];
    if (!mod || !mod.studyBlocks) return;

    document.getElementById('study-card-main-title').textContent = mod.studyTitle || (mod.icon + ' Repaso de ' + mod.name);

    const blocks = mod.studyBlocks;
    const keys = Object.keys(blocks);
    const catsEl = document.getElementById('valencia-study-cats');

    catsEl.innerHTML = keys.map(function (k) {
      const lbl = blocks[k].label || blocks[k].title || k;
      return '<button type="button" class="val-cat-btn' + (state.valenciaStudyCat === k ? ' active' : '') + '" data-vcat="' + k + '">' + lbl + '</button>';
    }).join('');

    catsEl.querySelectorAll('.val-cat-btn').forEach(function (b) {
      b.addEventListener('click', function () {
        state.valenciaStudyCat = b.getAttribute('data-vcat');
        state.revealedValenciaCells = {};
        renderSubjectStudyView();
      });
    });

    const hideBtn = document.getElementById('btn-toggle-hide-valencia');
    hideBtn.textContent = state.hideValenciaResults ? 'Desactivar' : 'Activar';
    hideBtn.classList.toggle('active-green', state.hideValenciaResults);

    const currentCat = blocks[state.valenciaStudyCat] || blocks[keys[0]];
    document.getElementById('valencia-study-title').textContent = currentCat.title;

    let guideBox = document.getElementById('subject-study-guide-box');
    const rowsContainer = document.getElementById('valencia-study-rows');
    if (!guideBox && rowsContainer && rowsContainer.parentNode) {
      guideBox = document.createElement('div');
      guideBox.id = 'subject-study-guide-box';
      guideBox.style.marginBottom = '12px';
      guideBox.style.padding = '10px 12px';
      guideBox.style.borderRadius = '12px';
      guideBox.style.background = '#f8fafc';
      guideBox.style.border = '1px solid #e2e8f0';
      rowsContainer.parentNode.insertBefore(guideBox, rowsContainer);
    }
    if (guideBox) {
      if (currentCat && currentCat.guide && currentCat.guide.svg) {
        guideBox.style.display = 'block';
        guideBox.innerHTML =
          (currentCat.guide.caption ? '<div style="font-size:12px;font-weight:700;color:#334155;margin-bottom:6px;">' + currentCat.guide.caption + '</div>' : '') +
          currentCat.guide.svg;
      } else {
        guideBox.style.display = 'none';
        guideBox.innerHTML = '';
      }
    }

    const rowsEl = document.getElementById('valencia-study-rows');
    rowsEl.innerHTML = currentCat.items.map(function (item, idx) {
      const isHidden = state.hideValenciaResults && !state.revealedValenciaCells[idx];
      return (
        '<button type="button" class="table-row-btn valencia-row" data-vrow="' + idx + '">' +
          '<span>' + item.es + '</span>' +
          '<span style="color:#94a3b8;">➔</span>' +
          (isHidden
            ? '<span class="table-result-badge hidden-val-green">? Ver</span>'
            : '<span class="table-result-badge valencia-badge">' + item.va + '</span>') +
        '</button>'
      );
    }).join('');

    rowsEl.querySelectorAll('.table-row-btn').forEach(function (rb) {
      rb.addEventListener('click', function () {
        if (!state.hideValenciaResults) return;
        const rIdx = parseInt(rb.getAttribute('data-vrow'), 10);
        state.revealedValenciaCells[rIdx] = !state.revealedValenciaCells[rIdx];
        renderSubjectStudyView();
      });
    });
  }

  function renderLenguaTopicBar(show) {
    const genBar = document.getElementById('subject-study-toolbar');
    if (!genBar) return;
    let bar = document.getElementById('lengua-topics-bar');
    const mod = MODULES.lengua;
    if (!show || !mod || !Array.isArray(mod.topicOptions)) {
      if (bar) bar.style.display = 'none';
      return;
    }
    if (!bar) {
      bar = document.createElement('div');
      bar.id = 'lengua-topics-bar';
      bar.style.display = 'flex';
      bar.style.flexWrap = 'wrap';
      bar.style.gap = '6px';
      bar.style.marginTop = '8px';
      bar.style.width = '100%';
      genBar.parentNode.insertBefore(bar, genBar.nextSibling);
    }
    bar.style.display = 'flex';
    const allOpts = [{ id: 'all', label: '🎲 Todos los temas' }].concat(mod.topicOptions);
    bar.innerHTML = allOpts.map(function (opt) {
      const active = state.lenguaTopicFilter === opt.id;
      return (
        '<button type="button" class="pill-btn' + (active ? ' active' : '') + '" data-ltopic="' + opt.id + '">' +
          opt.label +
        '</button>'
      );
    }).join('');

    bar.querySelectorAll('[data-ltopic]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const chosen = btn.getAttribute('data-ltopic') || 'all';
        state.lenguaTopicFilter = chosen;
        if (typeof mod.startTopicPractice === 'function') {
          mod.startTopicPractice(chosen);
        }
        startRound('subject', 'lengua');
      });
    });
  }

  function updateMatesToolbarUI() {
    document.querySelectorAll('#mates-modes-grid .mode-btn[data-mmode]').forEach(function (b) {
      b.classList.toggle('active', state.valenciaViewType === 'quiz' && b.getAttribute('data-mmode') === state.matesMode);
    });
    document.getElementById('mates-table-row').classList.toggle('visible', state.valenciaViewType === 'quiz' && state.matesMode === 'multiplicar');
    document.querySelectorAll('#mates-table-pills .pill-btn').forEach(function (p) {
      p.classList.toggle('active', p.getAttribute('data-t') === String(state.selectedMatesTable));
    });
  }

  function renderTablesView() {
    const grid = document.getElementById('tables-num-grid');
    let html = '';
    for (let n = 1; n <= 12; n++) {
      html += '<button type="button" class="table-num-btn' + (state.viewTableNum === n ? ' active' : '') + '" data-num="' + n + '">' + n + '</button>';
    }
    grid.innerHTML = html;
    grid.querySelectorAll('.table-num-btn').forEach(function (b) {
      b.addEventListener('click', function () {
        state.viewTableNum = parseInt(b.getAttribute('data-num'), 10);
        state.revealedCells = {};
        renderTablesView();
      });
    });

    const hideBtn = document.getElementById('btn-toggle-hide-tables');
    hideBtn.textContent = state.hideTableResults ? 'Desactivar' : 'Activar';
    hideBtn.classList.toggle('active', state.hideTableResults);

    document.getElementById('tables-current-title').textContent = 'Tabla del ' + state.viewTableNum;

    const rowsGrid = document.getElementById('tables-rows-grid');
    let rHtml = '';
    for (let i = 1; i <= 12; i++) {
      const prod = state.viewTableNum * i;
      const hidden = state.hideTableResults && !state.revealedCells[i];
      rHtml += (
        '<button type="button" class="table-row-btn" data-f="' + i + '">' +
          '<span>' + state.viewTableNum + ' × ' + i + '</span>' +
          '<span style="color:#94a3b8;">=</span>' +
          (hidden ? '<span class="table-result-badge hidden-val">? Ver</span>' : '<span class="table-result-badge">' + prod + '</span>') +
        '</button>'
      );
    }
    rowsGrid.innerHTML = rHtml;
    rowsGrid.querySelectorAll('.table-row-btn').forEach(function (rb) {
      rb.addEventListener('click', function () {
        if (!state.hideTableResults) return;
        const f = parseInt(rb.getAttribute('data-f'), 10);
        state.revealedCells[f] = !state.revealedCells[f];
        renderTablesView();
      });
    });
  }

  function renderPointsView() {
    document.getElementById('pts-student-name').textContent = profile.name || 'Campeón';
    document.getElementById('pts-total-big').textContent = profile.points;
    document.getElementById('pts-level-big').textContent = profile.level;
    document.getElementById('pts-daily-big').textContent = profile.dailyCount;

    const mGrid = document.getElementById('medals-grid');
    mGrid.innerHTML = MEDALS.map(function (m) {
      const unlocked = m.check(profile);
      return (
        '<div class="medal-card' + (unlocked ? ' unlocked' : '') + '">' +
          '<div class="medal-icon">' + (unlocked ? m.icon : '🔒') + '</div>' +
          '<div class="medal-name">' + m.name + '</div>' +
          '<div class="medal-req">' + m.req + '</div>' +
        '</div>'
      );
    }).join('');

    const sList = document.getElementById('subj-progress-list');
    const maxPts = Math.max(200, Math.max.apply(null, Object.values(profile.subjectPoints)));
    sList.innerHTML = SUBJECTS.map(function (s) {
      const val = profile.subjectPoints[s.id] || 0;
      const pct = Math.min(100, Math.round((val / maxPts) * 100));
      return (
        '<div class="subj-prog-row">' +
          '<div class="subj-prog-top">' +
            '<span>' + s.icon + ' ' + s.name + '</span>' +
            '<span style="color:var(--primary-dark);">' + val + ' pts</span>' +
          '</div>' +
          '<div class="progress-track"><div class="progress-fill" style="width:' + pct + '%;"></div></div>' +
        '</div>'
      );
    }).join('');
  }

  /* =======================================================================
     MODALES: BIENVENIDA, PERFIL Y CÓDIGO DE SEGURIDAD
     ======================================================================= */
  function renderAvatarPicker(containerId, currentAvatar, onSelect) {
    const el = document.getElementById(containerId);
    el.innerHTML = AVATARS.map(function (av) {
      return '<button type="button" class="avatar-opt' + (av === currentAvatar ? ' selected' : '') + '" data-av="' + av + '">' + av + '</button>';
    }).join('');
    el.querySelectorAll('.avatar-opt').forEach(function (b) {
      b.addEventListener('click', function () {
        onSelect(b.getAttribute('data-av'));
      });
    });
  }

  function openWelcomeIfNeeded() {
    if (profile.initialized) return;
    state.tempAvatar = profile.avatar || '🦁';
    function refreshWelcomePicker(av) {
      state.tempAvatar = av;
      renderAvatarPicker('welcome-avatar-picker', state.tempAvatar, refreshWelcomePicker);
    }
    renderAvatarPicker('welcome-avatar-picker', state.tempAvatar, refreshWelcomePicker);
    document.getElementById('modal-welcome').classList.add('open');
  }

  function encodeBackup() {
    try {
      return btoa(unescape(encodeURIComponent(JSON.stringify(profile))));
    } catch (e) {
      return JSON.stringify(profile);
    }
  }

  function decodeBackup(str) {
    const trimmed = str.trim();
    try {
      return JSON.parse(decodeURIComponent(escape(atob(trimmed))));
    } catch (e) {
      return JSON.parse(trimmed);
    }
  }

  function openProfileModal() {
    document.getElementById('profile-name-input').value = profile.name || '';
    state.tempAvatar = profile.avatar || '🦁';
    function refreshPicker(av) {
      state.tempAvatar = av;
      renderAvatarPicker('profile-avatar-picker', state.tempAvatar, refreshPicker);
    }
    renderAvatarPicker('profile-avatar-picker', state.tempAvatar, refreshPicker);
    document.getElementById('backup-code-area').value = encodeBackup();
    document.getElementById('reset-confirm-box').style.display = 'none';
    document.getElementById('modal-profile').classList.add('open');
  }

  let toastTimer = null;
  function showToast(msg) {
    const t = document.getElementById('toast');
    t.textContent = msg;
    t.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { t.classList.remove('show'); }, 2400);
  }

  function bindEvents() {
    document.querySelectorAll('.nav-btn').forEach(function (btn) {
      btn.addEventListener('click', function () {
        switchTab(btn.getAttribute('data-tab'));
      });
    });

    document.getElementById('card-daily-challenge').addEventListener('click', function () {
      startRound('daily');
    });
    document.getElementById('card-adventure-mode').addEventListener('click', function () {
      startRound('adventure');
    });
    document.getElementById('card-quick-subjects').addEventListener('click', function () {
      switchTab('subjects');
    });
    document.getElementById('card-quick-tables').addEventListener('click', function () {
      switchTab('tables');
    });
    document.getElementById('card-quick-valencia-study').addEventListener('click', function () {
      openSubjectStudyMode('valencia', 'accentuacio');
    });
    document.getElementById('card-quick-videos').addEventListener('click', function () {
      openEducationalVideos();
    });
    document.getElementById('card-quick-games').addEventListener('click', function () {
      openEducationalGames();
    });

    document.getElementById('btn-videos-back-home').addEventListener('click', function () {
      switchTab('home');
    });
    document.getElementById('btn-videos-all-sections').addEventListener('click', function () {
      state.selectedVideoSection = null;
      state.selectedVideoId = null;
      renderVideosView();
    });

    const btnGamesHome = document.getElementById('btn-games-back-home');
    if (btnGamesHome) {
      btnGamesHome.addEventListener('click', function () {
        if (window.GAMES_ENGINE && typeof window.GAMES_ENGINE.cleanup === 'function') {
          window.GAMES_ENGINE.cleanup();
        }
        switchTab('home');
      });
    }

    const btnGamesMenu = document.getElementById('btn-games-back-menu');
    if (btnGamesMenu) {
      btnGamesMenu.addEventListener('click', function () {
        if (window.GAMES_ENGINE && typeof window.GAMES_ENGINE.showMenu === 'function') {
          window.GAMES_ENGINE.showMenu();
        }
      });
    }

    document.getElementById('play-keypad').querySelectorAll('.key-btn').forEach(function (k) {
      k.addEventListener('click', function () {
        handleKeyInput(k.getAttribute('data-key'));
      });
    });

    document.getElementById('btn-play-next').addEventListener('click', function () {
      if (state.qIndex + 1 < state.questions.length) {
        state.qIndex++;
        renderCurrentQuestion();
      } else {
        finishCurrentRound();
      }
    });

    document.getElementById('btn-sum-mistakes').addEventListener('click', startMistakesReview);
    document.getElementById('btn-sum-again').addEventListener('click', function () {
      startRound(state.playMode, state.currentSubject);
    });
    document.getElementById('btn-sum-home').addEventListener('click', function () {
      switchTab('home');
    });

    document.getElementById('btn-toggle-hide-tables').addEventListener('click', function () {
      state.hideTableResults = !state.hideTableResults;
      state.revealedCells = {};
      renderTablesView();
    });

    document.getElementById('btn-practice-selected-table').addEventListener('click', function () {
      state.matesMode = 'multiplicar';
      state.selectedMatesTable = String(state.viewTableNum);
      startRound('subject', 'mates');
    });

    document.getElementById('btn-welcome-start').addEventListener('click', function () {
      const val = document.getElementById('welcome-name-input').value.trim();
      profile.name = val || 'Campeón';
      profile.avatar = state.tempAvatar;
      profile.initialized = true;
      saveProfile();
      document.getElementById('modal-welcome').classList.remove('open');
      showToast('🎉 ¡Hola, ' + profile.name + '! ¡A por 4º de Primaria!');
    });

    document.getElementById('btn-open-profile').addEventListener('click', openProfileModal);
    document.getElementById('btn-close-profile').addEventListener('click', function () {
      document.getElementById('modal-profile').classList.remove('open');
    });

    document.getElementById('btn-save-profile').addEventListener('click', function () {
      const val = document.getElementById('profile-name-input').value.trim();
      if (val) profile.name = val;
      profile.avatar = state.tempAvatar;
      profile.initialized = true;
      saveProfile();
      document.getElementById('modal-profile').classList.remove('open');
      showToast('✅ Perfil actualizado');
    });

    document.getElementById('btn-copy-backup').addEventListener('click', function () {
      const area = document.getElementById('backup-code-area');
      area.value = encodeBackup();
      area.select();
      try {
        document.execCommand('copy');
        showToast('📋 Código copiado. Guárdalo en un lugar seguro.');
      } catch (e) {
        showToast('Selecciona el texto y cópialo manualmente.');
      }
    });

    document.getElementById('btn-import-backup').addEventListener('click', function () {
      try {
        const data = decodeBackup(document.getElementById('backup-code-area').value);
        if (!data || typeof data.points !== 'number') throw new Error('Invalid');
        const def = createDefaultProfile();
        profile = Object.assign({}, def, data);
        profile.subjectPoints = Object.assign({}, def.subjectPoints, data.subjectPoints || {});
        profile.initialized = true;
        saveProfile();
        document.getElementById('modal-profile').classList.remove('open');
        switchTab('home');
        showToast('🎉 ¡Progreso restaurado con éxito!');
      } catch (e) {
        showToast('⚠️ El código pegado no es válido.');
      }
    });

    document.getElementById('btn-reset-progress').addEventListener('click', function () {
      document.getElementById('reset-confirm-box').style.display = 'block';
    });

    document.getElementById('btn-cancel-reset').addEventListener('click', function () {
      document.getElementById('reset-confirm-box').style.display = 'none';
    });

    document.getElementById('btn-confirm-reset').addEventListener('click', function () {
      const keepName = profile.name;
      const keepAvatar = profile.avatar;
      profile = createDefaultProfile();
      profile.name = keepName;
      profile.avatar = keepAvatar;
      profile.initialized = true;
      saveProfile();
      document.getElementById('modal-profile').classList.remove('open');
      switchTab('home');
      showToast('🔄 Progreso restaurado a 0 puntos.');
    });

    window.addEventListener('keydown', function (e) {
      const playActive = document.getElementById('view-play').classList.contains('active');
      const numVisible = document.getElementById('play-numeric-area').classList.contains('visible');
      if (!playActive || !numVisible) return;

      if (e.key >= '0' && e.key <= '9') {
        e.preventDefault();
        handleKeyInput(e.key);
      } else if (e.key === 'Backspace' || e.key === 'Delete') {
        e.preventDefault();
        handleKeyInput('DEL');
      } else if (e.key === 'Enter') {
        e.preventDefault();
        if (state.answered) {
          document.getElementById('btn-play-next').click();
        } else {
          handleKeyInput('OK');
        }
      }
    });
  }

  loadProfile();
  updateHeaderUI();
  initMatesToolbar();
  initValenciaToolbar();
  bindEvents();
  openWelcomeIfNeeded();
});

/* =========================================================================
   CONECTOR DE JUEGOS EDUCATIVOS (CONECTADO CON #view-games Y #header-points)
   ========================================================================= */
(function () {
  const PROFILE_KEY = 'aprende_jugando_4primaria_modular_v1';

  const ENGINE = {
    activeGameId: null,
    activeCustomCleanup: null
  };

  function cleanupActiveGame() {
    if (typeof ENGINE.activeCustomCleanup === 'function') {
      try {
        ENGINE.activeCustomCleanup();
      } catch (e) {}
      ENGINE.activeCustomCleanup = null;
    }
  }

  function randInt(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
  }

  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const t = a[i];
      a[i] = a[j];
      a[j] = t;
    }
    return a;
  }

  function addPoints(pts, subjId) {
    try {
      const raw = localStorage.getItem(PROFILE_KEY);
      if (raw) {
        const p = JSON.parse(raw);
        p.points = (p.points || 0) + pts;
        if (subjId && p.subjectPoints && typeof p.subjectPoints[subjId] === 'number') {
          p.subjectPoints[subjId] += pts;
        }
        localStorage.setItem(PROFILE_KEY, JSON.stringify(p));
        const hdrPts = document.getElementById('header-points');
        if (hdrPts) hdrPts.textContent = p.points;
      }
    } catch (e) {}
  }

  function getAllGames() {
    return Array.isArray(window.JUEGOS_EDUCATIVOS) ? window.JUEGOS_EDUCATIVOS : [];
  }

  function showGamesMenu() {
    cleanupActiveGame();
    ENGINE.activeGameId = null;

    const menuGrid = document.getElementById('games-menu-grid');
    const stage = document.getElementById('game-stage-container');
    const btnBackMenu = document.getElementById('btn-games-back-menu');
    const subtitle = document.getElementById('games-view-subtitle');

    if (btnBackMenu) btnBackMenu.style.display = 'none';
    if (stage) {
      stage.style.display = 'none';
      stage.innerHTML = '';
    }
    if (subtitle) subtitle.textContent = 'Elige uno de los minijuegos de 4º de Primaria y suma puntos';

    if (!menuGrid) return;
    menuGrid.style.display = 'grid';

    const games = getAllGames();
    menuGrid.innerHTML = games.map(function (g) {
      return (
        '<button type="button" class="subject-card ' + (g.bg || '') + '" data-launch-game="' + g.id + '">' +
          '<div class="subj-top">' +
            '<div class="subj-icon">' + (g.icon || '🎮') + '</div>' +
            '<span class="subj-pts-tag">' + (g.badge || '+15 pts') + '</span>' +
          '</div>' +
          '<div>' +
            '<h3 class="subj-name">' + g.name + '</h3>' +
            '<p class="subj-desc">' + (g.desc || '') + '</p>' +
          '</div>' +
        '</button>'
      );
    }).join('');

    menuGrid.querySelectorAll('[data-launch-game]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        launchGame(btn.getAttribute('data-launch-game'));
      });
    });
  }

  function launchGame(gameId) {
    cleanupActiveGame();
    const games = getAllGames();
    const game = games.find(function (g) { return g.id === gameId; });
    if (!game) {
      showGamesMenu();
      return;
    }

    ENGINE.activeGameId = game.id;

    const menuGrid = document.getElementById('games-menu-grid');
    const stage = document.getElementById('game-stage-container');
    const btnBackMenu = document.getElementById('btn-games-back-menu');
    const subtitle = document.getElementById('games-view-subtitle');

    if (menuGrid) menuGrid.style.display = 'none';
    if (btnBackMenu) btnBackMenu.style.display = 'inline-flex';
    if (subtitle) subtitle.textContent = game.name + ' · ¡A sumar puntos!';
    if (!stage) return;

    stage.style.display = 'block';

    if (typeof game.mount === 'function') {
      stage.innerHTML = '<div id="custom-game-host"></div>';
      const host = document.getElementById('custom-game-host');
      const cleanup = game.mount(host, {
        addPoints: addPoints,
        backToMenu: showGamesMenu,
        randInt: randInt,
        shuffle: shuffle
      });
      if (typeof cleanup === 'function') {
        ENGINE.activeCustomCleanup = cleanup;
      }
    }
  }

  window.openEducationalGame = function (gameId) {
    if (gameId) {
      launchGame(gameId);
    } else {
      showGamesMenu();
    }
  };

  window.GAMES_ENGINE = {
    launch: launchGame,
    showMenu: showGamesMenu,
    cleanup: cleanupActiveGame
  };
})();
