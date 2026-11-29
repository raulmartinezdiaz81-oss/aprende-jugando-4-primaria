/* =========================================================================
   ASIGNATURA: RELIGIÓN Y VALORES · 4º PRIMARIA (asignaturas/religion.js)
   - Valores de convivencia y empatía, parábolas de Jesús (sembrador, talentos,
     buen samaritano), estructura de la Biblia (Antiguo y Nuevo Testamento),
     tiempos litúrgicos (Adviento, Navidad, Cuaresma, Semana Santa, Pascua)
     y cuidado de la casa común.
   ========================================================================= */
window.ASIGNATURAS_MODULOS.religion = {
  id: 'religion',
  name: 'Religión',
  icon: '🕊️',
  desc: 'Parábolas, Biblia, tiempos y valores',
  bg: 'bg-religion',

  studyTitle: '🕊️ Repaso de Religión y Valores · 4º Primaria',
  studyBlocks: {
    biblia: {
      label: '📖 La Biblia y Parábolas',
      title: '📖 Partes de la Biblia y enseñanzas de las parábolas',
      items: [
        { es: 'Antiguo Testamento', va: 'Historia del pueblo de Israel antes de Jesús (Creación, Noé, Abraham, Moisés)' },
        { es: 'Nuevo Testamento', va: 'Vida y mensaje de Jesús (4 Evangelios: Mateo, Marcos, Lucas y Juan) y primeras comunidades' },
        { es: 'Parábola del Buen Samaritano', va: 'Amar y ayudar al prójimo sin importar quién sea' },
        { es: 'Parábola de los Talentos', va: 'Desarrollar nuestras capacidades y ponerlas al servicio de los demás' },
        { es: 'Parábola del Sembrador', va: 'Acoger las buenas palabras en un corazón abierto y generoso' }
      ]
    },
    tiempos: {
      label: '🗓️ Calendario y Valores',
      title: '🗓️ Tiempos litúrgicos y valores de convivencia',
      items: [
        { es: 'Adviento', va: 'Las 4 semanas de preparación antes de Navidad' },
        { es: 'Cuaresma', va: '40 días de preparación y cambio interior antes de Semana Santa' },
        { es: 'Semana Santa y Pascua', va: 'Pasión, muerte y Resurrección de Jesús (Domingo de Pascua)' },
        { es: 'Empatía y respeto', va: 'Ponerse en el lugar del otro y tratar a todos con dignidad' },
        { es: 'Cuidado de la creación', va: 'Respetar la naturaleza, reciclar y proteger el planeta' }
      ]
    }
  },

  questions: [
    { t: 'La Biblia', q: '¿En qué dos grandes partes se divide la Biblia?', o: ['Antiguo Testamento y Nuevo Testamento', 'Primera y Segunda Enciclopedia', 'Evangelios y Diccionario', 'Génesis y Apocalipsis únicamente'], a: 0, e: 'El Antiguo Testamento narra la historia antes de Jesús y el Nuevo Testamento la vida de Jesús y los primeros cristianos.' },
    { t: 'Los Evangelios', q: '¿Quiénes escribieron los cuatro Evangelios del Nuevo Testamento?', o: ['Mateo, Marcos, Lucas y Juan', 'Pedro, Pablo, Andrés y Santiago', 'Moisés, David, Salomón y Noé', 'Abraham, Isaac, Jacob y José'], a: 0, e: 'Los cuatro evangelistas son Mateo, Marcos, Lucas y Juan.' },
    { t: 'Parábolas', q: '¿Qué nos enseña la Parábola de los Talentos?', o: ['Que debemos esforzarnos y compartir nuestras cualidades y dones con los demás', 'Que es mejor esconder lo que sabemos hacer', 'Que solo importa acumular monedas', 'Que no hay que ayudar a nadie'], a: 0, e: 'Cada persona tiene capacidades ("talentos") para hacer el bien y ayudar a los demás.' },
    { t: 'Parábolas', q: 'En la Parábola del Buen Samaritano, ¿quién ayudó al hombre herido en el camino?', o: ['Un samaritano que sintió compasión y curó sus heridas', 'Nadie pasó por aquel camino', 'Un grupo de soldados romanos', 'Un mercader con prisa'], a: 0, e: 'El buen samaritano se detuvo, lo curó y cuidó de él demostrando amor al prójimo.' },
    { t: 'Tiempos litúrgicos', q: '¿Cómo se llaman las cuatro semanas de preparación antes de celebrar la Navidad?', o: ['Adviento', 'Cuaresma', 'Pascua', 'Pentecostés'], a: 0, e: 'El Adviento dura cuatro domingos antes del 25 de diciembre.' },
    { t: 'Tiempos litúrgicos', q: '¿Cómo se llama el tiempo de 40 días de preparación antes de la Semana Santa y la Pascua?', o: ['Cuaresma', 'Adviento', 'Navidad', 'Tiempo Ordinario'], a: 0, e: 'La Cuaresma comienza el Miércoles de Ceniza y dura 40 días hasta Semana Santa.' },
    { t: 'Valores y convivencia', q: '¿Qué significa tener empatía con un compañero o compañera de clase?', o: ['Saber escucharle y ponerse en su lugar para comprender cómo se siente', 'Reírse cuando comete un error', 'Ignorarle cuando pide ayuda', 'Querer ganar siempre sin compartir'], a: 0, e: 'La empatía nos ayuda a comprender los sentimientos de los demás y convivir en paz.' },
    { t: 'Cuidado del entorno', q: 'Cuidar el agua, no tirar basura y proteger a los animales es una forma de...', o: ['Responsabilidad y respeto por la creación y el planeta', 'Perder el tiempo', 'Egoísmo', 'Desobediencia'], a: 0, e: 'La Tierra es nuestra casa común y todos somos responsables de cuidarla.' },
    { t: 'Solidaridad', q: 'Participar en una campaña de recogida de alimentos o juguetes para familias necesitadas es un gesto de...', o: ['Solidaridad y generosidad', 'Envida', 'Rencor', 'Indiferencia'], a: 0, e: 'Ser solidario es compartir de corazón con quienes más lo necesitan.' },
    { t: 'Paz y diálogo', q: 'Cuando surge un desacuerdo en el patio, ¿cuál es la mejor manera de resolverlo?', o: ['Dialogar con calma, escuchar y pedir disculpas si nos hemos equivocado', 'Gritar más fuerte que el otro', 'Dejar de hablar para siempre', 'Empujar para tener la razón'], a: 0, e: 'El diálogo y el perdón construyen la paz en la familia y en el colegio.' }
  ]
};
