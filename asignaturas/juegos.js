/* =========================================================================
   MÓDULO DE JUEGOS EDUCATIVOS · 4º PRIMARIA (asignaturas/juegos.js)
   - Conecta con window.JUEGOS_EDUCATIVOS y suma puntos al perfil de 4º.
   - Gran banco de preguntas sin repetición + pruebas de mates, relojes,
     áreas, compras, billetes/monedas, pago exacto y vueltas.
   - "Roblox Tycoon 4º · Ciudad del Euro": extraído íntegramente desde
     "Roblox Tycoon 4º - Ciudad del Euro (1)_4.html" y adaptado a
     window.JUEGOS_EDUCATIVOS.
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
        let timeLeft = 70;
        const usedIndices = new Set();
        let locked = false;

        container.innerHTML = [
          '<div class="card" style="gap:14px;">',
            '<div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;padding-bottom:10px;border-bottom:1px solid var(--border);">',
              '<div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;">',
                '<span class="round-badge">' + meta.icon + ' ' + meta.name + '</span>',
                '<span id="g4-round" style="font-weight:800;color:var(--muted);font-size:0.86rem;">Ronda 1/' + maxRounds + '</span>',
              '</div>',
              '<div style="display:flex;align-items:center;gap:12px;flex-wrap:wrap;">',
                '<span id="g4-timer" style="font-weight:900;color:#ea580c;">⏱ 70s</span>',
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
                '<button type="button" class="btn-secondary" id="g4-menu" style="max-width:200px;">🎮 Ver los juegos</button>',
              '</div>',
            '</div>'
          ].join('');
          canvas.querySelector('#g4-retry').addEventListener('click', function () {
            window.GAMES_ENGINE.launch(meta.id);
          });
          canvas.querySelector('#g4-menu').addEventListener('click', api.backToMenu);
        }

        function renderChoice(promptText, options, correctIdx, explanation, pts, subjId) {
          locked = false;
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
            btn.addEventListener('click', function (ev) {
              ev.preventDefault();
              ev.stopPropagation();
              if (locked) return;
              locked = true;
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
          locked = false;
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
    { id: 'tablas_reto', icon: '✖️', name: 'Tablas y Divisiones (1-12)', desc: 'Multiplicaciones hasta el 12 y divisiones exactas sin repetir.', badge: '+15 pts', subj: 'mates', bg: 'bg-mates' },
    function (ctx) {
      const pool = [];
      for (let a = 3; a <= 12; a++) {
        for (let b = 2; b <= 12; b++) {
          pool.push({ a: a, b: b, prod: a * b, isDiv: (a + b) % 2 === 1 });
        }
      }
      const item = ctx.pickUnique(pool);
      const ans = item.isDiv ? item.b : item.prod;
      const prompt = item.isDiv
        ? ('¿Cuánto es ' + item.prod + ' ÷ ' + item.a + '?')
        : ('¿Cuánto es ' + item.a + ' × ' + item.b + '?');
      const set = new Set([ans]);
      while (set.size < 4) {
        const c = ans + ctx.api.randInt(-14, 14);
        if (c > 0 && c !== ans) set.add(c);
      }
      const opts = ctx.api.shuffle(Array.from(set));
      ctx.renderChoice(prompt, opts, opts.indexOf(ans), item.a + ' × ' + item.b + ' = ' + item.prod + '.', 15, 'mates');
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
        { id: '6', a: 'Película', b: 'Pel·lícula / Movie', subj: 'valencia' },
        { id: '7', a: 'Panadería', b: 'Fleca / Bakery', subj: 'ingles' },
        { id: '8', a: 'Primavera', b: 'La primavera / Spring', subj: 'valencia' },
        { id: '9', a: 'Menos cuarto (4:45)', b: 'Quarter to five', subj: 'ingles' },
        { id: '10', a: 'Ayuntamiento', b: 'L’ajuntament / Town hall', subj: 'valencia' },
        { id: '11', a: 'Puente', b: 'El pont / Bridge', subj: 'valencia' },
        { id: '12', a: 'Estación de tren', b: 'Train station', subj: 'ingles' }
      ];
      const pairs = ctx.api.shuffle(bank).slice(0, 4);
      const cards = ctx.api.shuffle(
        pairs.map(function (p) { return { pid: p.id, txt: p.a, subj: p.subj }; })
          .concat(pairs.map(function (p) { return { pid: p.id, txt: p.b, subj: p.subj }; }))
      );
      let selected = [];
      const matched = new Set();
      let busy = false;

      ctx.canvas.innerHTML = [
        '<p style="text-align:center;font-weight:800;color:var(--muted);margin:0 0 12px;">Toca dos tarjetas equivalentes:</p>',
        '<div class="options-grid" style="max-width:560px;margin:0 auto;">',
          cards.map(function (c, i) {
            return '<button type="button" class="option-btn" data-mc="' + i + '" data-pid="' + c.pid + '" data-subj="' + c.subj + '">' + c.txt + '</button>';
          }).join(''),
        '</div>'
      ].join('');

      ctx.canvas.querySelectorAll('[data-mc]').forEach(function (btn) {
        btn.addEventListener('click', function (ev) {
          ev.preventDefault();
          if (busy || btn.disabled) return;
          const pid = btn.getAttribute('data-pid');
          if (matched.has(pid) || selected.indexOf(btn) !== -1) return;
          btn.style.borderColor = '#2563eb';
          btn.style.background = '#eff6ff';
          selected.push(btn);

          if (selected.length === 2) {
            busy = true;
            const b1 = selected[0], b2 = selected[1];
            selected = [];
            if (b1.getAttribute('data-pid') === b2.getAttribute('data-pid')) {
              matched.add(pid);
              b1.classList.add('correct'); b2.classList.add('correct');
              b1.disabled = true; b2.disabled = true;
              busy = false;
              if (matched.size === pairs.length) {
                ctx.award(25, b1.getAttribute('data-subj'));
                ctx.showFeedback('¡Has completado todas las parejas de 4º! (+25 pts)', true);
              }
            } else {
              setTimeout(function () {
                b1.style.borderColor = '';
                b1.style.background = '';
                b2.style.borderColor = '';
                b2.style.background = '';
                busy = false;
              }, 380);
            }
          }
        });
      });
    }
  ));

  // 3. Sopa de Letras 4º
  window.JUEGOS_EDUCATIVOS.push(createMiniGame(
    { id: 'sopa_letras', icon: '🔤', name: 'Sopa de Letras 4º', desc: 'Localiza términos de Ciencias, Lengua, Mates y Valencià.', badge: '+20 pts', subj: 'lengua', bg: 'bg-lengua' },
    function (ctx) {
      const targets = [
        { word: 'HIATO', clue: 'Dos vocales seguidas en sílabas distintas', grid: ['H','I','A','T','O','M','R','L','S','E','P','N'], subj: 'lengua' },
        { word: 'PRISMA', clue: 'Cuerpo geométrico con dos bases iguales', grid: ['P','R','I','S','M','A','T','O','L','E','C','U'], subj: 'mates' },
        { word: 'IBEROS', clue: 'Pueblo prerromano de la Dama de Elche', grid: ['I','B','E','R','O','S','A','L','M','T','P','C'], subj: 'cmedio' },
        { word: 'CAIXA', clue: '"Caja" en valencià (amb dígraf ix)', grid: ['C','A','I','X','A','P','E','L','S','O','R','T'], subj: 'valencia' },
        { word: 'ROMBO', clue: 'Cuadrilátero con 4 lados iguales y ángulos no rectos', grid: ['R','O','M','B','O','A','S','I','L','E','T','P'], subj: 'mates' },
        { word: 'FORTE', clue: 'Matiz musical que indica tocar fuerte', grid: ['F','O','R','T','E','M','I','A','L','S','P','O'], subj: 'musica' },
        { word: 'DIPTONGO', clue: 'Dos vocales unidas en la misma sílaba', grid: ['D','I','P','T','O','N','G','O','L','A','R','S'], subj: 'lengua' },
        { word: 'EUROPA', clue: 'Continente donde se sitúa España', grid: ['E','U','R','O','P','A','M','L','T','S','I','R'], subj: 'cmedio' },
        { word: 'PONT', clue: '"Puente" en valencià', grid: ['P','O','N','T','A','L','R','S','E','M','I','C'], subj: 'valencia' },
        { word: 'METRO', clue: 'Unidad principal de longitud en el SI', grid: ['M','E','T','R','O','A','L','S','P','I','C','U'], subj: 'mates' }
      ];
      const t = ctx.pickUnique(targets);
      let picked = '';
      ctx.canvas.innerHTML = [
        '<div style="text-align:center;">',
          '<p style="font-weight:900;margin:0 0 4px;">Pista: <span style="color:var(--primary-dark);">' + t.clue + '</span> (' + t.word.length + ' letras)</p>',
          '<div id="s4-word" style="min-height:32px;font-size:1.25rem;font-weight:900;margin-bottom:10px;color:#15803d;"></div>',
          '<div style="display:grid;grid-template-columns:repeat(4,minmax(54px,64px));gap:8px;justify-content:center;margin-bottom:12px;">',
            t.grid.map(function (ch, idx) {
              return '<button type="button" class="mode-btn" data-s4="' + idx + '" data-ch="' + ch + '" style="justify-content:center;font-size:1.1rem;min-height:44px;">' + ch + '</button>';
            }).join(''),
          '</div>',
          '<button type="button" class="pill-btn" id="s4-reset" style="padding:6px 14px;">Limpiar letras</button>',
        '</div>'
      ].join('');

      const disp = ctx.canvas.querySelector('#s4-word');
      ctx.canvas.querySelectorAll('[data-s4]').forEach(function (btn) {
        btn.addEventListener('click', function (ev) {
          ev.preventDefault();
          if (btn.disabled || picked.length >= t.word.length) return;
          btn.disabled = true;
          btn.classList.add('active-green');
          picked += btn.getAttribute('data-ch');
          disp.textContent = picked;
          if (picked === t.word) {
            ctx.canvas.querySelectorAll('[data-s4]').forEach(function (b) { b.disabled = true; });
            ctx.award(20, t.subj);
            ctx.showFeedback('¡Palabra descubierta: ' + t.word + '! (+20 pts)', true);
          } else if (picked.length >= t.word.length) {
            ctx.canvas.querySelectorAll('[data-s4]').forEach(function (b) { b.disabled = true; });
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
        { q: '¿Cuál NO es un instrumento de viento madera?', opts: ['Clarinete', 'Flauta dulce', 'Trompeta', 'Fagot'], ans: 2, exp: 'La trompeta es de viento metal.', subj: 'musica' },
        { q: '¿Cuál NO es una unidad de medida de capacidad?', opts: ['Litro', 'Decilitro', 'Kilogramo', 'Centilitro'], ans: 2, exp: 'El kilogramo mide masa, no capacidad.', subj: 'mates' },
        { q: '¿Cuál NO es un estado del agua?', opts: ['Sólido', 'Líquido', 'Cristalino', 'Gaseoso'], ans: 2, exp: 'Los tres estados del agua son sólido, líquido y gaseoso.', subj: 'cmedio' },
        { q: '¿Cuál NO es un determinante artículo?', opts: ['El', 'La', 'Rápido', 'Los'], ans: 2, exp: 'Rápido es un adjetivo.', subj: 'lengua' },
        { q: '¿Quina paraula NO és un mes de l’any en valencià?', opts: ['gener', 'abril', 'dilluns', 'octubre'], ans: 2, exp: 'Dilluns és un dia de la setmana.', subj: 'valencia' },
        { q: '¿Cuál NO es un color secundario?', opts: ['Verde', 'Naranja', 'Amarillo', 'Violeta'], ans: 2, exp: 'El amarillo es un color primario.', subj: 'plastica' },
        { q: '¿Cuál NO es un deporte de equipo?', opts: ['Baloncesto', 'Fútbol sala', 'Natación individual', 'Balonmano'], ans: 2, exp: 'La natación individual compite en solitario.', subj: 'efisica' }
      ];
      const item = ctx.pickUnique(groups);
      ctx.renderChoice(item.q, item.opts, item.ans, item.exp, 15, item.subj);
    }
  ));

  // 5. Escalera de Cálculo 4º
  window.JUEGOS_EDUCATIVOS.push(createMiniGame(
    { id: 'escalera_calculo', icon: '🪜', name: 'Escalera de Cálculo 4º', desc: 'Supera 6 peldaños de cálculo mental, jerarquía y compras.', badge: '+15 pts', subj: 'mates', bg: 'bg-mates' },
    function (ctx) {
      const challenges = [
        { q: 'Jerarquía:  10 + 4 × 5', ans: 30, exp: 'Primero 4 × 5 = 20; después 10 + 20 = 30.' },
        { q: 'Centenas:  1.450 + 350', ans: 1800, exp: '1.450 + 350 = 1.800.' },
        { q: 'Paréntesis:  (18 − 6) × 3', ans: 36, exp: '18 − 6 = 12; 12 × 3 = 36.' },
        { q: 'Doble:  El doble de 375', ans: 750, exp: '375 × 2 = 750.' },
        { q: 'División mental:  480 ÷ 6', ans: 80, exp: '48 ÷ 6 = 8, añadiendo el cero = 80.' },
        { q: 'Resta de millar:  2.000 − 650', ans: 1350, exp: '2.000 − 650 = 1.350.' },
        { q: 'Jerarquía:  25 − 3 × 6', ans: 7, exp: 'Primero 3 × 6 = 18; luego 25 − 18 = 7.' },
        { q: 'Multiplicar por 100:  46 × 100', ans: 4600, exp: 'Multiplicar por 100 añade dos ceros: 4.600.' },
        { q: 'Mitad:  La mitad de 920', ans: 460, exp: '920 ÷ 2 = 460.' },
        { q: 'Paréntesis:  5 × (14 + 6)', ans: 100, exp: '14 + 6 = 20; 5 × 20 = 100.' },
        { q: 'Suma de miles:  3.250 + 1.750', ans: 5000, exp: '3.250 + 1.750 = 5.000.' },
        { q: 'División exacta:  630 ÷ 9', ans: 70, exp: '63 ÷ 9 = 7 → 70.' }
      ];
      const ch = ctx.pickUnique(challenges);
      const set = new Set([ch.ans]);
      while (set.size < 4) {
        const delta = ch.ans >= 100 ? ctx.api.pick([-150, -100, -50, 50, 100, 150, 200]) : ctx.api.pick([-12, -8, -4, 4, 8, 12, 15]);
        if (ch.ans + delta > 0 && ch.ans + delta !== ch.ans) set.add(ch.ans + delta);
      }
      const opts = ctx.api.shuffle(Array.from(set));
      ctx.renderChoice('Peldaño ' + ctx.round + '/' + ctx.maxRounds + ' · ' + ch.q, opts, opts.indexOf(ch.ans), ch.exp, 15, 'mates');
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
        { words: ['They', 'are', 'playing', 'football', 'right', 'now.'], subj: 'ingles' },
        { words: ['Las', 'palabras', 'esdrújulas', 'siempre', 'llevan', 'tilde.'], subj: 'lengua' },
        { words: ['A', 'la', 'platja', 'jugarem', 'a', 'la', 'vesprada.'], subj: 'valencia' },
        { words: ['My', 'brother', 'has', 'got', 'a', 'new', 'bike.'], subj: 'ingles' },
        { words: ['El', 'agua', 'se', 'evapora', 'con', 'el', 'calor.'], subj: 'cmedio' },
        { words: ['Comprem', 'fruita', 'fresca', 'al', 'mercat.'], subj: 'valencia' },
        { words: ['We', 'visit', 'the', 'museum', 'on', 'Saturdays.'], subj: 'ingles' }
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
              return '<button type="button" class="mode-btn" data-w4="' + i + '" data-val="' + w + '" style="min-height:40px;">' + w + '</button>';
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
        b.addEventListener('click', function (ev) {
          ev.preventDefault();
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
        wBtns.forEach(function (b) { b.disabled = true; });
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
        { q: 'En el Paleolítico los seres humanos ya cultivaban cereales y vivían en ciudades.', ans: false, exp: 'Falso: la agricultura y la vida sedentaria comenzaron en el Neolítico.', subj: 'cmedio' },
        { q: 'Un cuadrado tiene cuatro lados iguales y cuatro ángulos rectos.', ans: true, exp: '¡Verdadero! Cada ángulo recto mide 90°.', subj: 'mates' },
        { q: 'La contracció de "de + el" en valencià és "del".', ans: true, exp: '¡Cert! De + el = del.', subj: 'valencia' },
        { q: 'El verbo indica acción, estado o proceso en la oración.', ans: true, exp: '¡Verdadero! Es el núcleo del predicado.', subj: 'lengua' },
        { q: '1 kilómetro equivale a 100 metros.', ans: false, exp: 'Falso: 1 kilómetro equivale a 1.000 metros.', subj: 'mates' },
        { q: 'La Tierra tarda aproximadamente 24 horas en dar una vuelta sobre su eje (rotación).', ans: true, exp: '¡Verdadero! La rotación origina el día y la noche.', subj: 'cmedio' },
        { q: 'En inglés, "ten past six" significa las seis y diez.', ans: true, exp: '¡True! Ten past six = 6:10.', subj: 'ingles' }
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
        { q: 'Complete: "It is 5:45 → It is quarter ___ six."', opts: ['to', 'past', 'at', 'on'], ans: 0, exp: 'Menos cuarto se dice "quarter to" + la hora siguiente.', subj: 'ingles' },
        { q: 'Completa: "El perímetro de un triángulo de lados 5 cm, 6 cm y 7 cm es ___ cm."', opts: ['18', '30', '11', '12'], ans: 0, exp: '5 + 6 + 7 = 18 cm.', subj: 'mates' },
        { q: 'Completa: "En el cuento, el ___ es el lugar y momento donde ocurre la historia."', opts: ['escenario', 'adjetivo', 'multiplicando', 'compás'], ans: 0, exp: 'El escenario sitúa la acción en un espacio y tiempo.', subj: 'lectura' },
        { q: 'Completa: "Els ___ de la setmana en valencià no porten majúscula inicial."', opts: ['dies', 'mesos', 'rius', 'països'], ans: 0, exp: 'Els dies de la setmana s’escriuen en minúscula: dilluns, dimarts...', subj: 'valencia' },
        { q: 'Complete: "There ___ two apples on the table."', opts: ['are', 'is', 'am', 'was is'], ans: 0, exp: 'Con plural ("two apples") usamos "there are".', subj: 'ingles' },
        { q: 'Completa: "El ___ es el instrumento que mide la temperatura."', opts: ['termómetro', 'pluviómetro', 'anemómetro', 'compás'], ans: 0, exp: 'El termómetro mide la temperatura en grados.', subj: 'cmedio' },
        { q: 'Completa: "Las palabras ___ llevan tilde cuando terminan en vocal, -n o -s."', opts: ['agudas', 'llanas', 'esdrújulas', 'monosílabas'], ans: 0, exp: 'Regla de las palabras agudas.', subj: 'lengua' }
      ];
      const item = ctx.pickUnique(bank);
      ctx.renderChoice(item.q, item.opts, item.ans, item.exp, 15, item.subj);
    }
  ));

  // 9. Mayor, Menor o Igual
  window.JUEGOS_EDUCATIVOS.push(createMiniGame(
    { id: 'mayor_menor', icon: '⚖️', name: 'Mayor, Menor o Igual 4º', desc: 'Compara decimales, fracciones, medidas y números romanos.', badge: '+15 pts', subj: 'mates', bg: 'bg-plastica' },
    function (ctx) {
      const comparisons = [
        { q: 'Compara:  3,7  [ ? ]  3,68', ans: '>', exp: '3,7 = 3,70, que tiene 7 décimas frente a 6 décimas de 3,68.' },
        { q: 'Compara:  5/8  [ ? ]  7/8', ans: '<', exp: 'Con el mismo denominador, es mayor la fracción con mayor numerador: 5/8 < 7/8.' },
        { q: 'Compara:  XLIV  [ ? ]  44', ans: '=', exp: 'XL (40) + IV (4) = 44.' },
        { q: 'Compara:  2 km 400 m  [ ? ]  2.040 m', ans: '>', exp: '2 km 400 m = 2.400 m, que es mayor que 2.040 m.' },
        { q: 'Compara:  0,5 €  [ ? ]  50 céntimos', ans: '=', exp: '0,5 € = 0,50 € = 50 céntimos.' },
        { q: 'Compara:  1/2  [ ? ]  1/4', ans: '>', exp: 'La mitad (1/2 = 0,5) es mayor que un cuarto (1/4 = 0,25).' },
        { q: 'Compara:  IX  [ ? ]  11', ans: '<', exp: 'IX = 9, que es menor que 11.' },
        { q: 'Compara:  1,25 kg  [ ? ]  1.250 g', ans: '=', exp: '1,25 kg = 1.250 gramos.' },
        { q: 'Compara:  9,04  [ ? ]  9,4', ans: '<', exp: '9,04 tiene 0 décimas; 9,4 tiene 4 décimas.' },
        { q: 'Compara:  3/6  [ ? ]  1/2', ans: '=', exp: '3/6 es la mitad exacta (1/2).' },
        { q: 'Compara:  XXIX  [ ? ]  29', ans: '=', exp: 'XX (20) + IX (9) = 29.' },
        { q: 'Compara:  4 L  [ ? ]  3.500 mL', ans: '>', exp: '4 L = 4.000 mL > 3.500 mL.' }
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
        { q: '¿Cuántas semicorcheas entran en 1 pulso de negra?', opts: ['2', '3', '4', '8'], ans: 2, exp: '4 semicorcheas = 1 negra.', subj: 'musica' },
        { q: '¿Cuánto es 15 × 4?', opts: ['45', '50', '60', '75'], ans: 2, exp: '15 × 4 = 60.', subj: 'mates' },
        { q: '¿Cuál es la capital de la Comunitat Valenciana?', opts: ['València', 'Elx', 'Alcoi', 'Benidorm'], ans: 0, exp: 'València es la capital de la Comunitat Valenciana.', subj: 'valencia' },
        { q: '¿Cómo se dice "rojo" en inglés?', opts: ['blue', 'green', 'red', 'yellow'], ans: 2, exp: 'Red = rojo.', subj: 'ingles' },
        { q: '¿Qué planeta está más cerca del Sol?', opts: ['Marte', 'Mercurio', 'Júpiter', 'Saturno'], ans: 1, exp: 'Mercurio es el planeta más cercano al Sol.', subj: 'cmedio' },
        { q: '¿Cuántos lados iguales tiene un triángulo equilátero?', opts: ['Dos', 'Tres', 'Ninguno', 'Cuatro'], ans: 1, exp: 'Equilátero significa 3 lados iguales.', subj: 'mates' },
        { q: '¿Qué signo de puntuación cierra una pregunta?', opts: ['¡', '?', ';', ':'], ans: 1, exp: 'El signo de interrogación de cierre es ?.', subj: 'lengua' }
      ];
      const item = ctx.pickUnique(rapid);
      ctx.renderChoice(item.q, item.opts, item.ans, item.exp, 20, item.subj);
    }
  ));

  // 11. ROBLOX TYCOON 4º: CIUDAD DEL EURO (Extraído de Roblox Tycoon 4º - Ciudad del Euro (1)_4.html)
  window.JUEGOS_EDUCATIVOS.push({
    id: 'roblox_tycoon_ciudad_euro',
    icon: '🏙️',
    name: 'Roblox Tycoon 4º: Ciudad del Euro',
    desc: 'Construye Ciudad del Euro en 2.5D, gestiona billetes y monedas, sube edificios, mejora la ciudad, haz prestigio y personaliza tu avatar Roblox.',
    badge: '€ · 4º Primaria',
    subj: 'mates',
    bg: 'bg-mates',
    mount: function (container, api) {
      const STORAGE_KEY = 'roblox_tycoon_ciudad_euro_4p_v1';

      /* ===================================================================
         1. UTILIDADES DE FORMATEO EN EUROS (CÉNTIMOS ENTEROS PARA EXACTITUD)
         =================================================================== */
      function formatEuros(cents) {
        const val = Math.round(cents);
        const sign = val < 0 ? '-' : '';
        const abs = Math.abs(val);
        const euros = Math.floor(abs / 100);
        const rem = String(abs % 100).padStart(2, '0');
        return sign + euros.toLocaleString('es-ES') + ',' + rem + ' €';
      }

      function randInt(min, max) {
        return Math.floor(Math.random() * (max - min + 1)) + min;
      }

      function pick(arr) {
        return arr[Math.floor(Math.random() * arr.length)];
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

      /* ===================================================================
         2. LAS 10 PARCELAS DE CONSTRUCCIÓN DE 4º DE PRIMARIA (CON COORDENADAS EN EL MAPA)
         =================================================================== */
      const BUILDINGS = [
        { id: 'mates', name: 'Banco de Mates', subject: 'Mates', icon: '🧮', color: '#f97316', roof: '#c2410c', baseCostCents: 2000, bonusCents: 250, mapX: 115, mapY: 118 },
        { id: 'compras', name: 'Supermercado Euro', subject: 'Compras y Euros', icon: '🛒', color: '#10b981', roof: '#047857', baseCostCents: 3500, bonusCents: 400, mapX: 255, mapY: 108 },
        { id: 'lengua', name: 'Editorial Lengua', subject: 'Lengua', icon: '📖', color: '#f43f5e', roof: '#be123c', baseCostCents: 5500, bonusCents: 600, mapX: 405, mapY: 108 },
        { id: 'valencia', name: 'Palau Valencià', subject: 'Valencià', icon: '🍊', color: '#84cc16', roof: '#4d7c0f', baseCostCents: 8000, bonusCents: 850, mapX: 540, mapY: 122 },
        { id: 'ingles', name: 'Airport Inglés', subject: 'Inglés', icon: '🇬🇧', color: '#0ea5e9', roof: '#0369a1', baseCostCents: 11500, bonusCents: 1150, mapX: 105, mapY: 245 },
        { id: 'cmedio', name: 'Bio-Domo C. Medio', subject: 'C. Medio', icon: '🌍', color: '#14b8a6', roof: '#0f766e', baseCostCents: 16000, bonusCents: 1550, mapX: 535, mapY: 245 },
        { id: 'lectura', name: 'Biblioteca Central', subject: 'Lectura', icon: '📚', color: '#6366f1', roof: '#4338ca', baseCostCents: 22000, bonusCents: 2100, mapX: 115, mapY: 365 },
        { id: 'musica', name: 'Auditorio Música', subject: 'Música', icon: '🎵', color: '#a855f7', roof: '#7e22ce', baseCostCents: 30000, bonusCents: 2800, mapX: 255, mapY: 372 },
        { id: 'plastica', name: 'Museo Plástica', subject: 'Plástica', icon: '🎨', color: '#ec4899', roof: '#be185d', baseCostCents: 41000, bonusCents: 3700, mapX: 405, mapY: 372 },
        { id: 'efisica', name: 'Estadio & Valores', subject: 'E. Física y Valores', icon: '⚽', color: '#eab308', roof: '#a16207', baseCostCents: 55000, bonusCents: 4900, mapX: 540, mapY: 365 }
      ];

      const SHOP_UPGRADES = [
        { id: 'caja_rapida', name: 'Caja Registradora Turbo', icon: '💶', desc: 'Aumenta +30% el premio base en euros de cada prueba acertada.', baseCostCents: 4500, scale: 1.75, maxLevel: 12 },
        { id: 'red_metro', name: 'Red de Transporte Urbano', icon: '🚌', desc: 'Aumenta +35% los ingresos que aportan tus edificios construidos.', baseCostCents: 7500, scale: 1.8, maxLevel: 12 },
        { id: 'bonus_racha', name: 'Tarjeta Cliente VIP (Racha)', icon: '🔥', desc: 'Multiplica más rápido tus euros por cada acierto consecutivo.', baseCostCents: 11000, scale: 1.85, maxLevel: 8 },
        { id: 'parque_solar', name: 'Central Solar Ecológica', icon: '☀️', desc: 'Añade paneles solares y +5,00 € extra fijos a cada acierto.', baseCostCents: 16000, scale: 1.9, maxLevel: 8 },
        { id: 'robot_alcalde', name: 'Asistente Robótico (×2 €)', icon: '🤖', desc: 'Duplica (×2) TODOS los euros que ganas en cualquier prueba.', baseCostCents: 45000, scale: 2, maxLevel: 1 }
      ];

      /* ===================================================================
         3. ESTADO PERSISTENTE DEL JUGADOR
         =================================================================== */
      const defaultState = {
        playerName: 'Alcalde_4º',
        eurosCents: 1500, // Empieza con 15,00 €
        totalEarnedCents: 1500,
        totalSpentCents: 0,
        prestige: 1,
        streak: 0,
        bestStreak: 0,
        uniqueSolved: 0,
        soundOn: true,
        selectedPlotId: 'mates',
        cityFilter: 'both',
        transactions: [
          { type: 'in', label: 'Subvención inicial de Alcalde', amountCents: 1500, time: 'Inicio' }
        ],
        levels: {},
        upgrades: {
          caja_rapida: 0,
          red_metro: 0,
          bonus_racha: 0,
          parque_solar: 0,
          robot_alcalde: 0
        },
        avatar: {
          skin: '#fde047',
          hat: 'cap_blue',
          face: 'smile',
          shirt: '#2563eb'
        }
      };

      let state = loadState();
      const seenSignatures = new Set();
      let activeQuizSubj = 'mixto';
      let currentQuestion = null;
      let questionLocked = false;
      let keypadBuffer = '';
      let cashBuilderCents = 0;

      function loadState() {
        try {
          const raw = localStorage.getItem(STORAGE_KEY);
          if (raw) {
            const p = JSON.parse(raw);
            return Object.assign({}, defaultState, p, {
              levels: Object.assign({}, p.levels || {}),
              upgrades: Object.assign({}, defaultState.upgrades, p.upgrades || {}),
              avatar: Object.assign({}, defaultState.avatar, p.avatar || {}),
              transactions: Array.isArray(p.transactions) ? p.transactions : defaultState.transactions
            });
          }
        } catch (e) {}
        return JSON.parse(JSON.stringify(defaultState));
      }

      function saveState() {
        try {
          localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
        } catch (e) {}
      }

      function recordTransaction(type, label, amountCents) {
        const now = new Date();
        const hh = String(now.getHours()).padStart(2, '0');
        const mm = String(now.getMinutes()).padStart(2, '0');
        state.transactions.unshift({
          type: type,
          label: label,
          amountCents: amountCents,
          time: hh + ':' + mm
        });
        if (state.transactions.length > 15) {
          state.transactions.length = 15;
        }
      }

      /* ===================================================================
         4. SONIDOS SINTETIZADOS WEB AUDIO API (SIN ARCHIVOS EXTERNOS)
         =================================================================== */
      let audioCtx = null;
      function playTone(freq, type, dur, delay) {
        if (!state.soundOn) return;
        try {
          if (!audioCtx) {
            const AudioCtxClass = window.AudioContext || window.webkitAudioContext;
            if (!AudioContextClass) return;
            audioCtx = new AudioContextClass();
          }
          if (audioCtx.state === 'suspended') audioCtx.resume();
          const osc = audioCtx.createOscillator();
          const gain = audioCtx.createGain();
          osc.type = type || 'sine';
          const t = audioCtx.currentTime + (delay || 0);
          osc.frequency.setValueAtTime(freq, t);
          gain.gain.setValueAtTime(0.08, t);
          gain.gain.exponentialRampToValueAtTime(0.001, t + dur);
          osc.connect(gain);
          gain.connect(audioCtx.destination);
          osc.start(t);
          osc.stop(t + dur);
        } catch (e) {}
      }

      function sfxCash() {
        playTone(660, 'triangle', 0.1, 0);
        playTone(990, 'triangle', 0.18, 0.08);
      }

      function sfxBuild() {
        playTone(330, 'square', 0.08, 0);
        playTone(440, 'square', 0.08, 0.07);
        playTone(660, 'square', 0.16, 0.14);
      }

      function sfxWrong() {
        playTone(210, 'sawtooth', 0.18, 0);
        playTone(170, 'sawtooth', 0.22, 0.12);
      }

      /* ===================================================================
         5. CÁLCULOS ECONÓMICOS (100% EN CÉNTIMOS DE EURO)
         =================================================================== */
      function getUpgradeCostCents(b) {
        const lvl = state.levels[b.id] || 0;
        return Math.round((b.baseCostCents * Math.pow(1.48, lvl)) / 25) * 25;
      }

      function getBuildingHitBonusCents(b) {
        const lvl = state.levels[b.id] || 0;
        if (lvl === 0) return 0;
        const metroMult = 1 + (state.upgrades.red_metro * 0.35);
        return Math.round(b.bonusCents * lvl * metroMult * state.prestige);
      }

      function getTotalBuildingsBonusCents() {
        return BUILDINGS.reduce(function (acc, b) { return acc + getBuildingHitBonusCents(b); }, 0);
      }

      function getCityTotalLevel() {
        return BUILDINGS.reduce(function (acc, b) { return acc + (state.levels[b.id] || 0); }, 0);
      }

      function getBuiltCount() {
        return BUILDINGS.filter(function (b) { return (state.levels[b.id] || 0) > 0; }).length;
      }

      function getRewardPerHitCents() {
        const baseCents = 450 + (state.upgrades.parque_solar * 500) + getTotalBuildingsBonusCents();
        const cajaMult = 1 + (state.upgrades.caja_rapida * 0.30);
        const robotMult = state.upgrades.robot_alcalde > 0 ? 2 : 1;
        const streakStep = 0.15 + (state.upgrades.bonus_racha * 0.08);
        const streakMult = 1 + Math.min(2.5, state.streak * streakStep);
        const raw = baseCents * cajaMult * robotMult * streakMult * state.prestige;
        return Math.round(raw / 5) * 5;
      }

      /* ===================================================================
         6. GENERADOR INFINITO SIN REPETICIONES (10 ASIGNATURAS + CAJA EUROS)
         =================================================================== */
      function buildUniqueQuestion(requestedSubj) {
        for (let attempt = 0; attempt < 35; attempt++) {
          const subj = requestedSubj === 'mixto' ? pick(BUILDINGS).id : requestedSubj;
          const qObj = generateForSubject(subj);
          const sig = subj + '::' + qObj.q + '::' + String(qObj.answer);
          if (!seenSignatures.has(sig) || attempt === 34) {
            seenSignatures.add(sig);
            if (seenSignatures.size > 400) {
              const first = seenSignatures.values().next().value;
              seenSignatures.delete(first);
            }
            return qObj;
          }
        }
      }

      function renderEuroTokensHTML(tokens) {
        return tokens.map(function (t) {
          if (t >= 500) {
            const bg = t === 5000 ? 'bg-amber-200 border-amber-500 text-amber-950'
              : t === 2000 ? 'bg-sky-200 border-sky-500 text-sky-950'
              : t === 1000 ? 'bg-rose-200 border-rose-500 text-rose-950'
              : 'bg-slate-200 border-slate-500 text-slate-900';
            return '<span class="euro-bill ' + bg + ' px-2.5 py-1 text-xs">💵 ' + (t / 100) + ' €</span>';
          } else {
            const lbl = t >= 100 ? ((t / 100) + ' €') : (t + ' cent.');
            return '<span class="euro-coin bg-amber-300 border-amber-600 text-amber-950 px-2.5 py-1 text-xs">🪙 ' + lbl + '</span>';
          }
        }).join('');
      }

      function generateForSubject(subj) {
        /* -----------------------------------------------------------------
           1. COMPRAS Y EUROS (CAJA REGISTRADORA, BILLETES Y CAMBIO)
           ----------------------------------------------------------------- */
        if (subj === 'compras') {
          const mode = randInt(1, 4);
          const itemsCatalog = [
            { name: 'cuaderno de cuadrícula', price: 245 },
            { name: 'estuche escolar', price: 680 },
            { name: 'caja de rotuladores', price: 435 },
            { name: 'mochila deportiva', price: 1850 },
            { name: 'balón de fútbol', price: 1290 },
            { name: 'libro de aventuras', price: 975 },
            { name: 'botella reutilizable', price: 540 },
            { name: 'bocadillo y zumo', price: 360 },
            { name: 'pack de cromos', price: 185 },
            { name: 'juego de mesa', price: 1425 }
          ];

          if (mode === 1) {
            const pool = [2000, 1000, 500, 200, 200, 100, 50, 50, 20, 10, 5];
            const count = randInt(4, 6);
            const chosen = [];
            let sum = 0;
            for (let i = 0; i < count; i++) {
              const v = pick(pool);
              chosen.push(v);
              sum += v;
            }
            const ok = formatEuros(sum);
            const opts = shuffle([
              ok,
              formatEuros(sum + 100),
              formatEuros(Math.max(50, sum - 50)),
              formatEuros(sum + 250)
            ]);
            return {
              subj: 'compras',
              inputMode: 'choice',
              topic: 'Contar billetes y monedas (€)',
              q: '¿Cuánto dinero hay en total en la caja registradora?',
              euroVisualTitle: 'Cuenta los billetes y monedas:',
              euroTokens: chosen,
              options: opts,
              answer: ok,
              expl: 'Sumando todos los billetes y monedas obtenemos exactamente ' + ok + '.'
            };
          } else if (mode === 2) {
            const it1 = pick(itemsCatalog);
            let it2 = pick(itemsCatalog);
            while (it2.name === it1.name) it2 = pick(itemsCatalog);
            const total = it1.price + it2.price;
            const bill = total < 1000 ? 1000 : (total < 2000 ? 2000 : 5000);
            const change = bill - total;
            const ok = formatEuros(change);
            const opts = shuffle([
              ok,
              formatEuros(change + 100),
              formatEuros(Math.max(10, change - 100)),
              formatEuros(total)
            ]);
            return {
              subj: 'compras',
              inputMode: 'choice',
              topic: 'Compras y Cambio (€)',
              story: 'Compras un ' + it1.name + ' (' + formatEuros(it1.price) + ') y un ' + it2.name + ' (' + formatEuros(it2.price) + '). Pagas con un billete de ' + (bill / 100) + ' €.',
              q: '¿Cuánto dinero te tienen que devolver de cambio?',
              euroVisualTitle: 'Billete entregado en caja:',
              euroTokens: [bill],
              options: opts,
              answer: ok,
              expl: 'Total compra: ' + formatEuros(it1.price) + ' + ' + formatEuros(it2.price) + ' = ' + formatEuros(total) + '. Cambio: ' + formatEuros(bill) + ' − ' + formatEuros(total) + ' = ' + ok + '.'
            };
          } else if (mode === 3) {
            const eurosPart = randInt(3, 28);
            const centsPart = pick([10, 20, 30, 40, 50, 60, 70, 80, 90]);
            const targetCents = eurosPart * 100 + centsPart;
            return {
              subj: 'compras',
              inputMode: 'cash_builder',
              topic: 'Pagar importe exacto en caja',
              q: 'Pulsa los billetes y monedas necesarios para pagar exactamente ' + formatEuros(targetCents) + ':',
              answer: targetCents,
              expl: 'El importe exacto de la compra era ' + formatEuros(targetCents) + '.'
            };
          } else {
            const it1 = pick(itemsCatalog);
            const it2 = pick(itemsCatalog);
            const total = it1.price + it2.price;
            return {
              subj: 'compras',
              inputMode: 'keypad_euros',
              topic: 'Suma de precios con decimales',
              q: '¿Cuánto cuestan en total un ' + it1.name + ' (' + formatEuros(it1.price) + ') y un ' + it2.name + ' (' + formatEuros(it2.price) + ')?',
              answer: total,
              expl: formatEuros(it1.price) + ' + ' + formatEuros(it2.price) + ' = ' + formatEuros(total) + '.'
            };
          }
        }

        /* -----------------------------------------------------------------
           2. MATES 4º PRIMARIA (COMBINADAS, 3 CIFRAS, DIVISIONES, FRACCIONES)
           ----------------------------------------------------------------- */
        if (subj === 'mates') {
          const m = randInt(1, 5);
          if (m === 1) {
            const d = randInt(2, 7);
            const diff = randInt(2, 6);
            const c = d + diff;
            const b = randInt(3, 8);
            const a = b * diff + randInt(5, 30);
            const res = a - b * diff;
            return {
              subj: 'mates',
              inputMode: 'keypad_int',
              topic: 'Operaciones combinadas (4º)',
              q: 'Calcula respetando el orden:  ' + a + ' − ' + b + ' × (' + c + ' − ' + d + ')',
              answer: res,
              expl: '1.º Paréntesis (' + c + '−' + d + '=' + diff + '). 2.º Multiplicación (' + b + '×' + diff + '=' + (b * diff) + '). 3.º Resta: ' + a + ' − ' + (b * diff) + ' = ' + res + '.'
            };
          } else if (m === 2) {
            const fa = randInt(124, 895);
            const fb = randInt(3, 9);
            const res = fa * fb;
            return {
              subj: 'mates',
              inputMode: 'keypad_int',
              topic: 'Multiplicación de 3 cifras',
              q: 'Calcula el producto:  ' + fa + ' × ' + fb,
              answer: res,
              expl: fa + ' × ' + fb + ' = ' + res + '.'
            };
          } else if (m === 3) {
            const div = randInt(3, 9);
            const coc = randInt(115, 480);
            const dividendo = div * coc;
            return {
              subj: 'mates',
              inputMode: 'keypad_int',
              topic: 'División exacta (4º)',
              q: 'Calcula el cociente exacto:  ' + dividendo + ' ÷ ' + div,
              answer: coc,
              expl: dividendo + ' ÷ ' + div + ' = ' + coc + ' (porque ' + div + ' × ' + coc + ' = ' + dividendo + ').'
            };
          } else if (m === 4) {
            const cent = randInt(2, 9) * 100;
            const n = cent + randInt(-38, 38);
            const mult = randInt(3, 8);
            const est = cent * mult;
            const ok = cent + ' × ' + mult + ' = ' + est.toLocaleString('es-ES');
            const opts = shuffle([
              ok,
              (cent + 100) + ' × ' + mult + ' = ' + ((cent + 100) * mult).toLocaleString('es-ES'),
              (cent - 100) + ' × ' + mult + ' = ' + ((cent - 100) * mult).toLocaleString('es-ES'),
              cent + ' × 10 = ' + (cent * 10).toLocaleString('es-ES')
            ]);
            return {
              subj: 'mates',
              inputMode: 'choice',
              topic: 'Estimación de productos',
              q: 'Estima aproximando a las centenas:  ' + n + ' × ' + mult,
              options: opts,
              answer: ok,
              expl: n + ' se aproxima a ' + cent + '. Por tanto, ' + ok + '.'
            };
          } else {
            const den = pick([3, 4, 5, 6]);
            const num = randInt(1, den - 1);
            const unit = randInt(4, 12);
            const total = den * unit;
            const res = num * unit;
            return {
              subj: 'mates',
              inputMode: 'keypad_int',
              topic: 'Fracción de una cantidad',
              q: '¿Cuánto es ' + num + '/' + den + ' de ' + total + '?',
              answer: res,
              expl: 'Dividimos ' + total + ' ÷ ' + den + ' = ' + unit + ' y multiplicamos por ' + num + ': ' + unit + ' × ' + num + ' = ' + res + '.'
            };
          }
        }

        /* -----------------------------------------------------------------
           3. LENGUA CASTELLANA 4º PRIMARIA
           ----------------------------------------------------------------- */
        if (subj === 'lengua') {
          const bank = [
            { t: 'Acentuación', q: '¿Cuál de estas palabras es ESDRÚJULA y lleva siempre tilde?', ok: 'Brújula', bad: ['Camión', 'Árbol', 'Ventana'], e: 'Brújula tiene la sílaba tónica en la antepenúltima sílaba (brú-ju-la).' },
            { t: 'Acentuación', q: '¿Por qué lleva tilde la palabra "canción"?', ok: 'Porque es aguda y termina en -n', bad: ['Porque es llana terminada en -n', 'Porque es esdrújula', 'Porque tiene diptongo'], e: 'Las palabras agudas llevan tilde cuando acaban en vocal, -n o -s.' },
            { t: 'Prefijos y sufijos', q: '¿Qué prefijo indica lo contrario en "deshacer" o "desordenar"?', ok: 'des-', bad: ['-ar', 'hacer', 'in-'], e: 'El prefijo des- se añade delante de la raíz para formar el antónimo.' },
            { t: 'Determinantes', q: 'En la frase "Aquellos niños juegan en el parque", ¿qué tipo de palabra es "Aquellos"?', ok: 'Determinante demostrativo', bad: ['Determinante posesivo', 'Adjetivo calificativo', 'Verbo en pasado'], e: 'Aquellos señala distancia lejana y acompaña al sustantivo niños.' },
            { t: 'Verbos · Tiempos', q: '¿En qué tiempo verbal está "Mañana visitaremos el castillo"?', ok: 'Futuro', bad: ['Presente', 'Pretérito perfecto', 'Infinitivo'], e: 'Visitaremos expresa una acción que ocurrirá más adelante (futuro).' },
            { t: 'Ortografía b/v', q: '¿Cuál de estas formas verbales está escrita CORRECTAMENTE?', ok: 'Estuvimos', bad: ['Estubimos', 'Estuvímos', 'Hestuvimos'], e: 'Todas las formas del verbo estar en pasado se escriben con v (estuve, estuvimos).' },
            { t: 'Sustantivos', q: '¿Cuál es el sustantivo COLECTIVO de un conjunto de abejas?', ok: 'Enjambre', bad: ['Rebaño', 'Bandada', 'Cardumen'], e: 'Enjambre nombra en singular a un grupo de abejas.' },
            { t: 'Gentilicios', q: '¿Cuál es el gentilicio de una persona nacida en Alicante?', ok: 'Alicantino / Alicantina', bad: ['Alicantense', 'Valenciano', 'Alacantí'], e: 'En castellano, el gentilicio de Alicante es alicantino/a.' }
          ];
          const item = pick(bank);
          const opts = shuffle([item.ok].concat(item.bad));
          return { subj: 'lengua', inputMode: 'choice', topic: item.t, q: item.q, options: opts, answer: item.ok, expl: item.e };
        }

        /* -----------------------------------------------------------------
           4. VALENCIÀ 4t PRIMÀRIA
           ----------------------------------------------------------------- */
        if (subj === 'valencia') {
          const bank = [
            { t: 'Apòstrof', q: 'Com s’escriu correctament amb l’article davant de "escola"?', ok: 'L’escola', bad: ['La escola', 'El escola', 'Les escola'], e: 'Davant de substantiu femení singular començat per vocal s’apostrofa: l’escola.' },
            { t: 'Contraccions', q: 'Quina contracció es forma amb "de + el" davant de consonant (ex: ___ parc)?', ok: 'Del parc', bad: ['De el parc', 'D’el parc', 'Al parc'], e: 'La preposició de + l’article el es contrau en del (del parc).' },
            { t: 'Accentuació', q: 'Quina d’aquestes paraules porta accent obert (è / ò)?', ok: 'Cafè', bad: ['Camí', 'Màquina', 'Cançó'], e: 'Cafè porta accent greu o obert sobre la e final.' },
            { t: 'Vocabulari 4t', q: 'Com es diu en valencià "tardor" en castellà?', ok: 'Otoño', bad: ['Primavera', 'Invierno', 'Verano'], e: 'Les quatre estacions són: primavera, estiu, tardor i hivern.' },
            { t: 'Ortografia', q: 'Com s’escriu correctament el plural de "peix"?', ok: 'Peixos', bad: ['Peixes', 'Peixs', 'Pexos'], e: 'Els mots acabats en -ix formen el plural afegint -os: peixos.' },
            { t: 'Verbs en present', q: 'Completa la frase: "Nosaltres ______ a l’escola cada matí."', ok: 'anem', bad: ['vaig', 'van', 'aneu'], e: 'La primera persona del plural (nosaltres) del verb anar és anem.' },
            { t: 'Dies de la setmana', q: 'Quin dia va just després de dimecres?', ok: 'Dijous', bad: ['Dimarts', 'Divendres', 'Dissabte'], e: 'Dilluns, dimarts, dimecres, dijous, divendres, dissabte i diumenge.' }
          ];
          const item = pick(bank);
          const opts = shuffle([item.ok].concat(item.bad));
          return { subj: 'valencia', inputMode: 'choice', topic: item.t, q: item.q, options: opts, answer: item.ok, expl: item.e };
        }

        /* -----------------------------------------------------------------
           5. INGLÉS 4º PRIMARIA
           ----------------------------------------------------------------- */
        if (subj === 'ingles') {
          const bank = [
            { t: 'Telling the time', q: 'How do you say "Son las tres y media" in English?', ok: 'It is half past three', bad: ['It is three o’clock', 'It is quarter to three', 'It is half past four'], e: '"Half past" significa "y media".' },
            { t: 'Present Continuous', q: 'Complete: "She ___ reading a comic book now."', ok: 'is', bad: ['are', 'am', 'do'], e: 'Con he/she/it usamos "is" + verbo terminado en -ing.' },
            { t: 'There is / There are', q: 'Complete: "___ two supermarkets in my town."', ok: 'There are', bad: ['There is', 'Is there', 'There has'], e: 'Para plural (two supermarkets) usamos "There are".' },
            { t: 'Places in Town', q: 'Where do you go to borrow books?', ok: 'To the library', bad: ['To the bakery', 'To the hospital', 'To the cinema'], e: 'Library significa biblioteca (bookshop es librería).' },
            { t: 'Prepositions', q: 'The cat is ___ the table (debajo de la mesa).', ok: 'under', bad: ['on', 'in', 'behind'], e: 'Under = debajo de; on = encima; in = dentro; behind = detrás.' },
            { t: 'Numbers up to 100', q: 'What number is "seventy-eight"?', ok: '78', bad: ['68', '87', '17'], e: 'Seventy (70) + eight (8) = 78.' }
          ];
          const item = pick(bank);
          const opts = shuffle([item.ok].concat(item.bad));
          return { subj: 'ingles', inputMode: 'choice', topic: item.t, q: item.q, options: opts, answer: item.ok, expl: item.e };
        }

        /* -----------------------------------------------------------------
           6. CONOCIMIENTO DEL MEDIO 4º PRIMARIA
           ----------------------------------------------------------------- */
        if (subj === 'cmedio') {
          const bank = [
            { t: 'Comunidad Valenciana', q: '¿Cuáles son las tres provincias de la Comunidad Valenciana?', ok: 'Castellón, Valencia y Alicante', bad: ['Alicante, Murcia y Valencia', 'Castellón, Teruel y Alicante', 'Valencia, Albacete y Castellón'], e: 'De norte a sur: Castellón, Valencia y Alicante.' },
            { t: 'Ríos de España', q: '¿Qué río pasa por la ciudad de Valencia y desemboca en el mar Mediterráneo?', ok: 'El río Turia', bad: ['El río Ebro', 'El río Duero', 'El río Guadalquivir'], e: 'El río Turia nace en Teruel y desemboca en Valencia.' },
            { t: 'Cuerpo Humano', q: '¿Qué aparato se encarga de llevar el oxígeno y los nutrientes por todo el cuerpo a través de la sangre?', ok: 'Aparato circulatorio', bad: ['Aparato digestivo', 'Aparato locomotor', 'Aparato excretor'], e: 'El corazón, los vasos sanguíneos y la sangre forman el aparato circulatorio.' },
            { t: 'Ecosistemas', q: 'En una cadena alimentaria, ¿qué son las plantas que fabrican su propio alimento?', ok: 'Productores', bad: ['Consumidores primarios', 'Descomponedores', 'Depredadores'], e: 'Las plantas realizan la fotosíntesis y son los productores del ecosistema.' },
            { t: 'Materia y Energía', q: '¿Cuál de estas fuentes de energía es RENOVABLE y limpia?', ok: 'La energía solar', bad: ['El carbón', 'El petróleo', 'El gas natural'], e: 'La luz del Sol (solar) y el viento (eólica) son energías renovables.' },
            { t: 'La Tierra y el Universo', q: '¿Cuánto tarda la Tierra en dar una vuelta completa alrededor del Sol (traslación)?', ok: '365 días y 6 horas (1 año)', bad: ['24 horas (1 día)', '28 días', '12 horas'], e: 'El movimiento de traslación dura un año y origina las estaciones.' }
          ];
          const item = pick(bank);
          const opts = shuffle([item.ok].concat(item.bad));
          return { subj: 'cmedio', inputMode: 'choice', topic: item.t, q: item.q, options: opts, answer: item.ok, expl: item.e };
        }

        /* -----------------------------------------------------------------
           7. COMPRENSIÓN LECTORA (MICRO-HISTORIAS DINÁMICAS INFINITAS)
           ----------------------------------------------------------------- */
        if (subj === 'lectura') {
          const names = ['Lucía', 'Mateo', 'Valeria', 'Hugo', 'Martina', 'Daniel'];
          const places = ['el parque de El Palmeral', 'la biblioteca municipal', 'el museo arqueológico', 'el mercado central'];
          const objects = ['una brújula antigua', 'un plano del tesoro', 'un cuaderno de bocetos', 'una llave dorada'];
          const times = ['a las diez de la mañana', 'después de merendar', 'el sábado por la tarde', 'antes de comer'];
          const n = pick(names);
          const p = pick(places);
          const o = pick(objects);
          const tm = pick(times);

          const story = n + ' fue ' + tm + ' a ' + p + ' acompañando a su abuelo. Mientras caminaban junto a la fuente principal, descubrieron ' + o + ' encima de un banco de piedra y decidieron llevarlo a la oficina de objetos perdidos.';
          const qType = randInt(1, 3);
          if (qType === 1) {
            const opts = shuffle([o, 'una mochila azul', 'un reloj de arena', 'una moneda romana']);
            return { subj: 'lectura', inputMode: 'choice', topic: 'Comprensión Lectora', story: story, q: '¿Qué objeto encontraron ' + n + ' y su abuelo?', options: opts, answer: o, expl: 'En el texto se indica claramente que descubrieron ' + o + '.' };
          } else if (qType === 2) {
            const opts = shuffle([p, 'la estación de tren', 'el puerto deportivo', 'el polideportivo']);
            return { subj: 'lectura', inputMode: 'choice', topic: 'Comprensión Lectora', story: story, q: '¿Dónde ocurrió la historia?', options: opts, answer: p, expl: 'El relato sucede en ' + p + '.' };
          } else {
            const opts = shuffle(['A la oficina de objetos perdidos', 'A su colegio', 'A una tienda de regalos', 'Se lo quedaron en casa']);
            return { subj: 'lectura', inputMode: 'choice', topic: 'Comprensión Lectora', story: story, q: '¿Qué decidieron hacer con lo que encontraron?', options: opts, answer: 'A la oficina de objetos perdidos', expl: 'Actuaron con civismo llevándolo a objetos perdidos.' };
          }
        }

        /* -----------------------------------------------------------------
           8. MÚSICA 4º PRIMARIA
           ----------------------------------------------------------------- */
        if (subj === 'musica') {
          const bank = [
            { t: 'Figuras rítmicas', q: '¿Cuántos tiempos dura una BLANCA en un compás de 4/4?', ok: '2 tiempos', bad: ['1 tiempo', '4 tiempos', 'Medio tiempo'], e: 'La redonda dura 4, la blanca 2, la negra 1 y la corchea medio tiempo.' },
            { t: 'Familias de instrumentos', q: '¿A qué familia pertenece la trompeta?', ok: 'Viento metal', bad: ['Viento madera', 'Cuerda frotada', 'Percusión'], e: 'La trompeta, el trombón y la tuba son de viento metal.' },
            { t: 'Lectura musical', q: '¿Cuántas líneas y cuántos espacios tiene un pentagrama?', ok: '5 líneas y 4 espacios', bad: ['4 líneas y 5 espacios', '6 líneas y 5 espacios', '5 líneas y 5 espacios'], e: 'Penta significa cinco: 5 líneas horizontales y 4 espacios.' },
            { t: 'Cualidades del sonido', q: '¿Qué cualidad del sonido nos permite distinguir si una nota es aguda o grave?', ok: 'La altura', bad: ['La intensidad', 'La duración', 'El timbre'], e: 'La altura diferencia sonidos agudos y graves; la intensidad, fuertes y suaves.' }
          ];
          const item = pick(bank);
          const opts = shuffle([item.ok].concat(item.bad));
          return { subj: 'musica', inputMode: 'choice', topic: item.t, q: item.q, options: opts, answer: item.ok, expl: item.e };
        }

        /* -----------------------------------------------------------------
           9. PLÁSTICA 4º PRIMARIA
           ----------------------------------------------------------------- */
        if (subj === 'plastica') {
          const bank = [
            { t: 'Teoría del color', q: '¿Qué color secundario obtenemos al mezclar azul cian y amarillo?', ok: 'Verde', bad: ['Naranja', 'Violeta', 'Marrón'], e: 'Azul + amarillo = verde; rojo + amarillo = naranja; azul + rojo = violeta.' },
            { t: 'Colores cálidos y fríos', q: '¿Cuál de estos grupos está formado solo por colores CÁLIDOS?', ok: 'Rojo, naranja y amarillo', bad: ['Azul, verde y violeta', 'Azul, amarillo y negro', 'Verde, gris y blanco'], e: 'Los colores cálidos recuerdan al fuego y al sol: rojo, naranja y amarillo.' },
            { t: 'Geometría en el arte', q: 'Cuando dividimos un dibujo por la mitad y ambos lados son iguales como en un espejo, hay...', ok: 'Simetría', bad: ['Perspectiva', 'Textura', 'Contraste'], e: 'El eje de simetría divide la figura en dos mitades idénticas.' },
            { t: 'Volumen 3D', q: '¿Qué cuerpo geométrico tiene 6 caras cuadradas iguales como un dado de Roblox?', ok: 'El cubo', bad: ['La esfera', 'El cilindro', 'El cono'], e: 'El cubo (hexaedro) tiene 6 caras cuadradas, 12 aristas y 8 vértices.' }
          ];
          const item = pick(bank);
          const opts = shuffle([item.ok].concat(item.bad));
          return { subj: 'plastica', inputMode: 'choice', topic: item.t, q: item.q, options: opts, answer: item.ok, expl: item.e };
        }

        /* -----------------------------------------------------------------
           10. EDUCACIÓN FÍSICA Y VALORES CÍVICOS 4º PRIMARIA
           ----------------------------------------------------------------- */
        const bankEF = [
          { t: 'Educación Física', q: '¿Por qué es importante hacer calentamiento antes de practicar deporte?', ok: 'Para preparar músculos y articulaciones y evitar lesiones', bad: ['Para cansarnos antes del partido', 'Para no tener que beber agua', 'Solo sirve en invierno'], e: 'El calentamiento activa el corazón y prepara el cuerpo de forma segura.' },
          { t: 'Hábitos Saludables', q: '¿Qué bebida es la mejor para hidratarse durante y después del ejercicio?', ok: 'Agua', bad: ['Refrescos azucarados', 'Bebidas energéticas', 'Zumos industriales'], e: 'El agua hidrata sin azúcares añadidos.' },
          { t: 'Seguridad Vial', q: 'Si vas en bicicleta o patinete por la ciudad, ¿qué elemento es obligatorio para proteger la cabeza?', ok: 'El casco homologado', bad: ['Unas gafas de sol', 'Una gorra de tela', 'Unos auriculares'], e: 'El casco protege la cabeza ante cualquier caída.' },
          { t: 'Valores y Convivencia', q: 'En un juego de equipo, si un compañero falla un pase, ¿cuál es la actitud deportiva?', ok: 'Animarle y seguir jugando juntos', bad: ['Echarle la culpa', 'Dejar de pasarle el balón', 'Enfadarse y abandonar'], e: 'El compañerismo y el juego limpio son la base del deporte.' }
        ];
        const item = pick(bankEF);
        const opts = shuffle([item.ok].concat(item.bad));
        return { subj: 'efisica', inputMode: 'choice', topic: item.t, q: item.q, options: opts, answer: item.ok, expl: item.e };
      }

      /* ===================================================================
         7. RENDERIZADO DEL MAPA VISUAL 2.5D DE LA CIUDAD (EVOLUCIONA EN VIVO)
         =================================================================== */
      function getCityRankName(totalLvl) {
        if (totalLvl === 0) return 'Solar Inicial';
        if (totalLvl < 5) return 'Barrio en Obras';
        if (totalLvl < 12) return 'Pueblo Próspero';
        if (totalLvl < 22) return 'Ciudad Moderna';
        if (totalLvl < 35) return 'Metrópoli del Euro';
        return 'Mega-Capital Voxel';
      }

      function renderBuildingOnMapSVG(b, lvl, isSelected) {
        const x = b.mapX;
        const y = b.mapY;
        const ring = isSelected
          ? '<ellipse cx="' + x + '" cy="' + (y + 12) + '" rx="42" ry="18" fill="none" stroke="#facc15" stroke-width="3.5" stroke-dasharray="6 3"/>'
          : '';

        if (lvl === 0) {
          return [
            '<g class="map-plot-node cursor-pointer" data-map-plot="' + b.id + '">',
              ring,
              '<ellipse cx="' + x + '" cy="' + (y + 10) + '" rx="34" ry="14" fill="#d97706" stroke="#92400e" stroke-width="2"/>',
              '<rect x="' + (x - 24) + '" y="' + (y - 4) + '" width="48" height="10" rx="2" fill="#facc15" stroke="#0f172a" stroke-width="1.5"/>',
              '<path d="M' + (x - 16) + ' ' + (y - 4) + ' l6 10 M' + (x - 4) + ' ' + (y - 4) + ' l6 10 M' + (x + 8) + ' ' + (y - 4) + ' l6 10" stroke="#0f172a" stroke-width="2.5"/>',
              '<rect x="' + (x - 26) + '" y="' + (y + 15) + '" width="52" height="15" rx="5" fill="#0f172a" opacity="0.88"/>',
              '<text x="' + x + '" y="' + (y + 25) + '" text-anchor="middle" fill="#fde047" font-size="8.5" font-weight="900">' + b.icon + ' ' + formatEuros(getUpgradeCostCents(b)) + '</text>',
            '</g>'
          ].join('');
        }

        const h = Math.min(82, 24 + lvl * 13);
        const w = lvl >= 3 ? 46 : 40;
        const topY = y + 8 - h;
        const goldTrim = lvl >= 4 ? '<rect x="' + (x - w / 2 - 2) + '" y="' + (topY - 4) + '" width="' + (w + 4) + '" height="5" rx="2" fill="#facc15" stroke="#0f172a" stroke-width="1.2"/>' : '';
        const antenna = lvl >= 3 ? '<line x1="' + x + '" y1="' + (topY - 6) + '" x2="' + x + '" y2="' + (topY - 20) + '" stroke="#0f172a" stroke-width="2.5"/><circle cx="' + x + '" cy="' + (topY - 21) + '" r="3.5" fill="#ef4444"/>' : '';

        let windows = '';
        const rows = Math.min(4, lvl);
        for (let r = 0; r < rows; r++) {
          const wy = topY + 12 + r * 14;
          windows += [
            '<rect x="' + (x - w / 2 + 6) + '" y="' + wy + '" width="9" height="8" rx="1.5" fill="#fef08a" stroke="#0f172a" stroke-width="1"/>',
            '<rect x="' + (x + w / 2 - 15) + '" y="' + wy + '" width="9" height="8" rx="1.5" fill="#fef08a" stroke="#0f172a" stroke-width="1"/>'
          ].join('');
        }

        return [
          '<g class="map-plot-node cursor-pointer" data-map-plot="' + b.id + '">',
            ring,
            '<ellipse cx="' + x + '" cy="' + (y + 12) + '" rx="36" ry="14" fill="rgba(15,23,42,0.28)"/>',
            antenna,
            '<rect x="' + (x - w / 2) + '" y="' + topY + '" width="' + w + '" height="' + h + '" rx="4" fill="' + b.color + '" stroke="#0f172a" stroke-width="2"/>',
            '<polygon points="' + (x + w / 2) + ',' + topY + ' ' + (x + w / 2 + 10) + ',' + (topY - 6) + ' ' + (x + w / 2 + 10) + ',' + (y + 2) + ' ' + (x + w / 2) + ',' + (y + 8) + '" fill="' + b.roof + '" stroke="#0f172a" stroke-width="1.8"/>',
            '<polygon points="' + (x - w / 2) + ',' + topY + ' ' + (x - w / 2 + 10) + ',' + (topY - 6) + ' ' + (x + w / 2 + 10) + ',' + (topY - 6) + ' ' + (x + w / 2) + ',' + topY + '" fill="#ffffff" fill-opacity="0.35" stroke="#0f172a" stroke-width="1.8"/>',
            goldTrim,
            windows,
            '<rect x="' + (x - 6) + '" y="' + (y - 4) + '" width="12" height="12" rx="2" fill="#1e293b"/>',
            '<rect x="' + (x - 24) + '" y="' + (y + 14) + '" width="48" height="15" rx="5" fill="#0f172a"/>',
            '<text x="' + x + '" y="' + (y + 24.5) + '" text-anchor="middle" fill="#ffffff" font-size="8.5" font-weight="900">' + b.icon + ' Nv.' + lvl + '</text>',
          '</g>'
        ].join('');
      }

      /* ===================================================================
         8. RENDERIZADO DE AVATAR ROBLOX Y TARJETAS DE PARCELAS
         =================================================================== */
      function renderRobloxAvatarSVG(svgEl, fullBody) {
        if (!svgEl) return;
        const skin = state.avatar.skin;
        const hat = state.avatar.hat;
        const face = state.avatar.face;
        const shirt = state.avatar.shirt;

        let hatSvg = '';
        if (hat === 'cap_blue') {
          hatSvg = '<rect x="20" y="4" width="40" height="12" rx="4" fill="#2563eb" stroke="#0f172a" stroke-width="2.5"/><rect x="20" y="12" width="50" height="5" rx="2" fill="#1d4ed8" stroke="#0f172a" stroke-width="2"/>';
        } else if (hat === 'crown') {
          hatSvg = '<polygon points="22,15 22,4 31,10 40,2 49,10 58,4 58,15" fill="#facc15" stroke="#0f172a" stroke-width="2.2"/>';
        } else if (hat === 'headphones') {
          hatSvg = '<path d="M18 28 V16 A22 22 0 0 1 62 16 V28" fill="none" stroke="#ef4444" stroke-width="5"/><rect x="13" y="20" width="7" height="14" rx="3" fill="#0f172a"/><rect x="60" y="20" width="7" height="14" rx="3" fill="#0f172a"/>';
        } else if (hat === 'viking') {
          hatSvg = '<path d="M20 16 A20 14 0 0 1 60 16 Z" fill="#94a3b8" stroke="#0f172a" stroke-width="2.5"/><polygon points="20,14 10,6 16,18" fill="#f8fafc" stroke="#0f172a" stroke-width="2"/><polygon points="60,14 70,6 64,18" fill="#f8fafc" stroke="#0f172a" stroke-width="2"/>';
        }

        let faceSvg = '';
        if (face === 'cool') {
          faceSvg = '<rect x="24" y="22" width="13" height="7" rx="1.5" fill="#0f172a"/><rect x="43" y="22" width="13" height="7" rx="1.5" fill="#0f172a"/><line x1="37" y1="24" x2="43" y2="24" stroke="#0f172a" stroke-width="2.5"/><path d="M31 36 Q40 41 49 36" fill="none" stroke="#0f172a" stroke-width="2.5" stroke-linecap="round"/>';
        } else if (face === 'hero') {
          faceSvg = '<circle cx="31" cy="25" r="3" fill="#0f172a"/><circle cx="49" cy="25" r="3" fill="#0f172a"/><path d="M29 34 Q40 44 51 34 Z" fill="#ffffff" stroke="#0f172a" stroke-width="2"/>';
        } else if (face === 'wink') {
          faceSvg = '<circle cx="31" cy="25" r="3" fill="#0f172a"/><path d="M45 25 L53 25" stroke="#0f172a" stroke-width="2.8" stroke-linecap="round"/><path d="M31 35 Q40 41 49 35" fill="none" stroke="#0f172a" stroke-width="2.5" stroke-linecap="round"/>';
        } else {
          faceSvg = '<circle cx="31" cy="25" r="3" fill="#0f172a"/><circle cx="49" cy="25" r="3" fill="#0f172a"/><path d="M31 35 Q40 41 49 35" fill="none" stroke="#0f172a" stroke-width="2.5" stroke-linecap="round"/>';
        }

        const bodySvg = fullBody ? [
          '<rect x="22" y="48" width="36" height="22" rx="4" fill="' + shirt + '" stroke="#0f172a" stroke-width="2.5"/>',
          '<rect x="11" y="49" width="9" height="19" rx="3" fill="' + skin + '" stroke="#0f172a" stroke-width="2.2"/>',
          '<rect x="60" y="49" width="9" height="19" rx="3" fill="' + skin + '" stroke="#0f172a" stroke-width="2.2"/>',
          '<rect x="24" y="70" width="14" height="14" rx="2" fill="#1e293b" stroke="#0f172a" stroke-width="2.2"/>',
          '<rect x="42" y="70" width="14" height="14" rx="2" fill="#1e293b" stroke="#0f172a" stroke-width="2.2"/>'
        ].join('') : '';

        svgEl.innerHTML = [
          bodySvg,
          '<rect x="20" y="14" width="40" height="32" rx="7" fill="' + skin + '" stroke="#0f172a" stroke-width="2.8"/>',
          faceSvg,
          hatSvg
        ].join('');
      }

      function decomposeCentsIntoEuroTokens(cents) {
        let rem = Math.max(0, Math.round(cents));
        const denoms = [5000, 2000, 1000, 500, 200, 100, 50, 20, 10, 5];
        const tokens = [];
        for (let i = 0; i < denoms.length; i++) {
          const d = denoms[i];
          while (rem >= d && tokens.length < 18) {
            tokens.push(d);
            rem -= d;
          }
        }
        return tokens;
      }

      container.innerHTML = [
        '<style>',
          '.tycoon-root,.tycoon-root *{box-sizing:border-box;-webkit-tap-highlight-color:transparent;user-select:none;touch-action:manipulation;}',
          '.tycoon-root{font-family:"Fredoka","Inter",system-ui,sans-serif;background:linear-gradient(180deg,#0ea5e9 0%,#38bdf8 35%,#e0f2fe 100%);color:#0f172a;border-radius:24px;border:3px solid #0f172a;padding:8px 10px 14px;position:relative;overflow-x:hidden;}',
          '.tycoon-root .roblox-studs{background-image:radial-gradient(rgba(255,255,255,0.24) 22%,transparent 24%),radial-gradient(rgba(0,0,0,0.14) 22%,transparent 24%);background-size:20px 20px;background-position:0 0,2px 2px;}',
          '.tycoon-root .roblox-btn{transition:transform 0.08s ease,box-shadow 0.08s ease,filter 0.12s ease;cursor:pointer;}',
          '.tycoon-root .roblox-btn:active:not(:disabled){transform:translateY(3px);box-shadow:0 1px 0 rgba(15,23,42,0.5) !important;}',
          '.tycoon-root .roblox-btn:disabled{opacity:0.52;cursor:not-allowed;}',
          '.tycoon-root .tab-view{display:none;}',
          '.tycoon-root .tab-view.active{display:flex;flex-direction:column;gap:12px;}',
          '@keyframes tycoonDriveHorizontal{0%{transform:translateX(-60px);}100%{transform:translateX(680px);}}',
          '@keyframes tycoonFloatBalloon{0%,100%{transform:translateY(0px);}50%{transform:translateY(-8px);}}',
          '@keyframes tycoonAvatarHop{0%,100%{transform:translateY(0px);}50%{transform:translateY(-5px);}}',
          '@keyframes tycoonBuildPop{0%{transform:scale(0.92);}60%{transform:scale(1.04);}100%{transform:scale(1);}}',
          '.tycoon-root .anim-car{animation:tycoonDriveHorizontal 14s linear infinite;}',
          '.tycoon-root .anim-balloon{animation:tycoonFloatBalloon 3.4s ease-in-out infinite;}',
          '.tycoon-root .anim-avatar{animation:tycoonAvatarHop 1.4s ease-in-out infinite;}',
          '.tycoon-root .build-pop{animation:tycoonBuildPop 0.28s ease;}',
          '.tycoon-root .euro-bill{border-radius:10px;border-width:2px;border-bottom-width:4px;font-weight:900;display:inline-flex;align-items:center;justify-content:center;box-shadow:0 3px 0 rgba(15,23,42,0.25);}',
          '.tycoon-root .euro-coin{border-radius:9999px;border-width:2px;border-bottom-width:4px;font-weight:900;display:inline-flex;align-items:center;justify-content:center;box-shadow:0 3px 0 rgba(15,23,42,0.25);}',
          '.tycoon-root .hud-stat-val{font-size:clamp(0.86rem,3.6vw,1.12rem);white-space:nowrap;line-height:1.1;}',
          '.tycoon-root .hud-stat-lbl{font-size:clamp(0.56rem,2.2vw,0.68rem);white-space:nowrap;line-height:1.1;}',
        '</style>',

        '<div class="tycoon-root">',
          '<header style="position:sticky;top:0;z-index:30;padding:4px 0 6px;">',
            '<div style="max-width:56rem;margin:0 auto;background:rgba(15,23,42,0.95);backdrop-filter:blur(12px);color:#fff;border-radius:16px;border:2px solid #334155;box-shadow:0 20px 25px -5px rgba(0,0,0,0.25);padding:8px;display:flex;flex-direction:column;gap:8px;">',
              '<div style="display:flex;align-items:center;justify-content:space-between;gap:8px;">',
                '<button type="button" data-nav="avatar" style="display:flex;align-items:center;gap:8px;background:#1e293b;border:1px solid #475569;padding:6px 10px;border-radius:12px;text-align:left;min-width:0;cursor:pointer;color:#fff;">',
                  '<div id="hud-avatar-box" style="width:36px;height:36px;border-radius:12px;display:flex;align-items:center;justify-content:center;border:2px solid #fcd34d;flex-shrink:0;background:#fde047;">',
                    '<svg id="hud-avatar-svg" viewBox="14 2 52 48" style="width:32px;height:32px;"></svg>',
                  '</div>',
                  '<div style="min-width:0;">',
                    '<div style="display:flex;align-items:center;gap:6px;">',
                      '<span id="hud-player-name" style="font-weight:700;font-size:0.875rem;color:#fff;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">Alcalde_4º</span>',
                      '<span style="font-size:10px;background:#38bdf8;color:#020617;font-weight:900;padding:2px 6px;border-radius:4px;text-transform:uppercase;flex-shrink:0;">Avatar</span>',
                    '</div>',
                    '<div style="font-size:11px;font-weight:700;display:flex;align-items:center;gap:6px;color:#fcd34d;">',
                      '<span>🌟 Prestigio ×<span id="hud-prestige-mult">1</span></span>',
                      '<span style="color:#64748b;">•</span>',
                      '<span style="color:#6ee7b7;">🏙️ Ciudad Nv.<span id="hud-city-level">0</span></span>',
                    '</div>',
                  '</div>',
                '</button>',
                '<div style="display:flex;align-items:center;gap:6px;flex-shrink:0;">',
                  '<button type="button" id="btn-toggle-sound" aria-label="Sonido" style="background:#1e293b;border:1px solid #475569;border-radius:12px;width:40px;height:40px;display:flex;align-items:center;justify-content:center;font-size:1.125rem;cursor:pointer;color:#fff;">🔊</button>',
                '</div>',
              '</div>',
              '<div style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px;">',
                '<button type="button" id="btn-hud-wallet" class="roblox-btn" style="background:#1e293b;border:2px solid rgba(52,211,153,0.85);border-radius:12px;padding:6px;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;">',
                  '<div style="display:flex;align-items:center;justify-content:center;gap:4px;width:100%;"><span style="font-size:0.875rem;flex-shrink:0;">💶</span><span id="hud-euros" class="hud-stat-val" style="font-weight:900;color:#6ee7b7;">15,00 €</span></div>',
                  '<div class="hud-stat-lbl" style="text-transform:uppercase;letter-spacing:-0.025em;color:rgba(209,250,229,0.9);font-weight:800;margin-top:2px;">Cartera <span style="color:#6ee7b7;">▸</span></div>',
                '</button>',
                '<button type="button" id="btn-hud-streak" class="roblox-btn" style="background:#1e293b;border:2px solid rgba(251,191,36,0.85);border-radius:12px;padding:6px;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;">',
                  '<div style="display:flex;align-items:center;justify-content:center;gap:4px;width:100%;"><span style="font-size:0.875rem;flex-shrink:0;">⚡</span><span id="hud-reward-hit" class="hud-stat-val" style="font-weight:900;color:#fcd34d;">+4,50 €</span></div>',
                  '<div class="hud-stat-lbl" style="text-transform:uppercase;letter-spacing:-0.025em;color:rgba(254,243,199,0.9);font-weight:800;margin-top:2px;">Racha <span id="hud-streak-mini" style="color:#fcd34d;">0🔥</span> ▸</div>',
                '</button>',
                '<button type="button" id="btn-hud-buildings" class="roblox-btn" style="background:#1e293b;border:2px solid rgba(56,189,248,0.85);border-radius:12px;padding:6px;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;">',
                  '<div style="display:flex;align-items:center;justify-content:center;gap:4px;width:100%;"><span style="font-size:0.875rem;flex-shrink:0;">🏗️</span><span id="hud-buildings-count" class="hud-stat-val" style="font-weight:900;color:#7dd3fc;">0/10</span></div>',
                  '<div class="hud-stat-lbl" style="text-transform:uppercase;letter-spacing:-0.025em;color:rgba(224,242,254,0.9);font-weight:800;margin-top:2px;">Construir <span style="color:#7dd3fc;">▸</span></div>',
                '</button>',
              '</div>',
            '</div>',
          '</header>',

          '<main style="max-width:56rem;margin:0 auto;padding:8px 2px 0;">',
            '<section id="view-city" class="tab-view active">',
              '<div style="background:rgba(255,255,255,0.95);border-radius:16px;border:2px solid rgba(15,23,42,0.15);box-shadow:0 4px 6px -1px rgba(0,0,0,0.1);padding:12px;display:flex;flex-direction:column;gap:10px;">',
                '<div style="display:flex;align-items:center;justify-content:space-between;gap:8px;font-size:0.75rem;font-weight:800;flex-wrap:wrap;">',
                  '<span style="color:#334155;">🧠 Pruebas únicas superadas: <strong id="unique-solved-count" style="color:#4338ca;font-size:0.875rem;">0</strong></span>',
                  '<span style="background:#fef3c7;color:#451a03;padding:2px 10px;border-radius:9999px;">🔥 Racha: <span id="hud-streak">0</span></span>',
                '</div>',
                '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:8px;">',
                  '<button type="button" id="btn-work-mixto" class="roblox-btn" style="background:#fbbf24;color:#020617;font-weight:900;padding:10px 14px;border-radius:16px;border:2px solid #d97706;box-shadow:0 4px 0 #b45309;display:flex;align-items:center;justify-content:space-between;gap:8px;">',
                    '<div style="display:flex;align-items:center;gap:8px;text-align:left;"><span style="font-size:1.5rem;">⛏️</span><div><div style="font-size:0.85rem;line-height:1.15;">Trabajo Mixto 4º Primaria</div><div style="font-size:11px;font-weight:700;color:#451a03;">Gana <span class="preview-reward-txt">+4,50 €</span> por acierto</div></div></div>',
                    '<span style="background:#0f172a;color:#fcd34d;font-size:11px;font-weight:900;padding:4px 8px;border-radius:12px;flex-shrink:0;">JUGAR ▶</span>',
                  '</button>',
                  '<button type="button" id="btn-work-caja" class="roblox-btn" style="background:#10b981;color:#020617;font-weight:900;padding:10px 14px;border-radius:16px;border:2px solid #047857;box-shadow:0 4px 0 #15803d;display:flex;align-items:center;justify-content:space-between;gap:8px;">',
                    '<div style="display:flex;align-items:center;gap:8px;text-align:left;"><span style="font-size:1.5rem;">🛒</span><div><div style="font-size:0.85rem;line-height:1.15;">Caja y Compras (€)</div><div style="font-size:11px;font-weight:700;color:#022c22;">Billetes, vueltas y cambio</div></div></div>',
                    '<span style="background:#0f172a;color:#6ee7b7;font-size:11px;font-weight:900;padding:4px 8px;border-radius:12px;flex-shrink:0;">CAJA ▶</span>',
                  '</button>',
                '</div>',
                '<div style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px;padding-top:4px;border-top:1px solid #e2e8f0;">',
                  '<button type="button" data-city-filter="both" class="city-filter-btn" style="background:#0f172a;color:#fff;font-weight:800;font-size:11px;padding:6px;border-radius:12px;border:none;cursor:pointer;">🗺️ Mapa + Parcelas</button>',
                  '<button type="button" data-city-filter="map" class="city-filter-btn" style="background:#f1f5f9;color:#334155;font-weight:800;font-size:11px;padding:6px;border-radius:12px;border:none;cursor:pointer;">🏙️ Solo Mapa 2.5D</button>',
                  '<button type="button" data-city-filter="plots" class="city-filter-btn" style="background:#f1f5f9;color:#334155;font-weight:800;font-size:11px;padding:6px;border-radius:12px;border:none;cursor:pointer;">🏗️ Solo Parcelas</button>',
                '</div>',
              '</div>',

              '<div id="city-map-wrapper" style="background:#bae6fd;border-radius:24px;border:4px solid #0f172a;box-shadow:0 7px 0 #0f172a;overflow:hidden;">',
                '<div style="background:#0f172a;color:#fff;padding:8px 14px;display:flex;align-items:center;justify-content:space-between;gap:8px;">',
                  '<span style="font-size:0.75rem;font-weight:900;letter-spacing:0.025em;">🗺️ MAPA DE CIUDAD DEL EURO · <span id="map-rank-title" style="color:#fcd34d;">Aldea Inicial</span></span>',
                  '<span style="font-size:10px;font-weight:700;color:#7dd3fc;">Toca cualquier edificio del mapa</span>',
                '</div>',
                '<div style="position:relative;width:100%;background:linear-gradient(180deg,#7dd3fc 0%,#bae6fd 50%,#6ee7b7 100%);">',
                  '<svg id="city-world-svg" viewBox="0 0 640 430" style="width:100%;height:auto;display:block;"></svg>',
                '</div>',
              '</div>',

              '<div id="city-plots-wrapper" class="roblox-studs" style="background-color:rgba(34,197,94,0.95);border-radius:24px;border:4px solid #166534;box-shadow:0 7px 0 #14532d;padding:12px;">',
                '<div style="display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:12px;flex-wrap:wrap;">',
                  '<span style="background:#0f172a;color:#fff;font-size:0.75rem;font-weight:800;padding:4px 12px;border-radius:9999px;">🏗️ Parcelas de Construcción (4º Primaria)</span>',
                  '<span style="background:#fff;color:#0f172a;font-size:11px;font-weight:800;padding:4px 10px;border-radius:9999px;">Compra para ganar más €</span>',
                '</div>',
                '<div id="plots-grid" style="display:grid;grid-template-columns:repeat(auto-fill,minmax(132px,1fr));gap:10px;"></div>',
              '</div>',
            '</section>',

            '<section id="view-shop" class="tab-view">',
              '<div style="background:#fff;border-radius:24px;border:4px solid #0f172a;box-shadow:0 6px 0 #0f172a;overflow:hidden;">',
                '<div style="background:#4f46e5;color:#fff;padding:14px 16px;border-bottom:4px solid #0f172a;display:flex;align-items:center;justify-content:space-between;">',
                  '<div style="display:flex;align-items:center;gap:10px;"><span style="font-size:1.5rem;">🏦</span><div><div style="font-size:10px;text-transform:uppercase;font-weight:900;letter-spacing:0.05em;color:#c7d2fe;">Inversión Urbana</div><h2 style="font-weight:900;font-size:1.125rem;line-height:1.25;margin:0;">Tienda de Mejoras de la Ciudad</h2></div></div>',
                  '<span style="background:#3730a3;font-size:0.75rem;font-weight:800;padding:4px 10px;border-radius:12px;border:1px solid #818cf8;">Paga con €</span>',
                '</div>',
                '<div id="shop-list" style="padding:14px;display:flex;flex-direction:column;gap:12px;"></div>',
              '</div>',
            '</section>',

            '<section id="view-rebirth" class="tab-view">',
              '<div style="background:#fff;border-radius:24px;border:4px solid #0f172a;box-shadow:0 6px 0 #0f172a;overflow:hidden;">',
                '<div style="background:#c026d3;color:#fff;padding:14px 16px;border-bottom:4px solid #0f172a;display:flex;align-items:center;gap:10px;"><span style="font-size:1.5rem;">👑</span><div><div style="font-size:10px;text-transform:uppercase;font-weight:900;letter-spacing:0.05em;color:#f5d0fe;">Progresión Infinita</div><h2 style="font-weight:900;font-size:1.125rem;line-height:1.25;margin:0;">Prestigio de Alcalde (Rebirth)</h2></div></div>',
                '<div style="padding:16px;display:flex;flex-direction:column;gap:16px;text-align:center;">',
                  '<div style="font-size:2.25rem;">🏙️🌟👑</div>',
                  '<p style="font-size:0.875rem;font-weight:700;color:#334155;line-height:1.6;margin:0;">Cuando la suma de niveles de tus edificios llegue a <strong style="color:#a21caf;">Ciudad Nivel <span id="rebirth-req-lvl">12</span></strong>, puedes ascender de rango: reinicias tus parcelas con <strong style="color:#059669;">20,00 €</strong> iniciales y ganas un <strong style="color:#d97706;">Multiplicador Permanente ×<span id="rebirth-next-mult">2</span></strong> en todos tus premios en euros.</p>',
                  '<div style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px;background:#f1f5f9;border-radius:16px;padding:12px;border:2px solid #e2e8f0;">',
                    '<div><div style="font-size:11px;font-weight:700;color:#64748b;">Nivel Ciudad</div><div id="rebirth-cur-lvl" style="font-size:1.25rem;font-weight:900;color:#0f172a;">0</div></div>',
                    '<div><div style="font-size:11px;font-weight:700;color:#64748b;">Necesario</div><div id="rebirth-target-lvl" style="font-size:1.25rem;font-weight:900;color:#c026d3;">12</div></div>',
                    '<div><div style="font-size:11px;font-weight:700;color:#64748b;">Nuevo Multi</div><div style="font-size:1.25rem;font-weight:900;color:#d97706;">×<span id="rebirth-preview-mult">2</span></div></div>',
                  '</div>',
                  '<button type="button" id="btn-do-rebirth" class="roblox-btn" style="width:100%;background:#d946ef;color:#fff;font-weight:900;padding:14px;border-radius:16px;border:2px solid #86198f;box-shadow:0 5px 0 #701a75;font-size:1rem;">🌟 ¡Ascender y Activar Prestigio!</button>',
                '</div>',
              '</div>',
            '</section>',

            '<section id="view-avatar" class="tab-view">',
              '<div style="background:#fff;border-radius:24px;border:4px solid #0f172a;box-shadow:0 6px 0 #0f172a;overflow:hidden;">',
                '<div style="background:#1e293b;color:#fff;padding:14px 16px;border-bottom:4px solid #0f172a;display:flex;align-items:center;gap:10px;"><span style="font-size:1.5rem;">🧱</span><div><div style="font-size:10px;text-transform:uppercase;font-weight:900;letter-spacing:0.05em;color:#cbd5e1;">Personalización</div><h2 style="font-weight:900;font-size:1.125rem;line-height:1.25;margin:0;">Mi Avatar Roblox & Estadísticas</h2></div></div>',
                '<div style="padding:16px;display:flex;flex-direction:column;gap:14px;">',
                  '<div style="display:flex;flex-direction:column;align-items:center;gap:8px;background:#e0f2fe;border-radius:16px;padding:14px;border:2px solid #7dd3fc;"><svg id="editor-avatar-svg" viewBox="0 0 80 88" style="width:96px;height:96px;"></svg><input type="text" id="input-player-name" maxlength="16" placeholder="Tu nombre de Alcalde..." style="text-align:center;font-weight:900;font-size:1rem;padding:6px 12px;border-radius:12px;border:2px solid #94a3b8;background:#fff;width:224px;" /></div>',
                  '<div><div style="font-size:0.75rem;font-weight:900;text-transform:uppercase;color:#64748b;margin-bottom:4px;">Color de Piel</div><div id="picker-skin" style="display:grid;grid-template-columns:repeat(5,1fr);gap:6px;"></div></div>',
                  '<div><div style="font-size:0.75rem;font-weight:900;text-transform:uppercase;color:#64748b;margin-bottom:4px;">Accesorio / Gorra</div><div id="picker-hat" style="display:grid;grid-template-columns:repeat(5,1fr);gap:6px;"></div></div>',
                  '<div><div style="font-size:0.75rem;font-weight:900;text-transform:uppercase;color:#64748b;margin-bottom:4px;">Expresión</div><div id="picker-face" style="display:grid;grid-template-columns:repeat(4,1fr);gap:6px;"></div></div>',
                  '<div><div style="font-size:0.75rem;font-weight:900;text-transform:uppercase;color:#64748b;margin-bottom:4px;">Camiseta</div><div id="picker-shirt" style="display:grid;grid-template-columns:repeat(6,1fr);gap:6px;"></div></div>',
                  '<button type="button" id="btn-save-avatar" class="roblox-btn" style="width:100%;background:#10b981;color:#020617;font-weight:900;padding:12px;border-radius:16px;border:2px solid #047857;box-shadow:0 4px 0 #15803d;">✅ Guardar Avatar</button>',
                  '<div style="background:#f1f5f9;border-radius:16px;padding:12px;border:2px solid #e2e8f0;display:grid;grid-template-columns:repeat(3,1fr);gap:8px;text-align:center;"><div><div style="font-size:10px;font-weight:800;color:#64748b;text-transform:uppercase;">Pruebas Únicas</div><div id="stat-solved" style="font-size:1.125rem;font-weight:900;color:#4338ca;">0</div></div><div><div style="font-size:10px;font-weight:800;color:#64748b;text-transform:uppercase;">Mejor Racha</div><div id="stat-best-streak" style="font-size:1.125rem;font-weight:900;color:#d97706;">0</div></div><div><div style="font-size:10px;font-weight:800;color:#64748b;text-transform:uppercase;">Total Ganado</div><div id="stat-total-earned" style="font-size:1rem;font-weight:900;color:#059669;">0,00 €</div></div></div>',
                  '<div style="padding-top:8px;border-top:1px solid #e2e8f0;"><button type="button" id="btn-reset-game" style="width:100%;padding:10px;border-radius:12px;border:2px solid #fda4af;background:#fff1f2;color:#be123c;font-weight:800;font-size:0.75rem;cursor:pointer;">🗑️ Reiniciar ciudad desde cero</button><div id="reset-confirm-panel" style="display:none;margin-top:8px;padding:10px;border-radius:12px;background:#ffe4e6;border:1px solid #fda4af;text-align:center;"><div style="font-size:0.75rem;font-weight:900;color:#881337;margin-bottom:8px;">¿Seguro que quieres borrar la ciudad y empezar de nuevo?</div><div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;"><button type="button" id="btn-cancel-reset" style="padding:6px;border-radius:8px;background:#fff;font-weight:700;font-size:0.75rem;border:1px solid #cbd5e1;cursor:pointer;">Cancelar</button><button type="button" id="btn-confirm-reset" style="padding:6px;border-radius:8px;background:#e11d48;color:#fff;font-weight:900;font-size:0.75rem;border:none;cursor:pointer;">Sí, reiniciar</button></div></div></div>',
                '</div>',
              '</div>',
            '</section>',
          '</main>',

          '<nav id="bottom-nav" style="margin-top:14px;padding:8px;background:rgba(15,23,42,0.95);border-radius:16px;border:2px solid #334155;">',
            '<div style="max-width:56rem;margin:0 auto;display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:6px;">',
              '<button type="button" data-nav="city" class="nav-tab-btn roblox-btn" style="background:#10b981;color:#020617;font-weight:900;padding:8px 4px;border-radius:12px;border:2px solid #047857;box-shadow:0 3px 0 #15803d;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;font-size:11px;"><span style="font-size:1rem;">🏙️</span><span>Ciudad</span></button>',
              '<button type="button" data-nav="shop" class="nav-tab-btn roblox-btn" style="background:#1e293b;color:#e2e8f0;font-weight:900;padding:8px 4px;border-radius:12px;border:2px solid #475569;box-shadow:0 3px 0 #334155;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;font-size:11px;"><span style="font-size:1rem;">🏦</span><span>Mejoras</span></button>',
              '<button type="button" data-nav="rebirth" class="nav-tab-btn roblox-btn" style="background:#1e293b;color:#e2e8f0;font-weight:900;padding:8px 4px;border-radius:12px;border:2px solid #475569;box-shadow:0 3px 0 #334155;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;font-size:11px;"><span style="font-size:1rem;">👑</span><span>Prestigio</span></button>',
              '<button type="button" data-nav="avatar" class="nav-tab-btn roblox-btn" style="background:#1e293b;color:#e2e8f0;font-weight:900;padding:8px 4px;border-radius:12px;border:2px solid #475569;box-shadow:0 3px 0 #334155;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;font-size:11px;"><span style="font-size:1rem;">🧱</span><span>Avatar</span></button>',
            '</div>',
          '</nav>',

          '<div id="modal-quiz" style="display:none;position:fixed;inset:0;z-index:9999;background:rgba(2,6,23,0.8);backdrop-filter:blur(4px);align-items:center;justify-content:center;padding:10px;overflow-y:auto;">',
            '<div style="background:#fff;width:100%;max-width:32rem;border-radius:24px;border:4px solid #0f172a;box-shadow:0 8px 0 #0f172a;overflow:hidden;margin:auto;">',
              '<div style="background:#0284c7;color:#fff;padding:10px 14px;display:flex;align-items:center;justify-content:space-between;border-bottom:4px solid #0f172a;">',
                '<div style="display:flex;align-items:center;gap:8px;min-width:0;"><span id="quiz-subj-icon" style="font-size:1.25rem;background:rgba(255,255,255,0.2);padding:6px;border-radius:12px;flex-shrink:0;">🧮</span><div style="min-width:0;"><div id="quiz-mode-label" style="font-size:10px;text-transform:uppercase;font-weight:900;letter-spacing:0.05em;color:#e0f2fe;">Contrato Ciudad del Euro · 4º</div><div id="quiz-subj-title" style="font-weight:900;font-size:0.95rem;line-height:1.2;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">Mates</div></div></div>',
                '<div style="display:flex;align-items:center;gap:6px;flex-shrink:0;"><span id="quiz-streak-pill" style="background:#fbbf24;color:#020617;font-weight:900;font-size:11px;padding:4px 8px;border-radius:9999px;border:2px solid #0f172a;">🔥 ×1</span><button type="button" id="btn-close-quiz" style="background:rgba(15,23,42,0.55);color:#fff;width:32px;height:32px;border-radius:12px;font-weight:900;border:none;cursor:pointer;">✕</button></div>',
              '</div>',
              '<div style="padding:14px;display:flex;flex-direction:column;gap:12px;">',
                '<div style="display:flex;align-items:center;justify-content:space-between;gap:8px;font-size:11px;font-weight:700;color:#475569;"><span id="quiz-topic-badge" style="background:#e0e7ff;color:#3730a3;padding:2px 8px;border-radius:8px;font-weight:800;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">Tema 4º</span><span style="flex-shrink:0;">Recompensa: <strong style="color:#047857;" id="quiz-reward-preview">+4,50 €</strong></span></div>',
                '<div id="quiz-story-box" style="display:none;background:#eef2ff;border-left:4px solid #4f46e5;border-radius:12px;padding:10px;font-size:0.8rem;font-weight:600;color:#1e1b4b;line-height:1.4;"></div>',
                '<div style="background:#f1f5f9;border:2px solid #cbd5e1;border-radius:16px;padding:12px;text-align:center;"><p id="quiz-question-text" style="font-size:0.95rem;font-weight:900;color:#0f172a;line-height:1.35;margin:0;">Cargando reto...</p></div>',
                '<div id="quiz-euro-visual" style="display:none;background:#ecfdf5;border:2px solid #6ee7b7;border-radius:16px;padding:10px;flex-direction:column;gap:8px;"><div style="font-size:11px;font-weight:900;color:#064e3b;text-transform:uppercase;text-align:center;" id="quiz-euro-visual-title">Dinero en la caja</div><div id="quiz-euro-items" style="display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:6px;"></div></div>',
                '<div id="quiz-options-grid" style="display:grid;grid-template-columns:1fr;gap:8px;"></div>',
                '<div id="quiz-keypad-area" style="display:none;flex-direction:column;align-items:center;gap:8px;">',
                  '<div style="display:flex;align-items:center;justify-content:center;gap:8px;background:#0f172a;color:#6ee7b7;padding:8px 16px;border-radius:16px;border:2px solid #334155;width:100%;max-width:20rem;"><span id="quiz-keypad-display" style="font-size:1.5rem;font-weight:900;letter-spacing:0.04em;">0</span><span id="quiz-keypad-unit" style="font-size:1.125rem;font-weight:900;color:#fcd34d;">€</span></div>',
                  '<div id="quiz-keypad-buttons" style="display:grid;grid-template-columns:repeat(3,1fr);gap:6px;width:100%;max-width:20rem;">',
                    '<button type="button" data-k="1" class="roblox-btn" style="height:44px;border-radius:12px;background:#f1f5f9;border:2px solid #cbd5e1;font-weight:900;font-size:1.125rem;">1</button>',
                    '<button type="button" data-k="2" class="roblox-btn" style="height:44px;border-radius:12px;background:#f1f5f9;border:2px solid #cbd5e1;font-weight:900;font-size:1.125rem;">2</button>',
                    '<button type="button" data-k="3" class="roblox-btn" style="height:44px;border-radius:12px;background:#f1f5f9;border:2px solid #cbd5e1;font-weight:900;font-size:1.125rem;">3</button>',
                    '<button type="button" data-k="4" class="roblox-btn" style="height:44px;border-radius:12px;background:#f1f5f9;border:2px solid #cbd5e1;font-weight:900;font-size:1.125rem;">4</button>',
                    '<button type="button" data-k="5" class="roblox-btn" style="height:44px;border-radius:12px;background:#f1f5f9;border:2px solid #cbd5e1;font-weight:900;font-size:1.125rem;">5</button>',
                    '<button type="button" data-k="6" class="roblox-btn" style="height:44px;border-radius:12px;background:#f1f5f9;border:2px solid #cbd5e1;font-weight:900;font-size:1.125rem;">6</button>',
                    '<button type="button" data-k="7" class="roblox-btn" style="height:44px;border-radius:12px;background:#f1f5f9;border:2px solid #cbd5e1;font-weight:900;font-size:1.125rem;">7</button>',
                    '<button type="button" data-k="8" class="roblox-btn" style="height:44px;border-radius:12px;background:#f1f5f9;border:2px solid #cbd5e1;font-weight:900;font-size:1.125rem;">8</button>',
                    '<button type="button" data-k="9" class="roblox-btn" style="height:44px;border-radius:12px;background:#f1f5f9;border:2px solid #cbd5e1;font-weight:900;font-size:1.125rem;">9</button>',
                    '<button type="button" data-k="," class="roblox-btn" style="height:44px;border-radius:12px;background:#fef3c7;border:2px solid #fbbf24;font-weight:900;font-size:1.25rem;">,</button>',
                    '<button type="button" data-k="0" class="roblox-btn" style="height:44px;border-radius:12px;background:#f1f5f9;border:2px solid #cbd5e1;font-weight:900;font-size:1.125rem;">0</button>',
                    '<button type="button" data-k="DEL" class="roblox-btn" style="height:44px;border-radius:12px;background:#ffe4e6;border:2px solid #fda4af;color:#9f1239;font-weight:900;font-size:0.75rem;">⌫ BORRAR</button>',
                  '</div>',
                  '<button type="button" id="btn-keypad-submit" class="roblox-btn" style="width:100%;max-width:20rem;background:#0ea5e9;color:#fff;font-weight:900;padding:10px;border-radius:12px;border:2px solid #0369a1;box-shadow:0 3px 0 #0369a1;font-size:0.875rem;">✔ Comprobar Resultado</button>',
                '</div>',
                '<div id="quiz-cash-builder" style="display:none;flex-direction:column;gap:8px;">',
                  '<div style="background:#0f172a;color:#fff;border-radius:16px;padding:10px;display:flex;align-items:center;justify-content:space-between;"><span style="font-size:0.75rem;font-weight:700;color:#cbd5e1;">Has puesto en el mostrador:</span><span id="cash-builder-total" style="font-size:1.125rem;font-weight:900;color:#6ee7b7;">0,00 €</span></div>',
                  '<div id="cash-denoms-grid" style="display:grid;grid-template-columns:repeat(4,1fr);gap:6px;">',
                    '<button type="button" data-cents="2000" class="roblox-btn euro-bill" style="background:#bae6fd;border-color:#0ea5e9;color:#082f49;padding:8px;font-size:0.75rem;">20 €</button>',
                    '<button type="button" data-cents="1000" class="roblox-btn euro-bill" style="background:#fecdd3;border-color:#f43f5e;color:#4c0519;padding:8px;font-size:0.75rem;">10 €</button>',
                    '<button type="button" data-cents="500" class="roblox-btn euro-bill" style="background:#e2e8f0;border-color:#64748b;color:#0f172a;padding:8px;font-size:0.75rem;">5 €</button>',
                    '<button type="button" data-cents="200" class="roblox-btn euro-coin" style="background:#fde68a;border-color:#f59e0b;color:#451a03;padding:8px;font-size:0.75rem;">2 €</button>',
                    '<button type="button" data-cents="100" class="roblox-btn euro-coin" style="background:#fef08a;border-color:#eab308;color:#422006;padding:8px;font-size:0.75rem;">1 €</button>',
                    '<button type="button" data-cents="50" class="roblox-btn euro-coin" style="background:#fcd34d;border-color:#d97706;color:#451a03;padding:8px;font-size:0.75rem;">50 c.</button>',
                    '<button type="button" data-cents="20" class="roblox-btn euro-coin" style="background:#fcd34d;border-color:#d97706;color:#451a03;padding:8px;font-size:0.75rem;">20 c.</button>',
                    '<button type="button" data-cents="10" class="roblox-btn euro-coin" style="background:#fcd34d;border-color:#d97706;color:#451a03;padding:8px;font-size:0.75rem;">10 c.</button>',
                  '</div>',
                  '<div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;">',
                    '<button type="button" id="btn-cash-clear" class="roblox-btn" style="background:#ffe4e6;border:2px solid #fda4af;color:#9f1239;font-weight:900;padding:8px;border-radius:12px;font-size:0.75rem;">🗑️ Vaciar</button>',
                    '<button type="button" id="btn-cash-submit" class="roblox-btn" style="background:#10b981;border:2px solid #047857;color:#020617;font-weight:900;padding:8px;border-radius:12px;font-size:0.75rem;">💶 Entregar Dinero</button>',
                  '</div>',
                '</div>',
                '<div id="quiz-feedback" style="display:none;border-radius:16px;padding:12px;border:2px solid transparent;font-size:0.8rem;font-weight:700;"><div id="quiz-fb-title" style="font-weight:900;font-size:0.875rem;margin-bottom:2px;"></div><div id="quiz-fb-expl" style="line-height:1.35;"></div></div>',
                '<button type="button" id="btn-quiz-next" class="roblox-btn" style="width:100%;background:#10b981;color:#020617;font-weight:900;font-size:0.875rem;padding:12px 16px;border-radius:12px;border:2px solid #047857;box-shadow:0 4px 0 #15803d;">⚡ Siguiente Prueba (Nuevo Reto)</button>',
              '</div>',
            '</div>',
          '</div>',

          '<div id="modal-wallet" style="display:none;position:fixed;inset:0;z-index:9999;background:rgba(2,6,23,0.8);backdrop-filter:blur(4px);align-items:center;justify-content:center;padding:10px;overflow-y:auto;">',
            '<div style="background:#fff;width:100%;max-width:28rem;border-radius:24px;border:4px solid #0f172a;box-shadow:0 8px 0 #0f172a;overflow:hidden;margin:auto;">',
              '<div style="background:#059669;color:#fff;padding:12px 16px;display:flex;align-items:center;justify-content:space-between;border-bottom:4px solid #0f172a;"><div style="display:flex;align-items:center;gap:8px;"><span style="font-size:1.5rem;">💶</span><div><div style="font-size:10px;text-transform:uppercase;font-weight:900;letter-spacing:0.05em;color:#d1fae5;">Contabilidad Municipal</div><h3 style="font-weight:900;font-size:1rem;line-height:1.25;margin:0;">Tu Cartera en Euros (€)</h3></div></div><button type="button" data-close-hud-modal="modal-wallet" style="background:rgba(15,23,42,0.5);color:#fff;width:32px;height:32px;border-radius:12px;font-weight:900;border:none;cursor:pointer;">✕</button></div>',
              '<div style="padding:16px;display:flex;flex-direction:column;gap:12px;">',
                '<div style="background:#ecfdf5;border:2px solid #34d399;border-radius:16px;padding:12px;text-align:center;"><div style="font-size:11px;font-weight:800;text-transform:uppercase;color:#065f46;">Saldo Disponible en Caja</div><div id="wallet-modal-balance" style="font-size:1.875rem;font-weight:900;color:#047857;margin-top:2px;">15,00 €</div></div>',
                '<div style="background:#f8fafc;border:2px solid #e2e8f0;border-radius:16px;padding:10px;"><div style="font-size:11px;font-weight:900;color:#475569;text-transform:uppercase;margin-bottom:6px;text-align:center;">Así se forma tu dinero en billetes y monedas:</div><div id="wallet-modal-breakdown" style="display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:6px;"></div></div>',
                '<div style="display:grid;grid-template-columns:repeat(3,1fr);gap:6px;text-align:center;"><div style="background:#f1f5f9;border-radius:12px;padding:8px;border:1px solid #e2e8f0;"><div style="font-size:10px;font-weight:800;color:#64748b;text-transform:uppercase;">Ganado</div><div id="wallet-stat-earned" style="font-size:0.875rem;font-weight:900;color:#047857;margin-top:2px;">15,00 €</div></div><div style="background:#f1f5f9;border-radius:12px;padding:8px;border:1px solid #e2e8f0;"><div style="font-size:10px;font-weight:800;color:#64748b;text-transform:uppercase;">Invertido</div><div id="wallet-stat-spent" style="font-size:0.875rem;font-weight:900;color:#be123c;margin-top:2px;">0,00 €</div></div><div style="background:#f1f5f9;border-radius:12px;padding:8px;border:1px solid #e2e8f0;"><div style="font-size:10px;font-weight:800;color:#64748b;text-transform:uppercase;">Aciertos</div><div id="wallet-stat-solved" style="font-size:0.875rem;font-weight:900;color:#4338ca;margin-top:2px;">0</div></div></div>',
                '<div style="background:#f8fafc;border:2px solid #e2e8f0;border-radius:16px;padding:10px;"><div style="font-size:11px;font-weight:900;color:#334155;text-transform:uppercase;margin-bottom:6px;">📋 Últimos movimientos de caja</div><div id="wallet-history-list" style="display:flex;flex-direction:column;gap:4px;max-height:144px;overflow-y:auto;font-size:0.75rem;"></div></div>',
                '<button type="button" id="btn-wallet-go-shop" class="roblox-btn" style="width:100%;background:#10b981;color:#020617;font-weight:900;padding:12px;border-radius:16px;border:2px solid #047857;box-shadow:0 4px 0 #15803d;font-size:0.875rem;">🛒 Practicar Compras y Cambio (€)</button>',
              '</div>',
            '</div>',
          '</div>',

          '<div id="modal-streak" style="display:none;position:fixed;inset:0;z-index:9999;background:rgba(2,6,23,0.8);backdrop-filter:blur(4px);align-items:center;justify-content:center;padding:10px;overflow-y:auto;">',
            '<div style="background:#fff;width:100%;max-width:28rem;border-radius:24px;border:4px solid #0f172a;box-shadow:0 8px 0 #0f172a;overflow:hidden;margin:auto;">',
              '<div style="background:#f59e0b;color:#020617;padding:12px 16px;display:flex;align-items:center;justify-content:space-between;border-bottom:4px solid #0f172a;"><div style="display:flex;align-items:center;gap:8px;"><span style="font-size:1.5rem;">⚡</span><div><div style="font-size:10px;text-transform:uppercase;font-weight:900;letter-spacing:0.05em;color:#451a03;">Fórmula de Ingresos</div><h3 style="font-weight:900;font-size:1rem;line-height:1.25;margin:0;">Ganancia por Acierto & Racha</h3></div></div><button type="button" data-close-hud-modal="modal-streak" style="background:rgba(15,23,42,0.2);color:#020617;width:32px;height:32px;border-radius:12px;font-weight:900;border:none;cursor:pointer;">✕</button></div>',
              '<div style="padding:16px;display:flex;flex-direction:column;gap:12px;">',
                '<div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;text-align:center;"><div style="background:#fffbeb;border:2px solid #fbbf24;border-radius:16px;padding:10px;"><div style="font-size:10px;font-weight:900;text-transform:uppercase;color:#92400e;">Racha Actual</div><div id="streak-modal-current" style="font-size:1.5rem;font-weight:900;color:#d97706;margin-top:2px;">0 🔥</div></div><div style="background:#eef2ff;border:2px solid #a5b4fc;border-radius:16px;padding:10px;"><div style="font-size:10px;font-weight:900;text-transform:uppercase;color:#3730a3;">Mejor Racha</div><div id="streak-modal-best" style="font-size:1.5rem;font-weight:900;color:#4338ca;margin-top:2px;">0 🏆</div></div></div>',
                '<div style="background:#f8fafc;border:2px solid #e2e8f0;border-radius:16px;padding:12px;display:flex;flex-direction:column;gap:6px;font-size:0.75rem;font-weight:700;">',
                  '<div style="font-size:11px;font-weight:900;text-transform:uppercase;color:#64748b;margin-bottom:2px;">Cálculo exacto de tu premio actual:</div>',
                  '<div style="display:flex;justify-content:space-between;"><span style="color:#475569;">• Sueldo base inicial + Central Solar:</span><span id="calc-base-val" style="font-weight:900;color:#0f172a;">4,50 €</span></div>',
                  '<div style="display:flex;justify-content:space-between;"><span style="color:#475569;">• Bonus por tus edificios construidos:</span><span id="calc-buildings-val" style="font-weight:900;color:#047857;">+0,00 €</span></div>',
                  '<div style="display:flex;justify-content:space-between;"><span style="color:#475569;">• Multiplicador Caja Turbo + Robot:</span><span id="calc-upgrades-mult" style="font-weight:900;color:#4338ca;">×1,00</span></div>',
                  '<div style="display:flex;justify-content:space-between;"><span style="color:#475569;">• Bonus por Racha actual (<span id="calc-streak-n">0</span> seguidos):</span><span id="calc-streak-mult" style="font-weight:900;color:#d97706;">×1,00</span></div>',
                  '<div style="display:flex;justify-content:space-between;"><span style="color:#475569;">• Multiplicador de Prestigio:</span><span id="calc-prestige-mult" style="font-weight:900;color:#a21caf;">×1</span></div>',
                  '<div style="border-top:2px dashed #cbd5e1;padding-top:6px;margin-top:4px;display:flex;justify-content:space-between;align-items:center;font-size:0.875rem;"><span style="font-weight:900;color:#0f172a;">TOTAL POR CADA ACIERTO:</span><span id="calc-total-val" style="font-weight:900;color:#047857;font-size:1rem;">+4,50 €</span></div>',
                '</div>',
                '<div style="background:#f0f9ff;border:2px solid #7dd3fc;border-radius:16px;padding:10px;font-size:0.75rem;font-weight:700;color:#082f49;line-height:1.35;">🎁 <strong>Premios Extra de Racha:</strong> Cada <strong>3 aciertos seguidos</strong> recibes un extra automático en euros, y cada <strong>5 aciertos seguidos</strong> abres un <strong>Cofre Bonus Municipal</strong> con premio doble.</div>',
                '<button type="button" id="btn-streak-go-play" class="roblox-btn" style="width:100%;background:#fbbf24;color:#020617;font-weight:900;padding:12px;border-radius:16px;border:2px solid #d97706;box-shadow:0 4px 0 #b45309;font-size:0.875rem;">⚡ Hacer Reto Mixto y Subir Racha</button>',
              '</div>',
            '</div>',
          '</div>',

          '<div id="modal-buildings" style="display:none;position:fixed;inset:0;z-index:9999;background:rgba(2,6,23,0.8);backdrop-filter:blur(4px);align-items:center;justify-content:center;padding:10px;overflow-y:auto;">',
            '<div style="background:#fff;width:100%;max-width:28rem;border-radius:24px;border:4px solid #0f172a;box-shadow:0 8px 0 #0f172a;overflow:hidden;margin:auto;">',
              '<div style="background:#0284c7;color:#fff;padding:12px 16px;display:flex;align-items:center;justify-content:space-between;border-bottom:4px solid #0f172a;"><div style="display:flex;align-items:center;gap:8px;"><span style="font-size:1.5rem;">🏗️</span><div><div style="font-size:10px;text-transform:uppercase;font-weight:900;letter-spacing:0.05em;color:#e0f2fe;">Plan Urbanístico 4º Primaria</div><h3 style="font-weight:900;font-size:1rem;line-height:1.25;margin:0;">Edificios & Próxima Obra</h3></div></div><button type="button" data-close-hud-modal="modal-buildings" style="background:rgba(15,23,42,0.5);color:#fff;width:32px;height:32px;border-radius:12px;font-weight:900;border:none;cursor:pointer;">✕</button></div>',
              '<div style="padding:16px;display:flex;flex-direction:column;gap:12px;">',
                '<div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;text-align:center;"><div style="background:#f0f9ff;border:2px solid #7dd3fc;border-radius:16px;padding:8px;"><div style="font-size:10px;font-weight:900;text-transform:uppercase;color:#075985;">Solares Construidos</div><div id="bldg-modal-built" style="font-size:1.25rem;font-weight:900;color:#082f49;">0 / 10</div></div><div style="background:#ecfdf5;border:2px solid #6ee7b7;border-radius:16px;padding:8px;"><div style="font-size:10px;font-weight:900;text-transform:uppercase;color:#047857;">Nivel Total Ciudad</div><div id="bldg-modal-level" style="font-size:1.25rem;font-weight:900;color:#064e3b;">0</div></div></div>',
                '<div id="next-build-card" style="background:#fffbeb;border:2px solid #fbbf24;border-radius:16px;padding:12px;display:flex;flex-direction:column;gap:8px;"><div style="display:flex;align-items:center;justify-content:space-between;"><span style="font-size:10px;font-weight:900;text-transform:uppercase;background:#fcd34d;color:#451a03;padding:2px 8px;border-radius:9999px;">🎯 ¿Qué toca construir ahora?</span><span id="next-build-icon" style="font-size:1.25rem;">🧮</span></div><div><div id="next-build-title" style="font-weight:900;color:#0f172a;font-size:0.9rem;">Banco de Mates (Mates)</div><div id="next-build-status" style="font-size:0.75rem;font-weight:700;color:#334155;margin-top:2px;">Coste: 20,00 € · Tienes: 15,00 €</div></div><button type="button" id="btn-next-build-action" class="roblox-btn" style="width:100%;background:#10b981;color:#020617;font-weight:900;padding:10px;border-radius:12px;border:2px solid #047857;box-shadow:0 3px 0 #15803d;font-size:0.8rem;">🏗️ Construir ahora</button></div>',
                '<div style="background:#f8fafc;border:2px solid #e2e8f0;border-radius:16px;padding:10px;"><div style="font-size:11px;font-weight:900;text-transform:uppercase;color:#475569;margin-bottom:6px;">Estado de los 10 edificios de la ciudad:</div><div id="bldg-modal-list" style="display:flex;flex-direction:column;gap:6px;max-height:176px;overflow-y:auto;"></div></div>',
              '</div>',
            '</div>',
          '</div>',

          '<div id="toast-banner" style="position:fixed;top:18px;left:50%;transform:translateX(-50%);z-index:10000;background:rgba(15,23,42,0.95);color:#fff;font-weight:800;font-size:0.75rem;padding:8px 16px;border-radius:9999px;border:2px solid #34d399;box-shadow:0 10px 15px -3px rgba(0,0,0,0.2);opacity:0;pointer-events:none;transition:opacity 0.2s ease;max-width:92vw;text-align:center;">Mensaje</div>',
        '</div>'
      ].join('');

      function $(id) {
        return container.querySelector('#' + id);
      }
      function $all(sel) {
        return Array.from(container.querySelectorAll(sel));
      }

      function renderCityMapSVG() {
        const svg = $('city-world-svg');
        const totalLvl = getCityTotalLevel();
        const builtCount = getBuiltCount();
        $('map-rank-title').textContent = getCityRankName(totalLvl);

        const sel = BUILDINGS.find(function (b) { return b.id === state.selectedPlotId; }) || BUILDINGS[0];

        const trees = builtCount >= 1 ? [
          '<g>',
            '<rect x="44" y="168" width="6" height="12" fill="#78350f"/>',
            '<rect x="35" y="150" width="24" height="20" rx="5" fill="#15803d" stroke="#0f172a" stroke-width="1.5"/>',
            '<rect x="588" y="172" width="6" height="12" fill="#78350f"/>',
            '<rect x="579" y="154" width="24" height="20" rx="5" fill="#16a34a" stroke="#0f172a" stroke-width="1.5"/>',
          '</g>'
        ].join('') : '';

        const fountain = totalLvl >= 4 ? [
          '<g>',
            '<ellipse cx="320" cy="242" rx="34" ry="18" fill="#38bdf8" stroke="#0f172a" stroke-width="2.5"/>',
            '<ellipse cx="320" cy="240" rx="22" ry="11" fill="#bae6fd"/>',
            '<path d="M320 240 Q312 222 306 232 M320 240 Q328 222 334 232" stroke="#ffffff" stroke-width="2.5" fill="none"/>',
          '</g>'
        ].join('') : [
          '<circle cx="320" cy="242" r="24" fill="#94a3b8" stroke="#0f172a" stroke-width="2.5"/>',
          '<circle cx="320" cy="242" r="10" fill="#facc15"/>'
        ].join('');

        const car = builtCount >= 2 ? [
          '<g class="anim-car">',
            '<rect x="0" y="173" width="34" height="12" rx="3" fill="#ef4444" stroke="#0f172a" stroke-width="1.8"/>',
            '<rect x="6" y="166" width="20" height="8" rx="2" fill="#fecaca" stroke="#0f172a" stroke-width="1.5"/>',
            '<circle cx="8" cy="186" r="4" fill="#0f172a"/>',
            '<circle cx="26" cy="186" r="4" fill="#0f172a"/>',
          '</g>'
        ].join('') : '';

        const balloon = totalLvl >= 8 ? [
          '<g class="anim-balloon">',
            '<ellipse cx="485" cy="48" rx="18" ry="22" fill="#f43f5e" stroke="#0f172a" stroke-width="2"/>',
            '<path d="M477 68 L480 78 L490 78 L493 68" stroke="#0f172a" stroke-width="1.5" fill="#d97706"/>',
            '<text x="485" y="52" text-anchor="middle" fill="#fff" font-size="11" font-weight="900">€</text>',
          '</g>'
        ].join('') : '';

        const buildingsMarkup = BUILDINGS.map(function (b) {
          return renderBuildingOnMapSVG(b, state.levels[b.id] || 0, b.id === state.selectedPlotId);
        }).join('');

        const avX = Math.min(595, Math.max(45, sel.mapX + 34));
        const avY = sel.mapY + 4;
        const avatarOnMap = [
          '<g class="anim-avatar" transform="translate(' + (avX - 14) + ', ' + (avY - 26) + ')">',
            '<rect x="7" y="16" width="14" height="12" rx="2" fill="' + state.avatar.shirt + '" stroke="#0f172a" stroke-width="1.6"/>',
            '<rect x="6" y="2" width="16" height="14" rx="3" fill="' + state.avatar.skin + '" stroke="#0f172a" stroke-width="1.6"/>',
            '<circle cx="11" cy="8" r="1.4" fill="#0f172a"/><circle cx="17" cy="8" r="1.4" fill="#0f172a"/>',
            '<path d="M11 12 Q14 14.5 17 12" stroke="#0f172a" stroke-width="1.4" fill="none"/>',
            '<rect x="8" y="28" width="5" height="7" fill="#1e293b"/><rect x="15" y="28" width="5" height="7" fill="#1e293b"/>',
          '</g>'
        ].join('');

        svg.innerHTML = [
          '<rect x="0" y="0" width="640" height="62" fill="#7dd3fc"/>',
          '<g fill="#ffffff" opacity="0.9"><rect x="55" y="16" width="54" height="14" rx="5"/><rect x="68" y="10" width="28" height="10" rx="4"/><rect x="290" y="14" width="64" height="15" rx="5"/><rect x="306" y="8" width="32" height="10" rx="4"/></g>',
          balloon,
          '<rect x="14" y="54" width="612" height="362" rx="22" fill="#4ade80" stroke="#15803d" stroke-width="4"/>',
          '<rect x="24" y="166" width="592" height="26" rx="6" fill="#334155"/>',
          '<rect x="24" y="294" width="592" height="26" rx="6" fill="#334155"/>',
          '<rect x="307" y="64" width="26" height="342" rx="6" fill="#334155"/>',
          '<line x1="36" y1="179" x2="604" y2="179" stroke="#f8fafc" stroke-width="2" stroke-dasharray="10 10"/>',
          '<line x1="36" y1="307" x2="604" y2="307" stroke="#f8fafc" stroke-width="2" stroke-dasharray="10 10"/>',
          '<line x1="320" y1="74" x2="320" y2="396" stroke="#f8fafc" stroke-width="2" stroke-dasharray="10 10"/>',
          fountain,
          trees,
          car,
          buildingsMarkup,
          avatarOnMap
        ].join('');
      }

      function renderHUD() {
        $('hud-player-name').textContent = state.playerName;
        $('hud-prestige-mult').textContent = state.prestige;
        $('hud-city-level').textContent = getCityTotalLevel();
        $('hud-euros').textContent = formatEuros(state.eurosCents);
        const rewardFormatted = '+' + formatEuros(getRewardPerHitCents());
        $('hud-reward-hit').textContent = rewardFormatted;
        $('hud-streak-mini').textContent = state.streak + '🔥';
        $all('.preview-reward-txt').forEach(function (el) { el.textContent = rewardFormatted; });
        $('hud-buildings-count').textContent = getBuiltCount() + '/10';
        $('unique-solved-count').textContent = state.uniqueSolved;
        $('hud-streak').textContent = state.streak;
        $('btn-toggle-sound').textContent = state.soundOn ? '🔊' : '🔇';
        renderRobloxAvatarSVG($('hud-avatar-svg'), false);
      }

      function openWalletModal() {
        $('wallet-modal-balance').textContent = formatEuros(state.eurosCents);
        $('wallet-stat-earned').textContent = formatEuros(state.totalEarnedCents);
        $('wallet-stat-spent').textContent = formatEuros(state.totalSpentCents || 0);
        $('wallet-stat-solved').textContent = state.uniqueSolved;

        const tokens = decomposeCentsIntoEuroTokens(state.eurosCents);
        const box = $('wallet-modal-breakdown');
        if (tokens.length === 0) {
          box.innerHTML = '<span style="font-size:0.75rem;font-weight:700;color:#64748b;">Cartera vacía (0,00 €). ¡Haz una prueba para cobrar!</span>';
        } else {
          box.innerHTML = renderEuroTokensHTML(tokens);
        }

        const histList = $('wallet-history-list');
        if (!state.transactions || state.transactions.length === 0) {
          histList.innerHTML = '<div style="color:#64748b;font-weight:700;text-align:center;padding:8px;">Aún no hay movimientos registrados.</div>';
        } else {
          histList.innerHTML = state.transactions.map(function (tx) {
            const isIn = tx.type === 'in';
            return [
              '<div style="display:flex;align-items:center;justify-content:space-between;gap:8px;background:#fff;padding:6px 10px;border-radius:12px;border:1px solid #e2e8f0;">',
                '<div style="min-width:0;"><div style="font-weight:800;color:#1e293b;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">' + (isIn ? '➕' : '🏗️') + ' ' + tx.label + '</div><div style="font-size:10px;font-weight:700;color:#94a3b8;">' + tx.time + '</div></div>',
                '<span style="font-weight:900;flex-shrink:0;color:' + (isIn ? '#059669' : '#e11d48') + ';">' + (isIn ? '+' : '-') + formatEuros(tx.amountCents) + '</span>',
              '</div>'
            ].join('');
          }).join('');
        }

        const m = $('modal-wallet');
        m.style.display = 'flex';
      }

      function openStreakModal() {
        const baseCents = 450 + (state.upgrades.parque_solar * 500);
        const bldgBonus = getTotalBuildingsBonusCents();
        const cajaMult = 1 + (state.upgrades.caja_rapida * 0.30);
        const robotMult = state.upgrades.robot_alcalde > 0 ? 2 : 1;
        const upgradesCombinedMult = cajaMult * robotMult;
        const streakStep = 0.15 + (state.upgrades.bonus_racha * 0.08);
        const streakMult = 1 + Math.min(2.5, state.streak * streakStep);

        $('streak-modal-current').textContent = state.streak + ' 🔥';
        $('streak-modal-best').textContent = state.bestStreak + ' 🏆';
        $('calc-base-val').textContent = formatEuros(baseCents);
        $('calc-buildings-val').textContent = '+' + formatEuros(bldgBonus);
        $('calc-upgrades-mult').textContent = '×' + upgradesCombinedMult.toFixed(2).replace('.', ',');
        $('calc-streak-n').textContent = state.streak;
        $('calc-streak-mult').textContent = '×' + streakMult.toFixed(2).replace('.', ',');
        $('calc-prestige-mult').textContent = '×' + state.prestige;
        $('calc-total-val').textContent = '+' + formatEuros(getRewardPerHitCents());

        const m = $('modal-streak');
        m.style.display = 'flex';
      }

      function openBuildingsModal() {
        const builtCount = getBuiltCount();
        const totalLvl = getCityTotalLevel();
        $('bldg-modal-built').textContent = builtCount + ' / 10';
        $('bldg-modal-level').textContent = totalLvl;

        const unbuilt = BUILDINGS.find(function (b) { return (state.levels[b.id] || 0) === 0; });
        let targetB = unbuilt;
        if (!targetB) {
          targetB = BUILDINGS.slice().sort(function (a, b) { return getUpgradeCostCents(a) - getUpgradeCostCents(b); })[0];
        }

        const targetLvl = state.levels[targetB.id] || 0;
        const targetCost = getUpgradeCostCents(targetB);
        const canAfford = state.eurosCents >= targetCost;
        const missing = Math.max(0, targetCost - state.eurosCents);

        $('next-build-icon').textContent = targetB.icon;
        $('next-build-title').textContent = targetLvl === 0
          ? ('Construir ' + targetB.name + ' (' + targetB.subject + ')')
          : ('Subir ' + targetB.name + ' a Nivel ' + (targetLvl + 1));
        $('next-build-status').textContent = canAfford
          ? ('Coste: ' + formatEuros(targetCost) + ' · Tienes: ' + formatEuros(state.eurosCents) + ' (¡Ya puedes construirlo!)')
          : ('Coste: ' + formatEuros(targetCost) + ' · Tienes: ' + formatEuros(state.eurosCents) + ' (Te faltan ' + formatEuros(missing) + ')');

        const actionBtn = $('btn-next-build-action');
        if (canAfford) {
          actionBtn.style.background = '#10b981';
          actionBtn.style.borderColor = '#047857';
          actionBtn.style.boxShadow = '0 3px 0 #15803d';
          actionBtn.style.color = '#020617';
          actionBtn.textContent = targetLvl === 0
            ? ('🏗️ Construir ' + targetB.name + ' por ' + formatEuros(targetCost))
            : ('⬆️ Mejorar a Nv.' + (targetLvl + 1) + ' por ' + formatEuros(targetCost));
          actionBtn.onclick = function () {
            $('modal-buildings').style.display = 'none';
            purchaseBuilding(targetB.id);
          };
        } else {
          actionBtn.style.background = '#fbbf24';
          actionBtn.style.borderColor = '#d97706';
          actionBtn.style.boxShadow = '0 3px 0 #b45309';
          actionBtn.style.color = '#020617';
          actionBtn.textContent = '🎯 Jugar reto de ' + targetB.subject + ' para ganar ' + formatEuros(missing);
          actionBtn.onclick = function () {
            $('modal-buildings').style.display = 'none';
            state.selectedPlotId = targetB.id;
            openQuizModal(targetB.id);
          };
        }

        const listEl = $('bldg-modal-list');
        listEl.innerHTML = BUILDINGS.map(function (b) {
          const lvl = state.levels[b.id] || 0;
          const cost = getUpgradeCostCents(b);
          const bonus = lvl === 0 ? b.bonusCents * state.prestige : getBuildingHitBonusCents(b);
          return [
            '<div style="display:flex;align-items:center;justify-content:space-between;gap:8px;background:#fff;padding:6px 10px;border-radius:12px;border:1px solid #e2e8f0;font-size:0.75rem;">',
              '<div style="display:flex;align-items:center;gap:8px;min-width:0;"><span style="font-size:1rem;flex-shrink:0;">' + b.icon + '</span><div style="min-width:0;"><div style="font-weight:900;color:#0f172a;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">' + b.name + '</div><div style="font-size:10px;font-weight:700;color:' + (lvl === 0 ? '#b45309' : '#047857') + ';">' + (lvl === 0 ? ('Solar · Daría +' + formatEuros(bonus) + '/acierto') : ('Nivel ' + lvl + ' · Aporta +' + formatEuros(bonus) + '/acierto')) + '</div></div></div>',
              '<span style="font-weight:900;font-size:11px;padding:4px 8px;border-radius:8px;flex-shrink:0;background:' + (state.eurosCents >= cost ? '#dcfce7' : '#f1f5f9') + ';color:' + (state.eurosCents >= cost ? '#14532d' : '#475569') + ';">' + formatEuros(cost) + '</span>',
            '</div>'
          ].join('');
        }).join('');

        const m = $('modal-buildings');
        m.style.display = 'flex';
      }

      function purchaseBuilding(buildingId) {
        const b = BUILDINGS.find(function (x) { return x.id === buildingId; });
        if (!b) return;
        const cost = getUpgradeCostCents(b);
        if (state.eurosCents < cost) return;
        state.eurosCents -= cost;
        state.totalSpentCents = (state.totalSpentCents || 0) + cost;
        state.levels[b.id] = (state.levels[b.id] || 0) + 1;
        state.selectedPlotId = b.id;
        recordTransaction('out', b.name + ' (Nv.' + state.levels[b.id] + ')', cost);
        sfxBuild();
        saveState();
        renderHUD();
        renderCityMapSVG();
        renderPlotsGrid(b.id);
        showToast('🏗️ ¡' + b.name + ' Nv.' + state.levels[b.id] + '! Ahora ganas ' + formatEuros(getRewardPerHitCents()) + ' por acierto');
      }

      function renderPlotsGrid(animatedId) {
        const grid = $('plots-grid');
        grid.innerHTML = BUILDINGS.map(function (b) {
          const lvl = state.levels[b.id] || 0;
          const costCents = getUpgradeCostCents(b);
          const canAfford = state.eurosCents >= costCents;
          const isSelected = state.selectedPlotId === b.id;
          const bonusCents = getBuildingHitBonusCents(b);

          return [
            '<div class="' + (animatedId === b.id ? 'build-pop ' : '') + '" style="border-radius:16px;padding:10px;border:2px solid ' + (lvl === 0 ? '#d97706' : '#0f172a') + ';border-bottom-width:4px;background:' + (lvl === 0 ? '#fffbeb' : '#ffffff') + ';display:flex;flex-direction:column;justify-content:space-between;gap:6px;box-shadow:0 4px 6px -1px rgba(0,0,0,0.1);' + (isSelected ? 'outline:2px solid #fcd34d;' : '') + '">',
              '<div style="display:flex;align-items:center;justify-content:space-between;gap:4px;"><span style="font-size:9px;font-weight:900;padding:2px 6px;border-radius:4px;background:' + (lvl === 0 ? '#fcd34d' : '#0f172a') + ';color:' + (lvl === 0 ? '#451a03' : '#ffffff') + ';">' + (lvl === 0 ? 'SOLAR' : ('NV. ' + lvl)) + '</span><span style="font-size:1rem;">' + b.icon + '</span></div>',
              '<div><div style="font-size:0.75rem;font-weight:900;color:#0f172a;line-height:1.2;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">' + b.name + '</div><div style="font-size:10px;font-weight:700;color:#64748b;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">' + b.subject + '</div><div style="font-size:11px;font-weight:800;margin-top:2px;color:' + (lvl === 0 ? '#92400e' : '#047857') + ';">' + (lvl === 0 ? ('+' + formatEuros(b.bonusCents * state.prestige) + ' / acierto') : ('⚡ +' + formatEuros(bonusCents) + ' / acierto')) + '</div></div>',
              '<div style="display:flex;flex-direction:column;gap:4px;padding-top:2px;">',
                '<button type="button" data-action="buy-plot" data-building-id="' + b.id + '" ' + (!canAfford ? 'disabled' : '') + ' class="roblox-btn" style="width:100%;padding:6px;border-radius:12px;border:2px solid ' + (canAfford ? '#047857' : '#94a3b8') + ';background:' + (canAfford ? '#10b981' : '#e2e8f0') + ';color:' + (canAfford ? '#020617' : '#64748b') + ';font-weight:900;font-size:11px;box-shadow:0 2px 0 rgba(15,23,42,0.35);">' + (lvl === 0 ? ('Comprar ' + formatEuros(costCents)) : ('Mejorar ' + formatEuros(costCents))) + '</button>',
                '<button type="button" data-action="practice-plot" data-building-id="' + b.id + '" class="roblox-btn" style="width:100%;padding:4px 6px;border-radius:8px;border:1px solid #38bdf8;background:#e0f2fe;color:#082f49;font-weight:800;font-size:10px;">🎯 Ganar € aquí</button>',
              '</div>',
            '</div>'
          ].join('');
        }).join('');
      }

      function renderShopList() {
        const list = $('shop-list');
        list.innerHTML = SHOP_UPGRADES.map(function (u) {
          const curLvl = state.upgrades[u.id] || 0;
          const isMax = curLvl >= u.maxLevel;
          const costCents = Math.round((u.baseCostCents * Math.pow(u.scale, curLvl)) / 25) * 25;
          const canBuy = !isMax && state.eurosCents >= costCents;

          return [
            '<div style="background:#f8fafc;border-radius:16px;padding:12px;border:2px solid #e2e8f0;display:flex;align-items:center;justify-content:space-between;gap:10px;">',
              '<div style="display:flex;align-items:center;gap:10px;min-width:0;"><div style="width:44px;height:44px;border-radius:12px;background:#e0e7ff;border:2px solid #a5b4fc;display:flex;align-items:center;justify-content:center;font-size:1.25rem;flex-shrink:0;">' + u.icon + '</div><div style="min-width:0;"><div style="font-weight:900;color:#0f172a;font-size:0.875rem;line-height:1.2;">' + u.name + ' <span style="display:inline-block;font-size:10px;background:#4f46e5;color:#fff;padding:2px 6px;border-radius:9999px;">Nv.' + curLvl + '/' + u.maxLevel + '</span></div><p style="font-size:11px;font-weight:600;color:#475569;margin:2px 0 0;line-height:1.35;">' + u.desc + '</p></div></div>',
              '<button type="button" data-action="buy-shop" data-upgrade-id="' + u.id + '" ' + (!canBuy ? 'disabled' : '') + ' class="roblox-btn" style="flex-shrink:0;padding:10px 12px;border-radius:12px;font-weight:900;font-size:0.75rem;border:2px solid ' + (isMax ? '#cbd5e1' : '#047857') + ';background:' + (isMax ? '#e2e8f0' : '#10b981') + ';color:' + (isMax ? '#64748b' : '#020617') + ';' + (!isMax ? 'box-shadow:0 3px 0 #15803d;' : '') + '">' + (isMax ? 'MÁX' : formatEuros(costCents)) + '</button>',
            '</div>'
          ].join('');
        }).join('');
      }

      function renderRebirthView() {
        const cityLvl = getCityTotalLevel();
        const req = 12 + (state.prestige - 1) * 10;
        const nextMult = state.prestige + 1;
        $('rebirth-req-lvl').textContent = req;
        $('rebirth-target-lvl').textContent = req;
        $('rebirth-cur-lvl').textContent = cityLvl;
        $('rebirth-next-mult').textContent = nextMult;
        $('rebirth-preview-mult').textContent = nextMult;
        $('btn-do-rebirth').disabled = cityLvl < req;
      }

      function renderAvatarView() {
        renderRobloxAvatarSVG($('editor-avatar-svg'), true);
        $('input-player-name').value = state.playerName;
        $('stat-solved').textContent = state.uniqueSolved;
        $('stat-best-streak').textContent = state.bestStreak;
        $('stat-total-earned').textContent = formatEuros(state.totalEarnedCents);

        const skins = ['#fde047', '#fed7aa', '#d97706', '#93c5fd', '#86efac'];
        $('picker-skin').innerHTML = skins.map(function (c) {
          return '<button type="button" data-skin="' + c + '" style="height:36px;border-radius:12px;border:2px solid ' + (state.avatar.skin === c ? '#0f172a' : '#cbd5e1') + ';background:' + c + ';cursor:pointer;' + (state.avatar.skin === c ? 'transform:scale(1.05);' : '') + '"></button>';
        }).join('');
        $all('[data-skin]').forEach(function (b) {
          b.addEventListener('click', function () {
            state.avatar.skin = b.getAttribute('data-skin');
            renderAvatarView();
          });
        });

        const hats = [
          { id: 'cap_blue', label: '🧢 Gorra' },
          { id: 'crown', label: '👑 Rey' },
          { id: 'headphones', label: '🎧 DJ' },
          { id: 'viking', label: '🛡️ Casco' },
          { id: 'none', label: '🟨 Libre' }
        ];
        $('picker-hat').innerHTML = hats.map(function (h) {
          return '<button type="button" data-hat="' + h.id + '" style="padding:8px 4px;border-radius:12px;border:2px solid ' + (state.avatar.hat === h.id ? '#0284c7' : '#e2e8f0') + ';background:' + (state.avatar.hat === h.id ? '#e0f2fe' : '#f8fafc') + ';font-size:11px;font-weight:800;cursor:pointer;">' + h.label + '</button>';
        }).join('');
        $all('[data-hat]').forEach(function (b) {
          b.addEventListener('click', function () {
            state.avatar.hat = b.getAttribute('data-hat');
            renderAvatarView();
          });
        });

        const faces = [
          { id: 'smile', label: '😊 Feliz' },
          { id: 'cool', label: '😎 Pro' },
          { id: 'hero', label: '😁 Épico' },
          { id: 'wink', label: '😉 Guiño' }
        ];
        $('picker-face').innerHTML = faces.map(function (f) {
          return '<button type="button" data-face="' + f.id + '" style="padding:8px 4px;border-radius:12px;border:2px solid ' + (state.avatar.face === f.id ? '#0284c7' : '#e2e8f0') + ';background:' + (state.avatar.face === f.id ? '#e0f2fe' : '#f8fafc') + ';font-size:11px;font-weight:800;cursor:pointer;">' + f.label + '</button>';
        }).join('');
        $all('[data-face]').forEach(function (b) {
          b.addEventListener('click', function () {
            state.avatar.face = b.getAttribute('data-face');
            renderAvatarView();
          });
        });

        const shirts = ['#2563eb', '#dc2626', '#16a34a', '#9333ea', '#f59e0b', '#0f172a'];
        $('picker-shirt').innerHTML = shirts.map(function (c) {
          return '<button type="button" data-shirt="' + c + '" style="height:36px;border-radius:12px;border:2px solid ' + (state.avatar.shirt === c ? '#0f172a' : '#fff') + ';background:' + c + ';cursor:pointer;' + (state.avatar.shirt === c ? 'transform:scale(1.05);' : '') + '"></button>';
        }).join('');
        $all('[data-shirt]').forEach(function (b) {
          b.addEventListener('click', function () {
            state.avatar.shirt = b.getAttribute('data-shirt');
            renderAvatarView();
          });
        });
      }

      let toastTimer = null;
      function showToast(msg) {
        const el = $('toast-banner');
        el.textContent = msg;
        el.style.opacity = '1';
        clearTimeout(toastTimer);
        toastTimer = setTimeout(function () { el.style.opacity = '0'; }, 2400);
      }

      function applyCityFilterUI() {
        const mapW = $('city-map-wrapper');
        const plotsW = $('city-plots-wrapper');
        mapW.style.display = (state.cityFilter === 'both' || state.cityFilter === 'map') ? 'block' : 'none';
        plotsW.style.display = (state.cityFilter === 'both' || state.cityFilter === 'plots') ? 'block' : 'none';

        $all('.city-filter-btn').forEach(function (btn) {
          const isAct = btn.getAttribute('data-city-filter') === state.cityFilter;
          btn.style.background = isAct ? '#0f172a' : '#f1f5f9';
          btn.style.color = isAct ? '#ffffff' : '#334155';
        });
      }

      /* ===================================================================
         9. DELEGACIÓN DE EVENTOS TÁCTILES INFALIBLE (COMPRAS, MAPA, TIENDA)
         =================================================================== */
      $('plots-grid').addEventListener('click', function (e) {
        const buyBtn = e.target.closest('[data-action="buy-plot"]');
        if (buyBtn && !buyBtn.disabled) {
          const id = buyBtn.getAttribute('data-building-id');
          purchaseBuilding(id);
          return;
        }

        const pracBtn = e.target.closest('[data-action="practice-plot"]');
        if (pracBtn) {
          const id = pracBtn.getAttribute('data-building-id');
          state.selectedPlotId = id;
          renderCityMapSVG();
          renderPlotsGrid();
          openQuizModal(id);
        }
      });

      $('city-world-svg').addEventListener('click', function (e) {
        const node = e.target.closest('[data-map-plot]');
        if (!node) return;
        const id = node.getAttribute('data-map-plot');
        const b = BUILDINGS.find(function (x) { return x.id === id; });
        if (!b) return;
        state.selectedPlotId = id;
        const cost = getUpgradeCostCents(b);
        if (state.eurosCents >= cost) {
          purchaseBuilding(id);
        } else {
          renderCityMapSVG();
          renderPlotsGrid();
          openQuizModal(b.id);
        }
      });

      $('shop-list').addEventListener('click', function (e) {
        const btn = e.target.closest('[data-action="buy-shop"]');
        if (!btn || btn.disabled) return;
        const id = btn.getAttribute('data-upgrade-id');
        const u = SHOP_UPGRADES.find(function (x) { return x.id === id; });
        if (!u) return;
        const curLvl = state.upgrades[id] || 0;
        if (curLvl >= u.maxLevel) return;
        const cost = Math.round((u.baseCostCents * Math.pow(u.scale, curLvl)) / 25) * 25;
        if (state.eurosCents >= cost) {
          state.eurosCents -= cost;
          state.totalSpentCents = (state.totalSpentCents || 0) + cost;
          state.upgrades[id] = curLvl + 1;
          recordTransaction('out', 'Mejora: ' + u.name + ' (Nv.' + state.upgrades[id] + ')', cost);
          sfxBuild();
          saveState();
          renderHUD();
          renderShopList();
          renderPlotsGrid();
          showToast('🏦 ¡' + u.name + ' mejorado a Nv.' + state.upgrades[id] + '!');
        }
      });

      /* ===================================================================
         10. MODAL DE RETOS, TECLADO DE EUROS Y CAJA REGISTRADORA
         =================================================================== */
      function openQuizModal(subjId) {
        activeQuizSubj = subjId || 'mixto';
        const modal = $('modal-quiz');
        modal.style.display = 'flex';
        loadNextQuestion();
      }

      function closeQuizModal() {
        const modal = $('modal-quiz');
        modal.style.display = 'none';
      }

      function completeStep(isCorrect, correctLabel) {
        questionLocked = true;
        const fb = $('quiz-feedback');
        fb.style.display = 'block';
        if (isCorrect) {
          const reward = getRewardPerHitCents();
          state.streak += 1;
          if (state.streak > state.bestStreak) state.bestStreak = state.streak;
          state.uniqueSolved += 1;

          let streakBonusCents = 0;
          let bonusTag = '';
          if (state.streak % 5 === 0) {
            streakBonusCents = reward;
            bonusTag = ' + Cofre Racha ×5 (' + formatEuros(streakBonusCents) + ')';
          } else if (state.streak % 3 === 0) {
            streakBonusCents = Math.round((reward * 0.5) / 5) * 5;
            bonusTag = ' + Extra Racha ×3 (' + formatEuros(streakBonusCents) + ')';
          }

          const totalEarnedNow = reward + streakBonusCents;
          state.eurosCents += totalEarnedNow;
          state.totalEarnedCents += totalEarnedNow;
          const bMeta = BUILDINGS.find(function (b) { return b.id === currentQuestion.subj; });
          recordTransaction('in', 'Reto ' + (bMeta ? bMeta.subject : '4º') + (bonusTag ? ' (Racha)' : ''), totalEarnedNow);
          sfxCash();
          api.addPoints(15, currentQuestion.subj || 'mates');

          fb.style.background = '#ecfdf5';
          fb.style.borderColor = '#34d399';
          fb.style.color = '#064e3b';
          $('quiz-fb-title').textContent = '💶 ¡Correcto! +' + formatEuros(reward) + bonusTag;
          $('quiz-fb-expl').textContent = currentQuestion.expl;
        } else {
          state.streak = 0;
          sfxWrong();
          fb.style.background = '#fff1f2';
          fb.style.borderColor = '#fb7185';
          fb.style.color = '#881337';
          $('quiz-fb-title').textContent = '💡 Respuesta correcta: ' + correctLabel;
          $('quiz-fb-expl').textContent = currentQuestion.expl;
        }

        saveState();
        renderHUD();
        renderPlotsGrid();
      }

      function loadNextQuestion() {
        questionLocked = false;
        keypadBuffer = '';
        cashBuilderCents = 0;
        currentQuestion = buildUniqueQuestion(activeQuizSubj);

        const bMeta = BUILDINGS.find(function (b) { return b.id === currentQuestion.subj; }) || BUILDINGS[0];
        $('quiz-subj-icon').textContent = bMeta.icon;
        $('quiz-subj-title').textContent = bMeta.subject;
        $('quiz-topic-badge').textContent = currentQuestion.topic;
        $('quiz-reward-preview').textContent = '+' + formatEuros(getRewardPerHitCents());
        $('quiz-streak-pill').textContent = '🔥 Racha ' + state.streak;
        $('quiz-question-text').textContent = currentQuestion.q;

        const storyBox = $('quiz-story-box');
        if (currentQuestion.story) {
          storyBox.textContent = currentQuestion.story;
          storyBox.style.display = 'block';
        } else {
          storyBox.style.display = 'none';
        }

        const euroVis = $('quiz-euro-visual');
        if (currentQuestion.euroTokens && currentQuestion.euroTokens.length) {
          $('quiz-euro-visual-title').textContent = currentQuestion.euroVisualTitle || 'Dinero:';
          $('quiz-euro-items').innerHTML = renderEuroTokensHTML(currentQuestion.euroTokens);
          euroVis.style.display = 'flex';
        } else {
          euroVis.style.display = 'none';
        }

        $('quiz-feedback').style.display = 'none';

        const optsGrid = $('quiz-options-grid');
        const keypadArea = $('quiz-keypad-area');
        const cashArea = $('quiz-cash-builder');

        optsGrid.style.display = 'none';
        keypadArea.style.display = 'none';
        cashArea.style.display = 'none';

        if (currentQuestion.inputMode === 'choice') {
          optsGrid.style.display = 'grid';
          const letters = ['A', 'B', 'C', 'D'];
          optsGrid.innerHTML = currentQuestion.options.map(function (opt, idx) {
            return [
              '<button type="button" data-opt-idx="' + idx + '" class="roblox-btn" style="background:#fff;color:#0f172a;font-weight:800;font-size:0.85rem;padding:12px;border-radius:16px;border:2px solid #cbd5e1;box-shadow:0 3px 0 #cbd5e1;display:flex;align-items:center;gap:10px;text-align:left;">',
                '<span style="width:28px;height:28px;border-radius:8px;background:#1e293b;color:#fff;font-size:0.75rem;font-weight:900;display:flex;align-items:center;justify-content:center;flex-shrink:0;">' + letters[idx] + '</span>',
                '<span style="line-height:1.3;">' + opt + '</span>',
              '</button>'
            ].join('');
          }).join('');
        } else if (currentQuestion.inputMode === 'keypad_int' || currentQuestion.inputMode === 'keypad_euros') {
          keypadArea.style.display = 'flex';
          $('quiz-keypad-display').textContent = '0';
          $('quiz-keypad-unit').textContent = currentQuestion.inputMode === 'keypad_euros' ? '€' : '';
        } else if (currentQuestion.inputMode === 'cash_builder') {
          cashArea.style.display = 'flex';
          $('cash-builder-total').textContent = '0,00 €';
        }
      }

      $('quiz-options-grid').addEventListener('click', function (e) {
        const btn = e.target.closest('button[data-opt-idx]');
        if (!btn || questionLocked) return;
        const chosenIdx = Number(btn.getAttribute('data-opt-idx'));
        const chosen = currentQuestion.options[chosenIdx];
        const ok = chosen === currentQuestion.answer;

        $all('#quiz-options-grid button').forEach(function (b, i) {
          b.disabled = true;
          const val = currentQuestion.options[i];
          if (val === currentQuestion.answer) {
            b.style.background = '#dcfce7';
            b.style.borderColor = '#16a34a';
            b.style.color = '#052e16';
          } else if (i === chosenIdx && !ok) {
            b.style.background = '#ffe4e6';
            b.style.borderColor = '#f43f5e';
            b.style.color = '#4c0519';
          }
        });

        completeStep(ok, currentQuestion.answer);
      });

      $('quiz-keypad-buttons').addEventListener('click', function (e) {
        const btn = e.target.closest('button[data-k]');
        if (!btn || questionLocked) return;
        const k = btn.getAttribute('data-k');
        if (k === 'DEL') {
          keypadBuffer = keypadBuffer.slice(0, -1);
        } else if (k === ',') {
          if (currentQuestion.inputMode === 'keypad_euros' && keypadBuffer.indexOf(',') === -1) {
            keypadBuffer = (keypadBuffer || '0') + ',';
          }
        } else if (keypadBuffer.length < 7) {
          keypadBuffer = keypadBuffer === '0' ? k : (keypadBuffer + k);
        }
        $('quiz-keypad-display').textContent = keypadBuffer || '0';
      });

      $('btn-keypad-submit').addEventListener('click', function () {
        if (questionLocked) return;
        if (!keypadBuffer) {
          showToast('✍️ Escribe tu respuesta antes de comprobar');
          return;
        }
        if (currentQuestion.inputMode === 'keypad_int') {
          const val = parseInt(keypadBuffer.replace(',', ''), 10);
          completeStep(val === currentQuestion.answer, String(currentQuestion.answer));
        } else {
          const normalized = parseFloat(keypadBuffer.replace(',', '.'));
          const enteredCents = Math.round(normalized * 100);
          completeStep(enteredCents === currentQuestion.answer, formatEuros(currentQuestion.answer));
        }
      });

      $('cash-denoms-grid').addEventListener('click', function (e) {
        const btn = e.target.closest('button[data-cents]');
        if (!btn || questionLocked) return;
        cashBuilderCents += Number(btn.getAttribute('data-cents'));
        $('cash-builder-total').textContent = formatEuros(cashBuilderCents);
        playTone(740, 'sine', 0.06, 0);
      });

      $('btn-cash-clear').addEventListener('click', function () {
        if (questionLocked) return;
        cashBuilderCents = 0;
        $('cash-builder-total').textContent = '0,00 €';
      });

      $('btn-cash-submit').addEventListener('click', function () {
        if (questionLocked) return;
        completeStep(cashBuilderCents === currentQuestion.answer, formatEuros(currentQuestion.answer));
      });

      /* ===================================================================
         11. NAVEGACIÓN, PRESTIGIO, AVATAR Y REINICIO
         =================================================================== */
      function switchTab(tabId) {
        $all('.tab-view').forEach(function (v) { v.classList.remove('active'); });
        const target = $('view-' + tabId);
        if (target) target.classList.add('active');

        $all('.nav-tab-btn').forEach(function (btn) {
          const active = btn.getAttribute('data-nav') === tabId;
          btn.style.background = active ? '#10b981' : '#1e293b';
          btn.style.color = active ? '#020617' : '#e2e8f0';
          btn.style.borderColor = active ? '#047857' : '#475569';
          btn.style.boxShadow = active ? '0 3px 0 #15803d' : '0 3px 0 #334155';
        });

        if (tabId === 'city') { renderCityMapSVG(); renderPlotsGrid(); }
        if (tabId === 'shop') renderShopList();
        if (tabId === 'rebirth') renderRebirthView();
        if (tabId === 'avatar') renderAvatarView();
      }

      $all('[data-nav]').forEach(function (el) {
        el.addEventListener('click', function () { switchTab(el.getAttribute('data-nav')); });
      });

      $all('.city-filter-btn').forEach(function (btn) {
        btn.addEventListener('click', function () {
          state.cityFilter = btn.getAttribute('data-city-filter');
          saveState();
          applyCityFilterUI();
        });
      });

      $('btn-work-mixto').addEventListener('click', function () { openQuizModal('mixto'); });
      $('btn-work-caja').addEventListener('click', function () { openQuizModal('compras'); });
      $('btn-quiz-next').addEventListener('click', loadNextQuestion);
      $('btn-close-quiz').addEventListener('click', closeQuizModal);

      $('btn-hud-wallet').addEventListener('click', openWalletModal);
      $('btn-hud-streak').addEventListener('click', openStreakModal);
      $('btn-hud-buildings').addEventListener('click', openBuildingsModal);

      $all('[data-close-hud-modal]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          const id = btn.getAttribute('data-close-hud-modal');
          const el = $(id);
          if (el) el.style.display = 'none';
        });
      });

      $('btn-wallet-go-shop').addEventListener('click', function () {
        $('modal-wallet').style.display = 'none';
        openQuizModal('compras');
      });

      $('btn-streak-go-play').addEventListener('click', function () {
        $('modal-streak').style.display = 'none';
        openQuizModal('mixto');
      });

      $('btn-toggle-sound').addEventListener('click', function () {
        state.soundOn = !state.soundOn;
        saveState();
        renderHUD();
      });

      $('btn-do-rebirth').addEventListener('click', function () {
        const req = 12 + (state.prestige - 1) * 10;
        if (getCityTotalLevel() < req) return;
        state.prestige += 1;
        state.levels = {};
        state.eurosCents = 2000;
        sfxBuild();
        saveState();
        renderHUD();
        renderRebirthView();
        showToast('👑 ¡Prestigio ×' + state.prestige + ' activado! +20,00 € iniciales');
      });

      $('btn-save-avatar').addEventListener('click', function () {
        const val = $('input-player-name').value.trim();
        if (val) state.playerName = val;
        saveState();
        renderHUD();
        renderCityMapSVG();
        showToast('✅ Avatar de Alcalde guardado');
      });

      $('btn-reset-game').addEventListener('click', function () {
        $('reset-confirm-panel').style.display = 'block';
      });
      $('btn-cancel-reset').addEventListener('click', function () {
        $('reset-confirm-panel').style.display = 'none';
      });
      $('btn-confirm-reset').addEventListener('click', function () {
        try { localStorage.removeItem(STORAGE_KEY); } catch (e) {}
        state = JSON.parse(JSON.stringify(defaultState));
        seenSignatures.clear();
        $('reset-confirm-panel').style.display = 'none';
        saveState();
        renderHUD();
        switchTab('city');
        showToast('🔄 Ciudad reiniciada a 15,00 €');
      });

      renderHUD();
      applyCityFilterUI();
      renderCityMapSVG();
      renderPlotsGrid();

      return function cleanup() {
        clearTimeout(toastTimer);
        saveState();
      };
    }
  });
})();
