/* =========================================================================
   MÓDULO DE JUEGOS EDUCATIVOS · 4º PRIMARIA (asignaturas/juegos.js)
   - Conecta con window.JUEGOS_EDUCATIVOS y suma puntos al perfil de 4º.
   - Gran banco de preguntas sin repetición + pruebas de mates, relojes,
     áreas, compras, billetes/monedas, pago exacto y vueltas.
   - "Ciudad Euro · Gran Metrópolis 4º PRO": fusión completa de Roblox Tycoon
     4º (mapa 2.5D amplio con calles, rotonda/fuente, vehículos, globo,
     edificios escalonados en 2.5D, teclado numérico, caja de billetes/monedas,
     cofres de racha ×3/×5, tienda de mejoras urbanas y prestigio/rebirth)
     + vestuario comprable, avatar Roblox paseante, personas y mascotas en vivo.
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

  // 11. CIUDAD EURO TYCOON 4º PRO: Fusión completa de Roblox Tycoon 4º + Mapa Amplio 2.5D + Vestuario + Ciudad Viva
  window.JUEGOS_EDUCATIVOS.push({
    id: 'ciudad_euro_tycoon',
    icon: '🏙️',
    name: 'Ciudad Euro · Gran Metrópolis 4º PRO',
    desc: 'Mapa 2.5D gigante con avenidas, rotonda, vehículos y globo, edificios escalonados, vestuario comprable, avatar Roblox paseante, personas y mascotas en vivo, caja de billetes/monedas, teclado numérico y prestigio.',
    badge: '€ · PRO Viva',
    subj: 'mates',
    bg: 'bg-mates',
    mount: function (container, api) {
      const SAVE_KEY = 'ciudad_euro_tycoon_4p_pro_v6';

      const AVATAR_STYLES = [
        { id: 'cap_blue', face: '😄', hat: '🧢', hatBg: '#2563eb', badge: 'Alcalde_4º' },
        { id: 'crown_gold', face: '😎', hat: '👑', hatBg: '#d97706', badge: 'Magnate_4º' },
        { id: 'hardhat_orange', face: '🤩', hat: '⛑️', hatBg: '#ea580c', badge: 'Arquitecto_4º' },
        { id: 'star_purple', face: '🧠', hat: '🎓', hatBg: '#7c3aed', badge: 'Genio_4º' }
      ];

      const SKIN_PALETTES = [
        { id: 'classic', label: 'Clásico', bg: '#fde68a', border: '#d97706' },
        { id: 'sky', label: 'Cielo', bg: '#bae6fd', border: '#0284c7' },
        { id: 'mint', label: 'Esmeralda', bg: '#bbf7d0', border: '#16a34a' },
        { id: 'lilac', label: 'Lila', bg: '#e9d5ff', border: '#9333ea' },
        { id: 'coral', label: 'Coral', bg: '#fecaca', border: '#e11d48' },
        { id: 'gold', label: 'Oro Real', bg: '#fef08a', border: '#ca8a04' }
      ];

      const OUTFIT_PRESETS = [
        { id: 'tee', label: 'Camiseta', icon: '👕', aura: '#38bdf8' },
        { id: 'coat', label: 'Abrigo', icon: '🧥', aura: '#14b8a6' },
        { id: 'sport', label: 'Deportivo', icon: '🎽', aura: '#f97316' },
        { id: 'gala', label: 'Gala', icon: '👔', aura: '#a855f7' }
      ];

      const WARDROBE_DEF = [
        { id: 'hat_party', slot: 'hat', icon: '🥳', name: 'Gorro de Fiesta', desc: 'Celebra cada acierto en la plaza.', cost: 16 },
        { id: 'hat_top', slot: 'hat', icon: '🎩', name: 'Sombrero de Copa', desc: 'Elegancia clásica por el bulevar.', cost: 24 },
        { id: 'hat_cowboy', slot: 'hat', icon: '🤠', name: 'Sombrero Vaquero', desc: 'Aventura pura en las avenidas.', cost: 32 },
        { id: 'hat_chef', slot: 'hat', icon: '👨‍🍳', name: 'Gorro de Chef', desc: 'Listo para las tiendas y hornos.', cost: 40 },
        { id: 'hat_pilot', slot: 'hat', icon: '🪖', name: 'Casco de Expedición', desc: 'Explorador urbano de 4º.', cost: 52 },

        { id: 'hair_curly', slot: 'hair', icon: '🦱', name: 'Rizos con Estilo', desc: 'Volumen rizado sobre la cabeza.', cost: 15 },
        { id: 'hair_blond', slot: 'hair', icon: '👱', name: 'Melena Rubia', desc: 'Peinado luminoso para pasear.', cost: 22 },
        { id: 'hair_red', slot: 'hair', icon: '🧑‍🦰', name: 'Pelo Pelirrojo', desc: 'Toque pelirrojo muy llamativo.', cost: 30 },
        { id: 'hair_snow', slot: 'hair', icon: '🦳', name: 'Pelo Plateado', desc: 'Look sabio y veterano.', cost: 38 },
        { id: 'hair_bun', slot: 'hair', icon: '💁', name: 'Moño / Flequillo Pro', desc: 'Peinado ágil para recorrer calles.', cost: 46 },

        { id: 'cloth_hoodie', slot: 'cloth', icon: '🧥', name: 'Cazadora Urbana', desc: 'Abrigo cómodo para toda la ciudad.', cost: 18 },
        { id: 'cloth_jersey', slot: 'cloth', icon: '🎽', name: 'Equipación Deportiva', desc: 'Ideal para correr hacia el estadio.', cost: 26 },
        { id: 'cloth_tie', slot: 'cloth', icon: '👔', name: 'Traje de Alcaldía', desc: 'Etiqueta oficial en Ciudad Euro.', cost: 36 },
        { id: 'cloth_lab', slot: 'cloth', icon: '🥼', name: 'Bata Científica', desc: 'Lista para el Eco-Lab y Mates.', cost: 45 },
        { id: 'cloth_vest', slot: 'cloth', icon: '🦺', name: 'Chaleco de Obras', desc: 'Supervisa nuevas construcciones.', cost: 56 },

        { id: 'acc_glasses', slot: 'acc', icon: '🕶️', name: 'Gafas de Sol', desc: 'Estilo fresco bajo el sol del Euro.', cost: 20 },
        { id: 'acc_medal', slot: 'acc', icon: '🏅', name: 'Medalla de Honor', desc: 'Distinción por logros en 4º.', cost: 34 },
        { id: 'acc_backpack', slot: 'acc', icon: '🎒', name: 'Mochila de Retos', desc: 'Siempre cargada de cuadernos y euros.', cost: 48 }
      ];

      // 13 Parcelas distribuidas en el mapa amplio 2.5D (incluyendo las 10 asignaturas + compras + reloj + torre)
      const PLOTS_DEF = [
        { id: 'mates', name: 'Banco de Mates', short: 'MATES', subj: 'mates', icon: '🧮', color: '#f97316', roof: '#c2410c', baseCost: 12, growth: 1.48, perHit: 2.5, x: 11, y: 15 },
        { id: 'compras', name: 'Supermercado Euro', short: 'SUPERMERCADO', subj: 'compras', icon: '🛒', color: '#10b981', roof: '#047857', baseCost: 16, growth: 1.48, perHit: 3.0, x: 31, y: 14 },
        { id: 'lengua', name: 'Editorial Lengua', short: 'LENGUA', subj: 'lengua', icon: '📖', color: '#f43f5e', roof: '#be123c', baseCost: 22, growth: 1.5, perHit: 3.5, x: 69, y: 14 },
        { id: 'valencia', name: 'Palau Valencià', short: 'VALENCIÀ', subj: 'valencia', icon: '🍊', color: '#84cc16', roof: '#4d7c0f', baseCost: 28, growth: 1.5, perHit: 4.0, x: 89, y: 15 },
        { id: 'ingles', name: 'Airport Inglés', short: 'ENGLISH', subj: 'ingles', icon: '🇬🇧', color: '#0ea5e9', roof: '#0369a1', baseCost: 36, growth: 1.52, perHit: 4.5, x: 11, y: 50 },
        { id: 'cmedio', name: 'Bio-Domo C. Medio', short: 'C. MEDIO', subj: 'cmedio', icon: '🌍', color: '#14b8a6', roof: '#0f766e', baseCost: 46, growth: 1.54, perHit: 5.2, x: 89, y: 50 },
        { id: 'lectura', name: 'Biblioteca Central', short: 'BIBLIOTECA', subj: 'lectura', icon: '📚', color: '#6366f1', roof: '#4338ca', baseCost: 58, growth: 1.55, perHit: 6.0, x: 11, y: 84 },
        { id: 'musica', name: 'Auditorio Música', short: 'MÚSICA', subj: 'musica', icon: '🎵', color: '#a855f7', roof: '#7e22ce', baseCost: 72, growth: 1.56, perHit: 6.8, x: 31, y: 85 },
        { id: 'plastica', name: 'Museo Plástica', short: 'ARTE', subj: 'plastica', icon: '🎨', color: '#ec4899', roof: '#be185d', baseCost: 90, growth: 1.58, perHit: 7.6, x: 69, y: 85 },
        { id: 'efisica', name: 'Estadio & Valores', short: 'ESTADIO', subj: 'efisica', icon: '⚽', color: '#eab308', roof: '#a16207', baseCost: 112, growth: 1.6, perHit: 8.5, x: 89, y: 84 },
        { id: 'parque_mascotas', name: 'Parque de Mascotas', short: 'MASCOTAS', subj: 'cmedio', icon: '🐾', color: '#22c55e', roof: '#15803d', baseCost: 135, growth: 1.62, perHit: 9.5, x: 50, y: 17 },
        { id: 'relojeria_central', name: 'Torre del Reloj', short: 'RELOJES', subj: 'mates', icon: '⏰', color: '#3b82f6', roof: '#1d4ed8', baseCost: 152, growth: 1.63, perHit: 10.5, x: 36, y: 50 },
        { id: 'torre_euro', name: 'Torre del Euro', short: 'TORRE EURO', subj: 'compras', icon: '🏛️', color: '#f59e0b', roof: '#b45309', baseCost: 175, growth: 1.65, perHit: 12.0, x: 50, y: 82 }
      ];

      const CITIZENS_DEF = [
        { id: 'vecino_bici', kind: 'person', emoji: '🚴', name: 'Ciclista de la Calle Mayor', desc: 'Recorre las avenidas y suma +1,00 € por acierto.', baseCost: 14, mult: 1.45, bonusHit: 1.0 },
        { id: 'profesora_4', kind: 'person', emoji: '👩‍🏫', name: 'Profesora de 4º', desc: 'Pasea por el barrio escolar y suma +1,50 € por acierto.', baseCost: 24, mult: 1.5, bonusHit: 1.5 },
        { id: 'bombero_euro', kind: 'person', emoji: '🧑‍🚒', name: 'Bombero de Ciudad Euro', desc: 'Patrulla con seguridad y suma +2,20 € por acierto.', baseCost: 38, mult: 1.55, bonusHit: 2.2 },
        { id: 'panadero_euro', kind: 'person', emoji: '🧑‍🍳', name: 'Panadero del Bulevar', desc: 'Reparte por las tiendas y suma +2,80 € por acierto.', baseCost: 54, mult: 1.58, bonusHit: 2.8 },
        { id: 'perrito_max', kind: 'animal', emoji: '🐕', name: 'Perrito Max', desc: 'Corre feliz por las aceras y suma +1,20 € por acierto.', baseCost: 18, mult: 1.48, bonusHit: 1.2 },
        { id: 'gatito_misi', kind: 'animal', emoji: '🐈', name: 'Gatito Misi', desc: 'Merodea junto a las tiendas y suma +1,60 € por acierto.', baseCost: 28, mult: 1.52, bonusHit: 1.6 },
        { id: 'patito_lago', kind: 'animal', emoji: '🦆', name: 'Patito del Bulevar', desc: 'Acompaña a los paseantes y suma +2,50 € por acierto.', baseCost: 46, mult: 1.58, bonusHit: 2.5 },
        { id: 'conejito_lulu', kind: 'animal', emoji: '🐇', name: 'Conejito Lulú', desc: 'Salta por las zonas verdes y suma +3,10 € por acierto.', baseCost: 66, mult: 1.62, bonusHit: 3.1 }
      ];

      const UPGRADES_DEF = [
        { id: 'caja_rapida', name: 'Caja Registradora Turbo', desc: '+1,50 € extra por cada respuesta acertada.', baseCost: 20, mult: 1.65, addHit: 1.5 },
        { id: 'racha_turbo', name: 'Tarjeta Cliente VIP (Racha)', desc: 'Aumenta el bonus extra al encadenar aciertos.', baseCost: 42, mult: 1.75, streakBonus: 0.8 },
        { id: 'recompensa_euro', name: 'Bono de Compras y Vueltas', desc: '+3,50 € extra en pruebas de compras y vueltas.', baseCost: 60, mult: 1.8, shopBonus: 3.5 },
        { id: 'red_metro', name: 'Red de Transporte Urbano', desc: '+35% extra al aporte de cada edificio por nivel.', baseCost: 75, mult: 1.82, metroMult: 0.35 },
        { id: 'parque_solar', name: 'Central Solar Ecológica', desc: '+2,50 € extra fijos a cada acierto en la ciudad.', baseCost: 85, mult: 1.85, solarHit: 2.5 }
      ];

      function defaultState() {
        const levels = {};
        PLOTS_DEF.forEach(function (p) { levels[p.id] = 0; });
        const citizens = {};
        CITIZENS_DEF.forEach(function (c) { citizens[c.id] = 0; });
        const upg = {};
        UPGRADES_DEF.forEach(function (u) { upg[u.id] = 0; });
        const ownedWardrobe = {};
        WARDROBE_DEF.forEach(function (w) { ownedWardrobe[w.id] = false; });
        return {
          euros: 25.0,
          totalEarned: 25.0,
          totalSpent: 0.0,
          streak: 0,
          bestStreak: 0,
          prestige: 1,
          uniqueCount: 0,
          avatarIdx: 0,
          mayorName: 'Alcalde_4º',
          skinIdx: 0,
          outfitIdx: 0,
          showMayorWalker: true,
          ownedWardrobe: ownedWardrobe,
          equippedWardrobe: { hat: null, hair: null, cloth: null, acc: null },
          soundOn: true,
          mapExpanded: true,
          selectedPlotId: 'mates',
          levels: levels,
          citizens: citizens,
          upgrades: upg,
          history: ['Inicio en Ciudad Euro PRO con 25,00 €']
        };
      }

      let tycoon = defaultState();
      try {
        const raw = localStorage.getItem(SAVE_KEY);
        if (raw) {
          const parsed = JSON.parse(raw);
          const def = defaultState();
          tycoon = Object.assign({}, def, parsed);
          tycoon.levels = Object.assign({}, def.levels, parsed.levels || {});
          tycoon.citizens = Object.assign({}, def.citizens, parsed.citizens || {});
          tycoon.upgrades = Object.assign({}, def.upgrades, parsed.upgrades || {});
          tycoon.ownedWardrobe = Object.assign({}, def.ownedWardrobe, parsed.ownedWardrobe || {});
          tycoon.equippedWardrobe = Object.assign({}, def.equippedWardrobe, parsed.equippedWardrobe || {});
          if (typeof tycoon.skinIdx !== 'number') tycoon.skinIdx = 0;
          if (typeof tycoon.outfitIdx !== 'number') tycoon.outfitIdx = 0;
          if (typeof tycoon.showMayorWalker !== 'boolean') tycoon.showMayorWalker = true;
          if (!tycoon.selectedPlotId) tycoon.selectedPlotId = 'mates';
          tycoon.history = Array.isArray(parsed.history) ? parsed.history.slice(0, 10) : def.history;
        }
      } catch (e) {}

      const seenSignatures = new Set();
      let activeTab = 'city';
      let shopSection = 'wardrobe';
      let currentChallenge = null;
      let challengeMode = 'choice'; // 'choice' | 'keypad_int' | 'keypad_eur' | 'cash_builder'
      let keypadBuffer = '';
      let cashBuilderCents = 0;
      let modalType = null;
      let walkerEntities = [];
      let animFrameId = null;
      let lastMapClickMsg = '';

      function bindInstantTap(el, handler) {
        if (!el) return;
        let lastFireTs = 0;
        const trigger = function (ev) {
          const now = Date.now();
          if (now - lastFireTs < 180) return;
          lastFireTs = now;
          if (ev && ev.cancelable) ev.preventDefault();
          handler(ev);
        };
        el.addEventListener('pointerup', trigger, { passive: false });
        el.addEventListener('click', trigger, { passive: false });
      }

      function fmtEur(val) {
        return Number(val || 0).toFixed(2).replace('.', ',') + ' €';
      }

      function logHistory(msg) {
        tycoon.history.unshift(msg);
        if (tycoon.history.length > 10) tycoon.history.length = 10;
      }

      function saveTycoon() {
        try {
          localStorage.setItem(SAVE_KEY, JSON.stringify(tycoon));
        } catch (e) {}
      }

      function playTone(kind) {
        if (!tycoon.soundOn) return;
        try {
          const AudioCtx = window.AudioContext || window.webkitAudioContext;
          if (!AudioCtx) return;
          const ctx = new AudioCtx();
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.connect(gain);
          gain.connect(ctx.destination);
          if (kind === 'ok') {
            osc.type = 'triangle';
            osc.frequency.setValueAtTime(523.25, ctx.currentTime);
            osc.frequency.setValueAtTime(659.25, ctx.currentTime + 0.08);
          } else if (kind === 'build') {
            osc.type = 'sine';
            osc.frequency.setValueAtTime(440, ctx.currentTime);
            osc.frequency.setValueAtTime(659.25, ctx.currentTime + 0.09);
          } else {
            osc.type = 'sawtooth';
            osc.frequency.setValueAtTime(220, ctx.currentTime);
          }
          gain.gain.setValueAtTime(0.06, ctx.currentTime);
          gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.2);
          osc.start();
          osc.stop(ctx.currentTime + 0.21);
        } catch (e) {}
      }

      function getEquippedSummary() {
        const baseAv = AVATAR_STYLES[tycoon.avatarIdx % AVATAR_STYLES.length];
        const skin = SKIN_PALETTES[(tycoon.skinIdx || 0) % SKIN_PALETTES.length];
        const outfit = OUTFIT_PRESETS[(tycoon.outfitIdx || 0) % OUTFIT_PRESETS.length];

        const hatItem = tycoon.equippedWardrobe.hat
          ? WARDROBE_DEF.find(function (w) { return w.id === tycoon.equippedWardrobe.hat; })
          : null;
        const hairItem = tycoon.equippedWardrobe.hair
          ? WARDROBE_DEF.find(function (w) { return w.id === tycoon.equippedWardrobe.hair; })
          : null;
        const clothItem = tycoon.equippedWardrobe.cloth
          ? WARDROBE_DEF.find(function (w) { return w.id === tycoon.equippedWardrobe.cloth; })
          : null;
        const accItem = tycoon.equippedWardrobe.acc
          ? WARDROBE_DEF.find(function (w) { return w.id === tycoon.equippedWardrobe.acc; })
          : null;

        return {
          baseAv: baseAv,
          skin: skin,
          outfit: outfit,
          hatIcon: hatItem ? hatItem.icon : baseAv.hat,
          hatName: hatItem ? hatItem.name : 'Gorra Base',
          hairIcon: hairItem ? hairItem.icon : '',
          hairName: hairItem ? hairItem.name : 'Sin peinado extra',
          clothIcon: clothItem ? clothItem.icon : outfit.icon,
          clothName: clothItem ? clothItem.name : outfit.label,
          accIcon: accItem ? accItem.icon : '',
          accName: accItem ? accItem.name : 'Sin complemento',
          walkerEmoji: hatItem ? hatItem.icon : (hairItem ? hairItem.icon : (clothItem ? clothItem.icon : baseAv.face))
        };
      }

      function getOwnedWardrobeCount() {
        return Object.keys(tycoon.ownedWardrobe || {}).filter(function (k) {
          return !!tycoon.ownedWardrobe[k];
        }).length;
      }

      function getPlotCost(plot) {
        const lv = tycoon.levels[plot.id] || 0;
        return Math.round(plot.baseCost * Math.pow(plot.growth, lv) * 100) / 100;
      }

      function getCitizenCost(cit) {
        const count = tycoon.citizens[cit.id] || 0;
        return Math.round(cit.baseCost * Math.pow(cit.mult, count) * 100) / 100;
      }

      function getUpgradeCost(upg) {
        const lv = tycoon.upgrades[upg.id] || 0;
        return Math.round(upg.baseCost * Math.pow(upg.mult, lv) * 100) / 100;
      }

      function getBuiltCount() {
        return PLOTS_DEF.filter(function (p) { return (tycoon.levels[p.id] || 0) > 0; }).length;
      }

      function getTotalBuildingLevels() {
        return PLOTS_DEF.reduce(function (acc, p) { return acc + (tycoon.levels[p.id] || 0); }, 0);
      }

      function getPeopleCount() {
        return CITIZENS_DEF
          .filter(function (c) { return c.kind === 'person'; })
          .reduce(function (acc, c) { return acc + (tycoon.citizens[c.id] || 0); }, 0);
      }

      function getAnimalsCount() {
        return CITIZENS_DEF
          .filter(function (c) { return c.kind === 'animal'; })
          .reduce(function (acc, c) { return acc + (tycoon.citizens[c.id] || 0); }, 0);
      }

      function getCityAdvanceInfo() {
        const score = getTotalBuildingLevels() * 3 + getPeopleCount() * 2 + getAnimalsCount() * 2 + getOwnedWardrobeCount() * 2;
        const stages = [
          { min: 0, max: 6, label: 'Aldea en Obras', icon: '🚧', nextTarget: 7 },
          { min: 7, max: 16, label: 'Pueblo del Euro', icon: '🏘️', nextTarget: 17 },
          { min: 17, max: 32, label: 'Villa Comercial', icon: '🏙️', nextTarget: 33 },
          { min: 33, max: 52, label: 'Ciudad Próspera', icon: '🌆', nextTarget: 53 },
          { min: 53, max: 78, label: 'Gran Metrópolis Euro', icon: '🌃', nextTarget: 79 },
          { min: 79, max: 9999, label: 'Capital Legendaria 4º PRO', icon: '👑', nextTarget: 120 }
        ];
        const st = stages.find(function (s) { return score >= s.min && score <= s.max; }) || stages[0];
        const span = Math.max(1, st.nextTarget - st.min);
        const pct = Math.min(100, Math.max(4, Math.round(((score - st.min) / span) * 100)));
        return {
          score: score,
          label: st.label,
          icon: st.icon,
          pct: pct,
          nextTarget: st.nextTarget
        };
      }

      function getRewardPerHit(isShopChallenge) {
        const metroMult = 1 + (tycoon.upgrades.red_metro || 0) * 0.35;
        let base = 2.5 + (tycoon.upgrades.parque_solar || 0) * 2.5;
        PLOTS_DEF.forEach(function (p) {
          const lv = tycoon.levels[p.id] || 0;
          if (lv > 0) base += p.perHit * lv * metroMult;
        });
        CITIZENS_DEF.forEach(function (c) {
          const cnt = tycoon.citizens[c.id] || 0;
          if (cnt > 0) base += c.bonusHit * cnt;
        });
        base += getOwnedWardrobeCount() * 0.25;

        const cajaLv = tycoon.upgrades.caja_rapida || 0;
        const rachaLv = tycoon.upgrades.racha_turbo || 0;
        const shopLv = tycoon.upgrades.recompensa_euro || 0;

        base += cajaLv * 1.5;
        const streakExtra = tycoon.streak * (0.4 + rachaLv * 0.8);
        const shopExtra = isShopChallenge ? (2.5 + shopLv * 3.5) : 0;
        const total = (base + streakExtra + shopExtra) * (tycoon.prestige || 1);
        return Math.round(total * 100) / 100;
      }

      function getPrestigeCost() {
        return Math.round(220 * Math.pow(2.1, (tycoon.prestige || 1) - 1) * 100) / 100;
      }

      function getNextRecommendedPlot() {
        const unbuilt = PLOTS_DEF.filter(function (p) { return (tycoon.levels[p.id] || 0) === 0; });
        const pool = unbuilt.length ? unbuilt : PLOTS_DEF;
        return pool.slice().sort(function (a, b) { return getPlotCost(a) - getPlotCost(b); })[0];
      }

      function getCashBreakdown(amount) {
        let cents = Math.round(Math.max(0, amount) * 100);
        const denoms = [
          { label: '50 €', c: 5000 },
          { label: '20 €', c: 2000 },
          { label: '10 €', c: 1000 },
          { label: '5 €', c: 500 },
          { label: '2 €', c: 200 },
          { label: '1 €', c: 100 },
          { label: '0,50 €', c: 50 },
          { label: '0,20 €', c: 20 },
          { label: '0,10 €', c: 10 },
          { label: '0,05 €', c: 5 }
        ];
        const out = [];
        denoms.forEach(function (d) {
          if (cents >= d.c) {
            const count = Math.floor(cents / d.c);
            cents -= count * d.c;
            out.push(count + '× ' + d.label);
          }
        });
        if (cents > 0) out.push(cents + ' cént.');
        return out.length ? out : ['0,00 €'];
      }

      function generateUniqueChallenge(preferredSubj, forcedInteractiveType) {
        for (let attempt = 0; attempt < 50; attempt++) {
          let ch = null;

          if (forcedInteractiveType === 'cash_builder') {
            const eurosPart = api.randInt(2, 24);
            const centsPart = api.pick([10, 20, 30, 50, 70, 80]);
            const targetCents = eurosPart * 100 + centsPart;
            ch = {
              sig: 'cash_build_' + targetCents + '_' + api.randInt(1, 99),
              subj: 'compras',
              isShop: true,
              mode: 'cash_builder',
              tag: '💶 Caja Registradora · Pago Exacto',
              q: 'Pulsa los billetes y monedas para entregar exactamente ' + fmtEur(targetCents / 100) + ':',
              targetCents: targetCents,
              ans: fmtEur(targetCents / 100),
              exp: 'Importe exacto a entregar en caja: ' + fmtEur(targetCents / 100) + '.'
            };
          } else if (forcedInteractiveType === 'keypad_int') {
            const a = api.randInt(14, 95);
            const b = api.randInt(3, 9);
            const c = api.randInt(4, 25);
            const ans = a * b - c;
            ch = {
              sig: 'kp_int_' + a + '_' + b + '_' + c,
              subj: 'mates',
              isShop: false,
              mode: 'keypad_int',
              tag: '⌨️ Teclado Numérico · Cálculo 4º',
              q: 'Teclea el resultado exacto: (' + a + ' × ' + b + ') − ' + c + ' = ?',
              numAns: ans,
              ans: String(ans),
              exp: a + ' × ' + b + ' = ' + (a * b) + '; luego ' + (a * b) + ' − ' + c + ' = ' + ans + '.'
            };
          } else if (forcedInteractiveType === 'keypad_eur') {
            const p1 = api.randInt(2, 12) * 100 + api.pick([25, 50, 75, 40]);
            const p2 = api.randInt(1, 8) * 100 + api.pick([15, 30, 50, 60]);
            const sumCents = p1 + p2;
            ch = {
              sig: 'kp_eur_' + p1 + '_' + p2,
              subj: 'compras',
              isShop: true,
              mode: 'keypad_eur',
              tag: '⌨️ Caja con Decimales (€)',
              q: 'Suma ' + fmtEur(p1 / 100) + ' + ' + fmtEur(p2 / 100) + ' y teclea el total (ej. 8,50):',
              targetCents: sumCents,
              ans: fmtEur(sumCents / 100),
              exp: fmtEur(p1 / 100) + ' + ' + fmtEur(p2 / 100) + ' = ' + fmtEur(sumCents / 100) + '.'
            };
          } else {
            const modeRoll = api.randInt(1, 100);
            if (preferredSubj === 'compras' || modeRoll <= 34) {
              const items = [
                { name: 'cuaderno de 4º', price: 3.4 },
                { name: 'caja de rotuladores', price: 4.8 },
                { name: 'compás geométrico', price: 5.25 },
                { name: 'mochila escolar', price: 18.5 },
                { name: 'balón de fútbol', price: 12.6 },
                { name: 'libro de aventuras', price: 9.75 },
                { name: 'flauta dulce', price: 7.3 },
                { name: 'estuche completo', price: 6.45 },
                { name: 'correa para mascota', price: 8.2 },
                { name: 'sombrero de moda', price: 11.4 }
              ];
              const item = items[api.randInt(0, items.length - 1)];
              const paid = item.price <= 10 ? api.pick([10, 20]) : api.pick([20, 50]);
              const change = Math.round((paid - item.price) * 100) / 100;
              const correctStr = fmtEur(change);
              const pool = new Set([correctStr]);
              while (pool.size < 4) {
                const delta = api.pick([-2.5, -1.2, -0.5, 0.5, 1.0, 1.5, 2.25]);
                const cand = Math.round((change + delta) * 100) / 100;
                if (cand >= 0 && cand < paid) pool.add(fmtEur(cand));
              }
              const opts = api.shuffle(Array.from(pool));
              ch = {
                sig: 'shop_' + item.name + '_' + item.price + '_' + paid + '_' + api.randInt(1, 9),
                subj: 'compras',
                isShop: true,
                mode: 'choice',
                tag: '🛒 Compras y Vueltas (€)',
                q: 'Compras un/a ' + item.name + ' de ' + fmtEur(item.price) + ' y pagas con ' + paid + ',00 €. ¿Cuánto te devuelven?',
                opts: opts,
                ans: opts.indexOf(correctStr),
                exp: paid + ',00 € − ' + fmtEur(item.price) + ' = ' + fmtEur(change) + ' de vuelta.'
              };
            } else {
              const subj = preferredSubj || PLOTS_DEF[api.randInt(0, PLOTS_DEF.length - 1)].subj;
              if (subj === 'mates') {
                const kind = api.randInt(1, 6);
                if (kind === 1) {
                  const a = api.randInt(12, 95);
                  const b = api.randInt(4, 12);
                  const c = api.randInt(5, 35);
                  const ans = a * b - c;
                  const pool = new Set([ans]);
                  while (pool.size < 4) {
                    const cand = ans + api.pick([-25, -12, -6, 6, 12, 24]);
                    if (cand > 0) pool.add(cand);
                  }
                  const opts = api.shuffle(Array.from(pool));
                  ch = {
                    sig: 'm_comb_' + a + '_' + b + '_' + c,
                    subj: 'mates',
                    isShop: false,
                    mode: 'choice',
                    tag: '🧮 Cálculo Combinado · 4º',
                    q: 'Resuelve: (' + a + ' × ' + b + ') − ' + c + ' = ?',
                    opts: opts,
                    ans: opts.indexOf(ans),
                    exp: 'Primero ' + a + ' × ' + b + ' = ' + (a * b) + ', y luego − ' + c + ' = ' + ans + '.'
                  };
                } else if (kind === 2) {
                  const d = api.randInt(4, 9);
                  const qVal = api.randInt(20, 85);
                  const rem = api.randInt(1, d - 1);
                  const total = d * qVal + rem;
                  const correctStr = qVal + ' (resto ' + rem + ')';
                  const pool = new Set([correctStr]);
                  while (pool.size < 4) {
                    const altQ = Math.max(5, qVal + api.pick([-8, -4, 4, 7]));
                    const altR = api.randInt(0, d - 1);
                    pool.add(altQ + ' (resto ' + altR + ')');
                  }
                  const opts = api.shuffle(Array.from(pool));
                  ch = {
                    sig: 'm_div_' + total + '_' + d,
                    subj: 'mates',
                    isShop: false,
                    mode: 'choice',
                    tag: '➗ División con Resto · 4º',
                    q: 'Divide ' + total + ' ÷ ' + d + ':',
                    opts: opts,
                    ans: opts.indexOf(correctStr),
                    exp: total + ' = (' + d + ' × ' + qVal + ') + ' + rem + '.'
                  };
                } else if (kind === 3) {
                  const n1 = api.randInt(1, 5);
                  const n2 = api.randInt(1, 4);
                  const den = api.pick([6, 8, 10, 12]);
                  const sum = n1 + n2;
                  const ansStr = sum + '/' + den;
                  const pool = new Set([ansStr]);
                  while (pool.size < 4) {
                    const altNum = Math.max(1, sum + api.pick([-2, -1, 1, 2, 3]));
                    const altDen = api.pick([den, den * 2]);
                    pool.add(altNum + '/' + altDen);
                  }
                  const opts = api.shuffle(Array.from(pool));
                  ch = {
                    sig: 'm_frac_' + n1 + '_' + n2 + '_' + den,
                    subj: 'mates',
                    isShop: false,
                    mode: 'choice',
                    tag: '🍕 Fracciones · 4º',
                    q: 'Suma las fracciones: ' + n1 + '/' + den + ' + ' + n2 + '/' + den,
                    opts: opts,
                    ans: opts.indexOf(ansStr),
                    exp: 'Mismo denominador (' + den + '): sumamos ' + n1 + ' + ' + n2 + ' = ' + sum + '/' + den + '.'
                  };
                } else if (kind === 4) {
                  const side = api.randInt(6, 24);
                  const perim = side * 4;
                  const pool = new Set([perim]);
                  while (pool.size < 4) {
                    const cand = perim + api.pick([-12, -8, -4, 4, 8, 12]);
                    if (cand > 0) pool.add(cand);
                  }
                  const opts = api.shuffle(Array.from(pool));
                  ch = {
                    sig: 'm_perim_' + side,
                    subj: 'mates',
                    isShop: false,
                    mode: 'choice',
                    tag: '📐 Geometría · Perímetro 4º',
                    q: '¿Cuál es el perímetro de un cuadrado de ' + side + ' cm de lado?',
                    opts: opts,
                    ans: opts.indexOf(perim),
                    exp: 'El perímetro de un cuadrado es 4 × ' + side + ' cm = ' + perim + ' cm.'
                  };
                } else if (kind === 5) {
                  const clocks = [
                    { h: 3, m: 15, txt: 'Las tres y cuarto (3:15)' },
                    { h: 6, m: 30, txt: 'Las seis y media (6:30)' },
                    { h: 8, m: 45, txt: 'Las nueve menos cuarto (8:45)' },
                    { h: 11, m: 10, txt: 'Las once y diez (11:10)' },
                    { h: 4, m: 50, txt: 'Las cinco menos diez (4:50)' },
                    { h: 7, m: 20, txt: 'Las siete y veinte (7:20)' }
                  ];
                  const cl = clocks[api.randInt(0, clocks.length - 1)];
                  const pool = new Set([cl.txt]);
                  clocks.forEach(function (other) {
                    if (pool.size < 4 && other.txt !== cl.txt) pool.add(other.txt);
                  });
                  const opts = api.shuffle(Array.from(pool));
                  ch = {
                    sig: 'm_clock_' + cl.h + '_' + cl.m,
                    subj: 'mates',
                    isShop: false,
                    mode: 'choice',
                    tag: '⏰ Relojes y Horas · 4º',
                    q: 'Un reloj digital marca ' + String(cl.h).padStart(2, '0') + ':' + String(cl.m).padStart(2, '0') + '. ¿Cómo se lee?',
                    opts: opts,
                    ans: opts.indexOf(cl.txt),
                    exp: String(cl.h).padStart(2, '0') + ':' + String(cl.m).padStart(2, '0') + ' corresponde a "' + cl.txt + '".'
                  };
                } else {
                  const w = api.randInt(4, 12);
                  const h = api.randInt(3, 10);
                  const area = w * h;
                  const ansStr = area + ' cm²';
                  const pool = new Set([ansStr]);
                  while (pool.size < 4) {
                    const altA = area + api.pick([-12, -8, -4, 4, 8, 10, 14]);
                    if (altA > 0) pool.add(altA + ' cm²');
                  }
                  const opts = api.shuffle(Array.from(pool));
                  ch = {
                    sig: 'm_area_' + w + '_' + h,
                    subj: 'mates',
                    isShop: false,
                    mode: 'choice',
                    tag: '🟩 Área de Figuras · 4º',
                    q: '¿Cuál es el área de un rectángulo de ' + w + ' cm de base por ' + h + ' cm de altura?',
                    opts: opts,
                    ans: opts.indexOf(ansStr),
                    exp: 'Área = base × altura = ' + w + ' × ' + h + ' = ' + area + ' cm².'
                  };
                }
              } else if (subj === 'valencia') {
                const vBank = [
                  { id: 'v1', q: 'Com s’escriu "el castillo" en valencià?', opts: ['el castell', 'lo castillo', 'el castill', 'la castell'], ans: 0, exp: 'En valencià és "el castell".' },
                  { id: 'v2', q: 'Tria la forma correcta: "Ells ___ a casa prompte."', opts: ['tornen', 'tornan', 'tornen.', 'tornen!'], ans: 0, exp: 'La 3a persona del plural en present acaba en -en: tornen.' },
                  { id: 'v3', q: 'Com es diu "la playa" en valencià?', opts: ['la platja', 'la playa', 'el platja', 'la plaça'], ans: 0, exp: '"Playa" en valencià és "la platja".' },
                  { id: 'v4', q: 'Completa: "L’aigua del riu és ___."', opts: ['neta', 'net', 'nete', 'netes'], ans: 0, exp: 'L’aigua és femení singular: neta.' },
                  { id: 'v5', q: 'Com es diu "los lunes" en valencià?', opts: ['els dilluns', 'los dilluns', 'els dillunsos', 'el dilluns'], ans: 0, exp: 'Els dies de la setmana invariables: els dilluns.' },
                  { id: 'v6', q: 'Com es diu "el perro" en valencià?', opts: ['el gos', 'el perro', 'la gossa', 'el gat'], ans: 0, exp: '"Perro" en valencià és "el gos".' }
                ];
                const v = vBank[api.randInt(0, vBank.length - 1)];
                ch = { sig: v.id, subj: 'valencia', isShop: false, mode: 'choice', tag: '🍊 Valencià · 4t', q: v.q, opts: v.opts, ans: v.ans, exp: v.exp };
              } else if (subj === 'ingles') {
                const iBank = [
                  { id: 'i1', q: 'How do you say "panadería" in English?', opts: ['bakery', 'library', 'hospital', 'museum'], ans: 0, exp: 'Bakery = panadería.' },
                  { id: 'i2', q: 'Choose the right verb: "We ___ football on Mondays."', opts: ['play', 'plays', 'playing', 'are play'], ans: 0, exp: 'With "we", use base verb "play".' },
                  { id: 'i3', q: 'What time is "half past four"?', opts: ['4:30', '4:15', '3:30', '5:30'], ans: 0, exp: 'Half past four = las cuatro y media (4:30).' },
                  { id: 'i4', q: 'Opposite of "tall" is:', opts: ['short', 'fast', 'loud', 'clean'], ans: 0, exp: 'Tall (alto) ↔ short (bajo/corto).' },
                  { id: 'i5', q: 'How do you say "perro" in English?', opts: ['dog', 'cat', 'duck', 'bird'], ans: 0, exp: 'Dog = perro.' }
                ];
                const item = iBank[api.randInt(0, iBank.length - 1)];
                ch = { sig: item.id, subj: 'ingles', isShop: false, mode: 'choice', tag: '🇬🇧 English · 4th', q: item.q, opts: item.opts, ans: item.ans, exp: item.exp };
              } else {
                const gBank = [
                  { id: 'g1', subj: 'lengua', tag: '📖 Lengua · 4º', q: '¿Qué tipo de palabra es "camión"?', opts: ['Aguda con tilde', 'Llana sin tilde', 'Esdrújula', 'Aguda sin tilde'], ans: 0, exp: 'Ca-mión: aguda acabada en -n → lleva tilde.' },
                  { id: 'g2', subj: 'lectura', tag: '📚 Lectura · 4º', q: '¿Cómo se llama quien escribe un libro?', opts: ['Autor/a', 'Personaje', 'Portada', 'Capítulo'], ans: 0, exp: 'El autor o autora es quien redacta la obra.' },
                  { id: 'g3', subj: 'cmedio', tag: '🌿 C. Medio · 4º', q: '¿Qué órgano bombea la sangre por todo el cuerpo?', opts: ['El corazón', 'El estómago', 'El pulmón', 'El hígado'], ans: 0, exp: 'El corazón impulsa la sangre a través de los vasos sanguíneos.' },
                  { id: 'g4', subj: 'musica', tag: '🎵 Música · 4º', q: '¿Cuántos tiempos tiene un compás de 3/4?', opts: ['3 tiempos', '2 tiempos', '4 tiempos', '6 tiempos'], ans: 0, exp: 'El numerador 3 indica 3 pulsos o tiempos por compás.' },
                  { id: 'g5', subj: 'plastica', tag: '🎨 Plástica · 4º', q: '¿Cuáles son los tres colores primarios pigmento?', opts: ['Cian, magenta y amarillo', 'Verde, naranja y violeta', 'Blanco, gris y negro', 'Rojo, marrón y rosa'], ans: 0, exp: 'Los colores primarios básicos son amarillo, cian/azul y magenta/rojo.' },
                  { id: 'g6', subj: 'efisica', tag: '⚽ E. Física · 4º', q: '¿Qué es importante hacer antes de un esfuerzo físico?', opts: ['Calentar', 'Dormir de golpe', 'Correr sin parar', 'No beber agua'], ans: 0, exp: 'Calentar prepara los músculos y articulaciones.' }
                ];
                const filtered = gBank.filter(function (x) { return x.subj === subj; });
                const pickObj = filtered.length ? filtered[0] : gBank[api.randInt(0, gBank.length - 1)];
                ch = { sig: pickObj.id + '_' + attempt, subj: pickObj.subj, isShop: false, mode: 'choice', tag: pickObj.tag, q: pickObj.q, opts: pickObj.opts, ans: pickObj.ans, exp: pickObj.exp };
              }
            }
          }

          if (ch && !seenSignatures.has(ch.sig)) {
            seenSignatures.add(ch.sig);
            tycoon.uniqueCount++;
            return ch;
          }
        }
        seenSignatures.clear();
        return generateUniqueChallenge(preferredSubj, forcedInteractiveType);
      }

      function getBuildingVisual(plot, lv) {
        if (lv <= 0) {
          return { stage: 'SOLAR', art: '🚧', color: '#f59e0b', badgeBg: 'rgba(15,23,42,0.88)', heightPx: 0 };
        }
        const heightPx = Math.min(44, 14 + lv * 8);
        if (lv === 1) {
          return { stage: 'NV. 1', art: plot.icon, color: '#4ade80', badgeBg: 'rgba(20,83,45,0.94)', heightPx: heightPx };
        }
        if (lv === 2) {
          return { stage: 'NV. 2', art: '🏢', color: '#38bdf8', badgeBg: 'rgba(12,74,110,0.94)', heightPx: heightPx };
        }
        return { stage: 'NV. ' + lv, art: '🏙️', color: '#facc15', badgeBg: 'rgba(113,63,18,0.96)', heightPx: heightPx };
      }

      function rebuildWalkers() {
        const list = [];
        const waypoints = [
          { x: 11, y: 33 }, { x: 31, y: 33 }, { x: 50, y: 33 }, { x: 69, y: 33 }, { x: 89, y: 33 },
          { x: 89, y: 68 }, { x: 69, y: 68 }, { x: 50, y: 68 }, { x: 31, y: 68 }, { x: 11, y: 68 },
          { x: 24, y: 50 }, { x: 76, y: 50 }
        ];
        let idxCounter = 0;

        if (tycoon.showMayorWalker) {
          const eq = getEquippedSummary();
          list.push({
            id: 'mayor_avatar_0',
            emoji: eq.walkerEmoji,
            kind: 'mayor',
            label: tycoon.mayorName,
            x: 50,
            y: 33,
            tx: 89,
            ty: 33,
            speed: 0.16,
            wpIndex: 4,
            waypoints: waypoints
          });
          idxCounter++;
        }

        CITIZENS_DEF.forEach(function (cit) {
          const cnt = Math.min(4, tycoon.citizens[cit.id] || 0);
          for (let i = 0; i < cnt; i++) {
            const wpStart = waypoints[(idxCounter * 2) % waypoints.length];
            const wpTarget = waypoints[(idxCounter * 2 + 3) % waypoints.length];
            list.push({
              id: cit.id + '_' + i,
              emoji: cit.emoji,
              kind: cit.kind,
              label: cit.name,
              x: wpStart.x,
              y: wpStart.y,
              tx: wpTarget.x,
              ty: wpTarget.y,
              speed: cit.kind === 'animal' ? (0.14 + (idxCounter % 3) * 0.03) : (0.1 + (idxCounter % 3) * 0.025),
              wpIndex: (idxCounter * 2 + 3) % waypoints.length,
              waypoints: waypoints
            });
            idxCounter++;
          }
        });
        walkerEntities = list;
      }

      function startWalkerLoop() {
        if (animFrameId) cancelAnimationFrame(animFrameId);
        let lastTs = performance.now();

        function tick(now) {
          const dt = Math.min(0.05, (now - lastTs) / 1000);
          lastTs = now;

          const mapLayer = container.querySelector('#tyc-walkers-layer');
          if (mapLayer && tycoon.mapExpanded && activeTab === 'city' && walkerEntities.length > 0) {
            const nodes = mapLayer.querySelectorAll('[data-walker]');
            walkerEntities.forEach(function (w, idx) {
              const dx = w.tx - w.x;
              const dy = w.ty - w.y;
              const dist = Math.hypot(dx, dy);
              if (dist < 1.2) {
                w.wpIndex = (w.wpIndex + 1) % w.waypoints.length;
                w.tx = w.waypoints[w.wpIndex].x;
                w.ty = w.waypoints[w.wpIndex].y;
              } else {
                const stepDist = w.speed * 60 * dt;
                w.x += (dx / dist) * stepDist;
                w.y += (dy / dist) * stepDist;
              }
              const el = nodes[idx];
              if (el) {
                const bob = Math.abs(Math.sin(now * 0.01 + idx)) * 3;
                el.style.left = w.x.toFixed(1) + '%';
                el.style.top = (w.y - bob * 0.35).toFixed(1) + '%';
                el.style.transform = 'translate(-50%,-50%) scaleX(' + (dx < -0.2 ? '-1' : '1') + ')';
              }
            });
          }
          animFrameId = requestAnimationFrame(tick);
        }

        animFrameId = requestAnimationFrame(tick);
      }

      container.innerHTML = [
        '<style>',
          '.tyc4-shell,.tyc4-shell button{touch-action:manipulation;-webkit-tap-highlight-color:transparent;}',
          '.tyc4-shell{background:linear-gradient(180deg,#0f172a 0%,#1e293b 100%);color:#f8fafc;border:2px solid #334155;border-radius:20px;padding:12px;display:flex;flex-direction:column;gap:10px;box-sizing:border-box;width:100%;max-width:100%;overflow:hidden;}',
          '.tyc4-mayor{background:rgba(15,23,42,0.85);border:1.5px solid #475569;border-radius:16px;padding:10px;display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;}',
          '.tyc4-mayor-left{display:flex;align-items:center;gap:10px;min-width:0;flex:1;}',
          '.tyc4-avatar-box{position:relative;width:58px;height:62px;border-radius:14px;background:#fef08a;border:2.5px solid #0f172a;display:flex;flex-direction:column;align-items:center;justify-content:center;flex-shrink:0;box-shadow:0 3px 0 #0f172a;}',
          '.tyc4-hat-pill{position:absolute;top:-9px;right:-7px;font-size:0.95rem;border-radius:99px;padding:1px 4px;border:1.5px solid #0f172a;}',
          '.tyc4-acc-pill{position:absolute;bottom:-7px;right:-6px;font-size:0.8rem;background:#0f172a;color:#fff;border-radius:99px;padding:1px 4px;border:1.5px solid #fde047;}',
          '.tyc4-advance-box{background:rgba(15,23,42,0.88);border:1.5px solid #38bdf8;border-radius:16px;padding:10px 12px;display:flex;flex-direction:column;gap:6px;}',
          '.tyc4-progress-track{width:100%;height:12px;border-radius:99px;background:#090d16;border:1px solid #334155;overflow:hidden;}',
          '.tyc4-progress-fill{height:100%;background:linear-gradient(90deg,#22c55e 0%,#38bdf8 60%,#facc15 100%);border-radius:99px;transition:width 0.35s ease;}',
          '.tyc4-hud-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;}',
          '.tyc4-hud-card{border-radius:14px;padding:9px 8px;cursor:pointer;text-align:left;display:flex;align-items:center;gap:8px;min-width:0;overflow:hidden;transition:transform 0.1s ease;}',
          '.tyc4-hud-card:active{transform:scale(0.98);}',
          '.tyc4-tabs{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:6px;background:#090d16;padding:6px;border-radius:14px;border:1px solid #334155;}',
          '.tyc4-tab{border:none;border-radius:10px;padding:8px 6px;font-weight:900;font-size:0.78rem;cursor:pointer;display:flex;align-items:center;justify-content:center;gap:4px;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;background:#1e293b;color:#cbd5e1;}',
          '.tyc4-tab.is-active{background:#16a34a;color:#ffffff;box-shadow:0 2px 0 #14532d;}',
          '.tyc4-map-btn{width:100%;padding:11px 14px;border-radius:14px;border:2px solid #4ade80;background:linear-gradient(90deg,#15803d 0%,#0f766e 100%);color:#ffffff;font-weight:900;font-size:0.9rem;cursor:pointer;display:flex;align-items:center;justify-content:space-between;gap:8px;box-shadow:0 4px 12px rgba(21,128,61,0.35);}',
          '@keyframes tycDriveRoad{0%{left:-14%;}100%{left:108%;}}',
          '@keyframes tycFloatBalloon{0%,100%{transform:translate(-50%,0px);}50%{transform:translate(-50%,-7px);}}',
          '.tyc4-map-frame{position:relative;width:100%;height:420px;border-radius:20px;border:3px solid #0f172a;background:linear-gradient(180deg,#7dd3fc 0%,#bae6fd 14%,#4ade80 14%,#22c55e 60%,#15803d 100%);overflow:hidden;box-shadow:inset 0 0 28px rgba(0,0,0,0.22);}',
          '.tyc4-sky-strip{position:absolute;left:0;right:0;top:0;height:14%;background:linear-gradient(180deg,#38bdf8 0%,#bae6fd 100%);border-bottom:2px solid #15803d;z-index:1;}',
          '.tyc4-balloon{position:absolute;top:2%;left:78%;z-index:2;font-size:1.25rem;animation:tycFloatBalloon 3.4s ease-in-out infinite;pointer-events:none;}',
          '.tyc4-road-h1{position:absolute;left:0;right:0;top:33%;height:18px;background:#334155;border-top:2px solid #94a3b8;border-bottom:2px solid #94a3b8;z-index:1;}',
          '.tyc4-road-h2{position:absolute;left:0;right:0;top:68%;height:18px;background:#334155;border-top:2px solid #94a3b8;border-bottom:2px solid #94a3b8;z-index:1;}',
          '.tyc4-road-v1{position:absolute;top:14%;bottom:0;left:22%;width:18px;background:#334155;border-left:2px solid #94a3b8;border-right:2px solid #94a3b8;z-index:1;}',
          '.tyc4-road-v2{position:absolute;top:14%;bottom:0;left:78%;width:18px;background:#334155;border-left:2px solid #94a3b8;border-right:2px solid #94a3b8;z-index:1;}',
          '.tyc4-car{position:absolute;top:33.5%;z-index:3;font-size:1.05rem;animation:tycDriveRoad 12s linear infinite;pointer-events:none;}',
          '.tyc4-car2{position:absolute;top:68.5%;z-index:3;font-size:1.05rem;animation:tycDriveRoad 16s linear infinite reverse;pointer-events:none;}',
          '.tyc4-roundabout{position:absolute;left:50%;top:50.5%;transform:translate(-50%,-50%);width:54px;height:54px;border-radius:99px;background:#38bdf8;border:3px dashed #fde047;box-shadow:0 0 0 4px #475569;display:flex;align-items:center;justify-content:center;font-size:1.15rem;z-index:2;}',
          '.tyc4-plot-pin{position:absolute;transform:translate(-50%,-50%);z-index:4;border:2px solid #fde047;border-radius:12px;padding:3px 5px;color:#fff;cursor:pointer;display:flex;flex-direction:column;align-items:center;gap:1px;min-width:62px;max-width:90px;box-shadow:0 5px 12px rgba(0,0,0,0.38);transition:transform 0.12s ease;}',
          '.tyc4-plot-pin:hover{transform:translate(-50%,-55%) scale(1.06);}',
          '.tyc4-plot-tower{width:76%;border-radius:6px 6px 2px 2px;border:1.5px solid rgba(15,23,42,0.7);display:flex;align-items:center;justify-content:center;font-size:1.1rem;line-height:1;box-shadow:3px -3px 0 rgba(15,23,42,0.32);}',
          '.tyc4-walker{position:absolute;z-index:6;font-size:1.25rem;line-height:1;pointer-events:none;filter:drop-shadow(0 2px 3px rgba(0,0,0,0.45));}',
          '.tyc4-walker.is-mayor{font-size:1.48rem;z-index:7;filter:drop-shadow(0 0 7px rgba(250,204,21,0.98));}',
          '.tyc4-plots-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(205px,1fr));gap:10px;}',
          '.tyc4-subnav{display:flex;gap:6px;flex-wrap:wrap;}',
          '.tyc4-subbtn{padding:7px 11px;border-radius:10px;border:1.5px solid #475569;background:#1e293b;color:#e2e8f0;font-weight:900;font-size:0.74rem;cursor:pointer;}',
          '.tyc4-subbtn.is-active{background:#0284c7;border-color:#7dd3fc;color:#fff;}',
          '@media (max-width:540px){',
            '.tyc4-hud-card{flex-direction:column;align-items:flex-start;gap:3px;padding:8px 6px;}',
            '.tyc4-hud-val{font-size:0.86rem !important;}',
            '.tyc4-map-frame{height:430px;}',
            '.tyc4-plot-pin{min-width:56px;max-width:78px;padding:2px 4px;}',
            '.tyc4-tab{font-size:0.7rem;padding:7px 3px;}',
          '}',
          '@media (orientation:landscape) and (max-height:540px){',
            '.tyc4-map-frame{height:280px;}',
          '}',
        '</style>',

        '<div class="tyc4-shell">',
          '<div class="tyc4-mayor">',
            '<div class="tyc4-mayor-left">',
              '<div id="tyc-avatar-badge" class="tyc4-avatar-box"></div>',
              '<div style="min-width:0;flex:1;">',
                '<div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">',
                  '<span id="tyc-mayor-name" style="font-weight:900;font-size:0.98rem;color:#fff;">' + tycoon.mayorName + '</span>',
                  '<button type="button" id="tyc-open-avatar" style="background:#0284c7;color:#fff;border:none;border-radius:7px;padding:2px 7px;font-size:0.68rem;font-weight:900;cursor:pointer;">AVATAR</button>',
                  '<button type="button" id="tyc-open-wardrobe" style="background:#7c3aed;color:#fff;border:none;border-radius:7px;padding:2px 7px;font-size:0.68rem;font-weight:900;cursor:pointer;">👗 ROPA (' + getOwnedWardrobeCount() + '/' + WARDROBE_DEF.length + ')</button>',
                  '<span id="tyc-unique-badge" style="background:#1e3a8a;color:#bfdbfe;padding:2px 8px;border-radius:99px;font-size:0.68rem;font-weight:800;">🧠 Únicas: ' + tycoon.uniqueCount + '</span>',
                '</div>',
                '<div id="tyc-mayor-subline" style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;margin-top:4px;font-size:0.75rem;font-weight:800;color:#cbd5e1;"></div>',
              '</div>',
            '</div>',
            '<button type="button" id="tyc-sound-btn" style="background:#1e293b;border:1.5px solid #64748b;color:#f8fafc;border-radius:12px;width:40px;height:40px;font-size:1.1rem;cursor:pointer;flex-shrink:0;" title="Sonido">' + (tycoon.soundOn ? '🔊' : '🔇') + '</button>',
          '</div>',

          '<div class="tyc4-advance-box" id="tyc-advance-panel"></div>',

          '<div class="tyc4-hud-grid">',
            '<button type="button" id="tyc-open-wallet" class="tyc4-hud-card" style="background:#064e3b;border:2px solid #10b981;color:#ecfdf5;">',
              '<span style="font-size:1.25rem;flex-shrink:0;">💶</span>',
              '<span style="min-width:0;flex:1;">',
                '<span style="display:block;font-size:0.62rem;font-weight:900;text-transform:uppercase;color:#6ee7b7;">Cartera ▸</span>',
                '<span id="tyc-hud-euros" class="tyc4-hud-val" style="display:block;font-size:0.98rem;font-weight:900;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">' + fmtEur(tycoon.euros) + '</span>',
              '</span>',
            '</button>',
            '<button type="button" id="tyc-open-streak" class="tyc4-hud-card" style="background:#451a03;border:2px solid #f59e0b;color:#fffbeb;">',
              '<span style="font-size:1.25rem;flex-shrink:0;">⚡</span>',
              '<span style="min-width:0;flex:1;">',
                '<span style="display:block;font-size:0.62rem;font-weight:900;text-transform:uppercase;color:#fcd34d;">Acierto / Racha ▸</span>',
                '<span id="tyc-hud-hit" class="tyc4-hud-val" style="display:block;font-size:0.9rem;font-weight:900;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">+' + fmtEur(getRewardPerHit(false)) + ' · 🔥' + tycoon.streak + '</span>',
              '</span>',
            '</button>',
            '<button type="button" id="tyc-open-build" class="tyc4-hud-card" style="background:#1e1b4b;border:2px solid #818cf8;color:#eef2ff;">',
              '<span style="font-size:1.25rem;flex-shrink:0;">🏗️</span>',
              '<span style="min-width:0;flex:1;">',
                '<span style="display:block;font-size:0.62rem;font-weight:900;text-transform:uppercase;color:#a5b4fc;">Edificios ▸</span>',
                '<span id="tyc-hud-built" class="tyc4-hud-val" style="display:block;font-size:0.94rem;font-weight:900;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">' + getBuiltCount() + '/' + PLOTS_DEF.length + ' · Nv.' + getTotalBuildingLevels() + '</span>',
              '</span>',
            '</button>',
          '</div>',

          '<div class="tyc4-tabs">',
            '<button type="button" class="tyc4-tab is-active" data-tyctab="city">🏙️ Ciudad</button>',
            '<button type="button" class="tyc4-tab" data-tyctab="challenge">🎯 Reto (€)</button>',
            '<button type="button" class="tyc4-tab" data-tyctab="shop">👗 Tienda PRO</button>',
            '<button type="button" class="tyc4-tab" data-tyctab="prestige">👑 ×' + tycoon.prestige + '</button>',
          '</div>',

          '<div id="tyc-body" style="display:flex;flex-direction:column;gap:12px;min-width:0;"></div>',
          '<div id="tyc-modal-slot"></div>',
        '</div>'
      ].join('');

      const bodyEl = container.querySelector('#tyc-body');
      const modalSlot = container.querySelector('#tyc-modal-slot');

      function refreshAdvancePanel() {
        const adv = getCityAdvanceInfo();
        const advPanel = container.querySelector('#tyc-advance-panel');
        if (!advPanel) return;
        advPanel.innerHTML = [
          '<div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">',
            '<span style="font-size:0.84rem;font-weight:900;color:#e0f2fe;">' + adv.icon + ' Avance Ciudad Euro: <span style="color:#fde047;">' + adv.label + '</span></span>',
            '<span style="font-size:0.74rem;font-weight:800;color:#bae6fd;">Progreso ' + adv.pct + '% · Pts Ciudad: ' + adv.score + '</span>',
          '</div>',
          '<div class="tyc4-progress-track">',
            '<div class="tyc4-progress-fill" style="width:' + adv.pct + '%;"></div>',
          '</div>'
        ].join('');
      }

      function refreshTopHud() {
        const eq = getEquippedSummary();
        const eurEl = container.querySelector('#tyc-hud-euros');
        const hitEl = container.querySelector('#tyc-hud-hit');
        const builtEl = container.querySelector('#tyc-hud-built');
        const uniqEl = container.querySelector('#tyc-unique-badge');
        const nameEl = container.querySelector('#tyc-mayor-name');
        const subEl = container.querySelector('#tyc-mayor-subline');
        const avBadge = container.querySelector('#tyc-avatar-badge');
        const sndBtn = container.querySelector('#tyc-sound-btn');
        const wardBtn = container.querySelector('#tyc-open-wardrobe');

        if (eurEl) eurEl.textContent = fmtEur(tycoon.euros);
        if (hitEl) hitEl.textContent = '+' + fmtEur(getRewardPerHit(false)) + ' · 🔥' + tycoon.streak;
        if (builtEl) builtEl.textContent = getBuiltCount() + '/' + PLOTS_DEF.length + ' · Nv.' + getTotalBuildingLevels();
        if (uniqEl) uniqEl.textContent = '🧠 Únicas: ' + tycoon.uniqueCount;
        if (nameEl) nameEl.textContent = tycoon.mayorName;
        if (wardBtn) wardBtn.textContent = '👗 ROPA (' + getOwnedWardrobeCount() + '/' + WARDROBE_DEF.length + ')';
        if (subEl) {
          subEl.innerHTML = [
            '<span>⭐ Prestigio ×' + tycoon.prestige + '</span>',
            '<span>🚶 ' + getPeopleCount() + ' · 🐾 ' + getAnimalsCount() + '</span>',
            '<span style="color:#fde047;">' + eq.hatIcon + ' ' + eq.clothIcon + (eq.hairIcon ? (' ' + eq.hairIcon) : '') + (eq.accIcon ? (' ' + eq.accIcon) : '') + '</span>'
          ].join('');
        }
        if (avBadge) {
          avBadge.style.background = eq.skin.bg;
          avBadge.style.borderColor = eq.skin.border;
          avBadge.innerHTML = [
            (eq.hairIcon ? '<span style="font-size:0.78rem;line-height:0.9;">' + eq.hairIcon + '</span>' : ''),
            '<span style="font-size:1.45rem;line-height:1;">' + eq.baseAv.face + '</span>',
            '<span style="font-size:0.85rem;line-height:1;">' + eq.clothIcon + '</span>',
            '<span id="tyc-hat-badge" class="tyc4-hat-pill" style="background:' + eq.baseAv.hatBg + ';">' + eq.hatIcon + '</span>',
            (eq.accIcon ? '<span class="tyc4-acc-pill">' + eq.accIcon + '</span>' : '')
          ].join('');
        }
        if (sndBtn) sndBtn.textContent = tycoon.soundOn ? '🔊' : '🔇';
        refreshAdvancePanel();
        saveTycoon();
      }

      function buyOrUpgradePlot(plotId) {
        const plot = PLOTS_DEF.find(function (p) { return p.id === plotId; });
        if (!plot) return;
        tycoon.selectedPlotId = plot.id;
        const cost = getPlotCost(plot);
        if (tycoon.euros + 0.0001 < cost) {
          lastMapClickMsg = 'Te faltan ' + fmtEur(cost - tycoon.euros) + ' para ' + plot.name + '. ¡Responde este reto para ganarlos!';
          activeTab = 'challenge';
          challengeMode = 'choice';
          currentChallenge = generateUniqueChallenge(plot.subj);
          renderAll();
          return;
        }
        tycoon.euros = Math.round((tycoon.euros - cost) * 100) / 100;
        tycoon.totalSpent = Math.round((tycoon.totalSpent + cost) * 100) / 100;
        tycoon.levels[plot.id] = (tycoon.levels[plot.id] || 0) + 1;
        lastMapClickMsg = '¡' + plot.name + ' ahora está en Nivel ' + tycoon.levels[plot.id] + '!';
        logHistory('Construido/mejorado ' + plot.name + ' (Nv.' + tycoon.levels[plot.id] + ') por ' + fmtEur(cost));
        playTone('build');
        api.addPoints(12, plot.subj);
        renderAll();
      }

      function buyCitizen(citId) {
        const cit = CITIZENS_DEF.find(function (c) { return c.id === citId; });
        if (!cit) return;
        const cost = getCitizenCost(cit);
        if (tycoon.euros + 0.0001 < cost) return;
        tycoon.euros = Math.round((tycoon.euros - cost) * 100) / 100;
        tycoon.totalSpent = Math.round((tycoon.totalSpent + cost) * 100) / 100;
        tycoon.citizens[cit.id] = (tycoon.citizens[cit.id] || 0) + 1;
        logHistory('Incorporado a Ciudad Euro: ' + cit.emoji + ' ' + cit.name + ' por ' + fmtEur(cost));
        rebuildWalkers();
        playTone('build');
        api.addPoints(12, 'cmedio');
        renderAll();
      }

      function buyOrEquipWardrobe(itemId) {
        const item = WARDROBE_DEF.find(function (w) { return w.id === itemId; });
        if (!item) return;
        if (!tycoon.ownedWardrobe[item.id]) {
          if (tycoon.euros + 0.0001 < item.cost) return;
          tycoon.euros = Math.round((tycoon.euros - item.cost) * 100) / 100;
          tycoon.totalSpent = Math.round((tycoon.totalSpent + item.cost) * 100) / 100;
          tycoon.ownedWardrobe[item.id] = true;
          tycoon.equippedWardrobe[item.slot] = item.id;
          logHistory('Comprado y equipado: ' + item.icon + ' ' + item.name + ' (' + fmtEur(item.cost) + ')');
          rebuildWalkers();
          playTone('build');
          api.addPoints(15, 'plastica');
          renderAll();
          return;
        }
        if (tycoon.equippedWardrobe[item.slot] === item.id) {
          tycoon.equippedWardrobe[item.slot] = null;
          logHistory('Guardado en armario: ' + item.name);
        } else {
          tycoon.equippedWardrobe[item.slot] = item.id;
          logHistory('Equipado: ' + item.icon + ' ' + item.name);
        }
        rebuildWalkers();
        playTone('ok');
        renderAll();
      }

      function renderDetailModal() {
        if (!modalType) {
          modalSlot.innerHTML = '';
          return;
        }

        let innerHtml = '';
        if (modalType === 'wallet') {
          const bills = getCashBreakdown(tycoon.euros);
          innerHtml = [
            '<div style="font-size:1.05rem;font-weight:900;color:#0f172a;">💶 Tu Cartera en Euros</div>',
            '<div style="font-size:1.75rem;font-weight:900;color:#15803d;margin:6px 0;">' + fmtEur(tycoon.euros) + '</div>',
            '<div style="font-size:0.8rem;font-weight:800;color:#334155;margin-bottom:6px;">Billetes y monedas equivalentes:</div>',
            '<div style="display:flex;flex-wrap:wrap;gap:6px;margin-bottom:10px;">',
              bills.map(function (b) {
                return '<span style="background:#ecfdf5;border:1px solid #86efac;color:#14532d;padding:4px 9px;border-radius:99px;font-size:0.78rem;font-weight:800;">' + b + '</span>';
              }).join(''),
            '</div>',
            '<div style="font-size:0.8rem;color:#475569;font-weight:700;">Total ganado: <strong>' + fmtEur(tycoon.totalEarned) + '</strong> · Total invertido: <strong>' + fmtEur(tycoon.totalSpent) + '</strong></div>',
            '<div style="margin-top:10px;background:#f8fafc;border-radius:12px;padding:8px;font-size:0.76rem;color:#334155;">',
              tycoon.history.map(function (h) { return '<div>• ' + h + '</div>'; }).join(''),
            '</div>',
            '<div style="display:flex;gap:8px;margin-top:12px;flex-wrap:wrap;">',
              '<button type="button" class="btn-primary" id="tyc-m-shopreto" style="flex:1;">🛒 Reto de Compras</button>',
              '<button type="button" class="btn-secondary" id="tyc-m-close" style="flex:1;">Cerrar</button>',
            '</div>'
          ].join('');
        } else if (modalType === 'streak') {
          const hitNorm = getRewardPerHit(false);
          const hitShop = getRewardPerHit(true);
          innerHtml = [
            '<div style="font-size:1.05rem;font-weight:900;color:#0f172a;">⚡ Premio por Acierto y Racha</div>',
            '<p style="margin:6px 0;font-size:0.86rem;color:#334155;font-weight:700;">Cada respuesta correcta te da <strong>' + fmtEur(hitNorm) + '</strong> (y <strong>' + fmtEur(hitShop) + '</strong> en pruebas de Compras y Vueltas). Cada 3 y 5 aciertos seguidos recibes bonus extra.</p>',
            '<div style="background:#fffbeb;border:1px solid #fcd34d;border-radius:12px;padding:10px;font-size:0.82rem;color:#78350f;font-weight:800;">',
              '🔥 Racha actual: ' + tycoon.streak + ' aciertos seguidos · 🏆 Mejor racha: ' + tycoon.bestStreak + ' · 👑 Prestigio: ×' + tycoon.prestige,
            '</div>',
            '<div style="display:flex;gap:8px;margin-top:12px;flex-wrap:wrap;">',
              '<button type="button" class="btn-primary" id="tyc-m-play" style="flex:1;">🎯 Responder Reto</button>',
              '<button type="button" class="btn-secondary" id="tyc-m-close" style="flex:1;">Cerrar</button>',
            '</div>'
          ].join('');
        } else if (modalType === 'build') {
          const nextP = getNextRecommendedPlot();
          const nextCost = getPlotCost(nextP);
          const missing = Math.max(0, Math.round((nextCost - tycoon.euros) * 100) / 100);
          innerHtml = [
            '<div style="font-size:1.05rem;font-weight:900;color:#0f172a;">🏗️ Estado de Construcción</div>',
            '<p style="margin:6px 0;font-size:0.86rem;color:#334155;font-weight:700;">Edificios levantados: <strong>' + getBuiltCount() + ' de ' + PLOTS_DEF.length + '</strong> (suma de niveles: <strong>Nv.' + getTotalBuildingLevels() + '</strong>).</p>',
            '<div style="background:#eef2ff;border:1px solid #c7d2fe;border-radius:12px;padding:10px;font-size:0.84rem;color:#1e1b4b;font-weight:800;">',
              'Próxima obra recomendada: ' + nextP.icon + ' ' + nextP.name + ' (' + fmtEur(nextCost) + ')' +
              (missing > 0 ? (' — Te faltan ' + fmtEur(missing)) : ' — ¡Ya puedes construirla!'),
            '</div>',
            '<div style="display:flex;gap:8px;margin-top:12px;flex-wrap:wrap;">',
              '<button type="button" class="btn-primary" id="tyc-m-buy" style="flex:1;">' + (missing > 0 ? '🎯 Ganar Euros' : '🏗️ Construir Ahora') + '</button>',
              '<button type="button" class="btn-secondary" id="tyc-m-close" style="flex:1;">Cerrar</button>',
            '</div>'
          ].join('');
        } else if (modalType === 'avatar') {
          const eq = getEquippedSummary();
          const ownedList = WARDROBE_DEF.filter(function (w) { return !!tycoon.ownedWardrobe[w.id]; });

          innerHtml = [
            '<div style="font-size:1.05rem;font-weight:900;color:#0f172a;margin-bottom:8px;">🧱 Estudio de Avatar PRO</div>',
            '<div style="display:flex;align-items:center;gap:12px;background:#f8fafc;border:1.5px solid #cbd5e1;border-radius:14px;padding:10px;margin-bottom:10px;">',
              '<div style="position:relative;width:66px;height:74px;border-radius:14px;background:' + eq.skin.bg + ';border:2.5px solid ' + eq.skin.border + ';display:flex;flex-direction:column;align-items:center;justify-content:center;box-shadow:0 3px 0 #0f172a;">',
                (eq.hairIcon ? '<span style="font-size:0.85rem;line-height:1;">' + eq.hairIcon + '</span>' : ''),
                '<span style="font-size:1.45rem;line-height:1;">' + eq.baseAv.face + '</span>',
                '<span style="font-size:0.92rem;line-height:1;margin-top:1px;">' + eq.clothIcon + '</span>',
                '<span style="position:absolute;top:-8px;right:-6px;font-size:0.95rem;background:' + eq.baseAv.hatBg + ';border-radius:99px;padding:1px 4px;border:1.5px solid #0f172a;">' + eq.hatIcon + '</span>',
                (eq.accIcon ? '<span style="position:absolute;bottom:-6px;right:-5px;font-size:0.82rem;background:#0f172a;color:#fff;border-radius:99px;padding:1px 4px;">' + eq.accIcon + '</span>' : ''),
              '</div>',
              '<div style="flex:1;min-width:0;">',
                '<div style="font-weight:900;font-size:0.92rem;color:#0f172a;">' + tycoon.mayorName + '</div>',
                '<div style="font-size:0.72rem;font-weight:700;color:#475569;">Gorro: ' + eq.hatName + ' · Ropa: ' + eq.clothName + '</div>',
                '<div style="font-size:0.72rem;font-weight:700;color:#475569;">Peinado: ' + eq.hairName + ' · Extra: ' + eq.accName + '</div>',
                '<button type="button" id="tyc-toggle-walker" style="margin-top:5px;padding:4px 8px;border-radius:8px;border:1px solid #0284c7;background:' + (tycoon.showMayorWalker ? '#e0f2fe' : '#f1f5f9') + ';color:#0f172a;font-size:0.7rem;font-weight:900;cursor:pointer;">',
                  (tycoon.showMayorWalker ? '🚶 Paseando en Mapa: SÍ' : '🚶 Paseando en Mapa: NO'),
                '</button>',
              '</div>',
            '</div>',

            '<div style="font-size:0.75rem;font-weight:900;color:#334155;margin-bottom:4px;">Título y expresión base:</div>',
            '<div style="display:grid;grid-template-columns:repeat(2,1fr);gap:6px;margin-bottom:8px;">',
              AVATAR_STYLES.map(function (av, idx) {
                const selected = idx === (tycoon.avatarIdx % AVATAR_STYLES.length);
                return '<button type="button" data-pickav="' + idx + '" style="padding:7px;border-radius:10px;border:2px solid ' + (selected ? '#16a34a' : '#cbd5e1') + ';background:' + (selected ? '#f0fdf4' : '#f8fafc') + ';color:#0f172a;font-weight:900;cursor:pointer;display:flex;align-items:center;gap:6px;font-size:0.74rem;">' +
                  '<span style="font-size:1.15rem;">' + av.hat + av.face + '</span>' +
                  '<span>' + av.badge + '</span>' +
                '</button>';
              }).join(''),
            '</div>',

            '<div style="font-size:0.75rem;font-weight:900;color:#334155;margin-bottom:4px;">Color de bloque:</div>',
            '<div style="display:grid;grid-template-columns:repeat(3,1fr);gap:5px;margin-bottom:8px;">',
              SKIN_PALETTES.map(function (sk, idx) {
                const selected = idx === ((tycoon.skinIdx || 0) % SKIN_PALETTES.length);
                return '<button type="button" data-picksk="' + idx + '" style="padding:5px 4px;border-radius:9px;border:2px solid ' + (selected ? '#0f172a' : '#cbd5e1') + ';background:' + sk.bg + ';color:#0f172a;font-weight:900;cursor:pointer;font-size:0.7rem;">' + sk.label + '</button>';
              }).join(''),
            '</div>',

            '<div style="font-size:0.75rem;font-weight:900;color:#334155;margin-bottom:4px;">Conjunto base:</div>',
            '<div style="display:grid;grid-template-columns:repeat(4,1fr);gap:5px;margin-bottom:8px;">',
              OUTFIT_PRESETS.map(function (ot, idx) {
                const selected = idx === ((tycoon.outfitIdx || 0) % OUTFIT_PRESETS.length);
                return '<button type="button" data-pickot="' + idx + '" style="padding:5px 4px;border-radius:9px;border:2px solid ' + (selected ? '#0f172a' : '#cbd5e1') + ';background:' + (selected ? '#f0fdf4' : '#f8fafc') + ';color:#0f172a;font-weight:900;cursor:pointer;font-size:0.68rem;">' + ot.icon + ' ' + ot.label + '</button>';
              }).join(''),
            '</div>',

            '<div style="font-size:0.75rem;font-weight:900;color:#334155;margin-bottom:4px;">Armario comprado (' + ownedList.length + ' prendas):</div>',
            ownedList.length
              ? ('<div style="display:flex;flex-wrap:wrap;gap:5px;margin-bottom:10px;">' +
                  ownedList.map(function (w) {
                    const isEq = tycoon.equippedWardrobe[w.slot] === w.id;
                    return '<button type="button" data-equipw="' + w.id + '" style="padding:5px 8px;border-radius:9px;border:1.5px solid ' + (isEq ? '#16a34a' : '#cbd5e1') + ';background:' + (isEq ? '#dcfce7' : '#f8fafc') + ';color:#0f172a;font-size:0.7rem;font-weight:900;cursor:pointer;">' +
                      w.icon + ' ' + w.name + (isEq ? ' ✓' : '') +
                    '</button>';
                  }).join('') +
                '</div>')
              : '<div style="font-size:0.72rem;color:#64748b;margin-bottom:10px;">Aún no has comprado ropa o gorros extra. Ve a <strong>👗 Tienda PRO</strong> para desbloquear muchos estilos.</div>',

            '<div style="display:flex;gap:8px;">',
              '<button type="button" class="btn-primary" id="tyc-m-goshop" style="flex:1;">👗 Ir a Tienda PRO</button>',
              '<button type="button" class="btn-secondary" id="tyc-m-close" style="flex:1;">Cerrar</button>',
            '</div>'
          ].join('');
        }

        modalSlot.innerHTML = [
          '<div style="position:fixed;inset:0;background:rgba(15,23,42,0.72);display:flex;align-items:center;justify-content:center;padding:16px;z-index:10000;">',
            '<div style="background:#ffffff;color:#0f172a;border-radius:20px;padding:18px;max-width:440px;width:100%;max-height:88vh;overflow-y:auto;box-shadow:0 20px 40px rgba(0,0,0,0.35);">',
              innerHtml,
            '</div>',
          '</div>'
        ].join('');

        bindInstantTap(modalSlot.querySelector('#tyc-m-close'), function () {
          modalType = null;
          renderDetailModal();
        });
        bindInstantTap(modalSlot.querySelector('#tyc-m-shopreto'), function () {
          modalType = null;
          activeTab = 'challenge';
          challengeMode = 'choice';
          currentChallenge = generateUniqueChallenge('compras');
          renderAll();
        });
        bindInstantTap(modalSlot.querySelector('#tyc-m-play'), function () {
          modalType = null;
          activeTab = 'challenge';
          challengeMode = 'choice';
          currentChallenge = generateUniqueChallenge();
          renderAll();
        });
        bindInstantTap(modalSlot.querySelector('#tyc-m-buy'), function () {
          const targetId = getNextRecommendedPlot().id;
          modalType = null;
          buyOrUpgradePlot(targetId);
        });
        bindInstantTap(modalSlot.querySelector('#tyc-m-goshop'), function () {
          modalType = null;
          activeTab = 'shop';
          shopSection = 'wardrobe';
          renderAll();
        });
        bindInstantTap(modalSlot.querySelector('#tyc-toggle-walker'), function () {
          tycoon.showMayorWalker = !tycoon.showMayorWalker;
          rebuildWalkers();
          refreshTopHud();
          renderDetailModal();
        });
        modalSlot.querySelectorAll('[data-pickav]').forEach(function (btn) {
          bindInstantTap(btn, function () {
            const idx = parseInt(btn.getAttribute('data-pickav'), 10);
            tycoon.avatarIdx = idx;
            tycoon.mayorName = AVATAR_STYLES[idx].badge;
            rebuildWalkers();
            playTone('build');
            refreshTopHud();
            renderDetailModal();
          });
        });
        modalSlot.querySelectorAll('[data-picksk]').forEach(function (btn) {
          bindInstantTap(btn, function () {
            tycoon.skinIdx = parseInt(btn.getAttribute('data-picksk'), 10);
            playTone('build');
            refreshTopHud();
            renderDetailModal();
          });
        });
        modalSlot.querySelectorAll('[data-pickot]').forEach(function (btn) {
          bindInstantTap(btn, function () {
            tycoon.outfitIdx = parseInt(btn.getAttribute('data-pickot'), 10);
            rebuildWalkers();
            playTone('build');
            refreshTopHud();
            renderDetailModal();
          });
        });
        modalSlot.querySelectorAll('[data-equipw]').forEach(function (btn) {
          bindInstantTap(btn, function () {
            buyOrEquipWardrobe(btn.getAttribute('data-equipw'));
            renderDetailModal();
          });
        });
      }

      function renderCityView() {
        const pinsHtml = PLOTS_DEF.map(function (p) {
          const lv = tycoon.levels[p.id] || 0;
          const cost = getPlotCost(p);
          const canAfford = tycoon.euros + 0.0001 >= cost;
          const vis = getBuildingVisual(p, lv);
          const isSel = tycoon.selectedPlotId === p.id;
          const towerHtml = lv > 0
            ? ('<div class="tyc4-plot-tower" style="height:' + vis.heightPx + 'px;background:' + p.color + ';">' + vis.art + '</div>')
            : ('<span style="font-size:1.05rem;line-height:1.1;">' + vis.art + '</span>');

          return [
            '<button type="button" class="tyc4-plot-pin" data-mapplot="' + p.id + '" style="left:' + p.x + '%;top:' + p.y + '%;background:' + vis.badgeBg + ';border-color:' + (isSel ? '#ffffff' : (canAfford ? '#4ade80' : vis.color)) + ';">',
              '<span style="font-size:0.54rem;font-weight:900;color:' + vis.color + ';white-space:nowrap;">' + vis.stage + '</span>',
              towerHtml,
              '<span style="font-size:0.54rem;font-weight:900;color:#fff;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100%;">' + p.short + '</span>',
              '<span style="font-size:0.54rem;font-weight:800;color:' + (canAfford ? '#86efac' : '#fde047') + ';white-space:nowrap;">' + fmtEur(cost) + '</span>',
            '</button>'
          ].join('');
        }).join('');

        const walkersHtml = walkerEntities.map(function (w) {
          const mayorCls = w.kind === 'mayor' ? ' is-mayor' : '';
          return '<div class="tyc4-walker' + mayorCls + '" data-walker="1" title="' + (w.label || '') + '" style="left:' + w.x + '%;top:' + w.y + '%;">' + w.emoji + '</div>';
        }).join('');

        const mapToggleBtn = [
          '<button type="button" id="tyc-toggle-map" class="tyc4-map-btn">',
            '<span>🗺️ ' + (tycoon.mapExpanded ? 'Ocultar Mapa Amplio 2.5D de Ciudad Euro' : 'Mapa Amplio 2.5D de Ciudad Euro (Calles, Rotonda y Edificios)') + '</span>',
            '<span style="background:rgba(15,23,42,0.55);padding:3px 9px;border-radius:99px;font-size:0.74rem;">' + (tycoon.mapExpanded ? '▲ Desplegado' : '▼ Abrir Mapa') + '</span>',
          '</button>'
        ].join('');

        const mapFrameHtml = tycoon.mapExpanded
          ? [
              '<div style="background:rgba(15,23,42,0.78);border:1.5px solid #334155;border-radius:18px;padding:10px;display:flex;flex-direction:column;gap:8px;">',
                '<div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:6px;">',
                  '<span style="font-size:0.8rem;font-weight:900;color:#bbf7d0;">🛣️ Metrópolis 2.5D · ' + (tycoon.showMayorWalker ? 'Tu avatar pasea con brillo dorado' : 'Avatar oculto en el mapa') + '</span>',
                  '<span style="font-size:0.72rem;font-weight:800;color:#fde047;">🚶 ' + getPeopleCount() + ' personas · 🐾 ' + getAnimalsCount() + ' animales · ' + PLOTS_DEF.length + ' parcelas</span>',
                '</div>',
                (lastMapClickMsg ? '<div style="background:#172554;border:1px solid #60a5fa;color:#dbeafe;border-radius:10px;padding:6px 10px;font-size:0.75rem;font-weight:800;">' + lastMapClickMsg + '</div>' : ''),
                '<div class="tyc4-map-frame">',
                  '<div class="tyc4-sky-strip"></div>',
                  '<div class="tyc4-balloon">🎈</div>',
                  '<div class="tyc4-road-h1"></div>',
                  '<div class="tyc4-road-h2"></div>',
                  '<div class="tyc4-road-v1"></div>',
                  '<div class="tyc4-road-v2"></div>',
                  '<div class="tyc4-car">🚗</div>',
                  '<div class="tyc4-car2">🚕</div>',
                  '<div class="tyc4-roundabout">⛲</div>',
                  pinsHtml,
                  '<div id="tyc-walkers-layer">' + walkersHtml + '</div>',
                '</div>',
              '</div>'
            ].join('')
          : '';

        const cardsHeaderHtml = [
          '<div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;background:rgba(22,101,52,0.45);border:1.5px solid #4ade80;border-radius:14px;padding:10px 12px;">',
            '<div style="font-weight:900;font-size:0.92rem;color:#fff;">🏗️ Parcelas de Construcción (4º Primaria)</div>',
            '<div style="font-size:0.76rem;font-weight:800;color:#dcfce7;">' + PLOTS_DEF.length + ' edificios · Cada nivel sube tu premio por acierto</div>',
          '</div>'
        ].join('');

        const cardsHtml = [
          '<div class="tyc4-plots-grid">',
            PLOTS_DEF.map(function (p) {
              const lv = tycoon.levels[p.id] || 0;
              const cost = getPlotCost(p);
              const canAfford = tycoon.euros + 0.0001 >= cost;
              return [
                '<div style="background:#0f172a;border:2px solid ' + (canAfford ? '#22c55e' : '#334155') + ';border-radius:14px;padding:11px;display:flex;flex-direction:column;justify-content:space-between;gap:8px;min-width:0;">',
                  '<div>',
                    '<div style="display:flex;justify-content:space-between;align-items:center;">',
                      '<span style="font-size:1.3rem;">' + p.icon + '</span>',
                      '<span style="background:' + (lv > 0 ? '#14532d' : '#1e293b') + ';color:' + (lv > 0 ? '#86efac' : '#f8fafc') + ';padding:2px 8px;border-radius:99px;font-size:0.7rem;font-weight:900;">' + (lv > 0 ? ('NV. ' + lv) : 'SOLAR') + '</span>',
                    '</div>',
                    '<div style="font-size:0.92rem;font-weight:900;color:#fff;margin-top:4px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">' + p.name + '</div>',
                    '<div style="font-size:0.72rem;color:#94a3b8;font-weight:700;">Suma +' + fmtEur(p.perHit) + ' por acierto</div>',
                  '</div>',
                  '<button type="button" data-buyplot="' + p.id + '" style="width:100%;padding:8px 6px;border-radius:10px;border:none;cursor:pointer;font-weight:900;font-size:0.76rem;background:' + (canAfford ? '#16a34a' : '#2563eb') + ';color:#fff;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">',
                    (canAfford ? (lv === 0 ? 'Construir · ' : 'Mejorar · ') + fmtEur(cost) : 'Reto ' + p.icon + ' (Faltan ' + fmtEur(cost - tycoon.euros) + ')'),
                  '</button>',
                '</div>'
              ].join('');
            }).join(''),
          '</div>'
        ].join('');

        bodyEl.innerHTML = mapToggleBtn + mapFrameHtml + cardsHeaderHtml + cardsHtml;

        bindInstantTap(bodyEl.querySelector('#tyc-toggle-map'), function () {
          tycoon.mapExpanded = !tycoon.mapExpanded;
          saveTycoon();
          renderCityView();
        });

        bodyEl.querySelectorAll('[data-mapplot]').forEach(function (b) {
          bindInstantTap(b, function () {
            buyOrUpgradePlot(b.getAttribute('data-mapplot'));
          });
        });
        bodyEl.querySelectorAll('[data-buyplot]').forEach(function (b) {
          bindInstantTap(b, function () {
            buyOrUpgradePlot(b.getAttribute('data-buyplot'));
          });
        });
      }

      function applyChallengeReward(isCorrect, correctAnswerText) {
        let answered = false;
        return function finish(ok) {
          if (answered) return;
          answered = true;
          const fb = bodyEl.querySelector('#tyc-q-fb');
          if (!fb) return;
          fb.style.display = 'block';

          if (ok) {
            tycoon.streak++;
            if (tycoon.streak > tycoon.bestStreak) tycoon.bestStreak = tycoon.streak;
            const rewardEur = getRewardPerHit(currentChallenge.isShop);
            let streakBonus = 0;
            let bonusNote = '';
            if (tycoon.streak % 5 === 0) {
              streakBonus = rewardEur;
              bonusNote = ' + Cofre Racha ×5 (+' + fmtEur(streakBonus) + ')';
            } else if (tycoon.streak % 3 === 0) {
              streakBonus = Math.round(rewardEur * 0.5 * 100) / 100;
              bonusNote = ' + Extra Racha ×3 (+' + fmtEur(streakBonus) + ')';
            }
            const totalEarnedNow = Math.round((rewardEur + streakBonus) * 100) / 100;
            tycoon.euros = Math.round((tycoon.euros + totalEarnedNow) * 100) / 100;
            tycoon.totalEarned = Math.round((tycoon.totalEarned + totalEarnedNow) * 100) / 100;
            logHistory('Acierto: +' + fmtEur(totalEarnedNow) + (bonusNote ? ' (Racha)' : ''));
            playTone('ok');
            api.addPoints(15, currentChallenge.subj);
            fb.className = 'feedback-box visible is-correct';
            fb.innerHTML = '<div class="feedback-header">🎉 ¡Cobras +' + fmtEur(totalEarnedNow) + bonusNote + '!</div><div>' + currentChallenge.exp + '</div><div style="margin-top:8px;"><button type="button" class="btn-primary" id="tyc-next-q" style="max-width:240px;">Siguiente reto ➔</button></div>';
          } else {
            tycoon.streak = 0;
            playTone('err');
            fb.className = 'feedback-box visible is-wrong';
            fb.innerHTML = '<div class="feedback-header">💡 Respuesta correcta: ' + correctAnswerText + '</div><div>' + currentChallenge.exp + '</div><div style="margin-top:8px;"><button type="button" class="btn-secondary" id="tyc-next-q" style="max-width:240px;">Nueva pregunta ➔</button></div>';
          }

          refreshTopHud();
          const nxt = fb.querySelector('#tyc-next-q');
          if (nxt) {
            bindInstantTap(nxt, function () {
              challengeMode = 'choice';
              currentChallenge = generateUniqueChallenge();
              renderChallengeView();
            });
          }
        };
      }

      function renderChallengeView() {
        if (!currentChallenge) currentChallenge = generateUniqueChallenge();
        keypadBuffer = '';
        cashBuilderCents = 0;
        const letters = ['A', 'B', 'C', 'D'];

        let modeBodyHtml = '';
        if (currentChallenge.mode === 'keypad_int' || currentChallenge.mode === 'keypad_eur') {
          const isEur = currentChallenge.mode === 'keypad_eur';
          modeBodyHtml = [
            '<div style="display:flex;flex-direction:column;align-items:center;gap:8px;max-width:340px;margin:0 auto;">',
              '<div style="width:100%;background:#020617;border:2px solid #38bdf8;border-radius:14px;padding:10px 14px;display:flex;justify-content:space-between;align-items:center;">',
                '<span id="tyc-kp-disp" style="font-size:1.5rem;font-weight:900;color:#4ade80;">0</span>',
                '<span style="font-size:1rem;font-weight:900;color:#fde047;">' + (isEur ? '€' : 'NUM') + '</span>',
              '</div>',
              '<div id="tyc-kp-grid" style="display:grid;grid-template-columns:repeat(3,1fr);gap:6px;width:100%;">',
                ['1','2','3','4','5','6','7','8','9',',','0','⌫'].map(function (k) {
                  return '<button type="button" data-tkp="' + k + '" style="padding:10px;border-radius:10px;border:1.5px solid #475569;background:#1e293b;color:#fff;font-weight:900;font-size:1rem;cursor:pointer;">' + k + '</button>';
                }).join(''),
              '</div>',
              '<button type="button" id="tyc-kp-ok" class="btn-primary" style="width:100%;">✔ Comprobar Respuesta</button>',
            '</div>'
          ].join('');
        } else if (currentChallenge.mode === 'cash_builder') {
          modeBodyHtml = [
            '<div style="display:flex;flex-direction:column;gap:8px;max-width:440px;margin:0 auto;">',
              '<div style="background:#022c22;border:2px solid #34d399;border-radius:12px;padding:8px 12px;display:flex;justify-content:space-between;align-items:center;">',
                '<span style="font-size:0.78rem;font-weight:800;color:#a7f3d0;">En el mostrador:</span>',
                '<span id="tyc-cash-sum" style="font-size:1.15rem;font-weight:900;color:#4ade80;">0,00 €</span>',
              '</div>',
              '<div id="tyc-cash-denoms" style="display:grid;grid-template-columns:repeat(4,1fr);gap:6px;">',
                [
                  { l: '20 €', c: 2000 }, { l: '10 €', c: 1000 }, { l: '5 €', c: 500 }, { l: '2 €', c: 200 },
                  { l: '1 €', c: 100 }, { l: '50 c.', c: 50 }, { l: '20 c.', c: 20 }, { l: '10 c.', c: 10 }
                ].map(function (d) {
                  return '<button type="button" data-tcash="' + d.c + '" style="padding:8px 4px;border-radius:10px;border:1.5px solid #fbbf24;background:#fef3c7;color:#0f172a;font-weight:900;font-size:0.78rem;cursor:pointer;">' + d.l + '</button>';
                }).join(''),
              '</div>',
              '<div style="display:flex;gap:8px;">',
                '<button type="button" id="tyc-cash-clr" class="btn-secondary" style="flex:1;">🗑️ Vaciar</button>',
                '<button type="button" id="tyc-cash-ok" class="btn-primary" style="flex:1;">💶 Entregar Dinero</button>',
              '</div>',
            '</div>'
          ].join('');
        } else {
          modeBodyHtml = [
            '<div class="options-grid" id="tyc-opts">',
              (currentChallenge.opts || []).map(function (opt, idx) {
                return '<button type="button" class="option-btn" data-topt="' + idx + '"><span class="option-letter">' + letters[idx] + '</span><span>' + opt + '</span></button>';
              }).join(''),
            '</div>'
          ].join('');
        }

        bodyEl.innerHTML = [
          '<div style="background:#0f172a;border:1.5px solid #334155;border-radius:16px;padding:14px;display:flex;flex-direction:column;gap:10px;min-width:0;">',
            '<div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:6px;">',
              '<span style="background:#1d4ed8;color:#fff;padding:4px 10px;border-radius:99px;font-size:0.74rem;font-weight:800;">' + currentChallenge.tag + '</span>',
              '<div style="display:flex;gap:6px;flex-wrap:wrap;">',
                '<button type="button" id="tyc-only-mates" class="mode-btn" style="padding:5px 8px;font-size:0.7rem;">🧮 Mates/Vueltas</button>',
                '<button type="button" id="tyc-mode-kp" class="mode-btn" style="padding:5px 8px;font-size:0.7rem;">⌨️ Teclado</button>',
                '<button type="button" id="tyc-mode-cash" class="mode-btn" style="padding:5px 8px;font-size:0.7rem;">💶 Caja</button>',
                '<button type="button" id="tyc-new-q" class="mode-btn" style="padding:5px 8px;font-size:0.7rem;">🔀 Otra</button>',
              '</div>',
            '</div>',
            '<div style="font-size:1.05rem;font-weight:900;color:#f8fafc;">' + currentChallenge.q + '</div>',
            modeBodyHtml,
            '<div id="tyc-q-fb" class="feedback-box" style="display:none;"></div>',
          '</div>'
        ].join('');

        bindInstantTap(bodyEl.querySelector('#tyc-only-mates'), function () {
          currentChallenge = generateUniqueChallenge('mates');
          renderChallengeView();
        });
        bindInstantTap(bodyEl.querySelector('#tyc-mode-kp'), function () {
          currentChallenge = generateUniqueChallenge(null, api.randInt(0, 1) ? 'keypad_int' : 'keypad_eur');
          renderChallengeView();
        });
        bindInstantTap(bodyEl.querySelector('#tyc-mode-cash'), function () {
          currentChallenge = generateUniqueChallenge('compras', 'cash_builder');
          renderChallengeView();
        });
        bindInstantTap(bodyEl.querySelector('#tyc-new-q'), function () {
          currentChallenge = generateUniqueChallenge();
          renderChallengeView();
        });

        const finishFn = applyChallengeReward(false, String(currentChallenge.ans));

        if (currentChallenge.mode === 'choice') {
          const rightText = (currentChallenge.opts && typeof currentChallenge.ans === 'number')
            ? currentChallenge.opts[currentChallenge.ans]
            : String(currentChallenge.ans);
          const choiceFinish = applyChallengeReward(false, rightText);
          bodyEl.querySelectorAll('[data-topt]').forEach(function (btn) {
            bindInstantTap(btn, function () {
              bodyEl.querySelectorAll('[data-topt]').forEach(function (x) { x.disabled = true; });
              const picked = parseInt(btn.getAttribute('data-topt'), 10);
              if (picked === currentChallenge.ans) {
                btn.classList.add('correct');
                choiceFinish(true);
              } else {
                btn.classList.add('wrong');
                const right = bodyEl.querySelector('[data-topt="' + currentChallenge.ans + '"]');
                if (right) right.classList.add('correct');
                choiceFinish(false);
              }
            });
          });
        } else if (currentChallenge.mode === 'keypad_int' || currentChallenge.mode === 'keypad_eur') {
          const disp = bodyEl.querySelector('#tyc-kp-disp');
          bodyEl.querySelectorAll('[data-tkp]').forEach(function (b) {
            bindInstantTap(b, function () {
              const k = b.getAttribute('data-tkp');
              if (k === '⌫') keypadBuffer = keypadBuffer.slice(0, -1);
              else if (k === ',') {
                if (currentChallenge.mode === 'keypad_eur' && !keypadBuffer.includes(',')) {
                  keypadBuffer = (keypadBuffer || '0') + ',';
                }
              } else if (keypadBuffer.length < 7) {
                keypadBuffer = keypadBuffer === '0' ? k : (keypadBuffer + k);
              }
              if (disp) disp.textContent = keypadBuffer || '0';
            });
          });
          bindInstantTap(bodyEl.querySelector('#tyc-kp-ok'), function () {
            if (!keypadBuffer) return;
            bodyEl.querySelectorAll('[data-tkp]').forEach(function (b) { b.disabled = true; });
            if (currentChallenge.mode === 'keypad_int') {
              const val = parseInt(keypadBuffer.replace(',', ''), 10);
              finishFn(val === currentChallenge.numAns);
            } else {
              const enteredCents = Math.round(parseFloat(keypadBuffer.replace(',', '.')) * 100);
              finishFn(enteredCents === currentChallenge.targetCents);
            }
          });
        } else if (currentChallenge.mode === 'cash_builder') {
          const sumLbl = bodyEl.querySelector('#tyc-cash-sum');
          bodyEl.querySelectorAll('[data-tcash]').forEach(function (b) {
            bindInstantTap(b, function () {
              cashBuilderCents += parseInt(b.getAttribute('data-tcash'), 10);
              if (sumLbl) sumLbl.textContent = fmtEur(cashBuilderCents / 100);
              playTone('ok');
            });
          });
          bindInstantTap(bodyEl.querySelector('#tyc-cash-clr'), function () {
            cashBuilderCents = 0;
            if (sumLbl) sumLbl.textContent = '0,00 €';
          });
          bindInstantTap(bodyEl.querySelector('#tyc-cash-ok'), function () {
            bodyEl.querySelectorAll('[data-tcash]').forEach(function (b) { b.disabled = true; });
            finishFn(cashBuilderCents === currentChallenge.targetCents);
          });
        }
      }

      function renderShopView() {
        const subNavHtml = [
          '<div class="tyc4-subnav">',
            '<button type="button" class="tyc4-subbtn ' + (shopSection === 'wardrobe' ? 'is-active' : '') + '" data-shopsec="wardrobe">👗 Gorros, Pelo y Ropa (' + getOwnedWardrobeCount() + '/' + WARDROBE_DEF.length + ')</button>',
            '<button type="button" class="tyc4-subbtn ' + (shopSection === 'citizens' ? 'is-active' : '') + '" data-shopsec="citizens">🚶🐾 Personas y Mascotas</button>',
            '<button type="button" class="tyc4-subbtn ' + (shopSection === 'upgrades' ? 'is-active' : '') + '" data-shopsec="upgrades">⚙️ Mejoras Urbanas</button>',
          '</div>'
        ].join('');

        let sectionHtml = '';
        if (shopSection === 'wardrobe') {
          const slotLabels = { hat: '🧢 Gorros y Sombreros', hair: '💇 Peinados', cloth: '👕 Ropa', acc: '🕶️ Complementos' };
          sectionHtml = WARDROBE_DEF.map(function (w) {
            const owned = !!tycoon.ownedWardrobe[w.id];
            const equipped = tycoon.equippedWardrobe[w.slot] === w.id;
            const canAfford = tycoon.euros + 0.0001 >= w.cost;
            const btnBg = owned ? (equipped ? '#16a34a' : '#2563eb') : (canAfford ? '#7c3aed' : '#475569');
            const btnTxt = owned ? (equipped ? 'Equipado ✓ (Quitar)' : 'Equipar') : ('Comprar · ' + fmtEur(w.cost));
            return [
              '<div style="background:#0f172a;border:1.5px solid ' + (equipped ? '#4ade80' : (owned ? '#38bdf8' : (canAfford ? '#a855f7' : '#334155'))) + ';border-radius:14px;padding:11px;display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">',
                '<div style="flex:1;min-width:170px;">',
                  '<div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">',
                    '<span style="font-size:1.35rem;">' + w.icon + '</span>',
                    '<span style="font-weight:900;color:#fff;font-size:0.9rem;">' + w.name + '</span>',
                    '<span style="background:#1e293b;color:#fde047;padding:1px 7px;border-radius:99px;font-size:0.65rem;font-weight:900;">' + (slotLabels[w.slot] || w.slot) + '</span>',
                  '</div>',
                  '<div style="font-size:0.74rem;color:#94a3b8;font-weight:700;margin-top:2px;">' + w.desc + '</div>',
                '</div>',
                '<button type="button" data-buyward="' + w.id + '" style="padding:8px 12px;border-radius:10px;border:none;cursor:pointer;font-weight:900;font-size:0.76rem;background:' + btnBg + ';color:#fff;">' + btnTxt + '</button>',
              '</div>'
            ].join('');
          }).join('');
        } else if (shopSection === 'citizens') {
          sectionHtml = CITIZENS_DEF.map(function (c) {
            const cnt = tycoon.citizens[c.id] || 0;
            const cost = getCitizenCost(c);
            const ok = tycoon.euros + 0.0001 >= cost;
            const tagText = c.kind === 'animal' ? 'MASCOTA' : 'PERSONA';
            return [
              '<div style="background:#0f172a;border:1.5px solid ' + (ok ? '#38bdf8' : '#334155') + ';border-radius:14px;padding:11px;display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">',
                '<div style="flex:1;min-width:170px;">',
                  '<div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">',
                    '<span style="font-size:1.3rem;">' + c.emoji + '</span>',
                    '<span style="font-weight:900;color:#fff;font-size:0.9rem;">' + c.name + '</span>',
                    '<span style="background:#1e293b;color:#fde047;padding:1px 7px;border-radius:99px;font-size:0.65rem;font-weight:900;">' + tagText + ' · ×' + cnt + '</span>',
                  '</div>',
                  '<div style="font-size:0.74rem;color:#94a3b8;font-weight:700;margin-top:2px;">' + c.desc + '</div>',
                '</div>',
                '<button type="button" data-buycit="' + c.id + '" style="padding:8px 12px;border-radius:10px;border:none;cursor:pointer;font-weight:900;font-size:0.76rem;background:' + (ok ? '#0284c7' : '#475569') + ';color:#fff;">',
                  'Comprar · ' + fmtEur(cost),
                '</button>',
              '</div>'
            ].join('');
          }).join('');
        } else {
          sectionHtml = UPGRADES_DEF.map(function (u) {
            const lv = tycoon.upgrades[u.id] || 0;
            const cost = getUpgradeCost(u);
            const ok = tycoon.euros + 0.0001 >= cost;
            return [
              '<div style="background:#0f172a;border:1.5px solid ' + (ok ? '#22c55e' : '#334155') + ';border-radius:14px;padding:11px;display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">',
                '<div style="flex:1;min-width:160px;">',
                  '<div style="font-weight:900;color:#fff;font-size:0.9rem;">' + u.name + ' <span style="color:#93c5fd;font-size:0.74rem;">(Nv.' + lv + ')</span></div>',
                  '<div style="font-size:0.74rem;color:#94a3b8;font-weight:700;">' + u.desc + '</div>',
                '</div>',
                '<button type="button" data-buyupg="' + u.id + '" style="padding:8px 12px;border-radius:10px;border:none;cursor:pointer;font-weight:900;font-size:0.76rem;background:' + (ok ? '#16a34a' : '#475569') + ';color:#fff;">',
                  'Comprar · ' + fmtEur(cost),
                '</button>',
              '</div>'
            ].join('');
          }).join('');
        }

        bodyEl.innerHTML = [
          '<div style="display:flex;flex-direction:column;gap:10px;">',
            subNavHtml,
            sectionHtml,
          '</div>'
        ].join('');

        bodyEl.querySelectorAll('[data-shopsec]').forEach(function (b) {
          bindInstantTap(b, function () {
            shopSection = b.getAttribute('data-shopsec');
            renderShopView();
          });
        });

        bodyEl.querySelectorAll('[data-buyward]').forEach(function (b) {
          bindInstantTap(b, function () {
            buyOrEquipWardrobe(b.getAttribute('data-buyward'));
          });
        });

        bodyEl.querySelectorAll('[data-buycit]').forEach(function (b) {
          bindInstantTap(b, function () {
            buyCitizen(b.getAttribute('data-buycit'));
          });
        });

        bodyEl.querySelectorAll('[data-buyupg]').forEach(function (b) {
          bindInstantTap(b, function () {
            const upg = UPGRADES_DEF.find(function (x) { return x.id === b.getAttribute('data-buyupg'); });
            if (!upg) return;
            const cost = getUpgradeCost(upg);
            if (tycoon.euros + 0.0001 < cost) return;
            tycoon.euros = Math.round((tycoon.euros - cost) * 100) / 100;
            tycoon.totalSpent = Math.round((tycoon.totalSpent + cost) * 100) / 100;
            tycoon.upgrades[upg.id] = (tycoon.upgrades[upg.id] || 0) + 1;
            logHistory('Mejora comprada: ' + upg.name + ' por ' + fmtEur(cost));
            playTone('build');
            api.addPoints(15, 'mates');
            renderAll();
          });
        });
      }

      function renderPrestigeView() {
        const pCost = getPrestigeCost();
        const canP = tycoon.euros + 0.0001 >= pCost;
        bodyEl.innerHTML = [
          '<div style="background:#0f172a;border:1.5px solid #a855f7;border-radius:16px;padding:16px;text-align:center;display:flex;flex-direction:column;gap:8px;">',
            '<div style="font-size:2.1rem;">👑</div>',
            '<div style="font-size:1.08rem;font-weight:900;color:#fff;">Prestigio Actual: ×' + tycoon.prestige + '</div>',
            '<p style="margin:0;font-size:0.8rem;color:#cbd5e1;font-weight:700;">Sube tu multiplicador permanente de euros a <strong>×' + (tycoon.prestige + 1) + '</strong>. Reinicia tus edificios pero conservas tu multiplicador, vestuario y progreso de preguntas únicas.</p>',
            '<button type="button" id="tyc-do-prestige" style="padding:10px 14px;border-radius:10px;border:none;cursor:pointer;font-weight:900;font-size:0.82rem;background:' + (canP ? '#9333ea' : '#334155') + ';color:#fff;">',
              'Subir a Prestigio ×' + (tycoon.prestige + 1) + ' · Requiere ' + fmtEur(pCost),
            '</button>',
          '</div>'
        ].join('');

        bindInstantTap(bodyEl.querySelector('#tyc-do-prestige'), function () {
          if (!canP) return;
          const nextP = tycoon.prestige + 1;
          const savedWardrobe = Object.assign({}, tycoon.ownedWardrobe);
          const savedEquipped = Object.assign({}, tycoon.equippedWardrobe);
          tycoon = defaultState();
          tycoon.prestige = nextP;
          tycoon.euros = 25.0;
          tycoon.ownedWardrobe = savedWardrobe;
          tycoon.equippedWardrobe = savedEquipped;
          logHistory('¡Ascenso a Prestigio ×' + nextP + '!');
          rebuildWalkers();
          playTone('ok');
          api.addPoints(50, 'mates');
          renderAll();
        });
      }

      function renderAll() {
        refreshTopHud();
        container.querySelectorAll('[data-tyctab]').forEach(function (btn) {
          btn.classList.toggle('is-active', btn.getAttribute('data-tyctab') === activeTab);
        });
        if (activeTab === 'city') renderCityView();
        else if (activeTab === 'challenge') renderChallengeView();
        else if (activeTab === 'shop') renderShopView();
        else renderPrestigeView();
        renderDetailModal();
      }

      container.querySelectorAll('[data-tyctab]').forEach(function (btn) {
        bindInstantTap(btn, function () {
          activeTab = btn.getAttribute('data-tyctab');
          renderAll();
        });
      });

      bindInstantTap(container.querySelector('#tyc-open-wallet'), function () {
        modalType = 'wallet';
        renderDetailModal();
      });
      bindInstantTap(container.querySelector('#tyc-open-streak'), function () {
        modalType = 'streak';
        renderDetailModal();
      });
      bindInstantTap(container.querySelector('#tyc-open-build'), function () {
        modalType = 'build';
        renderDetailModal();
      });
      bindInstantTap(container.querySelector('#tyc-open-avatar'), function () {
        modalType = 'avatar';
        renderDetailModal();
      });
      bindInstantTap(container.querySelector('#tyc-open-wardrobe'), function () {
        activeTab = 'shop';
        shopSection = 'wardrobe';
        renderAll();
      });
      bindInstantTap(container.querySelector('#tyc-sound-btn'), function () {
        tycoon.soundOn = !tycoon.soundOn;
        refreshTopHud();
      });

      rebuildWalkers();
      renderAll();
      startWalkerLoop();

      return function cleanup() {
        if (animFrameId) cancelAnimationFrame(animFrameId);
        saveTycoon();
      };
    }
  });
})();
