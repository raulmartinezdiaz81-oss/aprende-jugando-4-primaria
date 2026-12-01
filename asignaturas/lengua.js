/* =========================================================================
   ASIGNATURA: LENGUA CASTELLANA · 4º PRIMARIA (asignaturas/lengua.js)
   - Integra el contenido de las 5 fichas del libro (palabras agudas, llanas,
     esdrújulas, demostrativos y posesivos) junto con los ejercicios del
     examen de repaso y un amplio banco de juegos de ortografía, acentuación,
     diptongos/hiatos, demostrativos, posesivos, sintaxis y vocabulario.
   - Soporta preguntas de tipo 'fill' (escribir/rellenar palabra y tipo:
     aguda, llana o esdrújula; o escribir la forma correcta de ortografía,
     demostrativo, posesivo o sujeto) y preguntas de elección múltiple
     ('choice') con juegos variados.
   - Al pulsar un tema o bloque, generateQuestion devuelve preguntas de ese
     tema/bloque y evita repetir hasta agotar el bloque de forma estricta
     (sin reciclar preguntas ya vistas hasta terminar todas las del pool
     activo y con barajado Fisher-Yates para evitar repeticiones seguidas).
   - Ningún enunciado (q) contiene pistas ni respuestas entre corchetes.
   ========================================================================= */
window.ASIGNATURAS_MODULOS.lengua = {
  id: 'lengua',
  name: 'Lengua',
  icon: '📝',
  desc: 'Tildes, diptongos, demostrativos, posesivos, verbos y sintaxis',
  bg: 'bg-lengua',

  studyTitle: '📝 Repaso de Lengua · 4º Primaria',
  studyBlocks: {
    acentuacion: {
      label: '🎯 Acentuación e Hiatos',
      title: '🎯 Reglas de acentuación, diptongos e hiatos',
      guide: {
        type: 'syllable-stress',
        caption: 'Esquema de sílaba tónica: AGUDAS (última) · LLANAS (penúltima) · ESDRÚJULAS (antepenúltima)',
        svg: '<svg viewBox="0 0 360 76" width="100%" height="76" role="img" aria-label="Esquema visual de sílaba tónica en agudas, llanas y esdrújulas"><rect x="6" y="8" width="108" height="60" rx="10" fill="#eef6ff" stroke="#3b82f6" stroke-width="1.5"/><text x="60" y="24" text-anchor="middle" font-size="11" font-weight="bold" fill="#1d4ed8">AGUDA · ÚLTIMA</text><text x="34" y="46" text-anchor="middle" font-size="12" fill="#64748b">co</text><text x="56" y="46" text-anchor="middle" font-size="12" fill="#64748b">ra</text><rect x="70" y="33" width="34" height="20" rx="5" fill="#dbeafe" stroke="#2563eb"/><text x="87" y="47" text-anchor="middle" font-size="12" font-weight="bold" fill="#1e3a8a">ZÓN</text><text x="60" y="62" text-anchor="middle" font-size="9" fill="#1e40af">Tilde: vocal, -n, -s</text><rect x="126" y="8" width="108" height="60" rx="10" fill="#f0fdf4" stroke="#22c55e" stroke-width="1.5"/><text x="180" y="24" text-anchor="middle" font-size="11" font-weight="bold" fill="#15803d">LLANA · PENÚLTIMA</text><rect x="135" y="33" width="30" height="20" rx="5" fill="#dcfce7" stroke="#16a34a"/><text x="150" y="47" text-anchor="middle" font-size="12" font-weight="bold" fill="#14532d">CÉS</text><text x="182" y="46" text-anchor="middle" font-size="12" fill="#64748b">ped</text><text x="180" y="62" text-anchor="middle" font-size="9" fill="#166534">Tilde: NO -n, -s, vocal</text><rect x="246" y="8" width="108" height="60" rx="10" fill="#fefce8" stroke="#eab308" stroke-width="1.5"/><text x="300" y="24" text-anchor="middle" font-size="11" font-weight="bold" fill="#a16207">ESDRÚJULA · ANTEP.</text><rect x="253" y="33" width="32" height="20" rx="5" fill="#fef08a" stroke="#ca8a04"/><text x="269" y="47" text-anchor="middle" font-size="12" font-weight="bold" fill="#713f12">BRÚ</text><text x="297" y="46" text-anchor="middle" font-size="12" fill="#64748b">ju</text><text x="320" y="46" text-anchor="middle" font-size="12" fill="#64748b">la</text><text x="300" y="62" text-anchor="middle" font-size="9" fill="#854d0e">Tilde: SIEMPRE</text></svg>'
      },
      items: [
        { es: 'Agudas · Regla con tilde', va: 'Llevan tilde si acaban en vocal, -n o -s (regalo/regaló, celebracion/celebración, yoyo/yoyó, corazon/corazón, bambu/bambú, desvan/desván, almacen/almacén, menu/menú, pantalon/pantalón, cinturon/cinturón, boton/botón, calcetin/calcetín, melocoton/melocotón, esqui/esquí, balon/balón, baston/bastón, camion/camión, sofa/sofá)' },
        { es: 'Agudas · Regla sin tilde', va: 'No llevan tilde si terminan en otra consonante (amistad, color, andador, cortes, pared, reloj)' },
        { es: 'Llanas · Regla con tilde', va: 'Llevan tilde si terminan en consonante distinta de -n o -s (azucar/azúcar, arbol/árbol, debil/débil, nectar/néctar, portatil/portátil, torax/tórax, alcazar/alcázar, carcel/cárcel, versatil/versátil, futbol/fútbol, album/álbum, crater/cráter, comic/cómic, lapiz/lápiz, facil/fácil)' },
        { es: 'Llanas · Regla sin tilde', va: 'No llevan tilde si terminan en vocal, -n o -s (amarillo, servilleta, elegante, jueves, tomate, col, queso, uvas, examen, margen, joven, resumen, cuaderno, mesa)' },
        { es: 'Llanas terminadas en -z con tilde', va: 'Llevan tilde por acabar en -z: lápiz, pez, cáliz, raíz, maíz' },
        { es: 'Singular de llanas en plural', va: 'Al pasar del plural al singular se comprueba la terminación: lapices -> lapiz (con tilde), mastiles -> mastil (con tilde), margenes -> margen (sin tilde), jovenes -> joven (sin tilde), automoviles -> automovil (con tilde), resumenes -> resumen (sin tilde), cocteles -> coctel (con tilde), marmoles -> marmol (con tilde), carceles -> carcel (con tilde), fosiles -> fosil (con tilde)' },
        { es: 'Esdrújulas · Regla general', va: 'Llevan tilde SIEMPRE en la antepenúltima sílaba (exotico/exótico, brujula/brújula, helicoptero/helicóptero, telefono/teléfono, lampara/lámpara, semaforo/semáforo, fantasticos/fantásticos, magnificos/magníficos, libelula/libélula, publico/público, sabado/sábado, pajaro/pájaro, jovenes/jóvenes, musica/música)' },
        { es: 'Nombres propios esdrújulos', va: 'Llevan tilde SIEMPRE: Alvaro/Álvaro, Monica/Mónica, Angeles/Ángeles, Iñigo/Íñigo, Barbara/Bárbara, Merida/Mérida, Atlantida/Atlántida, Belen/Belén (aguda con tilde)' },
        { es: 'Vocales abiertas vs cerradas', va: 'Abiertas: a, e, o  ·  Cerradas: i, u' },
        { es: 'Diptongo (dos vocales juntas)', va: 'Se pronuncian en la misma sílaba (cie-lo, cui-da-do, ciu-dad, puer-ta, pei-ne, hue-vo)' },
        { es: 'Hiato (dos vocales separadas)', va: 'Se separan en sílabas distintas (a-e-re-o, ri-o/rí-o, pa-is/pa-ís, po-e-ta, te-a-tro, a-le-gri-a/a-le-grí-a)' },
        { es: 'Hiato con vocal cerrada tónica', va: 'Siempre lleva tilde (Ma-ri-a/Ma-rí-a, ba-ul/ba-úl, gru-a/grú-a, pa-is/pa-ís)' }
      ]
    },
    ortografia: {
      label: '✍️ Ortografía 4º',
      title: '✍️ Uso de B/V, G/J, H, LL/Y y signos de puntuación',
      guide: {
        type: 'orthography-compass',
        caption: 'Esquema de ortografía: terminaciones clave, puntuación y pares que suenan igual',
        svg: '<svg viewBox="0 0 360 66" width="100%" height="66" role="img" aria-label="Esquema visual de ortografía"><rect x="8" y="8" width="168" height="50" rx="10" fill="#f8fafc" stroke="#94a3b8" stroke-width="1.5"/><text x="92" y="27" text-anchor="middle" font-size="11" font-weight="bold" fill="#0f172a">B / V / G / J / H</text><text x="92" y="45" text-anchor="middle" font-size="10" fill="#475569">-bir (B) · -avo/-ivo (V) · -aje (J)</text><rect x="184" y="8" width="168" height="50" rx="10" fill="#fdf4ff" stroke="#c084fc" stroke-width="1.5"/><text x="268" y="27" text-anchor="middle" font-size="11" font-weight="bold" fill="#6b21a8">PUNTUACIÓN Y HOMÓFONAS</text><text x="268" y="45" text-anchor="middle" font-size="10" fill="#7e22ce">Saludo carta -> : · tubo / tuvo</text></svg>'
      },
      items: [
        { es: 'Verbos acabados en -bir', va: 'Con B (escribir, recibir, subir) excepto hervir, servir y vivir' },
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
      title: '🧩 Demostrativos, posesivos, clases de palabras, verbos y sintaxis',
      guide: {
        type: 'demonstratives-and-possessives-scheme',
        caption: 'Esquema de Demostrativos (Cercanía · Distancia media · Lejanía · Singular/Plural) y Posesivos',
        svg: '<svg viewBox="0 0 360 112" width="100%" height="112" role="img" aria-label="Esquema de demostrativos por distancia, género y número"><rect x="6" y="6" width="348" height="72" rx="10" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/><text x="122" y="21" text-anchor="middle" font-size="10" font-weight="bold" fill="#0369a1">SINGULAR (Masc. / Fem.)</text><text x="276" y="21" text-anchor="middle" font-size="10" font-weight="bold" fill="#15803d">PLURAL (Masc. / Fem.)</text><rect x="12" y="26" width="336" height="15" rx="4" fill="#e0f2fe"/><text x="18" y="37" font-size="9.5" font-weight="bold" fill="#0c4a6e">CERCANÍA</text><text x="122" y="37" text-anchor="middle" font-size="9.5" fill="#0c4a6e">este · esta</text><text x="276" y="37" text-anchor="middle" font-size="9.5" fill="#0c4a6e">estos · estas</text><rect x="12" y="43" width="336" height="15" rx="4" fill="#fef3c7"/><text x="18" y="54" font-size="9.5" font-weight="bold" fill="#78350f">DIST. MEDIA</text><text x="122" y="54" text-anchor="middle" font-size="9.5" fill="#78350f">ese · esa</text><text x="276" y="54" text-anchor="middle" font-size="9.5" fill="#78350f">esos · esas</text><rect x="12" y="60" width="336" height="15" rx="4" fill="#fce7f3"/><text x="18" y="71" font-size="9.5" font-weight="bold" fill="#831843">LEJANÍA</text><text x="122" y="71" text-anchor="middle" font-size="9.5" fill="#831843">aquel · aquella</text><text x="276" y="71" text-anchor="middle" font-size="9.5" fill="#831843">aquellos · aquellas</text><rect x="6" y="83" width="348" height="23" rx="8" fill="#eef2ff" stroke="#818cf8" stroke-width="1.2"/><text x="180" y="98" text-anchor="middle" font-size="9.5" font-weight="bold" fill="#3730a3">POSESIVOS: mi/mis · tu/tus · su/sus · nuestro/a/os/as · vuestro/a/os/as · mío/tuyo/suyo</text></svg>'
      },
      items: [
        { es: 'Demostrativos · Cercanía', va: 'Singular: este (masculino), esta (femenino) · Plural: estos (masculino), estas (femenino)' },
        { es: 'Demostrativos · Distancia media', va: 'Singular: ese (masculino), esa (femenino) · Plural: esos (masculino), esas (femenino)' },
        { es: 'Demostrativos · Lejanía', va: 'Singular: aquel (masculino), aquella (femenino) · Plural: aquellos (masculino), aquellas (femenino)' },
        { es: 'Concordancia y análisis de demostrativos', va: 'Concuerdan en género y número con el sustantivo y son determinantes delante de él (ejemplos: estos guantes -> masc., plural, cercanía; esas camisetas -> fem., plural, dist. media; aquellas cigueñas -> fem., plural, lejanía; esta bicicleta -> fem., singular, cercanía; aquel regalo -> masc., singular, lejanía; ese monopatin -> masc., singular, dist. media; este libro -> masc., singular, cercanía; aquellas montañas -> fem., plural, lejanía; ese balon -> masc., singular, distancia media; estas zapatillas -> fem., plural, cercanía)' },
        { es: 'Posesivos · Singular', va: 'Masculino: mi, tu, su, nuestro, vuestro, mio, tuyo, suyo · Femenino: mi, tu, su, nuestra, vuestra, mia, tuya, suya' },
        { es: 'Posesivos · Plural', va: 'Masculino: mis, tus, sus, nuestros, vuestros, mios, tuyos, suyos · Femenino: mis, tus, sus, nuestras, vuestras, mias, tuyas, suyas' },
        { es: 'Posesivos con sustantivos (ficha y examen)', va: 'Expresan a qué persona o personas pertenece un ser u objeto (ejemplos: nuestro colegio, mi maleta, tu idea, nuestro viaje, amiga tuya, vecina nuestra, vuestras bicicletas, mi jardin, sus ojos, su pelo, mi clase, nuestra proxima salida, sus obras, nuestros artistas, sus mochilas, tu estuche, nuestra casa, su chaqueta)' },
        { es: 'Posesivo vs. Pronombre personal', va: 'El posesivo expresa pertenencia/acompaña al sustantivo (Tu perro es muy cariñoso; Tu hermano juega en el equipo; Me gusta mi bicicleta nueva; Han llamado a mi puerta); el pronombre personal sustituye al nombre (Tu tienes un perro cariñoso; Tu juegas en el equipo; A mi me gusta la bicicleta nueva; Me han llamado a mi)' },
        { es: 'Pronombres personales', va: 'Yo, tu, el/ella, nosotros/as, vosotros/as, ellos/as' },
        { es: 'Adverbios (palabras invariables)', va: 'Lugar (aqui), tiempo (ayer), modo (bien), cantidad (mucho)' },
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
        { es: 'Sufijos (van detrás)', va: '-ero, -ista, -eria, -ito (panadero, artista, libreria)' },
        { es: 'Comparación o símil', va: 'Relaciona dos cosas usando "como" (Sus ojos brillan como estrellas)' },
        { es: 'Personificación', va: 'Da cualidades humanas a animales u objetos (El viento cantaba)' }
      ]
    }
  },

  topicOptions: [
    { id: 'acentuacion', label: '🎯 Acentuación e Hiatos (todas)' },
    { id: 'agudas_llanas_esdrujulas', label: '⚡ Palabras agudas, llanas y esdrújulas' },
    { id: 'diptongos_hiatos', label: '🔤 Diptongos e hiatos' },
    { id: 'ortografia', label: '✍️ Ortografía 4º' },
    { id: 'gramatica', label: '🧩 Gramática y Oración (todas)' },
    { id: 'demostrativos_posesivos', label: '📍🎒 Demostrativos y posesivos' },
    { id: 'verbos_sintaxis', label: '🗣️ Verbos, pronombres y sintaxis' },
    { id: 'vocabulario', label: '📚 Vocabulario y Literatura' }
  ],

  _questionBank: [
    // ================= AGUDAS (20 preguntas) =================
    {
      block: 'acentuacion',
      subtopic: 'agudas',
      topic: 'Acentuación de palabras agudas',
      type: 'fill',
      prompt: 'balon',
      placeholderWord: 'Escribe la palabra (con o sin tilde)',
      placeholderType: 'aguda, llana o esdrújula',
      q: 'Escribe "balon" con tilde si corresponde e indica de qué tipo es:',
      acceptWords: ['balon', 'balón'],
      acceptTypes: ['aguda'],
      ok: 'balón — aguda',
      bad: ['balon — llana', 'balón — esdrújula', 'balon — aguda'],
      e: '"Balón" es una palabra aguda (sílaba tónica en la última) y lleva tilde porque termina en -n.'
    },
    {
      block: 'acentuacion',
      subtopic: 'agudas',
      topic: 'Acentuación de palabras agudas',
      type: 'fill',
      prompt: 'camion',
      placeholderWord: 'Escribe la palabra (con o sin tilde)',
      placeholderType: 'aguda, llana o esdrújula',
      q: 'Escribe "camion" con tilde si corresponde e indica de qué tipo es:',
      acceptWords: ['camion', 'camión'],
      acceptTypes: ['aguda'],
      ok: 'camión — aguda',
      bad: ['camion — llana', 'camión — esdrújula', 'camion — aguda'],
      e: '"Camión" es aguda y lleva tilde por terminar en -n.'
    },
    {
      block: 'acentuacion',
      subtopic: 'agudas',
      topic: 'Acentuación de palabras agudas',
      type: 'fill',
      prompt: 'reloj',
      placeholderWord: 'Escribe la palabra (con o sin tilde)',
      placeholderType: 'aguda, llana o esdrújula',
      q: 'Escribe "reloj" con tilde si corresponde e indica de qué tipo es:',
      acceptWords: ['reloj'],
      acceptTypes: ['aguda'],
      ok: 'reloj — aguda',
      bad: ['relój — aguda', 'reloj — llana', 'reloj — esdrújula'],
      e: '"Reloj" es aguda (fuerza en la última sílaba) y no lleva tilde porque termina en -j.'
    },
    {
      block: 'acentuacion',
      subtopic: 'agudas',
      topic: 'Acentuación de palabras agudas',
      type: 'fill',
      prompt: 'sofa',
      placeholderWord: 'Escribe la palabra (con o sin tilde)',
      placeholderType: 'aguda, llana o esdrújula',
      q: 'Escribe "sofa" con tilde si corresponde e indica qué tipo de palabra es:',
      acceptWords: ['sofa', 'sofá'],
      acceptTypes: ['aguda'],
      ok: 'sofá — aguda',
      bad: ['sofa — llana', 'sofá — esdrújula', 'sofa — aguda'],
      e: '"Sofá" es aguda y lleva tilde porque termina en vocal (-a).'
    },
    {
      block: 'acentuacion',
      subtopic: 'agudas',
      topic: 'Acentuación de palabras agudas',
      type: 'fill',
      prompt: 'pared',
      placeholderWord: 'Escribe la palabra (con o sin tilde)',
      placeholderType: 'aguda, llana o esdrújula',
      q: 'Escribe "pared" con tilde si corresponde e indica qué tipo de palabra es:',
      acceptWords: ['pared'],
      acceptTypes: ['aguda'],
      ok: 'pared — aguda',
      bad: ['paréd — aguda', 'pared — llana', 'pared — esdrújula'],
      e: '"Pared" es aguda y no lleva tilde porque termina en -d.'
    },
    {
      block: 'acentuacion',
      subtopic: 'agudas',
      topic: 'Acentuación de palabras agudas',
      type: 'fill',
      prompt: 'almacen',
      placeholderWord: 'Escribe la palabra (con o sin tilde)',
      placeholderType: 'aguda, llana o esdrújula',
      q: 'Pon tilde si corresponde y clasifica la palabra "almacen":',
      acceptWords: ['almacen', 'almacén'],
      acceptTypes: ['aguda'],
      ok: 'almacén — aguda',
      bad: ['almacen — llana', 'almacén — esdrújula', 'almacen — aguda'],
      e: '"Almacén" es aguda y lleva tilde por terminar en -n.'
    },
    {
      block: 'acentuacion',
      subtopic: 'agudas',
      topic: 'Acentuación de palabras agudas',
      type: 'fill',
      prompt: 'corazon',
      placeholderWord: 'Escribe la palabra (con o sin tilde)',
      placeholderType: 'aguda, llana o esdrújula',
      q: 'Pon tilde si corresponde y clasifica la palabra "corazon":',
      acceptWords: ['corazon', 'corazón'],
      acceptTypes: ['aguda'],
      ok: 'corazón — aguda',
      bad: ['corazon — llana', 'corazón — esdrújula', 'corazon — aguda'],
      e: '"Corazón" es aguda y lleva tilde por terminar en -n.'
    },
    {
      block: 'acentuacion',
      subtopic: 'agudas',
      topic: 'Acentuación de palabras agudas',
      type: 'fill',
      prompt: 'bambu',
      placeholderWord: 'Escribe la palabra (con o sin tilde)',
      placeholderType: 'aguda, llana o esdrújula',
      q: 'Pon tilde si corresponde y clasifica la palabra "bambu":',
      acceptWords: ['bambu', 'bambú'],
      acceptTypes: ['aguda'],
      ok: 'bambú — aguda',
      bad: ['bambu — llana', 'bambú — esdrújula', 'bambu — aguda'],
      e: '"Bambú" es aguda y lleva tilde porque termina en vocal (-u).'
    },
    {
      block: 'acentuacion',
      subtopic: 'agudas',
      topic: 'Acentuación de palabras agudas',
      type: 'fill',
      prompt: 'calcetin',
      placeholderWord: 'Escribe la palabra (con o sin tilde)',
      placeholderType: 'aguda, llana o esdrújula',
      q: 'Pon tilde si corresponde y clasifica la palabra "calcetin":',
      acceptWords: ['calcetin', 'calcetín'],
      acceptTypes: ['aguda'],
      ok: 'calcetín — aguda',
      bad: ['calcetin — llana', 'calcetín — esdrújula', 'calcetin — aguda'],
      e: '"Calcetín" es aguda y lleva tilde porque acaba en -n.'
    },
    {
      block: 'acentuacion',
      subtopic: 'agudas',
      topic: 'Acentuación de palabras agudas',
      type: 'fill',
      prompt: 'amistad',
      placeholderWord: 'Escribe la palabra (con o sin tilde)',
      placeholderType: 'aguda, llana o esdrújula',
      q: 'Escribe "amistad" con tilde si corresponde e indica de qué tipo es:',
      acceptWords: ['amistad'],
      acceptTypes: ['aguda'],
      ok: 'amistad — aguda',
      bad: ['amistád — aguda', 'amistad — llana', 'amistad — esdrújula'],
      e: '"Amistad" es aguda (a-mis-TAD) y no lleva tilde por terminar en -d.'
    },
    {
      block: 'acentuacion',
      subtopic: 'agudas',
      topic: 'Acentuación de palabras agudas',
      type: 'fill',
      prompt: 'pantalon',
      placeholderWord: 'Escribe la palabra (con o sin tilde)',
      placeholderType: 'aguda, llana o esdrújula',
      q: 'Escribe "pantalon" con tilde si corresponde e indica de qué tipo es:',
      acceptWords: ['pantalon', 'pantalón'],
      acceptTypes: ['aguda'],
      ok: 'pantalón — aguda',
      bad: ['pantalon — llana', 'pantalón — esdrújula', 'pantalon — aguda'],
      e: '"Pantalón" es aguda y lleva tilde porque termina en -n.'
    },
    {
      block: 'acentuacion',
      subtopic: 'agudas',
      topic: 'Acentuación de palabras agudas',
      type: 'fill',
      prompt: 'andador',
      placeholderWord: 'Escribe la palabra (con o sin tilde)',
      placeholderType: 'aguda, llana o esdrújula',
      q: 'Escribe "andador" con tilde si corresponde e indica de qué tipo es:',
      acceptWords: ['andador'],
      acceptTypes: ['aguda'],
      ok: 'andador — aguda',
      bad: ['andadór — aguda', 'andador — llana', 'andador — esdrújula'],
      e: '"Andador" es aguda y no lleva tilde porque termina en -r.'
    },
    {
      block: 'acentuacion',
      subtopic: 'agudas',
      topic: 'Acentuación de palabras agudas',
      q: '¿Qué regla siguen las palabras agudas para llevar tilde?',
      ok: 'Llevan tilde cuando terminan en vocal, -n o -s',
      bad: ['Llevan tilde siempre en la ultima silaba', 'Llevan tilde solo cuando terminan en consonante distinta de -n o -s', 'Nunca llevan tilde en nombres propios'],
      e: 'Las palabras agudas tienen la silaba tonica en la ultima silaba y llevan tilde si acaban en vocal, -n o -s.'
    },
    {
      block: 'acentuacion',
      subtopic: 'agudas',
      topic: 'Acentuación de palabras agudas',
      q: 'Juego de reglas: ¿Por qué "sofá" lleva tilde y "pared" NO?',
      ok: '"Sofá" es aguda y termina en vocal; "pared" es aguda y termina en -d',
      bad: ['"Sofá" es llana y "pared" es esdrújula', 'Porque "pared" termina en vocal y "sofá" en consonante', 'Las dos son esdrújulas'],
      e: 'Las agudas llevan tilde si terminan en vocal, -n o -s ("sofá" acaba en -a); "pared" acaba en -d y no lleva tilde.'
    },
    {
      block: 'acentuacion',
      subtopic: 'agudas',
      topic: 'Acentuación de palabras agudas',
      q: 'Completa la oración: "En el ___ guardamos las cajas del trastero."',
      ok: 'almacén',
      bad: ['alcázar', 'fútbol', 'helicóptero'],
      e: '"Almacén" es aguda terminada en -n y lleva tilde.'
    },
    {
      block: 'acentuacion',
      subtopic: 'agudas',
      topic: 'Acentuación de palabras agudas',
      q: 'Completa la oración: "Nos preparamos un ___ muy rico para cenar."',
      ok: 'menú',
      bad: ['lápiz', 'árbol', 'brújula'],
      e: '"Menú" es palabra aguda terminada en vocal (-ú) y lleva tilde.'
    },
    {
      block: 'acentuacion',
      subtopic: 'agudas',
      topic: 'Acentuación de palabras agudas',
      q: 'Completa la oración: "El abuelo se apoya en su ___ al pasear."',
      ok: 'bastón',
      bad: ['lápiz', 'fútbol', 'sábado'],
      e: '"Bastón" es palabra aguda terminada en -n y lleva tilde.'
    },
    {
      block: 'acentuacion',
      subtopic: 'agudas',
      topic: 'Acentuación de palabras agudas',
      q: 'Juego caza-agudas: ¿Cuál de estas palabras es AGUDA y lleva tilde?',
      ok: 'pantalón',
      bad: ['lápiz', 'árbol', 'brújula'],
      e: '"Pantalón" tiene la sílaba tónica en la última sílaba y acaba en -n, por lo que es aguda con tilde.'
    },
    {
      block: 'acentuacion',
      subtopic: 'agudas',
      topic: 'Acentuación de palabras agudas',
      q: 'Juego de clasificación: ¿Qué tipo de palabra es "cinturón"?',
      ok: 'Aguda con tilde (acaba en -n)',
      bad: ['Llana con tilde', 'Esdrújula', 'Aguda sin tilde'],
      e: 'Cin-tu-RÓN tiene la sílaba tónica en la última sílaba y termina en -n: aguda con tilde.'
    },
    {
      block: 'acentuacion',
      subtopic: 'agudas',
      topic: 'Acentuación de palabras agudas',
      q: 'Juego de la intrusa: ¿Cuál de estas palabras NO es aguda?',
      ok: 'lámpara',
      bad: ['camión', 'reloj', 'sofá'],
      e: '"Lámpara" es esdrújula (LÁM-pa-ra); "camión", "reloj" y "sofá" son agudas.'
    },

    // ================= LLANAS (20 preguntas) =================
    {
      block: 'acentuacion',
      subtopic: 'llanas',
      topic: 'Acentuación de palabras llanas',
      type: 'fill',
      prompt: 'arbol',
      placeholderWord: 'Escribe la palabra (con o sin tilde)',
      placeholderType: 'aguda, llana o esdrújula',
      q: 'Escribe "arbol" con tilde si corresponde e indica de qué tipo es:',
      acceptWords: ['arbol', 'árbol'],
      acceptTypes: ['llana'],
      ok: 'árbol — llana',
      bad: ['arbol — aguda', 'árbol — esdrújula', 'arbol — llana'],
      e: '"Árbol" es llana y lleva tilde por acabar en -l.'
    },
    {
      block: 'acentuacion',
      subtopic: 'llanas',
      topic: 'Acentuación de palabras llanas',
      type: 'fill',
      prompt: 'cuaderno',
      placeholderWord: 'Escribe la palabra (con o sin tilde)',
      placeholderType: 'aguda, llana o esdrújula',
      q: 'Escribe "cuaderno" con tilde si corresponde e indica de qué tipo es:',
      acceptWords: ['cuaderno'],
      acceptTypes: ['llana'],
      ok: 'cuaderno — llana',
      bad: ['cuadérno — llana', 'cuaderno — aguda', 'cuaderno — esdrújula'],
      e: '"Cuaderno" es llana y no lleva tilde porque termina en vocal (-o).'
    },
    {
      block: 'acentuacion',
      subtopic: 'llanas',
      topic: 'Acentuación de palabras llanas',
      type: 'fill',
      prompt: 'lapiz',
      placeholderWord: 'Escribe la palabra (con o sin tilde)',
      placeholderType: 'aguda, llana o esdrújula',
      q: 'Escribe "lapiz" con tilde si corresponde e indica de qué tipo es:',
      acceptWords: ['lapiz', 'lápiz'],
      acceptTypes: ['llana'],
      ok: 'lápiz — llana',
      bad: ['lapiz — aguda', 'lápiz — esdrújula', 'lapiz — llana'],
      e: '"Lápiz" es llana y lleva tilde por terminar en -z.'
    },
    {
      block: 'acentuacion',
      subtopic: 'llanas',
      topic: 'Acentuación de palabras llanas',
      type: 'fill',
      prompt: 'facil',
      placeholderWord: 'Escribe la palabra (con o sin tilde)',
      placeholderType: 'aguda, llana o esdrújula',
      q: 'Escribe "facil" con tilde si corresponde e indica qué tipo de palabra es:',
      acceptWords: ['facil', 'fácil'],
      acceptTypes: ['llana'],
      ok: 'fácil — llana',
      bad: ['facil — aguda', 'fácil — esdrújula', 'facil — llana'],
      e: '"Fácil" es llana y lleva tilde por terminar en -l.'
    },
    {
      block: 'acentuacion',
      subtopic: 'llanas',
      topic: 'Acentuación de palabras llanas',
      type: 'fill',
      prompt: 'mesa',
      placeholderWord: 'Escribe la palabra (con o sin tilde)',
      placeholderType: 'aguda, llana o esdrújula',
      q: 'Escribe "mesa" con tilde si corresponde e indica qué tipo de palabra es:',
      acceptWords: ['mesa'],
      acceptTypes: ['llana'],
      ok: 'mesa — llana',
      bad: ['mésa — llana', 'mesa — aguda', 'mesa — esdrújula'],
      e: '"Mesa" es llana y no lleva tilde porque termina en vocal (-a).'
    },
    {
      block: 'acentuacion',
      subtopic: 'llanas',
      topic: 'Acentuación de palabras llanas',
      type: 'fill',
      prompt: 'futbol',
      placeholderWord: 'Escribe la palabra (con o sin tilde)',
      placeholderType: 'aguda, llana o esdrújula',
      q: 'Pon tilde si corresponde y clasifica la palabra "futbol":',
      acceptWords: ['futbol', 'fútbol'],
      acceptTypes: ['llana'],
      ok: 'fútbol — llana',
      bad: ['futbol — aguda', 'fútbol — esdrújula', 'futbol — llana'],
      e: '"Fútbol" es llana y lleva tilde por terminar en -l.'
    },
    {
      block: 'acentuacion',
      subtopic: 'llanas',
      topic: 'Acentuación de palabras llanas',
      type: 'fill',
      prompt: 'azucar',
      placeholderWord: 'Escribe la palabra (con o sin tilde)',
      placeholderType: 'aguda, llana o esdrújula',
      q: 'Pon tilde si corresponde y clasifica la palabra "azucar":',
      acceptWords: ['azucar', 'azúcar'],
      acceptTypes: ['llana'],
      ok: 'azúcar — llana',
      bad: ['azucar — aguda', 'azúcar — esdrújula', 'azucar — llana'],
      e: '"Azúcar" es llana y lleva tilde porque termina en -r.'
    },
    {
      block: 'acentuacion',
      subtopic: 'llanas',
      topic: 'Acentuación de palabras llanas',
      type: 'fill',
      prompt: 'album',
      placeholderWord: 'Escribe la palabra (con o sin tilde)',
      placeholderType: 'aguda, llana o esdrújula',
      q: 'Pon tilde si corresponde y clasifica la palabra "album":',
      acceptWords: ['album', 'álbum'],
      acceptTypes: ['llana'],
      ok: 'álbum — llana',
      bad: ['album — aguda', 'álbum — esdrújula', 'album — llana'],
      e: '"Álbum" es llana y lleva tilde porque termina en -m.'
    },
    {
      block: 'acentuacion',
      subtopic: 'llanas',
      topic: 'Acentuación de palabras llanas',
      type: 'fill',
      prompt: 'examen',
      placeholderWord: 'Escribe la palabra (con o sin tilde)',
      placeholderType: 'aguda, llana o esdrújula',
      q: 'Escribe "examen" con tilde si corresponde e indica de qué tipo es:',
      acceptWords: ['examen'],
      acceptTypes: ['llana'],
      ok: 'examen — llana',
      bad: ['exámen — llana', 'examen — aguda', 'examen — esdrújula'],
      e: '"Examen" es llana y no lleva tilde porque termina en -n.'
    },
    {
      block: 'acentuacion',
      subtopic: 'llanas',
      topic: 'Acentuación de palabras llanas',
      type: 'fill',
      prompt: 'debil',
      placeholderWord: 'Escribe la palabra (con o sin tilde)',
      placeholderType: 'aguda, llana o esdrújula',
      q: 'Escribe "debil" con tilde si corresponde e indica de qué tipo es:',
      acceptWords: ['debil', 'débil'],
      acceptTypes: ['llana'],
      ok: 'débil — llana',
      bad: ['debil — aguda', 'débil — esdrújula', 'debil — llana'],
      e: '"Débil" es llana y lleva tilde porque acaba en -l.'
    },
    {
      block: 'acentuacion',
      subtopic: 'llanas',
      topic: 'Acentuación de palabras llanas',
      type: 'fill',
      prompt: 'joven',
      placeholderWord: 'Escribe la palabra (con o sin tilde)',
      placeholderType: 'aguda, llana o esdrújula',
      q: 'Escribe "joven" con tilde si corresponde e indica de qué tipo es:',
      acceptWords: ['joven'],
      acceptTypes: ['llana'],
      ok: 'joven — llana',
      bad: ['jóven — llana', 'joven — aguda', 'joven — esdrújula'],
      e: '"Joven" es llana y no lleva tilde porque acaba en -n.'
    },
    {
      block: 'acentuacion',
      subtopic: 'llanas',
      topic: 'Acentuación de palabras llanas',
      q: '¿Cuándo llevan tilde las palabras llanas?',
      ok: 'Cuando terminan en consonante que no sea -n ni -s',
      bad: ['Cuando terminan en vocal, -n o -s', 'Siempre, en todas las palabras llanas', 'Solo cuando terminan en vocal'],
      e: 'Las palabras llanas llevan tilde si acaban en consonante distinta de -n o -s.'
    },
    {
      block: 'acentuacion',
      subtopic: 'llanas',
      topic: 'Acentuación de palabras llanas',
      q: 'Juego de reglas: ¿Por qué "fácil" lleva tilde y "mesa" NO?',
      ok: '"Fácil" es llana y acaba en -l (no -n ni -s); "mesa" es llana y acaba en vocal',
      bad: ['"Fácil" es aguda y "mesa" es esdrújula', 'Porque las palabras llanas llevan tilde si acaban en vocal', 'Porque "mesa" termina en -s'],
      e: '"Fácil" es llana y acaba en -l; "mesa" es llana y acaba en vocal (-a).'
    },
    {
      block: 'acentuacion',
      subtopic: 'llanas',
      topic: 'Acentuación de palabras llanas',
      q: 'Completa la oración: "Mi primo juega muy bien al ___ los viernes."',
      ok: 'fútbol',
      bad: ['almacén', 'helicóptero', 'sofá'],
      e: '"Fútbol" es palabra llana terminada en -l y lleva tilde.'
    },
    {
      block: 'acentuacion',
      subtopic: 'llanas',
      topic: 'Acentuación de palabras llanas',
      q: 'Completa la oración: "En el ___ pegamos las fotos del viaje."',
      ok: 'álbum',
      bad: ['almacén', 'sofá', 'reloj'],
      e: '"Álbum" es palabra llana terminada en -m y lleva tilde.'
    },
    {
      block: 'acentuacion',
      subtopic: 'llanas',
      topic: 'Acentuación de palabras llanas',
      q: 'Juego de llanas en -z: ¿Cuál de estas palabras es LLANA y lleva tilde?',
      ok: 'lápiz',
      bad: ['Belén', 'Álvaro', 'Mónica'],
      e: 'LÁ-piz es palabra llana terminada en -z y lleva tilde.'
    },
    {
      block: 'acentuacion',
      subtopic: 'llanas',
      topic: 'Acentuación de palabras llanas',
      q: '¿Por qué "lápiz" y "cáliz" llevan tilde?',
      ok: 'Porque son palabras llanas acabadas en -z',
      bad: ['Porque son agudas acabadas en -z', 'Porque son esdrújulas', 'Porque empiezan por mayúscula'],
      e: 'Tanto "lápiz" como "cáliz" tienen la sílaba tónica en la penúltima sílaba y acaban en -z.'
    },
    {
      block: 'acentuacion',
      subtopic: 'llanas',
      topic: 'Acentuación de palabras llanas · Singular de plurales',
      q: 'Juego singular/plural: Si pasas "márgenes" al singular ("margen"), ¿lleva tilde?',
      ok: 'No, porque "margen" es llana y termina en -n',
      bad: ['Sí, porque todas las llanas llevan tilde', 'Sí, porque en plural llevaba tilde', 'No, porque es aguda'],
      e: 'Al pasar a "margen", es una palabra llana acabada en -n, por lo que no lleva tilde.'
    },
    {
      block: 'acentuacion',
      subtopic: 'llanas',
      topic: 'Acentuación de palabras llanas · Singular de plurales',
      q: 'Juego singular/plural: Si pasas "mástiles" al singular ("mástil"), ¿lleva tilde?',
      ok: 'Sí, porque "mástil" es llana y termina en -l',
      bad: ['No, porque termina en -l', 'No, porque es aguda', 'Solo en plural'],
      e: '"Mástil" es palabra llana acabada en consonante distinta de -n o -s (-l), así que lleva tilde.'
    },
    {
      block: 'acentuacion',
      subtopic: 'llanas',
      topic: 'Acentuación de palabras llanas · Singular de plurales',
      q: 'Juego singular/plural: ¿Cómo se escribe en singular "resúmenes"?',
      ok: 'resumen (sin tilde, porque es llana acabada en -n)',
      bad: ['resúmen (con tilde)', 'resumén (aguda con tilde)', 'resumenes'],
      e: 'Al quitar -es queda "resumen": llana acabada en -n, sin tilde.'
    },

    // ================= ESDRÚJULAS (12 preguntas) =================
    {
      block: 'acentuacion',
      subtopic: 'esdrujulas',
      topic: 'Acentuación de palabras esdrújulas',
      type: 'fill',
      prompt: 'lampara',
      placeholderWord: 'Escribe la palabra (con o sin tilde)',
      placeholderType: 'aguda, llana o esdrújula',
      q: 'Escribe "lampara" con tilde si corresponde e indica de qué tipo es:',
      acceptWords: ['lampara', 'lámpara'],
      acceptTypes: ['esdrujula', 'esdrújula'],
      ok: 'lámpara — esdrújula',
      bad: ['lampara — llana', 'lámpara — aguda', 'lampara — esdrújula'],
      e: '"Lámpara" es esdrújula y lleva tilde siempre.'
    },
    {
      block: 'acentuacion',
      subtopic: 'esdrujulas',
      topic: 'Acentuación de palabras esdrújulas',
      type: 'fill',
      prompt: 'pajaro',
      placeholderWord: 'Escribe la palabra (con o sin tilde)',
      placeholderType: 'aguda, llana o esdrújula',
      q: 'Escribe "pajaro" con tilde si corresponde e indica de qué tipo es:',
      acceptWords: ['pajaro', 'pájaro'],
      acceptTypes: ['esdrujula', 'esdrújula'],
      ok: 'pájaro — esdrújula',
      bad: ['pajaro — llana', 'pájaro — aguda', 'pajaro — esdrújula'],
      e: '"Pájaro" es esdrújula y lleva tilde siempre en la antepenúltima sílaba.'
    },
    {
      block: 'acentuacion',
      subtopic: 'esdrujulas',
      topic: 'Acentuación de palabras esdrújulas',
      type: 'fill',
      prompt: 'sabado',
      placeholderWord: 'Escribe la palabra (con o sin tilde)',
      placeholderType: 'aguda, llana o esdrújula',
      q: 'Escribe "sabado" con tilde si corresponde e indica de qué tipo es:',
      acceptWords: ['sabado', 'sábado'],
      acceptTypes: ['esdrujula', 'esdrújula'],
      ok: 'sábado — esdrújula',
      bad: ['sabado — aguda', 'sábado — llana', 'sabado — esdrújula'],
      e: '"Sábado" es esdrújula y lleva tilde en la antepenúltima sílaba.'
    },
    {
      block: 'acentuacion',
      subtopic: 'esdrujulas',
      topic: 'Acentuación de palabras esdrújulas',
      type: 'fill',
      prompt: 'jovenes',
      placeholderWord: 'Escribe la palabra (con o sin tilde)',
      placeholderType: 'aguda, llana o esdrújula',
      q: 'Escribe "jovenes" con tilde si corresponde e indica de qué tipo es:',
      acceptWords: ['jovenes', 'jóvenes'],
      acceptTypes: ['esdrujula', 'esdrújula'],
      ok: 'jóvenes — esdrújula',
      bad: ['jovenes — llana', 'jóvenes — aguda', 'jovenes — esdrújula'],
      e: '"Jóvenes" es esdrújula y lleva tilde en la antepenúltima sílaba.'
    },
    {
      block: 'acentuacion',
      subtopic: 'esdrujulas',
      topic: 'Acentuación de palabras esdrújulas',
      type: 'fill',
      prompt: 'musica',
      placeholderWord: 'Escribe la palabra (con o sin tilde)',
      placeholderType: 'aguda, llana o esdrújula',
      q: 'Escribe "musica" con tilde si corresponde e indica qué tipo de palabra es:',
      acceptWords: ['musica', 'música'],
      acceptTypes: ['esdrujula', 'esdrújula'],
      ok: 'música — esdrújula',
      bad: ['musica — aguda', 'música — llana', 'musica — esdrújula'],
      e: '"Música" es esdrújula y todas las palabras esdrújulas llevan tilde.'
    },
    {
      block: 'acentuacion',
      subtopic: 'esdrujulas',
      topic: 'Acentuación de palabras esdrújulas',
      type: 'fill',
      prompt: 'brujula',
      placeholderWord: 'Escribe la palabra (con o sin tilde)',
      placeholderType: 'aguda, llana o esdrújula',
      q: 'Escribe "brujula" con tilde si corresponde e indica qué tipo de palabra es:',
      acceptWords: ['brujula', 'brújula'],
      acceptTypes: ['esdrujula', 'esdrújula'],
      ok: 'brújula — esdrújula',
      bad: ['brujula — aguda', 'brújula — llana', 'brujula — esdrújula'],
      e: '"Brújula" es palabra esdrújula y lleva tilde en la antepenúltima sílaba.'
    },
    {
      block: 'acentuacion',
      subtopic: 'esdrujulas',
      topic: 'Acentuación de palabras esdrújulas',
      type: 'fill',
      prompt: 'libelula',
      placeholderWord: 'Escribe la palabra (con o sin tilde)',
      placeholderType: 'aguda, llana o esdrújula',
      q: 'Escribe "libelula" con tilde si corresponde e indica qué tipo de palabra es:',
      acceptWords: ['libelula', 'libélula'],
      acceptTypes: ['esdrujula', 'esdrújula'],
      ok: 'libélula — esdrújula',
      bad: ['libelula — aguda', 'libélula — llana', 'libelula — esdrújula'],
      e: '"Libélula" es palabra esdrújula y lleva tilde en la antepenúltima sílaba.'
    },
    {
      block: 'acentuacion',
      subtopic: 'esdrujulas',
      topic: 'Acentuación de palabras esdrújulas',
      q: '¿Cuándo llevan tilde las palabras esdrújulas?',
      ok: 'Siempre, sobre la vocal de la antepenultima silaba',
      bad: ['Solo cuando terminan en vocal, -n o -s', 'Solo cuando terminan en consonante distinta de -n o -s', 'Unicamente en nombres comunes'],
      e: 'Todas las palabras esdrújulas llevan tilde sin excepción en la antepenúltima sílaba.'
    },
    {
      block: 'acentuacion',
      subtopic: 'esdrujulas',
      topic: 'Acentuación de palabras esdrújulas',
      q: 'Juego de reglas: ¿Por qué "música" siempre lleva tilde?',
      ok: 'Porque es esdrújula y todas las palabras esdrújulas llevan tilde',
      bad: ['Porque termina en vocal como las agudas', 'Porque termina en -a como las llanas sin tilde', 'Solo cuando va en plural'],
      e: '"Música" es palabra esdrújula y todas las esdrújulas llevan tilde.'
    },
    {
      block: 'acentuacion',
      subtopic: 'esdrujulas',
      topic: 'Acentuación de palabras esdrújulas',
      q: 'Completa la oración: "El ___ aterrizó suavemente en la pista."',
      ok: 'helicóptero',
      bad: ['fútbol', 'almacén', 'lápiz'],
      e: '"Helicóptero" es palabra esdrújula y lleva tilde en la antepenúltima sílaba.'
    },
    {
      block: 'acentuacion',
      subtopic: 'esdrujulas',
      topic: 'Acentuación de palabras esdrújulas',
      q: 'Completa la oración: "Paramos en el cruce porque el ___ estaba en rojo."',
      ok: 'semáforo',
      bad: ['camión', 'fútbol', 'reloj'],
      e: '"Semáforo" es esdrújula y lleva tilde en la antepenúltima sílaba.'
    },
    {
      block: 'acentuacion',
      subtopic: 'esdrujulas',
      topic: 'Acentuación de palabras esdrújulas',
      q: 'Juego caza-esdrújulas: ¿Cuál de estas palabras es ESDRÚJULA?',
      ok: 'semáforo',
      bad: ['camión', 'fútbol', 'reloj'],
      e: 'Se-MÁ-fo-ro tiene la sílaba tónica en la antepenúltima sílaba: es esdrújula y lleva tilde.'
    },

    // ================= DIPTONGOS E HIATOS (7 preguntas) =================
    {
      block: 'acentuacion',
      subtopic: 'diptongos_hiatos',
      topic: 'Diptongos e hiatos',
      q: '¿Por qué lleva tilde la palabra "pais" (país)?',
      ok: 'Porque hay un hiato formado por vocal abierta + vocal cerrada tonica',
      bad: ['Porque es aguda acabada en -s', 'Porque es esdrujula', 'Porque tiene un diptongo'],
      e: 'Pa-ís separa las dos vocales en sílabas distintas (hiato) y la í tónica lleva tilde.'
    },
    {
      block: 'acentuacion',
      subtopic: 'diptongos_hiatos',
      topic: 'Diptongos e hiatos',
      q: 'Juego diptongo o hiato: ¿Cuál de estas palabras tiene un DIPTONGO?',
      ok: 'cuidado',
      bad: ['país', 'baúl', 'poeta'],
      e: 'Cui-da-do pronuncia "ui" en la misma sílaba (diptongo).'
    },
    {
      block: 'acentuacion',
      subtopic: 'diptongos_hiatos',
      topic: 'Diptongos e hiatos',
      q: 'Juego diptongo o hiato: ¿Qué ocurre en la palabra "baúl"?',
      ok: 'Hay un hiato (ba-úl) y lleva tilde en la vocal cerrada tónica',
      bad: ['Hay un diptongo y no lleva tilde', 'Es esdrújula', 'Se pronuncia en una sola sílaba'],
      e: 'En "baúl" las vocales se separan en dos sílabas (ba-úl): es un hiato con tilde en la ú.'
    },
    {
      block: 'acentuacion',
      subtopic: 'diptongos_hiatos',
      topic: 'Diptongos e hiatos',
      q: 'Juego diptongo o hiato: ¿Cómo se separa en sílabas la palabra "teatro"?',
      ok: 'te-a-tro (hiato)',
      bad: ['tea-tro (diptongo)', 'teat-ro (diptongo)', 'te-at-ro (esdrújula)'],
      e: 'La "e" y la "a" son dos vocales abiertas y se separan en sílabas distintas: te-a-tro (hiato).'
    },
    {
      block: 'acentuacion',
      subtopic: 'diptongos_hiatos',
      topic: 'Diptongos e hiatos',
      q: 'Juego diptongo o hiato: ¿Cuál de estas palabras contiene un DIPTONGO?',
      ok: 'puerta',
      bad: ['poeta', 'aéreo', 'baúl'],
      e: 'Puer-ta une "ue" en una misma sílaba formando un diptongo.'
    },
    {
      block: 'acentuacion',
      subtopic: 'diptongos_hiatos',
      topic: 'Diptongos e hiatos',
      q: '¿Cuáles son las vocales abiertas en español?',
      ok: 'a, e, o',
      bad: ['i, u', 'a, i, u', 'e, o, u'],
      e: 'Las vocales abiertas (o fuertes) son a, e, o; las cerradas (o débiles) son i, u.'
    },
    {
      block: 'acentuacion',
      subtopic: 'diptongos_hiatos',
      topic: 'Diptongos e hiatos',
      q: '¿Cuál de estas palabras forma un HIATO?',
      ok: 'alegría',
      bad: ['ciudad', 'peine', 'cielo'],
      e: 'A-le-grí-a separa la "i" y la "a" en sílabas distintas (hiato) con tilde en la "í".'
    },

    // ================= ORTOGRAFÍA 4º (10 preguntas) =================
    {
      block: 'ortografia',
      subtopic: 'ortografia',
      topic: 'Ortografía · 4º Primaria',
      type: 'fill',
      prompt: 'equipaje',
      placeholderWord: 'Escribe la palabra correcta',
      placeholderType: '',
      q: 'Completa la oración con la palabra terminada en -aje: "Subimos todo el ___ al maletero antes de salir."',
      acceptWords: ['equipaje'],
      acceptTypes: [],
      ok: 'equipaje',
      bad: ['equipage', 'ekipaje', 'equipagje'],
      e: 'Las palabras acabadas en -aje y -eje se escriben con j: equipaje.'
    },
    {
      block: 'ortografia',
      subtopic: 'ortografia',
      topic: 'Ortografía · 4º Primaria',
      type: 'fill',
      prompt: 'garaje',
      placeholderWord: 'Escribe la palabra correcta',
      placeholderType: '',
      q: 'Completa la oración con la palabra terminada en -aje: "Guardamos el coche en el ___ de casa."',
      acceptWords: ['garaje'],
      acceptTypes: [],
      ok: 'garaje',
      bad: ['garáje', 'garagje', 'garaxe'],
      e: 'Las palabras acabadas en -aje se escriben con j: garaje.'
    },
    {
      block: 'ortografia',
      subtopic: 'ortografia',
      topic: 'Ortografía · 4º Primaria',
      type: 'fill',
      prompt: 'escribir',
      placeholderWord: 'Escribe la palabra correcta',
      placeholderType: '',
      q: 'Completa la oración con el verbo acabado en -bir: "En clase vamos a ___ un cuento corto."',
      acceptWords: ['escribir'],
      acceptTypes: [],
      ok: 'escribir',
      bad: ['escrivir', 'eskribir', 'escribír'],
      e: 'Los verbos acabados en -bir se escriben con b (salvo hervir, servir y vivir).'
    },
    {
      block: 'ortografia',
      subtopic: 'ortografia',
      topic: 'Ortografía · 4º Primaria',
      type: 'fill',
      prompt: 'recibir',
      placeholderWord: 'Escribe la palabra correcta',
      placeholderType: '',
      q: 'Completa la oración con el verbo acabado en -bir: "Mañana vamos a ___ una visita muy especial."',
      acceptWords: ['recibir'],
      acceptTypes: [],
      ok: 'recibir',
      bad: ['recivir', 'resivir', 'recibír'],
      e: 'Los verbos acabados en -bir se escriben con b: recibir.'
    },
    {
      block: 'ortografia',
      subtopic: 'ortografia',
      topic: 'Ortografía · 4º Primaria',
      type: 'fill',
      prompt: 'suave',
      placeholderWord: 'Escribe la palabra correcta',
      placeholderType: '',
      q: 'Completa la oración con el adjetivo acabado en -ave: "Este jersey de lana es muy ___ al tacto."',
      acceptWords: ['suave'],
      acceptTypes: [],
      ok: 'suave',
      bad: ['suabe', 'suavee', 'suábe'],
      e: 'Los adjetivos acabados en -avo, -ave, -ivo se escriben con v: suave.'
    },
    {
      block: 'ortografia',
      subtopic: 'ortografia',
      topic: 'Ortografía · 4º Primaria',
      type: 'fill',
      prompt: 'hormiga',
      placeholderWord: 'Escribe la palabra correcta',
      placeholderType: '',
      q: 'Completa la oración con una palabra que empieza por horm-: "Una pequeña ___ cargaba una miga de pan."',
      acceptWords: ['hormiga'],
      acceptTypes: [],
      ok: 'hormiga',
      bad: ['ormiga', 'hormíga', 'ormíga'],
      e: 'Las palabras que empiezan por hum-, horm- e hist- se escriben con h: hormiga.'
    },
    {
      block: 'ortografia',
      subtopic: 'ortografia',
      topic: 'Ortografía · 4º Primaria',
      q: '¿Qué palabra está escrita correctamente?',
      ok: 'equipaje',
      bad: ['equipage', 'ekipaje', 'equipagje'],
      e: 'Las palabras acabadas en -aje y -eje se escriben con j.'
    },
    {
      block: 'ortografia',
      subtopic: 'ortografia',
      topic: 'Ortografía · 4º Primaria',
      q: 'Completa la frase: "El agua está hirviendo en la olla, pero el verbo vivir se escribe con ___."',
      ok: 'v (es una de las excepciones de los verbos en -bir)',
      bad: ['b (porque acaba en -ir)', 'j', 'h'],
      e: 'Los verbos en -bir llevan b, excepto hervir, servir y vivir (que van con v).'
    },
    {
      block: 'ortografia',
      subtopic: 'ortografia',
      topic: 'Ortografía · 4º Primaria',
      q: 'Juego de puntuación: ¿Qué signo se escribe tras el saludo de una carta ("Querida Ana___")?',
      ok: 'Dos puntos (:)',
      bad: ['Punto y coma (;)', 'Signo de exclamación único', 'Comillas'],
      e: 'Tras el saludo de una carta se escriben dos puntos (:) y se empieza en la línea siguiente.'
    },
    {
      block: 'ortografia',
      subtopic: 'ortografia',
      topic: 'Ortografía · 4º Primaria',
      q: '¿Qué opción completa bien: "___ un golpe fuerte y ___ que avisar al técnico"?',
      ok: 'Hubo / tuvo',
      bad: ['Ubo / tubo', 'Hubo / tubo', 'Ubo / tuvo'],
      e: '"Hubo" (del verbo haber) lleva h y b; "tuvo" (del verbo tener) va con v.'
    },

    // ================= DEMOSTRATIVOS (13 preguntas) =================
    {
      block: 'gramatica',
      subtopic: 'demostrativos',
      topic: 'Los demostrativos',
      q: 'Analiza el demostrativo en "este libro":',
      ok: 'Determinante demostrativo, masculino, singular, cercania',
      bad: ['Determinante demostrativo, femenino, plural, lejania', 'Determinante demostrativo, masculino, singular, distancia media', 'Determinante posesivo, masculino, singular'],
      e: '"Este" acompaña a "libro" (masculino, singular) e indica cercanía.'
    },
    {
      block: 'gramatica',
      subtopic: 'demostrativos',
      topic: 'Los demostrativos',
      q: 'Analiza el demostrativo en "aquellas montañas":',
      ok: 'Determinante demostrativo, femenino, plural, lejania',
      bad: ['Determinante demostrativo, masculino, plural, cercania', 'Determinante demostrativo, femenino, singular, distancia media', 'Determinante demostrativo, femenino, plural, cercania'],
      e: '"Aquellas" concuerda con "montañas" (femenino, plural) e indica lejanía.'
    },
    {
      block: 'gramatica',
      subtopic: 'demostrativos',
      topic: 'Los demostrativos',
      q: 'Analiza el demostrativo en "ese balon":',
      ok: 'Determinante demostrativo, masculino, singular, distancia media',
      bad: ['Determinante demostrativo, masculino, singular, cercania', 'Determinante demostrativo, femenino, singular, lejania', 'Determinante demostrativo, masculino, plural, distancia media'],
      e: '"Ese" acompaña a "balón" (masculino, singular) e indica distancia media.'
    },
    {
      block: 'gramatica',
      subtopic: 'demostrativos',
      topic: 'Los demostrativos',
      q: 'Analiza el demostrativo en "estas zapatillas":',
      ok: 'Determinante demostrativo, femenino, plural, cercania',
      bad: ['Determinante demostrativo, femenino, plural, lejania', 'Determinante demostrativo, masculino, plural, cercania', 'Determinante demostrativo, femenino, singular, distancia media'],
      e: '"Estas" concuerda con "zapatillas" (femenino, plural) e indica cercanía.'
    },
    {
      block: 'gramatica',
      subtopic: 'demostrativos',
      topic: 'Los demostrativos',
      q: 'Analiza el demostrativo en "aquel regalo":',
      ok: 'Determinante demostrativo, masculino, singular, lejanía',
      bad: ['Determinante demostrativo, femenino, singular, cercanía', 'Determinante demostrativo, masculino, plural, distancia media', 'Determinante posesivo, masculino, singular'],
      e: '"Aquel" acompaña a "regalo" (masculino, singular) e indica lejanía.'
    },
    {
      block: 'gramatica',
      subtopic: 'demostrativos',
      topic: 'Los demostrativos',
      q: 'Analiza el demostrativo en "esa bicicleta":',
      ok: 'Determinante demostrativo, femenino, singular, distancia media',
      bad: ['Determinante demostrativo, masculino, singular, cercanía', 'Determinante demostrativo, femenino, plural, lejanía', 'Determinante demostrativo, femenino, singular, cercanía'],
      e: '"Esa" concuerda con "bicicleta" (femenino, singular) e indica distancia media.'
    },
    {
      block: 'gramatica',
      subtopic: 'demostrativos',
      topic: 'Los demostrativos',
      q: 'Juego de completar demostrativos: "___ libro que tengo aquí en la mano es nuevo."',
      ok: 'Este (masculino, singular, cercanía)',
      bad: ['Aquellas (femenino, plural, lejanía)', 'Ese (masculino, singular, distancia media)', 'Estas (femenino, plural, cercanía)'],
      e: '"Este" indica cercanía y concuerda en masculino singular con "libro".'
    },
    {
      block: 'gramatica',
      subtopic: 'demostrativos',
      topic: 'Los demostrativos',
      q: 'Juego de completar demostrativos: "Mira ___ montañas tan lejanas al fondo."',
      ok: 'aquellas (femenino, plural, lejanía)',
      bad: ['este (masculino, singular, cercanía)', 'ese (masculino, singular, distancia media)', 'estas (femenino, plural, cercanía)'],
      e: '"Aquellas" indica lejanía y concuerda en femenino plural con "montañas".'
    },
    {
      block: 'gramatica',
      subtopic: 'demostrativos',
      topic: 'Los demostrativos',
      q: 'Juego de completar demostrativos: "Pásame ___ balón que está cerca de ti."',
      ok: 'ese (masculino, singular, distancia media)',
      bad: ['aquellas (femenino, plural, lejanía)', 'estas (femenino, plural, cercanía)', 'aquel (masculino, singular, lejanía)'],
      e: '"Ese" indica distancia media y concuerda en masculino singular con "balón".'
    },
    {
      block: 'gramatica',
      subtopic: 'demostrativos',
      topic: 'Los demostrativos',
      q: 'Juego de completar demostrativos: "___ zapatillas que llevo puestas son muy cómodas."',
      ok: 'Estas (femenino, plural, cercanía)',
      bad: ['Aquel (masculino, singular, lejanía)', 'Ese (masculino, singular, distancia media)', 'Este (masculino, singular, cercanía)'],
      e: '"Estas" indica cercanía y concuerda en femenino plural con "zapatillas".'
    },
    {
      block: 'gramatica',
      subtopic: 'demostrativos',
      topic: 'Los demostrativos',
      q: 'Completa la frase: "Cruza por ___ paso de peatones que ves ahí delante."',
      ok: 'ese',
      bad: ['aquellas', 'estas', 'aquellos'],
      e: '"Ese" concuerda con "paso" (masculino singular) e indica distancia media.'
    },
    {
      block: 'gramatica',
      subtopic: 'demostrativos',
      topic: 'Los demostrativos',
      q: 'Completa la frase: "___ nubes que se ven a lo lejos anuncian lluvia."',
      ok: 'Aquellas',
      bad: ['Este', 'Ese', 'Estos'],
      e: '"Aquellas" concuerda con "nubes" (femenino plural) e indica lejanía.'
    },
    {
      block: 'gramatica',
      subtopic: 'demostrativos',
      topic: 'Los demostrativos',
      q: 'Juego de distancias: ¿Qué demostrativo indica LEJANÍA en masculino singular?',
      ok: 'aquel',
      bad: ['este', 'ese', 'aquellas'],
      e: '"Aquel" es demostrativo de lejanía, masculino y singular.'
    },

    // ================= POSESIVOS (12 preguntas) =================
    {
      block: 'gramatica',
      subtopic: 'posesivos',
      topic: 'Los posesivos',
      type: 'fill',
      prompt: 'sus',
      placeholderWord: 'Escribe el posesivo',
      placeholderType: '',
      q: 'Completa el hueco: "Ayer vimos a Carlos y a Jimena con ___ mochilas en la espalda."',
      acceptWords: ['sus'],
      acceptTypes: [],
      ok: 'sus',
      bad: ['nuestra', 'tu', 'mis'],
      e: 'Para varios poseedores de tercera persona (ellos/ellas) delante de "mochilas" corresponde "sus".'
    },
    {
      block: 'gramatica',
      subtopic: 'posesivos',
      topic: 'Los posesivos',
      type: 'fill',
      prompt: 'tu',
      placeholderWord: 'Escribe el posesivo',
      placeholderType: '',
      q: 'Completa el hueco: "¿Has traído ___ estuche de colores para plástica?"',
      acceptWords: ['tu'],
      acceptTypes: [],
      ok: 'tu',
      bad: ['su', 'nuestra', 'vuestros'],
      e: 'Para un poseedor de segunda persona (tú) delante de "estuche" corresponde "tu".'
    },
    {
      block: 'gramatica',
      subtopic: 'posesivos',
      topic: 'Los posesivos',
      type: 'fill',
      prompt: 'nuestra',
      placeholderWord: 'Escribe el posesivo',
      placeholderType: '',
      q: 'Completa el hueco: "En ___ casa tenemos un perro muy juguetón."',
      acceptWords: ['nuestra'],
      acceptTypes: [],
      ok: 'nuestra',
      bad: ['tu', 'sus', 'vuestro'],
      e: 'Para varios poseedores (nosotros) delante de "casa" (femenino singular) corresponde "nuestra".'
    },
    {
      block: 'gramatica',
      subtopic: 'posesivos',
      topic: 'Los posesivos',
      type: 'fill',
      prompt: 'su',
      placeholderWord: 'Escribe el posesivo',
      placeholderType: '',
      q: 'Completa el hueco: "Marta perdió ___ chaqueta azul en el patio."',
      acceptWords: ['su'],
      acceptTypes: [],
      ok: 'su',
      bad: ['tu', 'nuestra', 'mis'],
      e: 'Para un poseedor de tercera persona (ella) delante de "chaqueta" corresponde "su".'
    },
    {
      block: 'gramatica',
      subtopic: 'posesivos',
      topic: 'Los posesivos',
      type: 'fill',
      prompt: 'nuestro',
      placeholderWord: 'Escribe el posesivo',
      placeholderType: '',
      q: 'Completa el hueco: "Todos los alumnos cuidamos ___ colegio cada día."',
      acceptWords: ['nuestro'],
      acceptTypes: [],
      ok: 'nuestro',
      bad: ['tus', 'vuestras', 'su'],
      e: 'Delante de "colegio" (masculino singular) y para "nosotros" corresponde "nuestro".'
    },
    {
      block: 'gramatica',
      subtopic: 'posesivos',
      topic: 'Los posesivos',
      type: 'fill',
      prompt: 'mi',
      placeholderWord: 'Escribe el posesivo',
      placeholderType: '',
      q: 'Completa el hueco: "Dejé ___ maleta preparada junto a la puerta."',
      acceptWords: ['mi'],
      acceptTypes: [],
      ok: 'mi',
      bad: ['nuestros', 'vuestras', 'sus'],
      e: 'Para un poseedor (yo) delante de "maleta" corresponde "mi".'
    },
    {
      block: 'gramatica',
      subtopic: 'posesivos',
      topic: 'Los posesivos',
      type: 'fill',
      prompt: 'vuestras',
      placeholderWord: 'Escribe el posesivo',
      placeholderType: '',
      q: 'Completa el hueco: "Vosotros ya habéis inflado ___ bicicletas para la excursión."',
      acceptWords: ['vuestras'],
      acceptTypes: [],
      ok: 'vuestras',
      bad: ['mi', 'su', 'nuestro'],
      e: 'Para varios poseedores de segunda persona (vosotros) y "bicicletas" (femenino plural) corresponde "vuestras".'
    },
    {
      block: 'gramatica',
      subtopic: 'posesivos',
      topic: 'Los posesivos',
      type: 'fill',
      prompt: 'mis',
      placeholderWord: 'Escribe el posesivo',
      placeholderType: '',
      q: 'Completa el hueco: "He regado ___ plantas del balcón esta tarde."',
      acceptWords: ['mis'],
      acceptTypes: [],
      ok: 'mis',
      bad: ['tu', 'nuestro', 'su'],
      e: 'Delante de "plantas" (plural) y para "yo" corresponde "mis".'
    },
    {
      block: 'gramatica',
      subtopic: 'posesivos',
      topic: 'Los posesivos',
      q: 'Juego de cazar el posesivo: ¿En cuál de estas oraciones "tu" es un DETERMINANTE POSESIVO?',
      ok: 'Tu hermano juega en el equipo.',
      bad: ['Tú juegas en el equipo.', 'Tú corres muy rápido.', '¿Vienes tú mañana?'],
      e: 'En "Tu hermano", "tu" acompaña al sustantivo "hermano"; en "Tú juegas", es pronombre personal.'
    },
    {
      block: 'gramatica',
      subtopic: 'posesivos',
      topic: 'Los posesivos',
      q: 'Juego de cazar el posesivo: ¿En cuál de estas oraciones "mi" es un DETERMINANTE POSESIVO?',
      ok: 'Me gusta mi bicicleta nueva.',
      bad: ['A mí me gusta la bicicleta nueva.', 'Ese regalo es para mí.', '¿Lo traes para mí?'],
      e: 'En "mi bicicleta", "mi" es determinante posesivo delante de "bicicleta"; en "A mí", es pronombre personal.'
    },
    {
      block: 'gramatica',
      subtopic: 'posesivos',
      topic: 'Los posesivos',
      q: '¿Qué oración contiene un determinante posesivo plural?',
      ok: 'Nuestros amigos llegaron en camión puntual.',
      bad: ['Mi hermano juega en el parque.', 'Aquel árbol tiene hojas verdes.', 'Estas zapatillas son azules.'],
      e: '"Nuestros" es determinante posesivo masculino plural.'
    },
    {
      block: 'gramatica',
      subtopic: 'posesivos',
      topic: 'Los posesivos',
      q: '¿Cuál es el determinante posesivo femenino plural de varios poseedores (nosotros)?',
      ok: 'nuestras',
      bad: ['nuestros', 'vuestro', 'sus'],
      e: '"Nuestras" concuerda en género femenino y número plural (ej.: nuestras amigas).'
    },

    // ================= VERBOS, PRONOMBRES Y SINTAXIS (6 preguntas) =================
    {
      block: 'gramatica',
      subtopic: 'verbos_sintaxis',
      topic: 'Verbos, pronombres y sintaxis',
      type: 'fill',
      prompt: 'Mis abuelos',
      placeholderWord: 'Escribe el sujeto',
      placeholderType: '',
      q: 'Juego de sintaxis: Escribe el SUJETO de la oración "Mis abuelos viven en Alicante":',
      acceptWords: ['mis abuelos', 'abuelos'],
      acceptTypes: [],
      ok: 'Mis abuelos',
      bad: ['viven en Alicante', 'Alicante', 'viven'],
      e: '¿Quiénes viven en Alicante? Mis abuelos (sujeto).'
    },
    {
      block: 'gramatica',
      subtopic: 'verbos_sintaxis',
      topic: 'Verbos, pronombres y sintaxis',
      type: 'fill',
      prompt: 'El perro',
      placeholderWord: 'Escribe el sujeto',
      placeholderType: '',
      q: 'Juego de sintaxis: Escribe el SUJETO de la oración "El perro ladra en el jardín":',
      acceptWords: ['el perro', 'perro'],
      acceptTypes: [],
      ok: 'El perro',
      bad: ['ladra en el jardín', 'el jardín', 'ladra'],
      e: '¿Quién ladra en el jardín? El perro (sujeto).'
    },
    {
      block: 'gramatica',
      subtopic: 'verbos_sintaxis',
      topic: 'Verbos, pronombres y sintaxis',
      q: 'En "Mis abuelos viven en Alicante", ¿cuál es el SUJETO de la oración?',
      ok: 'Mis abuelos',
      bad: ['viven en Alicante', 'en Alicante', 'viven'],
      e: '¿Quiénes viven en Alicante? Mis abuelos (sujeto).'
    },
    {
      block: 'gramatica',
      subtopic: 'verbos_sintaxis',
      topic: 'Verbos, pronombres y sintaxis',
      q: 'Juego de clases de palabras: ¿Cuál de estas palabras es un ADVERBIO de lugar?',
      ok: 'aquí',
      bad: ['perro', 'saltar', 'bonita'],
      e: '"Aquí" indica lugar y es un adverbio invariable.'
    },
    {
      block: 'gramatica',
      subtopic: 'verbos_sintaxis',
      topic: 'Verbos, pronombres y sintaxis',
      q: 'En la oración "Los alumnos leen un cuento", ¿cuál es el NÚCLEO del predicado?',
      ok: 'leen',
      bad: ['Los alumnos', 'un cuento', 'cuento'],
      e: 'El núcleo del predicado es siempre el verbo de la oración: "leen".'
    },
    {
      block: 'gramatica',
      subtopic: 'verbos_sintaxis',
      topic: 'Verbos, pronombres y sintaxis',
      q: '¿Cuál de estas palabras es un PRONOMBRE PERSONAL?',
      ok: 'nosotros',
      bad: ['nuestro', 'este', 'ayer'],
      e: '"Nosotros" es pronombre personal de primera persona del plural.'
    },

    // ================= VOCABULARIO Y LITERATURA (5 preguntas) =================
    {
      block: 'vocabulario',
      subtopic: 'vocabulario',
      topic: 'Vocabulario y Literatura',
      q: '¿Qué recurso literario aparece en: "Los árboles bailaban alegres con la brisa"?',
      ok: 'Personificación',
      bad: ['Comparación', 'Adivinanza', 'Refrán'],
      e: 'Atribuye una acción humana (bailar alegres) a los árboles.'
    },
    {
      block: 'vocabulario',
      subtopic: 'vocabulario',
      topic: 'Vocabulario y Literatura',
      q: 'Juego de recursos literarios: ¿Qué recurso aparece en "Sus ojos brillaban como estrellas"?',
      ok: 'Comparación (símil)',
      bad: ['Personificación', 'Trabalenguas', 'Acróstico'],
      e: 'Compara los ojos con estrellas utilizando el nexo "como".'
    },
    {
      block: 'vocabulario',
      subtopic: 'vocabulario',
      topic: 'Vocabulario y Literatura',
      q: 'Juego de vocabulario: ¿Qué par de palabras son HOMÓFONAS?',
      ok: 'tubo / tuvo',
      bad: ['rápido / veloz', 'alto / bajo', 'sol / luna'],
      e: '"Tubo" y "tuvo" suenan igual al pronunciarse, pero se escriben distinto y tienen distinto significado.'
    },
    {
      block: 'vocabulario',
      subtopic: 'vocabulario',
      topic: 'Vocabulario y Literatura',
      q: '¿Qué palabra es POLISÉMICA (tiene varios significados)?',
      ok: 'banco',
      bad: ['helicóptero', 'brújula', 'semáforo'],
      e: '"Banco" puede ser un asiento, un lugar donde se guarda dinero o un grupo de peces.'
    },
    {
      block: 'vocabulario',
      subtopic: 'vocabulario',
      topic: 'Vocabulario y Literatura',
      q: '¿Qué palabra lleva un PREFIJO que indica negación o contrariedad?',
      ok: 'desorden',
      bad: ['panadero', 'librería', 'camión'],
      e: 'El prefijo "des-" va delante de "orden" y expresa lo contrario.'
    }
  ],

  _lastFilterKey: '',
  _queueByFilter: {},
  _lastQuestionObj: null,

  _normalizeFilterKey: function (filterInput) {
    if (!filterInput) return '__all__';
    if (typeof filterInput === 'string') {
      const s = filterInput.trim().toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
      return s || '__all__';
    }
    if (typeof filterInput === 'object') {
      const parts = [filterInput.subtopic, filterInput.topicId, filterInput.block, filterInput.topic]
        .filter(Boolean)
        .map(v => String(v).trim().toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, ''));
      return parts.join('|') || '__all__';
    }
    return '__all__';
  },

  _shuffleArray: function (arr, shuffleFn) {
    if (typeof shuffleFn === 'function') {
      return shuffleFn(arr.slice());
    }
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const tmp = copy[i];
      copy[i] = copy[j];
      copy[j] = tmp;
    }
    return copy;
  },

  _buildFreshQueue: function (pool, shuffleFn, avoidFirstItem) {
    let queue = this._shuffleArray(pool, shuffleFn);
    // Segunda pasada de barajado Fisher-Yates para garantizar mezcla aleatoria real
    for (let i = queue.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const tmp = queue[i];
      queue[i] = queue[j];
      queue[j] = tmp;
    }
    // Como generateQuestion extrae con queue.pop(), el primer elemento en salir es queue[queue.length - 1].
    // Evitamos que coincida con avoidFirstItem si hay más de 1 elemento.
    if (avoidFirstItem && queue.length > 1 && queue[queue.length - 1] === avoidFirstItem) {
      const swapIdx = Math.floor(Math.random() * (queue.length - 1));
      const lastIdx = queue.length - 1;
      const tmp = queue[lastIdx];
      queue[lastIdx] = queue[swapIdx];
      queue[swapIdx] = tmp;
    }
    return queue;
  },

  _resolvePool: function (filterInput) {
    const bank = this._questionBank;
    let rawFilter = '';
    if (typeof filterInput === 'string') {
      rawFilter = filterInput.trim().toLowerCase();
    } else if (filterInput && typeof filterInput === 'object') {
      rawFilter = String(
        filterInput.subtopic || filterInput.topicId || filterInput.block || filterInput.topic || ''
      ).trim().toLowerCase();
    }

    if (!rawFilter || rawFilter === 'all' || rawFilter === 'todos') {
      return bank;
    }

    const norm = rawFilter
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '');

    if ([
      'agudas_llanas_esdrujulas',
      'palabras agudas, llanas y esdrujulas',
      'agudas, llanas y esdrujulas',
      'agudas',
      'palabras agudas',
      'acentuacion de palabras agudas',
      'llanas',
      'palabras llanas',
      'acentuacion de palabras llanas',
      'singular de llanas',
      'esdrujulas',
      'palabras esdrujulas',
      'acentuacion de palabras esdrujulas',
      'nombres propios esdrujulos'
    ].includes(norm)) {
      return bank.filter(item => ['agudas', 'llanas', 'esdrujulas'].includes(item.subtopic));
    }
    if (['diptongos', 'hiatos', 'diptongos_hiatos', 'diptongos e hiatos'].includes(norm)) {
      return bank.filter(item => item.subtopic === 'diptongos_hiatos');
    }
    if (['acentuacion', 'acentuacion e hiatos', 'reglas de acentuacion, diptongos e hiatos'].includes(norm)) {
      return bank.filter(item => item.block === 'acentuacion');
    }
    if (['ortografia', 'ortografia 4o', 'ortografia 4º', 'uso de b/v, g/j, h, ll/y y signos de puntuacion'].includes(norm)) {
      return bank.filter(item => item.block === 'ortografia');
    }
    if ([
      'demostrativos_posesivos',
      'demostrativos y posesivos',
      'los demostrativos y los posesivos',
      'demostrativos',
      'los demostrativos',
      'cercania',
      'distancia media',
      'lejania',
      'posesivos',
      'los posesivos'
    ].includes(norm)) {
      return bank.filter(item => ['demostrativos', 'posesivos'].includes(item.subtopic));
    }
    if (['verbos_sintaxis', 'verbos', 'sintaxis', 'verbos, pronombres y sintaxis', 'pronombres', 'adverbios', 'preposiciones', 'sujeto y predicado'].includes(norm)) {
      return bank.filter(item => item.subtopic === 'verbos_sintaxis');
    }
    if (['gramatica', 'gramatica y oracion', 'demostrativos, posesivos, clases de palabras, verbos y sintaxis'].includes(norm)) {
      return bank.filter(item => item.block === 'gramatica');
    }
    if (['vocabulario', 'vocabulario y literatura', 'literatura', 'morfologia', 'morfologia y silabas', 'silabas'].includes(norm)) {
      return bank.filter(item => item.block === 'vocabulario');
    }

    const matched = bank.filter(item => {
      const b = item.block.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
      const s = item.subtopic.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
      const t = item.topic.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
      const q = item.q.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
      return b.includes(norm) || s.includes(norm) || t.includes(norm) || q.includes(norm);
    });

    return matched.length > 0 ? matched : bank;
  },

  startTopicPractice: function (filterInput) {
    const utils = window.APP_UTILS || {};
    const key = this._normalizeFilterKey(filterInput);
    const pool = this._resolvePool(filterInput);
    this._lastFilterKey = key;
    this._queueByFilter[key] = this._buildFreshQueue(pool, utils.shuffle, this._lastQuestionObj);
    return this.generateQuestion(filterInput);
  },

  getQuestionsByTopic: function (filterInput) {
    return this._resolvePool(filterInput).slice();
  },

  checkFillAnswer: function (question, userWord, userType) {
    const norm = v => String(v || '')
      .trim()
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '');

    const wOk = Array.isArray(question.acceptWords) && question.acceptWords.length > 0
      ? question.acceptWords.map(norm).includes(norm(userWord))
      : true;
    const tOk = Array.isArray(question.acceptTypes) && question.acceptTypes.length > 0
      ? question.acceptTypes.map(norm).includes(norm(userType))
      : true;

    return {
      correct: wOk && tOk,
      wordCorrect: wOk,
      typeCorrect: tOk,
      expected: question.ok,
      explanation: question.explanation || question.e
    };
  },

  generateQuestion: function (filterInput) {
    const utils = window.APP_UTILS || {};
    const pool = this._resolvePool(filterInput);
    const key = this._normalizeFilterKey(filterInput);

    if (key !== this._lastFilterKey || !Array.isArray(this._queueByFilter[key])) {
      this._lastFilterKey = key;
      this._queueByFilter[key] = this._buildFreshQueue(pool, utils.shuffle, this._lastQuestionObj);
    }

    let queue = this._queueByFilter[key];
    if (queue.length === 0) {
      queue = this._buildFreshQueue(pool, utils.shuffle, this._lastQuestionObj);
      this._queueByFilter[key] = queue;
    }

    const it = queue.pop();
    this._lastQuestionObj = it;

    if (it.type === 'fill') {
      return {
        subject: 'lengua',
        block: it.block,
        subtopic: it.subtopic,
        type: 'fill',
        topic: it.topic,
        prompt: it.prompt,
        placeholderWord: it.placeholderWord || 'Escribe la palabra',
        placeholderType: it.placeholderType || 'aguda, llana o esdrújula',
        acceptWords: it.acceptWords || [],
        acceptTypes: it.acceptTypes || [],
        q: it.q,
        answer: it.ok,
        explanation: it.e
      };
    }

    const opts = this._shuffleArray([it.ok, it.bad[0], it.bad[1], it.bad[2]], utils.shuffle);
    return {
      subject: 'lengua',
      block: it.block,
      subtopic: it.subtopic,
      type: 'choice',
      topic: it.topic,
      q: it.q,
      options: opts,
      answer: opts.indexOf(it.ok),
      explanation: it.e
    };
  }
};
