/* =========================================================================
   ASIGNATURA: INGLÉS · 4º PRIMARIA (asignaturas/ingles.js)
   - Present Simple (affirmative, negative, questions with do/does),
     Present Continuous (-ing), can / can't, there is / there are,
     prepositions of place (in, on, under, next to, behind, between),
     comparatives (-er than), WH-questions, telling the time & vocabulary.
   ========================================================================= */
window.ASIGNATURAS_MODULOS.ingles = {
  id: 'ingles',
  name: 'Inglés',
  icon: '🇬🇧',
  desc: 'Present Simple, Continuous & Time',
  bg: 'bg-ingles',

  studyTitle: '🇬🇧 Repaso de Inglés · 4º Primaria',
  studyBlocks: {
    grammar: {
      label: '⚙️ Grammar Rules',
      title: '⚙️ Present Simple, Continuous, Prepositions & Comparatives',
      items: [
        { es: 'Present Simple (He / She / It)', va: 'Se añade -s / -es al verbo (She plays, He watches)' },
        { es: 'Negativa Present Simple', va: "I/You/We/They don't  ·  He/She/It doesn't" },
        { es: 'Preguntas Present Simple', va: 'Do you like...?  ·  Does she play...?' },
        { es: 'Present Continuous (ahora mismo)', va: 'am / is / are + verbo-ing (He is reading)' },
        { es: 'Preposiciones de lugar', va: 'in (dentro), on (encima), under (debajo), behind (detrás), next to (al lado), between (entre)' },
        { es: 'Comparativos cortos', va: 'adjetivo + -er + than (bigger than, faster than, taller than)' },
        { es: 'Interrogativos (WH-)', va: 'What (qué), Where (dónde), When (cuándo), Who (quién), How many (cuántos)' }
      ]
    },
    time: {
      label: '⏰ Telling the Time',
      title: '⏰ Las horas en inglés (O’clock, half past, quarter past/to)',
      items: [
        { es: 'En punto (3:00)', va: "It's three o'clock" },
        { es: 'Y cuarto (3:15)', va: "It's quarter past three" },
        { es: 'Y media (3:30)', va: "It's half past three" },
        { es: 'Menos cuarto (3:45)', va: "It's quarter to four" },
        { es: 'Por la mañana / tarde / noche', va: 'in the morning / in the afternoon / at night' },
        { es: 'Números: 100 / 500 / 1.000', va: 'one hundred / five hundred / one thousand' }
      ]
    },
    vocab: {
      label: '🏙️ City, Jobs & Routines',
      title: '🏙️ Profesiones, lugares de la ciudad, rutinas y transportes',
      items: [
        { es: 'Desayunar / Comer / Cenar', va: 'have breakfast / have lunch / have dinner' },
        { es: 'Levantarse / Ir a dormir', va: 'get up / go to bed' },
        { es: 'Bombero / Médico / Profesor', va: 'firefighter / doctor / teacher' },
        { es: 'Cocinero / Piloto / Veterinario', va: 'chef / pilot / vet' },
        { es: 'Biblioteca / Hospital / Museo', va: 'library / hospital / museum' },
        { es: 'Estación de tren / Supermercado', va: 'train station / supermarket' },
        { es: 'Avión / Barco / Bicicleta', va: 'plane / boat / bike' },
        { es: 'Soleado / Lluvioso / Ventoso', va: 'sunny / rainy / windy' }
      ]
    }
  },

  generateQuestion: function () {
    const { randInt, pick, shuffle } = window.APP_UTILS;
    const type = randInt(1, 3);

    if (type === 1) {
      const dict = [
        { en: 'library', es: 'Biblioteca (para leer o prestar libros)', bad: ['Librería (tienda)', 'Hospital', 'Estación'], cat: 'City Places' },
        { en: 'firefighter', es: 'Bombero/a', bad: ['Cocinero/a', 'Piloto', 'Cartero/a'], cat: 'Jobs' },
        { en: 'have breakfast', es: 'Desayunar', bad: ['Cenar', 'Ir a dormir', 'Hacer los deberes'], cat: 'Daily Routines' },
        { en: 'between', es: 'Entre (dos cosas)', bad: ['Debajo de', 'Encima de', 'Detrás de'], cat: 'Prepositions' },
        { en: 'behind', es: 'Detrás de', bad: ['Delante de', 'Al lado de', 'Dentro de'], cat: 'Prepositions' },
        { en: 'quarter past seven', es: 'Las siete y cuarto (7:15)', bad: ['Las siete menos cuarto (6:45)', 'Las siete y media (7:30)', 'Las siete en punto (7:00)'], cat: 'Time' },
        { en: 'half past four', es: 'Las cuatro y media (4:30)', bad: ['Las cuatro y cuarto (4:15)', 'Las cinco menos cuarto (4:45)', 'Las cuatro en punto (4:00)'], cat: 'Time' },
        { en: 'quarter to nine', es: 'Las nueve menos cuarto (8:45)', bad: ['Las nueve y cuarto (9:15)', 'Las nueve y media (9:30)', 'Las ocho y media (8:30)'], cat: 'Time' },
        { en: 'train station', es: 'Estación de tren', bad: ['Aeropuerto', 'Museo', 'Parque'], cat: 'City Places' },
        { en: 'vet', es: 'Veterinario/a', bad: ['Dentista', 'Mecánico', 'Granjero'], cat: 'Jobs' }
      ];
      const item = pick(dict);
      const opts = shuffle([item.es, item.bad[0], item.bad[1], item.bad[2]]);
      return {
        subject: 'ingles', type: 'choice', topic: 'English 4th · ' + item.cat,
        q: 'What does "' + item.en + '" mean in Spanish?',
        options: opts, answer: opts.indexOf(item.es),
        explanation: '"' + item.en + '" means "' + item.es + '".'
      };
    } else if (type === 2) {
      const hundreds = [100, 200, 300, 400, 500, 600, 700, 800, 900];
      const hWords = { 100: 'one hundred', 200: 'two hundred', 300: 'three hundred', 400: 'four hundred', 500: 'five hundred', 600: 'six hundred', 700: 'seven hundred', 800: 'eight hundred', 900: 'nine hundred' };
      const tens = [20, 30, 40, 50, 60, 70, 80, 90];
      const tWords = { 20: 'twenty', 30: 'thirty', 40: 'forty', 50: 'fifty', 60: 'sixty', 70: 'seventy', 80: 'eighty', 90: 'ninety' };
      const units = [1, 2, 3, 4, 5, 6, 7, 8, 9];
      const uWords = { 1: 'one', 2: 'two', 3: 'three', 4: 'four', 5: 'five', 6: 'six', 7: 'seven', 8: 'eight', 9: 'nine' };

      const h = pick(hundreds);
      const t = pick(tens);
      const u = pick(units);
      const fullNum = h + t + u;
      const word = hWords[h] + ' and ' + tWords[t] + '-' + uWords[u];
      const opts = shuffle([String(fullNum), String(fullNum + 10), String(fullNum - 10), String(h + u * 10 + (t / 10))]);
      return {
        subject: 'ingles', type: 'choice', topic: 'English 4th · Numbers up to 1,000',
        q: 'Which number is "' + word + '"?',
        options: opts, answer: opts.indexOf(String(fullNum)),
        explanation: hWords[h] + ' (' + h + ') + ' + tWords[t] + '-' + uWords[u] + ' (' + (t + u) + ') = ' + fullNum + '.'
      };
    } else {
      const grammar = [
        { q: 'Complete (Present Simple): "She ___ football on Saturdays."', ok: 'plays', bad: ['play', 'playing', 'is play'], e: 'With "she / he / it" in Present Simple affirmative we add -s: plays.' },
        { q: 'Complete (Present Simple negative): "He ___ like broccoli."', ok: "doesn't", bad: ["don't", "isn't", "haven't"], e: 'With "he / she / it" we use "doesn't" + base verb.' },
        { q: 'Complete (Present Simple question): "___ your brother play the guitar?"', ok: 'Does', bad: ['Do', 'Is', 'Are'], e: 'For "your brother" (he) we start questions with "Does".' },
        { q: 'Complete (Present Continuous): "Look! The children ___ in the park right now."', ok: 'are running', bad: ['run', 'is running', 'runs'], e: 'For actions happening right now with plural subject ("children") we use "are + verb-ing".' },
        { q: 'Complete (Comparative): "An elephant is ___ than a mouse."', ok: 'bigger', bad: ['big', 'more big', 'biggest'], e: 'Short comparative adjective: big → bigger than.' },
        { q: 'Complete (WH-question): "___ do you live? I live in Alicante."', ok: 'Where', bad: ['When', 'Who', 'What'], e: '"Where" asks about a place (Alicante).' },
        { q: 'Complete (Preposition): "The cat is sleeping ___ the sofa."', ok: 'on', bad: ['between', 'in front', 'next'], e: '"On the sofa" means encima del sofá.' },
        { q: 'Complete: "___ any milk in the fridge?"', ok: 'Is there', bad: ['Are there', 'There are', 'Do there'], e: '"Milk" is uncountable (singular), so we ask "Is there...?"' }
      ];
      const g = pick(grammar);
      const opts = shuffle([g.ok, g.bad[0], g.bad[1], g.bad[2]]);
      return {
        subject: 'ingles', type: 'choice', topic: 'English 4th · Grammar',
        q: g.q, options: opts, answer: opts.indexOf(g.ok), explanation: g.e
      };
    }
  }
};
