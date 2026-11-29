/* =========================================================================
   ASIGNATURA: PLÁSTICA Y VISUAL · 4º PRIMARIA (asignaturas/plastica.js)
   - Colores primarios, secundarios y complementarios, gama cálida y fría,
     dibujo geométrico (regla, escuadra, cartabón, compás), circunferencia
     (radio y diámetro), simetría, plano y volumen.
   ========================================================================= */
window.ASIGNATURAS_MODULOS.plastica = {
  id: 'plastica',
  name: 'Plástica',
  icon: '🎨',
  desc: 'Complementarios, compás y volumen',
  bg: 'bg-plastica',

  studyTitle: '🎨 Repaso de Plástica y Visual · 4º Primaria',
  studyBlocks: {
    colores: {
      label: '🌈 Círculo Cromático',
      title: '🌈 Colores primarios, secundarios y complementarios',
      items: [
        { es: 'Colores primarios', va: 'Amarillo, azul cian y rojo magenta' },
        { es: 'Colores secundarios', va: 'Verde (Am+Az), Naranja (Ro+Am) y Violeta (Az+Ro)' },
        { es: 'Complementario del Amarillo', va: 'Violeta (el opuesto en el círculo cromático)' },
        { es: 'Complementario del Rojo', va: 'Verde' },
        { es: 'Complementario del Azul', va: 'Naranja' },
        { es: 'Colores cálidos vs fríos', va: 'Cálidos: amarillo, naranja, rojo · Fríos: azul, verde, violeta' }
      ]
    },
    dibujo: {
      label: '📐 Dibujo y Volumen',
      title: '📐 Herramientas técnicas, circunferencia y composición',
      items: [
        { es: 'Escuadra y cartabón', va: 'Sirven para trazar rectas paralelas y perpendiculares' },
        { es: 'Radio vs Diámetro', va: 'Radio: centro al borde · Diámetro: cruza por el centro (= 2 radios)' },
        { es: 'Eje de simetría', va: 'Línea que divide una figura en dos mitades iguales invertidas' },
        { es: 'Claroscuro (luz y sombra)', va: 'Da sensación de volumen y profundidad a un dibujo plano' },
        { es: 'Primer plano y fondo', va: 'Primer plano: más grande y detallado · Fondo: más pequeño y lejano' }
      ]
    }
  },

  questions: [
    { t: 'Círculo cromático', q: '¿Cuál es el color COMPLEMENTARIO del amarillo en el círculo cromático?', o: ['Violeta (morado)', 'Verde', 'Naranja', 'Blanco'], a: 0, e: 'El complementario de un primario es el secundario formado por los otros dos primarios: azul + rojo = violeta.' },
    { t: 'Círculo cromático', q: '¿Cuál es el color COMPLEMENTARIO del rojo?', o: ['Verde', 'Naranja', 'Violeta', 'Amarillo'], a: 0, e: 'Frente al rojo está el verde (amarillo + azul).' },
    { t: 'Círculo cromático', q: '¿Cuál es el color COMPLEMENTARIO del azul?', o: ['Naranja', 'Verde', 'Violeta', 'Gris'], a: 0, e: 'Frente al azul está el naranja (rojo + amarillo).' },
    { t: 'Gama cromática', q: 'Si pintas un paisaje de invierno con nieve y hielo, ¿qué gama de colores transmite mejor el frío?', o: ['Colores fríos (azules, verdes y violetas)', 'Colores cálidos (rojos y naranjas)', 'Solo colores tierra', 'Solo amarillo y naranja'], a: 0, e: 'La gama fría (azul, verde, violeta) transmite sensación de frescor y calma.' },
    { t: 'Dibujo técnico', q: '¿Qué pareja de reglas usamos juntas para trazar líneas paralelas y perpendiculares con precisión?', o: ['La escuadra y el cartabón', 'El compás y el transportador', 'Dos tijeras', 'La goma y el sacapuntas'], a: 0, e: 'Deslizando la escuadra sobre el cartabón trazamos paralelas y perpendiculares exactas.' },
    { t: 'La circunferencia', q: 'Si abrimos el compás 4 cm para dibujar una circunferencia, ¿cuánto medirá su DIÁMETRO?', o: ['8 cm', '4 cm', '2 cm', '12 cm'], a: 0, e: 'La abertura del compás es el radio (4 cm), y el diámetro siempre es el doble del radio (8 cm).' },
    { t: 'Volumen y luz', q: '¿Cómo se llama la técnica de sombrear zonas de un dibujo para que parezca que tiene volumen 3D?', o: ['Claroscuro', 'Puntillismo', 'Mosaico', 'Origami'], a: 0, e: 'El claroscuro combina luces y sombras para crear sensación de volumen.' },
    { t: 'Composición espacial', q: 'En un paisaje dibujado, ¿cómo se representan los objetos que están muy lejos en el fondo?', o: ['Más pequeños y con menos detalle', 'Mucho más grandes que los cercanos', 'Siempre abajo del todo', 'Con líneas muy gruesas'], a: 0, e: 'La perspectiva hace que los objetos lejanos se vean más pequeños.' },
    { t: 'Técnicas artísticas', q: '¿En qué consiste la técnica del puntillismo?', o: ['Crear imágenes aplicando pequeños puntos de color puro muy juntos', 'Recortar trozos de periódico', 'Tallar madera con gubias', 'Doblar papel sin pegamento'], a: 0, e: 'En el puntillismo, los puntos de color se mezclan visualmente al mirarlos desde cierta distancia.' },
    { t: 'Simetría', q: 'Si doblamos una hoja pintada con témpera por la mitad y la abrimos, obtenemos una...', o: ['Simetría axial', 'Perspectiva cónica', 'Textura táctil áspera', 'Escultura móvil'], a: 0, e: 'El pliegue actúa como eje de simetría reflejando la imagen al otro lado.' }
  ]
};
