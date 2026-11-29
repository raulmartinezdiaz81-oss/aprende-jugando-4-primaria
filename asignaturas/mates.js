/* =========================================================================
   ASIGNATURA: MATES · 4º PRIMARIA (asignaturas/mates.js)
   - Números de hasta 6 cifras (CM), romanos, redondeo, multiplicación por 2 cifras
     (hasta 4 cifras × 2 cifras y múltiplos de 10), estimación de productos,
     operaciones combinadas con paréntesis, división exacta y entera (con resto),
     fracciones, decimales y dinero, unidades de medida, tiempo, geometría y problemas.
   ========================================================================= */
window.ASIGNATURAS_MODULOS.mates = {
  id: 'mates',
  name: 'Mates',
  icon: '🧮',
  desc: '6 cifras, combinadas, multiplicación, división y medida',
  bg: 'bg-mates',

  studyTitle: '🧮 Repaso de Mates · 4º Primaria',
  studyBlocks: {
    numeros: {
      label: '🔢 6 Cifras, Romanos y Combinadas',
      title: '🔢 Valor posicional (hasta CM), redondeo, estimación y combinadas',
      practiceMode: 'mixto',
      items: [
        { es: '1 Decena de Millar (1 DM)', va: '10.000 unidades' },
        { es: '1 Centena de Millar (1 CM)', va: '100.000 unidades' },
        { es: 'Número anterior a 100.000', va: '99.999' },
        { es: 'Redondeo de 4.680 al millar', va: '5.000 (porque 6 ≥ 5)' },
        { es: 'Estimar un producto (ej. 438 × 5)', va: 'Se aproxima el factor (400 × 5 = 2.000)' },
        { es: 'Multiplicar por acabado en 0 (ej. 486 × 30)', va: 'Se multiplica por 3 y se añade un 0 (14.580)' },
        { es: 'Jerarquía: operaciones combinadas', va: '1.º Paréntesis → 2.º × y ÷ (izq. a der.) → 3.º + y − (izq. a der.)' },
        { es: 'Propiedad conmutativa', va: 'a + b = b + a  /  a × b = b × a' },
        { es: 'Números romanos: I, V, X, L', va: '1, 5, 10, 50' },
        { es: 'Números romanos: C, D, M', va: '100, 500, 1.000' },
        { es: 'XC / CD / CM en romanos', va: '90 / 400 / 900' },
        { es: 'Prueba de la división', va: 'Dividendo = divisor × cociente + resto' }
      ]
    },
    fracciones: {
      label: '🍕 Fracciones y Decimales',
      title: '🍕 Fracciones y números decimales (décimas y centésimas)',
      practiceMode: 'fracciones',
      items: [
        { es: 'Términos de una fracción', va: 'Numerador (arriba) / Denominador (abajo)' },
        { es: 'Suma/resta mismo denominador', va: 'Se suman/restan numeradores y se deja el denominador' },
        { es: 'Fracción igual a la unidad', va: 'Numerador = Denominador (ej. 5/5 = 1)' },
        { es: '1 unidad en décimas', va: '10 décimas (0,1 × 10 = 1)' },
        { es: '1 unidad en centésimas', va: '100 centésimas (0,01 × 100 = 1)' },
        { es: '1 décima en centésimas', va: '10 centésimas (0,10)' },
        { es: '2 euros y 5 céntimos en decimal', va: '2,05 €' },
        { es: 'La mitad de 1 euro (½ €)', va: '0,50 € (50 céntimos)' },
        { es: 'Un cuarto de euro (¼ €)', va: '0,25 € (25 céntimos)' }
      ]
    },
    medidas: {
      label: '📏 Medidas y Tiempo',
      title: '📏 Longitud, capacidad, masa y unidades de tiempo',
      practiceMode: 'problemas',
      items: [
        { es: '1 kilómetro (km)', va: '1.000 metros (m)' },
        { es: '1 metro (m)', va: '10 dm = 100 cm = 1.000 mm' },
        { es: '1 litro (l)', va: '10 dl = 100 cl = 1.000 ml' },
        { es: '1 kilogramo (kg)', va: '1.000 gramos (g)' },
        { es: '1 tonelada (t)', va: '1.000 kilogramos (kg)' },
        { es: 'Tres cuartos de kilo (¾ kg)', va: '750 g' },
        { es: '1 minuto / 1 hora', va: '60 segundos / 60 minutos (3.600 s)' },
        { es: '1 lustro / 1 década / 1 siglo', va: '5 años / 10 años / 100 años' },
        { es: '1 milenio', va: '1.000 años' }
      ]
    },
    geometria: {
      label: '📐 Geometría y Polígonos',
      title: '📐 Rectas, ángulos, triángulos, cuadriláteros y cuerpos',
      practiceMode: 'mixto',
      items: [
        { es: 'Rectas paralelas', va: 'Nunca se cortan aunque se prolonguen' },
        { es: 'Rectas perpendiculares', va: 'Se cortan formando 4 ángulos rectos (90°)' },
        { es: 'Ángulo agudo / recto / obtuso', va: '< 90° / = 90° / > 90° (y < 180°)' },
        { es: 'Ángulo llano / completo', va: '180° / 360°' },
        { es: 'Triángulos según sus lados', va: 'Equilátero (3 =), Isósceles (2 =), Escaleno (0 =)' },
        { es: 'Triángulos según sus ángulos', va: 'Acutángulo, Rectángulo, Obtusángulo' },
        { es: 'Cuadriláteros paralelogramos', va: 'Cuadrado, rectángulo, rombo y romboide' },
        { es: 'Perímetro de un polígono', va: 'Suma de las longitudes de todos sus lados' },
        { es: 'Circunferencia vs Círculo', va: 'Circunferencia = borde; Círculo = borde + interior' },
        { es: 'Prismas y pirámides', va: 'Prisma: 2 bases iguales; Pirámide: 1 base y cúspide' }
      ]
    }
  },

  generateQuestion: function (state) {
    const { randInt, pick, shuffle } = window.APP_UTILS;
    let mode = state.matesMode || 'suma';
    if (mode === 'mixto') {
      mode = pick(['suma', 'multiplicar', 'dividir', 'combinadas', 'estimacion', 'fracciones', 'problemas', 'conceptos']);
    }

    // 1. OPERACIONES COMBINADAS CON PARÉNTESIS (como en la ficha 1)
    if (mode === 'combinadas') {
      const sub = randInt(1, 4);
      if (sub === 1) {
        // Tipo: a × b − c × d  (ej. 12 × 6 − 3 × 5)
        const a = randInt(6, 15);
        const b = randInt(4, 9);
        const c = randInt(2, 6);
        const d = randInt(2, Math.max(2, Math.floor((a * b - 4) / c)));
        const res = a * b - c * d;
        return {
          subject: 'mates', type: 'numeric', topic: 'Operaciones combinadas',
          q: 'Calcula respetando el orden (1.º multiplicaciones, 2.º restas):',
          expr: a + ' × ' + b + ' − ' + c + ' × ' + d,
          answer: res,
          explanation: 'Primero multiplicamos: ' + a + ' × ' + b + ' = ' + (a * b) + ' y ' + c + ' × ' + d + ' = ' + (c * d) + '. Después restamos: ' + (a * b) + ' − ' + (c * d) + ' = ' + res + '.'
        };
      } else if (sub === 2) {
        // Tipo: a − b × (c − d)  (ej. 18 − 3 × (9 − 6))
        const d = randInt(2, 6);
        const diff = randInt(2, 5);
        const c = d + diff;
        const b = randInt(2, 6);
        const a = b * diff + randInt(4, 25);
        const res = a - b * diff;
        return {
          subject: 'mates', type: 'numeric', topic: 'Operaciones combinadas con paréntesis',
          q: 'Resuelve primero el paréntesis, luego multiplica y al final resta:',
          expr: a + ' − ' + b + ' × (' + c + ' − ' + d + ')',
          answer: res,
          explanation: '1.º Paréntesis: ' + c + ' − ' + d + ' = ' + diff + '. 2.º Multiplicación: ' + b + ' × ' + diff + ' = ' + (b * diff) + '. 3.º Resta: ' + a + ' − ' + (b * diff) + ' = ' + res + '.'
        };
      } else if (sub === 3) {
        // Tipo: a × (b − c) + d × (e − f) − g  (ej. 14 × (28 − 14) + 5 × (7 − 2) − 6)
        const p1 = randInt(4, 14);
        const c = randInt(6, 15);
        const b = c + p1;
        const a = randInt(6, 15);

        const p2 = randInt(2, 6);
        const f = randInt(2, 6);
        const e = f + p2;
        const d = randInt(3, 8);

        const g = randInt(4, 15);
        const res = a * p1 + d * p2 - g;
        return {
          subject: 'mates', type: 'numeric', topic: 'Operaciones combinadas largas',
          q: 'Calcula paso a paso (paréntesis → multiplicaciones → sumas y restas):',
          expr: a + ' × (' + b + ' − ' + c + ') + ' + d + ' × (' + e + ' − ' + f + ') − ' + g,
          answer: res,
          explanation: 'Paréntesis: (' + b + '−' + c + ')=' + p1 + ' y (' + e + '−' + f + ')=' + p2 + '. Multiplicaciones: ' + a + '×' + p1 + '=' + (a * p1) + ' y ' + d + '×' + p2 + '=' + (d * p2) + '. Sumas/restas: ' + (a * p1) + ' + ' + (d * p2) + ' − ' + g + ' = ' + res + '.'
        };
      } else {
        // Tipo: (a + b) × c + d − e × (f − g)  (ej. (25 + 16) × 2 + 4 − 7 × (30 − 20))
        const a = randInt(12, 28);
        const b = randInt(11, 24);
        const c = randInt(2, 4);
        const d = randInt(3, 12);
        const p2 = randInt(3, 10);
        const g = randInt(10, 20);
        const f = g + p2;
        const e = randInt(2, Math.max(2, Math.floor(((a + b) * c + d - 5) / p2)));
        const res = (a + b) * c + d - e * p2;
        return {
          subject: 'mates', type: 'numeric', topic: 'Operaciones combinadas con dos paréntesis',
          q: 'Calcula respetando el orden de operaciones:',
          expr: '(' + a + ' + ' + b + ') × ' + c + ' + ' + d + ' − ' + e + ' × (' + f + ' − ' + g + ')',
          answer: res,
          explanation: '1.º Paréntesis: (' + a + '+' + b + ')=' + (a + b) + ' y (' + f + '−' + g + ')=' + p2 + '. 2.º Multiplicaciones: ' + (a + b) + '×' + c + '=' + ((a + b) * c) + ' y ' + e + '×' + p2 + '=' + (e * p2) + '. 3.º ' + ((a + b) * c) + ' + ' + d + ' − ' + (e * p2) + ' = ' + res + '.'
        };
      }
    }

    // 2. ESTIMACIÓN DE PRODUCTOS (como en la ficha 3)
    if (mode === 'estimacion') {
      const sub = randInt(1, 3);
      if (sub === 1) {
        // 2 cifras × 1 cifra (ej. 29 × 4 -> 30 × 4 = 120)
        const dec = randInt(2, 9) * 10;
        const delta = pick([-4, -3, -2, -1, 1, 2, 3, 4]);
        const n = dec + delta;
        const mult = randInt(3, 9);
        const est = dec * mult;
        const opts = shuffle([
          dec + ' × ' + mult + ' = ' + est,
          (dec + 10) + ' × ' + mult + ' = ' + ((dec + 10) * mult),
          (dec - 10) + ' × ' + mult + ' = ' + ((dec - 10) * mult),
          n + ' × 10 = ' + (n * 10)
        ]);
        return {
          subject: 'mates', type: 'choice', topic: 'Estimación de productos (decenas)',
          q: 'Estima el producto aproximando a las decenas:  ' + n + ' × ' + mult,
          options: opts, answer: opts.indexOf(dec + ' × ' + mult + ' = ' + est),
          explanation: n + ' se aproxima a ' + dec + '. Multiplicamos ' + dec + ' × ' + mult + ' = ' + est + '.'
        };
      } else if (sub === 2) {
        // 3 cifras × 1 cifra (ej. 438 × 5 -> 400 × 5 = 2.000)
        const cent = randInt(2, 9) * 100;
        const delta = randInt(-45, 45);
        const n = cent + delta;
        const mult = randInt(3, 8);
        const est = cent * mult;
        const opts = shuffle([
          cent + ' × ' + mult + ' = ' + est.toLocaleString('es-ES'),
          (cent + 100) + ' × ' + mult + ' = ' + ((cent + 100) * mult).toLocaleString('es-ES'),
          (cent - 100) + ' × ' + mult + ' = ' + ((cent - 100) * mult).toLocaleString('es-ES'),
          cent + ' × 10 = ' + (cent * 10).toLocaleString('es-ES')
        ]);
        return {
          subject: 'mates', type: 'choice', topic: 'Estimación de productos (centenas)',
          q: 'Estima el producto aproximando a las centenas:  ' + n + ' × ' + mult,
          options: opts, answer: opts.indexOf(cent + ' × ' + mult + ' = ' + est.toLocaleString('es-ES')),
          explanation: n + ' está más cerca de ' + cent + '. Calculamos ' + cent + ' × ' + mult + ' = ' + est.toLocaleString('es-ES') + '.'
        };
      } else {
        // 4 cifras × 1 cifra (ej. 6.712 × 8 -> 7.000 × 8 = 56.000)
        const mil = randInt(2, 9) * 1000;
        const delta = randInt(-420, 420);
        const n = mil + delta;
        const mult = randInt(2, 9);
        const est = mil * mult;
        const opts = shuffle([
          mil.toLocaleString('es-ES') + ' × ' + mult + ' = ' + est.toLocaleString('es-ES'),
          (mil + 1000).toLocaleString('es-ES') + ' × ' + mult + ' = ' + ((mil + 1000) * mult).toLocaleString('es-ES'),
          (mil - 1000).toLocaleString('es-ES') + ' × ' + mult + ' = ' + ((mil - 1000) * mult).toLocaleString('es-ES'),
          mil.toLocaleString('es-ES') + ' × 10 = ' + (mil * 10).toLocaleString('es-ES')
        ]);
        return {
          subject: 'mates', type: 'choice', topic: 'Estimación de productos (millares)',
          q: 'Estima el producto aproximando a los millares:  ' + n.toLocaleString('es-ES') + ' × ' + mult,
          options: opts, answer: opts.indexOf(mil.toLocaleString('es-ES') + ' × ' + mult + ' = ' + est.toLocaleString('es-ES')),
          explanation: n.toLocaleString('es-ES') + ' se aproxima a ' + mil.toLocaleString('es-ES') + '. Multiplicamos ' + mil.toLocaleString('es-ES') + ' × ' + mult + ' = ' + est.toLocaleString('es-ES') + '.'
        };
      }
    }

    if (mode === 'conceptos') {
      const qBank = [
        { t: 'Numeración · 6 cifras', q: '¿Qué valor tiene la cifra 7 en el número 472.815?', o: ['70.000 unidades (7 DM)', '700.000 unidades (7 CM)', '7.000 unidades (7 UM)', '700 unidades (7 C)'], a: 0, e: 'El 7 ocupa el lugar de las Decenas de Millar: 7 × 10.000 = 70.000.' },
        { t: 'Redondeo', q: 'Si redondeamos 38.640 a las unidades de millar (UM), obtenemos...', o: ['39.000', '38.000', '40.000', '38.600'], a: 0, e: 'Como la cifra de las centenas es 6 (≥ 5), sumamos 1 al millar: 39.000.' },
        { t: 'Números romanos', q: '¿Qué número representa CDXLIV en números romanos?', o: ['444', '644', '464', '544'], a: 0, e: 'CD (400) + XL (40) + IV (4) = 444.' },
        { t: 'Jerarquía de operaciones', q: 'En una operación combinada como 18 − 3 × (9 − 6), ¿qué se calcula PRIMERO?', o: ['La resta del paréntesis (9 − 6)', 'La resta 18 − 3', 'La multiplicación 3 × 9', 'Da igual el orden'], a: 0, e: '1.º Operaciones del paréntesis, 2.º multiplicaciones/divisiones, 3.º sumas/restas de izquierda a derecha.' },
        { t: 'Jerarquía · Sin paréntesis', q: 'Calcula respetando el orden: 12 × 6 − 3 × 5', o: ['57', '345', '255', '63'], a: 0, e: '1.º Multiplicaciones: 12 × 6 = 72 y 3 × 5 = 15. 2.º Resta: 72 − 15 = 57.' },
        { t: 'Geometría · Triángulos', q: '¿Cómo se llama el triángulo que tiene 2 lados iguales y 1 desigual?', o: ['Isósceles', 'Equilátero', 'Escaleno', 'Rectángulo'], a: 0, e: 'Equilátero tiene 3 lados iguales, isósceles 2 iguales y escaleno ninguno igual.' },
        { t: 'Geometría · Perímetro', q: '¿Cuál es el perímetro de un rectángulo que mide 8 cm de largo y 5 cm de ancho?', o: ['26 cm', '40 cm', '13 cm', '21 cm'], a: 0, e: 'El perímetro es la suma de sus 4 lados: 8 + 5 + 8 + 5 = 26 cm.' },
        { t: 'Unidades de tiempo', q: '¿Cuántos años son 3 siglos y 2 décadas?', o: ['320 años', '302 años', '50 años', '3.200 años'], a: 0, e: '3 siglos = 300 años y 2 décadas = 20 años. En total 320 años.' },
        { t: 'Medidas de longitud', q: '¿Cuántos metros son 4 km y 350 m?', o: ['4.350 m', '435 m', '40.350 m', '4.035 m'], a: 0, e: '4 km = 4.000 m; 4.000 + 350 = 4.350 m.' },
        { t: 'Medidas de capacidad', q: '¿Cuántos centilitros (cl) hay en 2 litros y medio?', o: ['250 cl', '25 cl', '2.500 cl', '205 cl'], a: 0, e: '1 litro = 100 cl; 2 litros y medio = 200 + 50 = 250 cl.' },
        { t: 'Cuerpos geométricos', q: '¿Qué cuerpo geométrico tiene una sola base poligonal y caras laterales triangulares que se unen en un vértice?', o: ['Pirámide', 'Prisma', 'Cilindro', 'Cono'], a: 0, e: 'La pirámide tiene una base poligonal y caras triangulares unidas en la cúspide.' },
        { t: 'Geometría · Ángulos', q: '¿Cuántos grados mide un ángulo llano (dos ángulos rectos juntos)?', o: ['180°', '90°', '360°', '45°'], a: 0, e: '90° + 90° = 180°, que forma una línea recta (ángulo llano).' }
      ];
      const item = pick(qBank);
      const correctText = item.o[item.a];
      const opts = shuffle(item.o);
      return {
        subject: 'mates', type: 'choice', topic: item.t, q: item.q,
        options: opts, answer: opts.indexOf(correctText), explanation: item.e
      };
    }

    if (mode === 'fracciones') {
      const sub = randInt(1, 5);
      if (sub === 1) {
        const den = pick([5, 6, 8, 9, 10]);
        const n1 = randInt(1, Math.floor(den / 2));
        const n2 = randInt(1, den - n1);
        const ok = (n1 + n2) + '/' + den;
        const opts = shuffle([ok, (n1 + n2) + '/' + (den * 2), Math.max(1, n1 + n2 - 1) + '/' + den, (n1 * n2) + '/' + den]);
        return {
          subject: 'mates', type: 'choice', topic: 'Suma de fracciones',
          q: 'Calcula la suma de fracciones:  ' + n1 + '/' + den + '  +  ' + n2 + '/' + den,
          options: opts, answer: opts.indexOf(ok),
          explanation: 'Al tener el mismo denominador (' + den + '), sumamos los numeradores: ' + n1 + ' + ' + n2 + ' = ' + (n1 + n2) + ' → ' + ok + '.'
        };
      } else if (sub === 2) {
        const den = pick([6, 7, 8, 9, 10]);
        const n1 = randInt(4, den);
        const n2 = randInt(1, n1 - 1);
        const ok = (n1 - n2) + '/' + den;
        const opts = shuffle([ok, (n1 + n2) + '/' + den, (n1 - n2) + '/0', Math.max(1, n1 - n2 + 1) + '/' + den]);
        return {
          subject: 'mates', type: 'choice', topic: 'Resta de fracciones',
          q: 'Calcula la resta de fracciones:  ' + n1 + '/' + den + '  −  ' + n2 + '/' + den,
          options: opts, answer: opts.indexOf(ok),
          explanation: 'Restamos los numeradores (' + n1 + ' − ' + n2 + ' = ' + (n1 - n2) + ') y dejamos el denominador ' + den + ': ' + ok + '.'
        };
      } else if (sub === 3) {
        const decBank = [
          { q: '¿Cómo se escribe con cifras "tres unidades y cuarenta y cinco centésimas"?', ok: '3,45', bad: ['34,5', '3,045', '0,345'], e: '3 unidades van antes de la coma y 45 centésimas ocupan dos cifras decimales: 3,45.' },
          { q: '¿Qué número decimal es MAYOR?', ok: '4,8', bad: ['4,75', '4,09', '4,69'], e: '4,8 equivale a 4,80, que tiene 8 décimas frente a 7, 0 y 6 décimas.' },
          { q: '¿Cuánto es 2,50 € + 1,75 €?', ok: '4,25 €', bad: ['3,25 €', '4,15 €', '3,75 €'], e: '2,50 + 1,75 = 4,25 € (4 euros y 25 céntimos).' },
          { q: 'Si pagas un cuaderno de 3,65 € con un billete de 5 €, ¿cuánto te devuelven?', ok: '1,35 €', bad: ['2,35 €', '1,65 €', '1,45 €'], e: '5,00 − 3,65 = 1,35 €.' },
          { q: '¿A qué número decimal corresponde la fracción 7/10 (siete décimas)?', ok: '0,7', bad: ['0,07', '7,1', '7,0'], e: '7 décimas se escribe 0,7.' },
          { q: '¿A qué número decimal corresponde la fracción 9/100 (nueve centésimas)?', ok: '0,09', bad: ['0,9', '9,100', '0,90'], e: '9 centésimas ocupa el segundo lugar tras la coma: 0,09.' }
        ];
        const d = pick(decBank);
        const opts = shuffle([d.ok, d.bad[0], d.bad[1], d.bad[2]]);
        return {
          subject: 'mates', type: 'choice', topic: 'Decimales y Dinero',
          q: d.q, options: opts, answer: opts.indexOf(d.ok), explanation: d.e
        };
      } else {
        const fracBank = [
          { q: '¿Cómo se lee la fracción 5/8?', ok: 'Cinco octavos', bad: ['Ocho quintos', 'Cinco ochoavos', 'Cinco décimos'], e: 'El numerador se lee normal (cinco) y el denominador 8 se lee octavos.' },
          { q: 'Una pizza está partida en 8 trozos iguales y nos comemos 3/8. ¿Qué fracción de pizza queda?', ok: '5/8', bad: ['3/8', '8/5', '4/8'], e: 'La pizza entera es 8/8. Si comemos 3/8, quedan 8/8 − 3/8 = 5/8.' },
          { q: '¿Cuánto es 1/4 de 20 alumnos?', ok: '5 alumnos', bad: ['4 alumnos', '10 alumnos', '16 alumnos'], e: 'Para calcular 1/4 de 20 dividimos 20 ÷ 4 = 5 alumnos.' },
          { q: '¿Cuánto es 2/3 de 15 caramelos?', ok: '10 caramelos', bad: ['5 caramelos', '12 caramelos', '6 caramelos'], e: '15 ÷ 3 = 5 (esto es 1/3); multiplicamos por 2: 5 × 2 = 10 caramelos.' }
        ];
        const f = pick(fracBank);
        const opts = shuffle([f.ok, f.bad[0], f.bad[1], f.bad[2]]);
        return {
          subject: 'mates', type: 'choice', topic: 'Fracciones · 4º Primaria',
          q: f.q, options: opts, answer: opts.indexOf(f.ok), explanation: f.e
        };
      }
    }

    if (mode === 'dividir') {
      const sub = randInt(1, 3);
      if (sub === 1) {
        // División exacta 4 cifras ÷ 1 cifra (estilo ficha 1: 6854 ÷ 7 = 979 r1, aquí exacta)
        const divisor = randInt(3, 9);
        const cociente = randInt(125, 980);
        const dividendo = divisor * cociente;
        return {
          subject: 'mates', type: 'numeric', topic: 'División exacta (hasta 4 cifras ÷ 1 cifra)',
          q: 'Coloca y calcula el cociente de la división exacta:',
          expr: dividendo + ' ÷ ' + divisor,
          answer: cociente,
          explanation: dividendo + ' ÷ ' + divisor + ' = ' + cociente + ' (porque ' + divisor + ' × ' + cociente + ' = ' + dividendo + ').'
        };
      } else if (sub === 2) {
        // División entera con resto (estilo 6854 ÷ 7 → cociente y resto)
        const divisor = randInt(4, 9);
        const cociente = randInt(140, 950);
        const resto = randInt(1, divisor - 1);
        const dividendo = divisor * cociente + resto;
        const ok = 'Cociente ' + cociente + ' y resto ' + resto;
        const opts = shuffle([
          ok,
          'Cociente ' + (cociente + 1) + ' y resto ' + Math.max(0, resto - 1),
          'Cociente ' + cociente + ' y resto 0',
          'Cociente ' + (cociente - 1) + ' y resto ' + (resto + 1)
        ]);
        return {
          subject: 'mates', type: 'choice', topic: 'División entera (cociente y resto)',
          q: 'Coloca y calcula en tu cuaderno:  ' + dividendo + ' ÷ ' + divisor,
          options: opts, answer: opts.indexOf(ok),
          explanation: dividendo + ' ÷ ' + divisor + ' da cociente ' + cociente + ' y resto ' + resto + ' (' + divisor + ' × ' + cociente + ' + ' + resto + ' = ' + dividendo + ').'
        };
      } else {
        // División exacta entre 2 cifras
        const divisor = pick([12, 15, 20, 24, 25, 30, 40]);
        const cociente = randInt(12, 65);
        const dividendo = divisor * cociente;
        return {
          subject: 'mates', type: 'numeric', topic: 'División exacta (2 cifras)',
          q: 'Calcula el cociente de esta división entre 2 cifras:',
          expr: dividendo + ' ÷ ' + divisor,
          answer: cociente,
          explanation: dividendo + ' ÷ ' + divisor + ' = ' + cociente + ' (porque ' + divisor + ' × ' + cociente + ' = ' + dividendo + ').'
        };
      }
    }

    if (mode === 'problemas') {
      const names = ['Cruz', 'Carlos', 'Hugo', 'Sofía', 'Leo', 'Martina', 'Lucas', 'Valeria', 'Mateo', 'Clara'];
      const n1 = pick(names);
      const type = randInt(1, 7);

      if (type === 1) {
        // Problema de operación combinada (estilo ficha 1: estanterías y armario)
        const estanterias = randInt(3, 6);
        const porEstanteria = randInt(7, 15);
        const sueltos = randInt(14, 38);
        const total = estanterias * porEstanteria + sueltos;
        const exprOk = estanterias + ' × ' + porEstanteria + ' + ' + sueltos + ' = ' + total;
        const opts = shuffle([
          exprOk,
          estanterias + ' + ' + porEstanteria + ' × ' + sueltos + ' = ' + (estanterias + porEstanteria * sueltos),
          '(' + estanterias + ' + ' + sueltos + ') × ' + porEstanteria + ' = ' + ((estanterias + sueltos) * porEstanteria),
          estanterias + ' × ' + porEstanteria + ' − ' + sueltos + ' = ' + Math.max(1, estanterias * porEstanteria - sueltos)
        ]);
        return {
          subject: 'mates', type: 'choice', topic: 'Problema · Operación combinada',
          storyTitle: '🧩 La biblioteca del abuelo',
          story: 'En casa del abuelo hay ' + estanterias + ' estanterías con ' + porEstanteria + ' libros en cada una, y en un armario guarda ' + sueltos + ' libros más.',
          q: '¿Qué operación combinada resuelve cuántos libros tiene en total?',
          options: opts, answer: opts.indexOf(exprOk),
          explanation: 'Multiplicamos las estanterías por los libros de cada una y sumamos los del armario: ' + exprOk + ' libros.'
        };
      } else if (type === 2) {
        // Problema de estimación (estilo ficha 3: coche a plazos)
        const centena = pick([200, 300, 400]);
        const delta = pick([-15, -12, -8, -5, 8, 12, 15]);
        const cuota = centena + delta;
        const meses1 = pick([4, 5, 6]);
        const meses2 = pick([7, 8, 9]);
        const est1 = centena * meses1;
        const est2 = centena * meses2;
        const ok = est1.toLocaleString('es-ES') + ' € en ' + meses1 + ' meses y ' + est2.toLocaleString('es-ES') + ' € en ' + meses2 + ' meses';
        const opts = shuffle([
          ok,
          ((centena - 100) * meses1).toLocaleString('es-ES') + ' € y ' + ((centena - 100) * meses2).toLocaleString('es-ES') + ' €',
          ((centena + 100) * meses1).toLocaleString('es-ES') + ' € y ' + ((centena + 100) * meses2).toLocaleString('es-ES') + ' €',
          (cuota * meses1).toLocaleString('es-ES') + ' € y ' + (cuota * meses2).toLocaleString('es-ES') + ' € (sin estimar)'
        ]);
        return {
          subject: 'mates', type: 'choice', topic: 'Problema · Estimación de productos',
          storyTitle: '🧩 Compra a plazos',
          story: n1 + ' paga cada mes ' + cuota + ' € por una moto eléctrica a plazos.',
          q: '¿Cuánto pagará APROXIMADAMENTE en ' + meses1 + ' meses y en ' + meses2 + ' meses?',
          options: opts, answer: opts.indexOf(ok),
          explanation: 'Aproximamos ' + cuota + ' € a ' + centena + ' €. En ' + meses1 + ' meses: ' + centena + ' × ' + meses1 + ' = ' + est1.toLocaleString('es-ES') + ' €. En ' + meses2 + ' meses: ' + centena + ' × ' + meses2 + ' = ' + est2.toLocaleString('es-ES') + ' €.'
        };
      } else if (type === 3) {
        const cajas = randInt(12, 28);
        const porCaja = randInt(14, 35);
        const total = cajas * porCaja;
        const opts = shuffle([total + ' libros', (total + porCaja) + ' libros', (cajas + porCaja) + ' libros', (total - cajas) + ' libros']);
        return {
          subject: 'mates', type: 'choice', topic: 'Problema · Multiplicación 2 cifras',
          storyTitle: '🧩 Biblioteca del colegio',
          story: 'En la biblioteca de Alicante han recibido ' + cajas + ' cajas con ' + porCaja + ' libros en cada caja.',
          q: '¿Cuántos libros han recibido en total?',
          options: opts, answer: opts.indexOf(total + ' libros'),
          explanation: 'Multiplicamos ' + cajas + ' × ' + porCaja + ' = ' + total + ' libros.'
        };
      } else if (type === 4) {
        const grupos = randInt(6, 9);
        const porGrupo = randInt(14, 26);
        const resto = randInt(1, grupos - 1);
        const total = grupos * porGrupo + resto;
        const opts = shuffle([
          porGrupo + ' por equipo y sobran ' + resto,
          (porGrupo + 1) + ' por equipo y sobra 0',
          porGrupo + ' por equipo y sobra 0',
          (porGrupo - 1) + ' por equipo y sobran ' + (resto + 2)
        ]);
        return {
          subject: 'mates', type: 'choice', topic: 'Problema · División entera con resto',
          storyTitle: '🧩 Torneo deportivo escolar',
          story: 'Se han apuntado ' + total + ' alumnos de 4º y quieren hacer ' + grupos + ' equipos con el mismo número de jugadores.',
          q: '¿Cuántos jugadores habrá en cada equipo y cuántos quedan de reserva?',
          options: opts, answer: opts.indexOf(porGrupo + ' por equipo y sobran ' + resto),
          explanation: 'Dividimos ' + total + ' ÷ ' + grupos + ': cociente = ' + porGrupo + ' y resto = ' + resto + '.'
        };
      } else if (type === 5) {
        const km = randInt(2, 6);
        const mExtra = pick([250, 400, 500, 750]);
        const recorrido = randInt(850, 1650);
        const totalM = km * 1000 + mExtra;
        const falta = totalM - recorrido;
        const opts = shuffle([falta + ' m', (falta + 1000) + ' m', (totalM + recorrido) + ' m', (falta - 200) + ' m']);
        return {
          subject: 'mates', type: 'choice', topic: 'Problema · Unidades de longitud',
          storyTitle: '🧩 Ruta senderista',
          story: n1 + ' está haciendo una ruta de ' + km + ' km y ' + mExtra + ' m. Ya ha recorrido ' + recorrido + ' m.',
          q: '¿Cuántos metros le faltan para llegar a la meta?',
          options: opts, answer: opts.indexOf(falta + ' m'),
          explanation: km + ' km y ' + mExtra + ' m son ' + totalM + ' m. Restamos: ' + totalM + ' − ' + recorrido + ' = ' + falta + ' m.'
        };
      } else if (type === 6) {
        const lado = randInt(6, 15);
        const perimetro = lado * 4;
        const opts = shuffle([perimetro + ' cm', (lado * 2) + ' cm', (lado * lado) + ' cm', (perimetro + 4) + ' cm']);
        return {
          subject: 'mates', type: 'choice', topic: 'Problema · Geometría y perímetro',
          storyTitle: '🧩 Taller de Plástica',
          story: n1 + ' quiere rodear con cinta de colores un marco cuadrado cuyo lado mide ' + lado + ' cm.',
          q: '¿Cuántos centímetros de cinta necesita en total?',
          options: opts, answer: opts.indexOf(perimetro + ' cm'),
          explanation: 'Un cuadrado tiene 4 lados iguales: ' + lado + ' × 4 = ' + perimetro + ' cm de perímetro.'
        };
      } else {
        const precio1 = pick([12.50, 14.25, 18.75, 15.50]);
        const precio2 = pick([6.50, 8.75, 5.25, 9.50]);
        const suma = (precio1 + precio2).toFixed(2).replace('.', ',');
        const pago = 30;
        const vuelta = (pago - (precio1 + precio2)).toFixed(2).replace('.', ',');
        const opts = shuffle([vuelta + ' €', suma + ' €', (pago - precio1).toFixed(2).replace('.', ',') + ' €', '4,25 €']);
        return {
          subject: 'mates', type: 'choice', topic: 'Problema · Decimales y euros',
          storyTitle: '🧩 Compras en la papelería',
          story: n1 + ' compra una mochila de ' + precio1.toFixed(2).replace('.', ',') + ' € y un estuche de ' + precio2.toFixed(2).replace('.', ',') + ' €. Paga con 30 €.',
          q: '¿Cuánto dinero le devuelven?',
          options: opts, answer: opts.indexOf(vuelta + ' €'),
          explanation: 'Total compra: ' + suma + ' €. Devolución: 30,00 − ' + suma + ' = ' + vuelta + ' €.'
        };
      }
    }

    if (mode === 'suma') {
      const isAdd = Math.random() < 0.5;
      if (isAdd) {
        const a = randInt(1250, 8450);
        const b = randInt(1120, 6890);
        return {
          subject: 'mates', type: 'numeric', topic: 'Suma de 4 cifras con llevadas',
          q: 'Resuelve la suma:', expr: a + ' + ' + b, answer: a + b,
          explanation: a + ' + ' + b + ' = ' + (a + b) + '.'
        };
      } else {
        const a = randInt(4500, 9850);
        const b = randInt(450, 1890);
        return {
          subject: 'mates', type: 'numeric', topic: 'Resta de 4 cifras con llevadas (estilo ficha)',
          q: 'Coloca y calcula la resta:', expr: a + ' − ' + b, answer: a - b,
          explanation: a + ' − ' + b + ' = ' + (a - b) + '.'
        };
      }
    }

    // MULTIPLICACIÓN: Tablas de 3 dígitos × 1 cifra (1..12) o 4 cifras × 2 cifras / acabados en cero
    const tChoice = state.selectedMatesTable || 'all';
    if (tChoice !== 'all') {
      const fa = randInt(112, 985); // 3 dígitos como en las fotos (ej. 486, 739, 438, 167)
      const fb = parseInt(tChoice, 10);
      return {
        subject: 'mates', type: 'numeric', topic: 'Tabla del ' + fb + ' · 3 dígitos × ' + fb,
        q: 'Coloca y calcula la multiplicación de 3 cifras por ' + fb + ':',
        expr: fa + ' × ' + fb,
        answer: fa * fb,
        explanation: fa + ' × ' + fb + ' = ' + (fa * fb) + '.'
      };
    }

    const multType = randInt(1, 3);
    if (multType === 1) {
      // 3 dígitos × 1 cifra (1 a 12)
      const fa = randInt(115, 975);
      const fb = randInt(2, 12);
      return {
        subject: 'mates', type: 'numeric', topic: 'Multiplicación de 3 dígitos × ' + fb,
        q: 'Coloca y calcula el producto:', expr: fa + ' × ' + fb, answer: fa * fb,
        explanation: fa + ' × ' + fb + ' = ' + (fa * fb) + '.'
      };
    } else if (multType === 2) {
      // 3 o 4 dígitos × decena exacta (ej. 486 × 30, 739 × 60, 5.800 × 20)
      const fa = Math.random() < 0.65 ? randInt(215, 965) : randInt(12, 98) * 100;
      const fb = randInt(2, 9) * 10;
      return {
        subject: 'mates', type: 'numeric', topic: 'Multiplicación por acabado en cero (×' + fb + ')',
        q: 'Fíjate en el segundo factor, coloca y calcula:',
        expr: fa + ' × ' + fb,
        answer: fa * fb,
        explanation: 'Multiplicamos ' + fa + ' × ' + (fb / 10) + ' = ' + (fa * (fb / 10)) + ' y añadimos un cero → ' + (fa * fb) + '.'
      };
    } else {
      // 3 o 4 cifras × 2 cifras (ej. 2.741 × 47, 438 × 65)
      const fa = Math.random() < 0.5 ? randInt(125, 965) : randInt(1240, 9150);
      const fb = randInt(23, 94);
      return {
        subject: 'mates', type: 'numeric', topic: 'Multiplicación por dos cifras',
        q: 'Coloca en vertical y calcula:', expr: fa + ' × ' + fb, answer: fa * fb,
        explanation: fa + ' × ' + fb + ' = ' + (fa * fb) + '.'
      };
    }
  }
};
