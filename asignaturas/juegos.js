/* =========================================================================
   MÓDULO DE 10 JUEGOS EDUCATIVOS · 4º PRIMARIA (asignaturas/juegos.js)
   - Conecta con window.JUEGOS_EDUCATIVOS y suma puntos al perfil de 4º.
   - Incorpora selección sin repetición de retos por partida.
   ========================================================================= */
(function () {
  window.JUEGOS_EDUCATIVOS = window.JUEGOS_EDUCATIVOS || [];

  function createMiniGame(meta, renderRoundFn) {
    return {
      id: meta.id,
      icon: meta.icon,
      name: meta.name,
      desc: meta.desc,
      badge: meta.badge,
      subj: meta.subj,
      bg: meta.bg,
      mount: function (container, api) {
        let round = 1;
        const maxRounds = 6;
        let score = 0;
        let timeLeft = 60;
        let usedIndices = new Set();

        container.innerHTML = [
          '<div class="card" style="gap:14px;">',
            '<div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;padding-bottom:10px;border-bottom:1px solid var(--border);">',
              '<div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;">',
                '<span class="round-badge">' + meta.icon + ' ' + meta.name + '</span>',
                '<span id="g4-round" style="font-weight:800;color:var(--muted);font-size:0.86rem;">Ronda 1/' + maxRounds + '</span>',
              '</div>',
              '<div style="display:flex;align-items:center;gap:12px;flex-wrap:wrap;">',
                '<span id="g4-timer" style="font-weight:900;color:#ea580c;">⏱ 60s</span>',
                '<span id="g4-score" style="font-weight:900;color:#15803d;">⭐ +0 pts</span>',
              '</div>',
            '</div>',
            '<div id="g4-canvas" style="min-height:200px;"></div>',
            '<div id="g4-msg" class="feedback-box" style="display:none;"></div>',
            '<div style="display:flex;justify-content:flex-end;gap:10px;">',
              '<button type="button" class="btn-primary" id="g4-next" style="display:none;max-width:220px;">Siguiente ➔</button>',
            '</div>',
          '</div>'
        ].join('');

        const canvas = container.querySelector('#g4-canvas');
        const msgBox = container.querySelector('#g4-msg');
        const nextBtn = container.querySelector('#g4-next');
        const roundLbl = container.querySelector('#g4-round');
        const timerLbl = container.querySelector('#g4-timer');
        const scoreLbl = container.querySelector('#g4-score');

        function award(pts, subjId) {
          score += pts;
          scoreLbl.textContent = '⭐ +' + score + ' pts';
          api.addPoints(pts, subjId || meta.subj);
        }

        function showFeedback(text, ok) {
          msgBox.style.display = 'block';
          msgBox.className = 'feedback-box visible ' + (ok ? 'is-correct' : 'is-wrong');
          msgBox.innerHTML = '<div class="feedback-header">' + (ok ? '🎉 ¡Excelente!' : '💡 ¡Repasa este dato!') + '</div><div>' + text + '</div>';
          nextBtn.style.display = 'inline-flex';
        }

        function hideFeedback() {
          msgBox.style.display = 'none';
          nextBtn.style.display = 'none';
        }

        function pickUnique(list) {
          const avail = [];
          for (let i = 0; i < list.length; i++) {
            if (!usedIndices.has(i)) avail.push(i);
          }
          if (!avail.length) usedIndices.clear();
          const pool = avail.length ? avail : list.map(function (_, i) { return i; });
          const idx = pool[api.randInt(0, pool.length - 1)];
          usedIndices.add(idx);
          return list[idx];
        }

        function showEnd(title) {
          clearInterval(timerId);
          hideFeedback();
          canvas.innerHTML = [
            '<div style="text-align:center;padding:20px 10px;">',
              '<div style="font-size:3.2rem;">🏆</div>',
              '<h3 style="margin:8px 0 6px;font-size:1.35rem;font-weight:900;">' + title + '</h3>',
              '<p style="margin:0 0 16px;color:var(--muted);font-weight:700;">Has ganado <strong>+' + score + ' puntos</strong> para 4º de Primaria.</p>',
              '<div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap;">',
                '<button type="button" class="btn-primary" id="g4-retry" style="max-width:200px;">🔁 Jugar otra vez</button>',
                '<button type="button" class="btn-secondary" id="g4-menu" style="max-width:200px;">🎮 Ver los 10 juegos</button>',
              '</div>',
            '</div>'
          ].join('');
          canvas.querySelector('#g4-retry').addEventListener('click', function () {
            window.GAMES_ENGINE.launch(meta.id);
          });
          canvas.querySelector('#g4-menu').addEventListener('click', api.backToMenu);
        }

        function renderChoice(promptText, options, correctIdx, explanation, pts, subjId) {
          const letters = ['A', 'B', 'C', 'D'];
          canvas.innerHTML = [
            '<div style="text-align:center;">',
              '<p style="font-size:1.2rem;font-weight:900;margin:8px 0 18px;color:#0f172a;">' + promptText + '</p>',
              '<div class="options-grid" style="max-width:540px;margin:0 auto;">',
                options.map(function (opt, i) {
                  return '<button type="button" class="option-btn" data-opt="' + i + '"><span class="option-letter">' + letters[i] + '</span><span>' + opt + '</span></button>';
                }).join(''),
              '</div>',
            '</div>'
          ].join('');

          canvas.querySelectorAll('[data-opt]').forEach(function (btn) {
            btn.addEventListener('click', function () {
              canvas.querySelectorAll('[data-opt]').forEach(function (b) { b.disabled = true; });
              const picked = parseInt(btn.getAttribute('data-opt'), 10);
              if (picked === correctIdx) {
                btn.classList.add('correct');
                award(pts, subjId);
                showFeedback(explanation + ' (+' + pts + ' pts)', true);
              } else {
                btn.classList.add('wrong');
                const right = canvas.querySelector('[data-opt="' + correctIdx + '"]');
                if (right) right.classList.add('correct');
                showFeedback(explanation, false);
              }
            });
          });
        }

        function step() {
          hideFeedback();
          roundLbl.textContent = 'Ronda ' + round + '/' + maxRounds;
          renderRoundFn({
            round: round,
            maxRounds: maxRounds,
            canvas: canvas,
            api: api,
            award: award,
            showFeedback: showFeedback,
            hideFeedback: hideFeedback,
            renderChoice: renderChoice,
            pickUnique: pickUnique
          });
        }

        nextBtn.addEventListener('click', function () {
          if (timeLeft <= 0 || round >= maxRounds) {
            showEnd(timeLeft <= 0 ? '¡Tiempo agotado!' : '¡Partida completada!');
          } else {
            round++;
            step();
          }
        });

        const timerId = setInterval(function () {
          timeLeft--;
          timerLbl.textContent = '⏱ ' + Math.max(0, timeLeft) + 's';
          timerLbl.style.color = timeLeft <= 10 ? '#dc2626' : '#ea580c';
          if (timeLeft <= 0) {
            clearInterval(timerId);
            showEnd('¡Se acabó el tiempo!');
          }
        }, 1000);

        step();
        return function cleanup() {
          clearInterval(timerId);
        };
      }
    };
  }

  // 1. Tablas y Divisiones Exprés (1 al 12)
  window.JUEGOS_EDUCATIVOS.push(createMiniGame(
    { id: 'tablas_reto', icon: '✖️', name: 'Tablas y Divisiones (1-12)', desc: 'Multiplicaciones hasta el 12 y divisiones exactas.', badge: '+15 pts', subj: 'mates', bg: 'bg-mates' },
    function (ctx) {
      const isDiv = ctx.round % 2 === 0;
      const a = ctx.api.randInt(3, 12);
      const b = ctx.api.randInt(2, 12);
      const prod = a * b;
      const ans = isDiv ? b : prod;
      const prompt = isDiv ? ('¿Cuánto es ' + prod + ' ÷ ' + a + '?') : ('¿Cuánto es ' + a + ' × ' + b + '?');
      const set = new Set([ans]);
      while (set.size < 4) {
        const c = ans + ctx.api.randInt(-12, 12);
        if (c > 0 && c !== ans) set.add(c);
      }
      const opts = ctx.api.shuffle(Array.from(set));
      ctx.renderChoice(prompt, opts, opts.indexOf(ans), a + ' × ' + b + ' = ' + prod + '.', 15, 'mates');
    }
  ));

  // 2. Memory Trilingüe 4º
  window.JUEGOS_EDUCATIVOS.push(createMiniGame(
    { id: 'memory_vocab', icon: '🃏', name: 'Memory Trilingüe 4º', desc: 'Empareja conceptos de Castellano, Valencià e Inglés.', badge: '+25 pts', subj: 'valencia', bg: 'bg-valencia' },
    function (ctx) {
      const bank = [
        { id: '1', a: 'Biblioteca', b: 'Biblioteca / Library', subj: 'ingles' },
        { id: '2', a: 'Bombero', b: 'Bomber / Firefighter', subj: 'ingles' },
        { id: '3', a: 'Al colegio (a+el)', b: 'Al col·legi / To school', subj: 'valencia' },
        { id: '4', a: 'Historia', b: 'La història (sense apòstrof)', subj: 'valencia' },
        { id: '5', a: 'Y cuarto (3:15)', b: 'Quarter past three', subj: 'ingles' },
        { id: '6', a: 'Película', b: 'Pel·lícula / Movie', subj: 'valencia' }
      ];
      const pairs = ctx.api.shuffle(bank).slice(0, 4);
      const cards = ctx.api.shuffle(
        pairs.map(function (p) { return { pid: p.id, txt: p.a, subj: p.subj }; })
          .concat(pairs.map(function (p) { return { pid: p.id, txt: p.b, subj: p.subj }; }))
      );
      let selected = [];
      const matched = new Set();

      ctx.canvas.innerHTML = [
        '<p style="text-align:center;font-weight:800;color:var(--muted);margin:0 0 12px;">Toca dos tarjetas equivalentes:</p>',
        '<div class="options-grid" style="max-width:560px;margin:0 auto;">',
          cards.map(function (c, i) {
            return '<button type="button" class="option-btn" data-mc="' + i + '" data-pid="' + c.pid + '" data-subj="' + c.subj + '">' + c.txt + '</button>';
          }).join(''),
        '</div>'
      ].join('');

      ctx.canvas.querySelectorAll('[data-mc]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          const pid = btn.getAttribute('data-pid');
          if (matched.has(pid) || selected.indexOf(btn) !== -1) return;
          btn.style.borderColor = '#2563eb';
          selected.push(btn);

          if (selected.length === 2) {
            const b1 = selected[0], b2 = selected[1];
            selected = [];
            if (b1.getAttribute('data-pid') === b2.getAttribute('data-pid')) {
              matched.add(pid);
              b1.classList.add('correct'); b2.classList.add('correct');
              b1.disabled = true; b2.disabled = true;
              if (matched.size === pairs.length) {
                ctx.award(25, b1.getAttribute('data-subj'));
                ctx.showFeedback('¡Has completado todas las parejas de 4º! (+25 pts)', true);
              }
            } else {
              setTimeout(function () { b1.style.borderColor = ''; b2.style.borderColor = ''; }, 380);
            }
          }
        });
      });
    }
  ));

  // 3. Sopa de Letras 4º (cuadrícula 4x3)
  window.JUEGOS_EDUCATIVOS.push(createMiniGame(
    { id: 'sopa_letras', icon: '🔤', name: 'Sopa de Letras 4º', desc: 'Localiza términos de Ciencias, Lengua y Valencià.', badge: '+20 pts', subj: 'lengua', bg: 'bg-lengua' },
    function (ctx) {
      const targets = [
        { word: 'HIATO', clue: 'Dos vocales seguidas en sílabas distintas', grid: ['H','I','A','T','O','M','R','L','S','E','P','N'], subj: 'lengua' },
        { word: 'PRISMA', clue: 'Cuerpo geométrico con dos bases iguales', grid: ['P','R','I','S','M','A','T','O','L','E','C','U'], subj: 'mates' },
        { word: 'IBEROS', clue: 'Pueblo prerromano de la Dama de Elche', grid: ['I','B','E','R','O','S','A','L','M','T','P','C'], subj: 'cmedio' },
        { word: 'CAIXA', clue: '"Caja" en valencià (amb dígraf ix)', grid: ['C','A','I','X','A','P','E','L','S','O','R','T'], subj: 'valencia' },
        { word: 'ROMBO', clue: 'Cuadrilátero con 4 lados iguales y ángulos no rectos', grid: ['R','O','M','B','O','A','S','I','L','E','T','P'], subj: 'mates' },
        { word: 'FORTE', clue: 'Matiz musical que indica tocar fuerte', grid: ['F','O','R','T','E','M','I','A','L','S','P','O'], subj: 'musica' }
      ];
      const t = ctx.pickUnique(targets);
      let picked = '';
      ctx.canvas.innerHTML = [
        '<div style="text-align:center;">',
          '<p style="font-weight:900;margin:0 0 4px;">Pista: <span style="color:var(--primary-dark);">' + t.clue + '</span> (' + t.word.length + ' letras)</p>',
          '<div id="s4-word" style="min-height:32px;font-size:1.25rem;font-weight:900;margin-bottom:10px;color:#15803d;"></div>',
          '<div style="display:grid;grid-template-columns:repeat(4,60px);gap:8px;justify-content:center;margin-bottom:12px;">',
            t.grid.map(function (ch, idx) {
              return '<button type="button" class="mode-btn" data-s4="' + idx + '" data-ch="' + ch + '" style="justify-content:center;font-size:1.1rem;">' + ch + '</button>';
            }).join(''),
          '</div>',
          '<button type="button" class="pill-btn" id="s4-reset" style="padding:6px 14px;">Limpiar letras</button>',
        '</div>'
      ].join('');

      const disp = ctx.canvas.querySelector('#s4-word');
      ctx.canvas.querySelectorAll('[data-s4]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          if (btn.disabled) return;
          btn.disabled = true;
          btn.classList.add('active-green');
          picked += btn.getAttribute('data-ch');
          disp.textContent = picked;
          if (picked === t.word) {
            ctx.award(20, t.subj);
            ctx.showFeedback('¡Palabra descubierta: ' + t.word + '! (+20 pts)', true);
          } else if (picked.length >= t.word.length) {
            ctx.showFeedback('La palabra buscada era: ' + t.word + '.', false);
          }
        });
      });

      ctx.canvas.querySelector('#s4-reset').addEventListener('click', function () {
        picked = '';
        disp.textContent = '';
        ctx.hideFeedback();
        ctx.canvas.querySelectorAll('[data-s4]').forEach(function (b) {
          b.disabled = false;
          b.classList.remove('active-green');
        });
      });
    }
  ));

  // 4. El Intruso 4º
  window.JUEGOS_EDUCATIVOS.push(createMiniGame(
    { id: 'el_intruso', icon: '🕵️', name: 'El Intruso 4º', desc: 'Descubre el elemento que no encaja en el grupo.', badge: '+15 pts', subj: 'cmedio', bg: 'bg-cmedio' },
    function (ctx) {
      const groups = [
        { q: '¿Cuál NO pertenece al aparato digestivo?', opts: ['Estómago', 'Intestino delgado', 'Alvéolos pulmonares', 'Esófago'], ans: 2, exp: 'Los alvéolos pertenecen al aparato respiratorio.', subj: 'cmedio' },
        { q: '¿Cuál NO es una energía renovable?', opts: ['Energía solar', 'Energía eólica', 'Gas natural', 'Energía hidráulica'], ans: 2, exp: 'El gas natural es un combustible fósil no renovable.', subj: 'cmedio' },
        { q: '¿Cuál NO es una palabra esdrújula?', opts: ['Brújula', 'Teléfono', 'Examen', 'Música'], ans: 2, exp: 'E-xa-men es llana (su sílaba tónica es la penúltima).', subj: 'lengua' },
        { q: '¿Cuál NO es un cuadrilátero paralelogramo?', opts: ['Cuadrado', 'Rombo', 'Triángulo isósceles', 'Rectángulo'], ans: 2, exp: 'El triángulo tiene 3 lados, no 4.', subj: 'mates' },
        { q: '¿Cuál NO es una provincia de la Comunitat Valenciana?', opts: ['Alacant', 'València', 'Murcia', 'Castelló'], ans: 2, exp: 'La Comunitat Valenciana está formada por Castelló, València y Alacant.', subj: 'valencia' },
        { q: '¿Cuál NO es un instrumento de viento madera?', opts: ['Clarinete', 'Flauta dulce', 'Trompeta', 'Fagot'], ans: 2, exp: 'La trompeta es de viento metal.', subj: 'musica' }
      ];
      const item = ctx.pickUnique(groups);
      ctx.renderChoice(item.q, item.opts, item.ans, item.exp, 15, item.subj);
    }
  ));

  // 5. Escalera de Cálculo 4º
  window.JUEGOS_EDUCATIVOS.push(createMiniGame(
    { id: 'escalera_calculo', icon: '🪜', name: 'Escalera de Cálculo 4º', desc: 'Supera 6 peldaños de cálculo mental de 4 cifras y jerarquía.', badge: '+15 pts', subj: 'mates', bg: 'bg-mates' },
    function (ctx) {
      const challenges = [
        { q: 'Peldaño 1/6 · Jerarquía:  10 + 4 × 5', ans: 30, exp: 'Primero 4 × 5 = 20; después 10 + 20 = 30.' },
        { q: 'Peldaño 2/6 · Centenas:  1.450 + 350', ans: 1800, exp: '1.450 + 350 = 1.800.' },
        { q: 'Peldaño 3/6 · Paréntesis:  (18 − 6) × 3', ans: 36, exp: '18 − 6 = 12; 12 × 3 = 36.' },
        { q: 'Peldaño 4/6 · Doble y mitad:  El doble de 375', ans: 750, exp: '375 × 2 = 750.' },
        { q: 'Peldaño 5/6 · División mental:  480 ÷ 6', ans: 80, exp: '48 ÷ 6 = 8, añadiendo el cero = 80.' },
        { q: 'Peldaño 6/6 · Cima:  2.000 − 650', ans: 1350, exp: '2.000 − 650 = 1.350.' }
      ];
      const ch = challenges[(ctx.round - 1) % challenges.length];
      const set = new Set([ch.ans]);
      while (set.size < 4) {
        const delta = ch.ans >= 100 ? ctx.api.pick([-100, -50, 50, 100, 150]) : ctx.api.pick([-10, -5, 5, 10, 14]);
        if (ch.ans + delta > 0) set.add(ch.ans + delta);
      }
      const opts = ctx.api.shuffle(Array.from(set));
      ctx.renderChoice(ch.q, opts, opts.indexOf(ch.ans), ch.exp, 15, 'mates');
    }
  ));

  // 6. Ordena la Frase (Castellano, Valencià, Inglés)
  window.JUEGOS_EDUCATIVOS.push(createMiniGame(
    { id: 'ordena_frase', icon: '🧩', name: 'Ordena la Frase 4º', desc: 'Construye oraciones en Castellano, Valencià e Inglés.', badge: '+15 pts', subj: 'lengua', bg: 'bg-lectura' },
    function (ctx) {
      const sents = [
        { words: ['Los', 'íberos', 'esculpieron', 'la', 'Dama', 'de', 'Elche.'], subj: 'cmedio' },
        { words: ['Nosaltres', 'vam', 'pujar', 'al', 'castell', "d'Alacant."], subj: 'valencia' },
        { words: ['She', 'usually', 'goes', 'to', 'the', 'library.'], subj: 'ingles' },
        { words: ['El', 'sujeto', 'concuerda', 'siempre', 'con', 'el', 'verbo.'], subj: 'lengua' },
        { words: ['Demà', 'estudiarem', 'els', 'rius', 'valencians.'], subj: 'valencia' },
        { words: ['They', 'are', 'playing', 'football', 'right', 'now.'], subj: 'ingles' }
      ];
      const s = ctx.pickUnique(sents);
      const target = s.words.join(' ');
      const scr = ctx.api.shuffle(s.words);
      let tokens = [];

      ctx.canvas.innerHTML = [
        '<div style="text-align:center;">',
          '<p style="font-weight:800;color:var(--muted);margin:0 0 10px;">Pulsa las palabras en el orden correcto:</p>',
          '<div id="o4-box" style="min-height:46px;padding:10px;border-radius:12px;border:2px dashed #cbd5e1;background:#f8fafc;font-weight:900;margin-bottom:12px;"></div>',
          '<div style="display:flex;flex-wrap:wrap;gap:8px;justify-content:center;margin-bottom:12px;">',
            scr.map(function (w, i) {
              return '<button type="button" class="mode-btn" data-w4="' + i + '" data-val="' + w + '">' + w + '</button>';
            }).join(''),
          '</div>',
          '<div style="display:flex;gap:8px;justify-content:center;">',
            '<button type="button" class="pill-btn" id="o4-clear" style="padding:7px 14px;">Borrar</button>',
            '<button type="button" class="mode-btn active-green" id="o4-check" style="padding:7px 16px;">Comprobar</button>',
          '</div>',
        '</div>'
      ].join('');

      const box = ctx.canvas.querySelector('#o4-box');
      const wBtns = Array.from(ctx.canvas.querySelectorAll('[data-w4]'));
      wBtns.forEach(function (b) {
        b.addEventListener('click', function () {
          if (b.disabled) return;
          b.disabled = true;
          b.style.opacity = '0.45';
          tokens.push(b.getAttribute('data-val'));
          box.textContent = tokens.join(' ');
        });
      });

      ctx.canvas.querySelector('#o4-clear').addEventListener('click', function () {
        tokens = [];
        box.textContent = '';
        ctx.hideFeedback();
        wBtns.forEach(function (b) { b.disabled = false; b.style.opacity = '1'; });
      });

      ctx.canvas.querySelector('#o4-check').addEventListener('click', function () {
        if (tokens.join(' ') === target) {
          ctx.award(15, s.subj);
          ctx.showFeedback('¡Oración perfecta!: "' + target + '" (+15 pts)', true);
        } else {
          ctx.showFeedback('El orden correcto era: "' + target + '"', false);
        }
      });
    }
  ));

  // 7. Verdadero o Falso 4º
  window.JUEGOS_EDUCATIVOS.push(createMiniGame(
    { id: 'verdadero_falso', icon: '✅', name: 'Verdadero o Falso 4º', desc: 'Afirmaciones clave de Ciencias, Mates, Lengua y Valencià.', badge: '+15 pts', subj: 'cmedio', bg: 'bg-musica' },
    function (ctx) {
      const bank = [
        { q: 'Todas las palabras esdrújulas llevan tilde en castellano y accent en valencià.', ans: true, exp: '¡Verdadero! Por ejemplo: brújula, música, història.', subj: 'lengua' },
        { q: 'Un ángulo obtuso mide menos de 90 grados.', ans: false, exp: 'Falso: el ángulo agudo mide menos de 90°; el obtuso mide más de 90°.', subj: 'mates' },
        { q: 'En valencià s’escriu "la història" sense apòstrof perquè comença per i àtona.', ans: true, exp: '¡Cert! Els noms femenins començats per i/u àtones no s’apostrofen.', subj: 'valencia' },
        { q: 'Los riñones forman parte del aparato circulatorio.', ans: false, exp: 'Falso: los riñones pertenecen al aparato excretor.', subj: 'cmedio' },
        { q: 'El color complementario del amarillo es el violeta.', ans: true, exp: '¡Verdadero! Están opuestos en el círculo cromático.', subj: 'plastica' },
        { q: 'En el Paleolítico los seres humanos ya cultivaban cereales y vivían en ciudades.', ans: false, exp: 'Falso: la agricultura y la vida sedentaria comenzaron en el Neolítico.', subj: 'cmedio' }
      ];
      const item = ctx.pickUnique(bank);
      ctx.renderChoice(item.q, ['Verdadero', 'Falso'], item.ans ? 0 : 1, item.exp, 15, item.subj);
    }
  ));

  // 8. Completa el Hueco 4º
  window.JUEGOS_EDUCATIVOS.push(createMiniGame(
    { id: 'completa_hueco', icon: '✍️', name: 'Completa el Hueco 4º', desc: 'Elige la forma exacta de gramática, ortografía o cálculo.', badge: '+15 pts', subj: 'ingles', bg: 'bg-ingles' },
    function (ctx) {
      const bank = [
        { q: 'Complete: "My sister ___ her homework every afternoon."', opts: ['does', 'do', 'doing', 'is do'], ans: 0, exp: 'Con "my sister" (she) en Present Simple añadimos -es: does.', subj: 'ingles' },
        { q: 'Completa: "Nosotros ___ al polideportivo todos los sábados." (verbo ir en pasado)', opts: ['íbamos', 'ívamos', 'ibamos', 'y vamos'], ans: 0, exp: 'Las formas del pretérito imperfecto de ir llevan tilde y b: íbamos.', subj: 'lengua' },
        { q: 'Completa la contracció: "Anem ___ cinema aquest dissabte (a + el)."', opts: ['al', 'a el', "a l'", 'del'], ans: 0, exp: 'a + el = al.', subj: 'valencia' },
        { q: 'Completa: "3/8 + 4/8 = ___"', opts: ['7/8', '7/16', '1/8', '12/8'], ans: 0, exp: 'Se suman los numeradores (3 + 4 = 7) y se mantiene el denominador 8.', subj: 'mates' },
        { q: 'Completa: "El río ___ nace en la sierra de Alcaraz y desemboca en Guardamar del Segura."', opts: ['Segura', 'Ebro', 'Miño', 'Tajo'], ans: 0, exp: 'El río Segura desemboca en Guardamar del Segura (Alicante).', subj: 'cmedio' },
        { q: 'Complete: "It is 5:45 → It is quarter ___ six."', opts: ['to', 'past', 'at', 'on'], ans: 0, exp: 'Menos cuarto se dice "quarter to" + la hora siguiente.', subj: 'ingles' }
      ];
      const item = ctx.pickUnique(bank);
      ctx.renderChoice(item.q, item.opts, item.ans, item.exp, 15, item.subj);
    }
  ));

  // 9. Mayor, Menor o Igual (Fracciones, Decimales y Romanos)
  window.JUEGOS_EDUCATIVOS.push(createMiniGame(
    { id: 'mayor_menor', icon: '⚖️', name: 'Mayor, Menor o Igual 4º', desc: 'Compara decimales, fracciones y números romanos.', badge: '+15 pts', subj: 'mates', bg: 'bg-plastica' },
    function (ctx) {
      const comparisons = [
        { q: 'Compara:  3,7  [ ? ]  3,68', ans: '>', exp: '3,7 = 3,70, que tiene 7 décimas frente a 6 décimas de 3,68.' },
        { q: 'Compara:  5/8  [ ? ]  7/8', ans: '<', exp: 'Con el mismo denominador, es mayor la fracción con mayor numerador: 5/8 < 7/8.' },
        { q: 'Compara:  XLIV  [ ? ]  44', ans: '=', exp: 'XL (40) + IV (4) = 44.' },
        { q: 'Compara:  2 km 400 m  [ ? ]  2.040 m', ans: '>', exp: '2 km 400 m = 2.400 m, que es mayor que 2.040 m.' },
        { q: 'Compara:  0,5 €  [ ? ]  50 céntimos', ans: '=', exp: '0,5 € = 0,50 € = 50 céntimos.' },
        { q: 'Compara:  1/2  [ ? ]  1/4', ans: '>', exp: 'La mitad (1/2 = 0,5) es mayor que un cuarto (1/4 = 0,25).' }
      ];
      const c = ctx.pickUnique(comparisons);
      const opts = ['>', '<', '='];
      ctx.renderChoice(c.q, opts, opts.indexOf(c.ans), c.exp, 15, 'mates');
    }
  ));

  // 10. Reto Relámpago 4º
  window.JUEGOS_EDUCATIVOS.push(createMiniGame(
    { id: 'reto_relampago', icon: '⚡', name: 'Reto Relámpago 4º', desc: 'Preguntas rápidas de todas las asignaturas de 4º.', badge: '+20 pts', subj: 'lectura', bg: 'bg-efisica' },
    function (ctx) {
      const rapid = [
        { q: '¿Cuántos lados tiene un octógono?', opts: ['6', '7', '8', '10'], ans: 2, exp: 'Un octógono tiene 8 lados y 8 vértices.', subj: 'mates' },
        { q: '¿Qué yacimiento íbero-romano se encuentra en la Albufereta de Alicante?', opts: ['Lucentum', 'Numancia', 'Itálica', 'Ampurias'], ans: 0, exp: 'Lucentum es el antiguo asentamiento romano de Alicante.', subj: 'cmedio' },
        { q: '¿Cómo se dice "nueve menos cuarto" en inglés?', opts: ['Quarter past nine', 'Quarter to nine', 'Half past nine', 'Nine o’clock'], ans: 1, exp: 'Quarter to nine = las nueve menos cuarto (8:45).', subj: 'ingles' },
        { q: '¿Qué palabra es un hiato?', opts: ['aéreo', 'cielo', 'ciudad', 'puerta'], ans: 0, exp: 'A-é-re-o separa las vocales abiertas en sílabas distintas.', subj: 'lengua' },
        { q: 'Com es diu "el verano" en valencià?', opts: ["l'estiu", 'la tardor', "l'hivern", 'la primavera'], ans: 0, exp: "El verano és l'estiu.", subj: 'valencia' },
        { q: '¿Cuántas semicorcheas entran en 1 pulso de negra?', opts: ['2', '3', '4', '8'], ans: 2, exp: '4 semicorcheas = 1 negra.', subj: 'musica' }
      ];
      const item = ctx.pickUnique(rapid);
      ctx.renderChoice(item.q, item.opts, item.ans, item.exp, 20, item.subj);
    }
  ));
})();
