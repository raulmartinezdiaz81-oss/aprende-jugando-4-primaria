/* =========================================================================
   ASIGNATURA: LENGUA CASTELLANA · 4º PRIMARIA (asignaturas/lengua.js)
   - Acentuación (agudas, llanas, esdrújulas), diptongos e hiatos, ortografía
     (b/v, g/j, h, ll/y, puntuación), categorías gramaticales, verbo (presente,
     pasado, futuro), sujeto y predicado, polisemia, homófonas, prefijos/sufijos.
   ========================================================================= */
window.ASIGNATURAS_MODULOS.lengua = {
  id: 'lengua',
  name: 'Lengua',
  icon: '📝',
  desc: 'Tildes, diptongos, verbos y sintaxis',
  bg: 'bg-lengua',

  studyTitle: '📝 Repaso de Lengua · 4º Primaria',
  studyBlocks: {
    acentuacion: {
      label: '🎯 Acentuación e Hiatos',
      title: '🎯 Reglas de acentuación, diptongos e hiatos',
      items: [
        { es: 'Agudas (última sílaba tónica)', va: 'Llevan tilde si acaban en vocal, -n o -s (café, canción)' },
        { es: 'Llanas (penúltima sílaba tónica)', va: 'Llevan tilde si NO acaban en vocal, -n ni -s (árbol, césped)' },
        { es: 'Esdrújulas (antepenúltima sílaba)', va: 'Llevan tilde SIEMPRE (brújula, teléfono)' },
        { es: 'Vocales abiertas vs cerradas', va: 'Abiertas: a, e, o  ·  Cerradas: i, u' },
        { es: 'Diptongo (dos vocales juntas)', va: 'Se pronuncian en la misma sílaba (cie-lo, cui-da-do)' },
        { es: 'Hiato (dos vocales separadas)', va: 'Se separan en sílabas distintas (a-é-re-o, rí-o, pa-ís)' },
        { es: 'Hiato con vocal cerrada tónica', va: 'Siempre lleva tilde (Ma-rí-a, ba-úl, grú-a)' }
      ]
    },
    ortografia: {
      label: '✍️ Ortografía 4º',
      title: '✍️ Uso de B/V, G/J, H, LL/Y y signos de puntuación',
      items: [
        { es: 'Verbos acabados en -bir', va: 'Con B (escribir, recibir) excepto hervir, servir y vivir' },
        { es: 'Adjetivos acabados en -avo, -ave, -ivo', va: 'Con V (suave, nuevo, deportivo, octavo)' },
        { es: 'Terminaciones -aje y -eje', va: 'Con J (equipaje, garaje, viaje, despeje)' },
        { es: 'Verbos acabados en -ger / -gir', va: 'Con G (coger, proteger, dirigir) excepto tejer y crujir' },
        { es: 'Palabras con bu-, bur-, bus-', va: 'Con B (bufanda, burbuja, buscar)' },
        { es: 'Palabras con hum-, horm-, hist-', va: 'Con H (humo, hormiga, historia)' },
        { es: 'Dos puntos (:)', va: 'Antes de una enumeración o tras el saludo de una carta' }
      ]
    },
    gramatica: {
      label: '🧩 Gramática y Oración',
      title: '🧩 Clases de palabras, tiempos verbales, sujeto y predicado',
      items: [
        { es: 'Determinantes demostrativos', va: 'Este, ese, aquel (indican distancia)' },
        { es: 'Determinantes posesivos', va: 'Mi, tu, su, nuestro, vuestro (indican pertenencia)' },
        { es: 'Pronombres personales', va: 'Yo, tú, él/ella, nosotros/as, vosotros/as, ellos/as' },
        { es: 'Adverbios (palabras invariables)', va: 'Lugar (aquí), tiempo (ayer), modo (bien), cantidad (mucho)' },
        { es: 'Preposiciones más usadas', va: 'A, ante, bajo, con, contra, de, desde, en, entre, hacia, hasta, para, por, sin, sobre' },
        { es: 'Sujeto de la oración', va: 'Persona, animal o cosa que realiza la acción (concuerda con el verbo)' },
        { es: 'Predicado de la oración', va: 'Lo que se dice del sujeto (su núcleo siempre es un verbo)' }
      ]
    },
    vocabulario: {
      label: '📚 Vocabulario y Literatura',
      title: '📚 Polisemia, homófonas, prefijos/sufijos y recursos literarios',
      items: [
        { es: 'Palabras polisémicas', va: 'Tienen varios significados (banco, hoja, sierra, cresta)' },
        { es: 'Palabras homófonas', va: 'Suenan igual pero se escriben distinto (hola/ola, tubo/tuvo, vaca/baca)' },
        { es: 'Prefijos (van delante)', va: 're-, des-, in-/im-, sub- (rehacer, desorden, imposible)' },
        { es: 'Sufijos (van detrás)', va: '-ero, -ista, -ería, -ito (panadero, artista, librería)' },
        { es: 'Comparación o símil', va: 'Relaciona dos cosas usando "como" (Sus ojos brillan como estrellas)' },
        { es: 'Personificación', va: 'Da cualidades humanas a animales u objetos (El viento cantaba)' }
      ]
    }
  },

  generateQuestion: function () {
    const { randInt, pick, shuffle } = window.APP_UTILS;
    const cat = randInt(1, 5);

    if (cat === 1) {
      const items = [
        { q: '¿Por qué lleva tilde la palabra "césped"?', ok: 'Porque es llana y no acaba en vocal, -n ni -s', bad: ['Porque es aguda acabada en d', 'Porque es esdrújula', 'Porque tiene un hiato'], e: 'Cés-ped es llana y termina en consonante distinta de -n o -s.' },
        { q: '¿Por qué lleva tilde la palabra "país"?', ok: 'Porque hay un hiato formado por vocal abierta + cerrada tónica', bad: ['Porque es aguda acabada en -s', 'Porque es esdrújula', 'Porque tiene un diptongo'], e: 'Pa-ís separa las dos vocales en sílabas distintas (hiato) y la í tónica lleva tilde.' },
        { q: '¿Cuál de estas palabras contiene un DIPTONGO (dos vocales en la misma sílaba)?', ok: 'ciudad', bad: ['poeta', 'teatro', 'alegría'], e: 'Ciu-dad une dos vocales cerradas (i + u) en una sola sílaba.' },
        { q: '¿Cuál de estas palabras contiene un HIATO (vocales en sílabas separadas)?', ok: 'baúl', bad: ['puerta', 'peine', 'huevo'], e: 'Ba-úl tiene vocal abierta (a) y vocal cerrada tónica (ú), por lo que se separan.' },
        { q: '¿Cuál de estas palabras es AGUDA y debe llevar tilde?', ok: 'corazón', bad: ['examen', 'volumen', 'reloj'], e: 'Co-ra-zón es aguda y acaba en -n, así que lleva tilde.' },
        { q: '¿Cuál de estas palabras es LLANA sin tilde?', ok: 'examen', bad: ['árbol', 'azúcar', 'fácil'], e: 'E-xa-men es llana y acaba en -n, por lo tanto NO lleva tilde.' }
      ];
      const it = pick(items);
      const opts = shuffle([it.ok, it.bad[0], it.bad[1], it.bad[2]]);
      return {
        subject: 'lengua', type: 'choice', topic: 'Acentuación · Diptongos e Hiatos',
        q: it.q, options: opts, answer: opts.indexOf(it.ok), explanation: it.e
      };
    } else if (cat === 2) {
      const items = [
        { q: '¿Qué palabra está escrita correctamente?', ok: 'equipaje', bad: ['equipage', 'ekipaje', 'equipagje'], e: 'Las palabras acabadas en -aje y -eje se escriben con j: equipaje, viaje, garaje.' },
        { q: '¿Cuál de estos verbos es una EXCEPCIÓN a la regla de los acabados en -bir?', ok: 'hervir', bad: ['escribir', 'recibir', 'subir'], e: 'Todos los verbos acabados en -bir se escriben con b excepto hervir, servir y vivir.' },
        { q: '¿Qué adjetivo está escrito correctamente?', ok: 'deportivo', bad: ['deportibo', 'deportibbo', 'deportiuo'], e: 'Los adjetivos acabados en -avo, -ave, -evo, -ivo se escriben con v.' },
        { q: 'Elige la opción correcta: "Ayer mi hermano ___ que ir al dentista."', ok: 'tuvo', bad: ['tubo', 'tuvoo', 'tubbo'], e: '"Tuvo" (con v) es del verbo tener; "tubo" (con b) es una pieza cilíndrica hueca.' },
        { q: '¿Qué verbo se escribe con G?', ok: 'proteger', bad: ['tejer', 'crujir', 'empujar'], e: 'Los verbos acabados en -ger y -gir se escriben con g (proteger, dirigir), salvo tejer y crujir.' },
        { q: '¿Qué signo de puntuación se escribe justo después del saludo en una carta (ej. "Querida abuela___")?', ok: 'Dos puntos (:)', bad: ['Punto y coma (;)', 'Signo de cierre (?)', 'Comillas ("")'], e: 'Tras el encabezado o saludo de una carta se escriben dos puntos (:).' }
      ];
      const it = pick(items);
      const opts = shuffle([it.ok, it.bad[0], it.bad[1], it.bad[2]]);
      return {
        subject: 'lengua', type: 'choice', topic: 'Ortografía · 4º Primaria',
        q: it.q, options: opts, answer: opts.indexOf(it.ok), explanation: it.e
      };
    } else if (cat === 3) {
      const items = [
        { q: 'En la oración "Aquellos perros ladran mucho", ¿qué clase de palabra es "Aquellos"?', ok: 'Determinante demostrativo', bad: ['Determinante posesivo', 'Adverbio', 'Preposición'], e: '"Aquellos" indica lejanía respecto al sustantivo: es un determinante demostrativo.' },
        { q: 'En "Nosotros llegaremos mañana", ¿qué clase de palabra es "Nosotros"?', ok: 'Pronombre personal', bad: ['Sustantivo común', 'Adjetivo', 'Preposición'], e: '"Nosotros" sustituye al nombre de las personas que hablan: es un pronombre personal.' },
        { q: '¿En qué tiempo verbal está la forma "estudiábamos"?', ok: 'Pasado (pretérito imperfecto)', bad: ['Presente', 'Futuro', 'Infinitivo'], e: '"Estudiábamos" expresa una acción ocurrida en el pasado.' },
        { q: '¿Cuál de estas palabras es un ADVERBIO de tiempo?', ok: 'ayer', bad: ['rápido', 'mesa', 'desde'], e: '"Ayer" indica cuándo ocurre la acción y es invariable: adverbio de tiempo.' },
        { q: '¿Cuál de estas palabras es una PREPOSICIÓN?', ok: 'hacia', bad: ['allí', 'alegre', 'cantar'], e: '"Hacia" es una preposición (a, ante, bajo, con, de, desde, en, hacia, para, por...).' },
        { q: 'En "Mis abuelos viven en Alicante", ¿cuál es el SUJETO de la oración?', ok: 'Mis abuelos', bad: ['viven en Alicante', 'en Alicante', 'viven'], e: '¿Quiénes viven en Alicante? Mis abuelos (sujeto).' }
      ];
      const it = pick(items);
      const opts = shuffle([it.ok, it.bad[0], it.bad[1], it.bad[2]]);
      return {
        subject: 'lengua', type: 'choice', topic: 'Gramática y Sintaxis',
        q: it.q, options: opts, answer: opts.indexOf(it.ok), explanation: it.e
      };
    } else if (cat === 4) {
      const items = [
        { q: '¿Qué prefijo debemos añadir a "hacer" para indicar que se vuelve a hacer?', ok: 're- (rehacer)', bad: ['des- (deshacer)', 'in- (inhacer)', 'sub- (subhacer)'], e: 'El prefijo re- indica repetición: rehacer = volver a hacer.' },
        { q: '¿Cuál es la palabra PRIMITIVA de la familia: "panadero, panadería, empanada, panecillo"?', ok: 'pan', bad: ['panadero', 'panadería', 'empanada'], e: 'Todas derivan de la palabra primitiva "pan".' },
        { q: '¿Qué significa que "ola" y "hola" son palabras homófonas?', ok: 'Que se pronuncian igual pero se escriben distinto y tienen distinto significado', bad: ['Que significan exactamente lo mismo', 'Que son antónimos', 'Que son palabras esdrújulas'], e: 'Homófonas = igual sonido (homo- igual, -fono sonido), distinta escritura y significado.' },
        { q: '¿Qué recurso literario aparece en: "Sus dientes eran como perlas blancas"?', ok: 'Comparación (o símil)', bad: ['Personificación', 'Onomatopeya', 'Trabalenguas'], e: 'Compara los dientes con perlas utilizando el nexo "como".' },
        { q: '¿Qué recurso literario aparece en: "Los árboles bailaban alegres con la brisa"?', ok: 'Personificación', bad: ['Comparación', 'Adivinanza', 'Refrán'], e: 'Atribuye una acción humana (bailar alegres) a los árboles.' }
      ];
      const it = pick(items);
      const opts = shuffle([it.ok, it.bad[0], it.bad[1], it.bad[2]]);
      return {
        subject: 'lengua', type: 'choice', topic: 'Vocabulario y Literatura',
        q: it.q, options: opts, answer: opts.indexOf(it.ok), explanation: it.e
      };
    } else {
      const plurals = [
        { q: '¿Cuál es el femenino de "actor"?', ok: 'actriz', bad: ['actora', 'actrisa', 'actrizza'], e: 'El femenino irregular de actor es actriz.' },
        { q: '¿Cuál es el superlativo de "fuerte"?', ok: 'fortísimo / muy fuerte', bad: ['más fuerte que', 'menos fuerte', 'fuertito'], e: 'El grado superlativo expresa la cualidad en su grado máximo (fortísimo).' },
        { q: '¿Cuál de estas palabras es un sustantivo COLECTIVO (en singular nombra un conjunto)?', ok: 'rebaño', bad: ['ovejas', 'perro', 'árboles'], e: '"Rebaño" está en singular pero designa un conjunto de ovejas.' },
        { q: '¿Qué palabra está bien dividida en sílabas?', ok: 'mur-cié-la-go', bad: ['mur-ci-é-la-go', 'murc-ié-la-go', 'mur-cié-lag-o'], e: 'Cié forma un diptongo (vocal cerrada + abierta tónica), así que no se separa.' }
      ];
      const it = pick(plurals);
      const opts = shuffle([it.ok, it.bad[0], it.bad[1], it.bad[2]]);
      return {
        subject: 'lengua', type: 'choice', topic: 'Morfología y Sílabas',
        q: it.q, options: opts, answer: opts.indexOf(it.ok), explanation: it.e
      };
    }
  }
};
