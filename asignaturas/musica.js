/* =========================================================================
   ASIGNATURA: MÚSICA · 4º PRIMARIA (asignaturas/musica.js)
   - Pentagrama y líneas adicionales (Do grave, Re grave, Sol agudo), figuras y
     silencios (redonda, blanca, negra, corchea, semicorchea), compases (2/4, 3/4, 4/4),
     matices de intensidad (p, mf, f), familias de instrumentos y danzas valencianas.
   ========================================================================= */
window.ASIGNATURAS_MODULOS.musica = {
  id: 'musica',
  name: 'Música',
  icon: '🎵',
  desc: 'Compases, silencios, notas y matices',
  bg: 'bg-musica',

  studyTitle: '🎵 Repaso de Música · 4º Primaria',
  studyBlocks: {
    figuras: {
      label: '🎼 Figuras, Silencios y Compás',
      title: '🎼 Figuras musicales, sus silencios y compases simples',
      items: [
        { es: 'Redonda y silencio de redonda', va: '4 pulsos (sombrero hacia abajo en 4.ª línea)' },
        { es: 'Blanca y silencio de blanca', va: '2 pulsos (sombrero hacia arriba en 3.ª línea)' },
        { es: 'Negra y silencio de negra', va: '1 pulso (parecido a un rayo)' },
        { es: 'Corchea / Semicorchea', va: '½ pulso (2 por tiempo) / ¼ pulso (4 por tiempo)' },
        { es: 'Compás de 2/4', va: '2 pulsos por compás (marcha)' },
        { es: 'Compás de 3/4', va: '3 pulsos por compás (vals / jota)' },
        { es: 'Compás de 4/4', va: '4 pulsos por compás' },
        { es: 'Nota DO grave (Do3)', va: 'Se escribe debajo del pentagrama con una línea adicional' }
      ]
    },
    expresion: {
      label: '🔊 Matices e Instrumentos',
      title: '🔊 Matices de intensidad, familias y folclore valenciano',
      items: [
        { es: 'p (piano) / pp (pianissimo)', va: 'Suave / Muy suave' },
        { es: 'mf (mezzoforte) / f (forte)', va: 'Medio fuerte / Fuerte' },
        { es: 'Crescendo (<) / Diminuendo (>)', va: 'Aumentar volumen poco a poco / Disminuirlo' },
        { es: 'Viento madera', va: 'Flauta dulce, flauta travesera, clarinete, oboe, fagot' },
        { es: 'Viento metal', va: 'Trompeta, trompa, trombón, tuba' },
        { es: 'Percusión afinada (hacen notas)', va: 'Xilófono, metalófono, carillón, timbales' },
        { es: 'Danzas tradicionales valencianas', va: 'La jota valenciana, les danses y el ball de bastons' }
      ]
    }
  },

  questions: [
    { t: 'Compases musicales', q: '¿Cuántos pulsos (tiempos de negra) caben en un compás de 3/4?', o: ['3 pulsos', '2 pulsos', '4 pulsos', '6 pulsos'], a: 0, e: 'El numerador 3 indica que entran 3 pulsos de negra en cada compás (ritmo de vals o jota).' },
    { t: 'Compases musicales', q: '¿Cuántas blancas necesitamos para completar un compás de 4/4?', o: ['2 blancas', '4 blancas', '1 blanca', '3 blancas'], a: 0, e: 'Cada blanca dura 2 pulsos, así que 2 blancas = 4 pulsos.' },
    { t: 'Figuras y silencios', q: '¿Cuántas SEMICORCHEAS equivalen a 1 tiempo (una negra)?', o: ['4 semicorcheas', '2 semicorcheas', '8 semicorcheas', '1 semicorchea'], a: 0, e: 'Cada semicorchea vale ¼ de tiempo: 4 semicorcheas = 1 negra.' },
    { t: 'Silencios', q: '¿Cuántos tiempos de silencio dura el silencio de BLANCA?', o: ['2 tiempos', '4 tiempos', '1 tiempo', 'Medio tiempo'], a: 0, e: 'Cada silencio dura exactamente lo mismo que su figura: el silencio de blanca dura 2 tiempos.' },
    { t: 'Notas y líneas adicionales', q: '¿Dónde se escribe la nota DO grave en clave de Sol?', o: ['Debajo del pentagrama atravesada por una línea adicional', 'En la tercera línea', 'Encima de la quinta línea', 'En el segundo espacio'], a: 0, e: 'El Do grave queda por debajo de la 1.ª línea y necesita una pequeña línea adicional.' },
    { t: 'Matices de intensidad', q: '¿Qué significa la letra "f" (forte) debajo de una partitura?', o: ['Que hay que tocar o cantar fuerte', 'Que hay que tocar muy suave', 'Que hay que parar en silencio', 'Que hay que ir muy rápido'], a: 0, e: 'En italiano musical, "f" (forte) indica intensidad fuerte y "p" (piano) indica suave.' },
    { t: 'Matices de intensidad', q: '¿Qué indica el regulador "crescendo" (<)?', o: ['Que la intensidad sube poco a poco de suave a fuerte', 'Que la música va más lenta', 'Que se repite el compás', 'Que suena más grave'], a: 0, e: 'Crescendo significa crecer en volumen progresivamente.' },
    { t: 'Instrumentos · Percusión', q: '¿Cuál de estos instrumentos de percusión es de ALTURA DETERMINADA (puede tocar melodías con notas)?', o: ['Xilófono', 'Pandereta', 'Bombo', 'Triángulo'], a: 0, e: 'El xilófono tiene láminas afinadas que producen las distintas notas musicales.' },
    { t: 'Instrumentos · Viento madera', q: 'Aunque esté fabricada de metal, ¿a qué familia pertenece la flauta travesera?', o: ['Viento madera', 'Viento metal', 'Cuerda frotada', 'Percusión'], a: 0, e: 'Pertenece a viento madera porque antiguamente se hacía de madera y su embocadura es de bisel.' },
    { t: 'Cuerda percutida', q: '¿A qué familia pertenece el piano?', o: ['Cuerda percutida', 'Viento metal', 'Percusión de parche', 'Cuerda frotada'], a: 0, e: 'Al pulsar las teclas del piano, unos macillos golpean (percuten) las cuerdas interiores.' },
    { t: 'Folclore valenciano', q: '¿Qué dos instrumentos tradicionales acompañan las fiestas y pasacalles en Alicante y Valencia?', o: ['La dolçaina y el tabalet', 'La gaita y el tamboril', 'El txistu y el acordeón', 'La bandurria y el arpa'], a: 0, e: 'La dolçaina (viento madera) y el tabalet (percusión) forman la pareja tradicional valenciana.' },
    { t: 'La voz humana', q: '¿Cómo se llama el conjunto de personas que cantan juntas a varias voces?', o: ['Coro', 'Orquesta de cámara', 'Banda sinfónica', 'Solista'], a: 0, e: 'Un coro es una agrupación vocal.' }
  ]
};
