/* =========================================================================
   ASIGNATURA: LECTURA COMPRENSIVA · 4º PRIMARIA (asignaturas/lectura.js)
   - Textos narrativos, descriptivos e informativos con preguntas de comprensión
     literal, inferencial y vocabulario en contexto.
   ========================================================================= */
window.ASIGNATURAS_MODULOS.lectura = {
  id: 'lectura',
  name: 'Lectura',
  icon: '📚',
  desc: 'Comprensión literal e inferencial',
  bg: 'bg-lectura',

  generateQuestion: function () {
    const { randInt, pick, shuffle } = window.APP_UTILS;
    const template = randInt(1, 5);
    const chars = ['Cruz', 'Nora', 'Lucas', 'Martina', 'Hugo', 'Valeria', 'Mateo', 'Clara'];
    const name = pick(chars);

    if (template === 1) {
      const text = 'El sábado por la mañana, ' + name + ' subió con su familia al Castillo de Santa Bàrbara, en lo alto del monte Benacantil de Alicante. Desde las murallas se veía todo el puerto y la playa del Postiguet. Como hacía bastante viento en la cima, ' + name + ' tuvo que abrocharse bien la chaqueta antes de sacar los prismáticos para observar los barcos.';
      const askWhy = Math.random() < 0.5;
      if (askWhy) {
        const opts = shuffle(['Porque hacía bastante viento en lo alto del monte', 'Porque estaba lloviendo muy fuerte', 'Porque era de noche y hacía frío', 'Porque iba a entrar en una cueva helada']);
        return {
          subject: 'lectura', type: 'choice', topic: 'Comprensión · Causa y consecuencia',
          storyTitle: '📖 Excursión en Alicante', story: text,
          q: '¿Por qué se abrochó ' + name + ' la chaqueta en la cima?',
          options: opts, answer: opts.indexOf('Porque hacía bastante viento en lo alto del monte'),
          explanation: 'El texto indica: "Como hacía bastante viento en la cima, tuvo que abrocharse bien la chaqueta".'
        };
      } else {
        const opts = shuffle(['Para observar los barcos del puerto desde lejos', 'Para leer un mapa pequeño', 'Para hacer fotos con el móvil', 'Para buscar insectos en el suelo']);
        return {
          subject: 'lectura', type: 'choice', topic: 'Comprensión · Inferencia',
          storyTitle: '📖 Excursión en Alicante', story: text,
          q: '¿Para qué sacó ' + name + ' los prismáticos?',
          options: opts, answer: opts.indexOf('Para observar los barcos del puerto desde lejos'),
          explanation: 'En la última oración explica que sacó los prismáticos para observar los barcos.'
        };
      }
    } else if (template === 2) {
      const text = 'Las abejas melíferas viven en colmenas muy organizadas donde cada insecto cumple una función. La abeja reina pone huevos, los zánganos fecundan a la reina y las abejas obreras recolectan néctar y polen de las flores para fabricar miel. Además, al volar de flor en flor, ayudan a la polinización, indispensable para que nazcan frutos y semillas.';
      const opts = shuffle([
        'Recolectar néctar y polen, fabricar miel y polinizar flores',
        'Poner todos los huevos de la colmena',
        'Construir nidos de barro en los ríos',
        'Comerse todas las hojas de los árboles'
      ]);
      return {
        subject: 'lectura', type: 'choice', topic: 'Texto informativo · Naturaleza',
        storyTitle: '📖 La vida en la colmena', story: text,
        q: 'Según el texto, ¿cuál es el trabajo de las abejas obreras?',
        options: opts, answer: opts.indexOf('Recolectar néctar y polen, fabricar miel y polinizar flores'),
        explanation: 'Las obreras recolectan néctar y polen para fabricar miel y ayudan a la polinización.'
      };
    } else if (template === 3) {
      const text = 'En clase de 4º de Primaria organizaron un mercadillo solidario de libros usados. ' + name + ' llevó tres novelas de aventuras y las intercambió por una enciclopedia de dinosaurios. Al final de la jornada, entre todos los cursos recaudaron 240 euros que donaron al refugio de animales del barrio.';
      const opts = shuffle([
        'Para ayudar al refugio de animales del barrio',
        'Para comprar balones nuevos para el patio',
        'Para pagar una excursión al parque de atracciones',
        'Para comprar ordenadores nuevos'
      ]);
      return {
        subject: 'lectura', type: 'choice', topic: 'Comprensión · Idea principal',
        storyTitle: '📖 El mercadillo solidario de 4º', story: text,
        q: '¿Con qué finalidad se recaudó el dinero en el mercadillo?',
        options: opts, answer: opts.indexOf('Para ayudar al refugio de animales del barrio'),
        explanation: 'El texto dice que recaudaron 240 euros que donaron al refugio de animales del barrio.'
      };
    } else if (template === 4) {
      const text = 'El agua de la Tierra está en continuo movimiento gracias al ciclo del agua. Cuando el Sol calienta el mar, el agua líquida se evapora y sube en forma de vapor invisible. Al llegar a capas altas y frías de la atmósfera, ese vapor se condensa formando diminutas gotitas que originan las nubes.';
      const opts = shuffle([
        'Condensación',
        'Evaporación',
        'Precipitación',
        'Solidificación'
      ]);
      return {
        subject: 'lectura', type: 'choice', topic: 'Texto científico · Vocabulario',
        storyTitle: '📖 El viaje de una gota de agua', story: text,
        q: '¿Cómo se llama el cambio por el que el vapor de agua se enfría y forma las nubes?',
        options: opts, answer: opts.indexOf('Condensación'),
        explanation: 'Al enfriarse, el vapor de agua se condensa en gotitas que forman las nubes.'
      };
    } else {
      const text = 'Aunque hacía un día espléndido y el cielo estaba completamente despejado, ' + name + ' decidió quedarse en casa toda la tarde repasando las tablas y preparando su maqueta del Sistema Solar. Sabía que si terminaba el viernes, tendría todo el fin de semana libre para salir en bicicleta.';
      const opts = shuffle([
        'Para tener el fin de semana libre y salir en bicicleta',
        'Porque estaba lloviendo y no podía salir',
        'Porque se le había pinchado la rueda de la bicicleta',
        'Porque no tenía amigos en el barrio'
      ]);
      return {
        subject: 'lectura', type: 'choice', topic: 'Comprensión · Motivación',
        storyTitle: '📖 Un viernes bien aprovechado', story: text,
        q: '¿Por qué prefirió ' + name + ' quedarse en casa el viernes por la tarde?',
        options: opts, answer: opts.indexOf('Para tener el fin de semana libre y salir en bicicleta'),
        explanation: 'Quería terminar sus tareas el viernes para disfrutar libre el fin de semana.'
      };
    }
  }
};
