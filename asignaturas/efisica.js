/* =========================================================================
   ASIGNATURA: EDUCACIÓN FÍSICA · 4º PRIMARIA (asignaturas/efisica.js)
   - Calentamiento general y específico, vuelta a la calma, frecuencia cardíaca,
     capacidades físicas básicas (resistencia, velocidad, fuerza, flexibilidad),
     coordinación, higiene postural, primeros auxilios básicos y pilota valenciana.
   ========================================================================= */
window.ASIGNATURAS_MODULOS.efisica = {
  id: 'efisica',
  name: 'E. Física',
  icon: '⚽',
  desc: 'Salud, capacidades y pilota valenciana',
  bg: 'bg-efisica',

  studyTitle: '⚽ Repaso de Educación Física · 4º Primaria',
  studyBlocks: {
    salud: {
      label: '❤️ Salud y Cuerpo',
      title: '❤️ Calentamiento, pulsaciones, postura y primeros auxilios',
      items: [
        { es: 'Fases de la sesión', va: '1.º Calentamiento → 2.º Parte principal → 3.º Vuelta a la calma' },
        { es: 'Frecuencia cardíaca (pulsaciones)', va: 'Aumenta al hacer ejercicio porque los músculos piden más oxígeno' },
        { es: 'Higiene postural al sentarse', va: 'Espalda apoyada en el respaldo y pies apoyados en el suelo' },
        { es: 'Pequeña herida o rozadura', va: 'Lavar con agua y jabón, desinfectar y tapar si es necesario' },
        { es: 'Golpe o torcedura leve', va: 'Reposo y aplicar frío local (nunca hielo directo sobre la piel)' }
      ]
    },
    deportes: {
      label: '🏅 Capacidades y Pilota',
      title: '🏅 Capacidades físicas básicas y juegos tradicionales valencianos',
      items: [
        { es: '4 Capacidades físicas básicas', va: 'Resistencia, Velocidad, Fuerza y Flexibilidad' },
        { es: 'Coordinación dinámica general', va: 'Saltar, girar, desplazarse y mantener el equilibrio' },
        { es: 'Coordinación óculo-pédica', va: 'Conducir o golpear un balón con el pie (fútbol sala)' },
        { es: 'Pilota valenciana (el raspall)', va: 'Se golpea la pelota con la mano (protegida con dediles/esparadrapo)' },
        { es: 'Juego limpio (Fair Play)', va: 'Respetar normas, compañeros, rivales y decisiones arbitrales' }
      ]
    }
  },

  questions: [
    { t: 'Frecuencia cardíaca', q: '¿Qué ocurre con nuestras pulsaciones cuando corremos o jugamos un partido intenso?', o: ['Aumentan porque el corazón bombea más sangre con oxígeno a los músculos', 'Disminuyen hasta casi pararse', 'Se quedan exactamente igual que durmiendo', 'Desaparecen'], a: 0, e: 'Al hacer esfuerzo físico, los músculos necesitan más oxígeno y el corazón late más rápido.' },
    { t: 'Calentamiento', q: '¿Cuál es el orden correcto de las tres partes de una clase de Educación Física?', o: ['Calentamiento → Parte principal → Vuelta a la calma', 'Parte principal → Calentamiento → Vuelta a la calma', 'Vuelta a la calma → Parte principal → Calentamiento', 'Estiramientos intensos → Sprint final → Sentarse'], a: 0, e: 'Primero preparamos el cuerpo (calentamiento), luego hacemos la actividad principal y al final recuperamos (vuelta a la calma).' },
    { t: 'Capacidades físicas', q: '¿Cuáles son las cuatro capacidades físicas básicas?', o: ['Resistencia, velocidad, fuerza y flexibilidad', 'Leer, escribir, sumar y cantar', 'Equilibrio, sueño, sed y hambre', 'Saltar, dormir, comer y correr'], a: 0, e: 'Las 4 capacidades físicas básicas son resistencia, velocidad, fuerza y flexibilidad.' },
    { t: 'Capacidades físicas', q: 'Mantener un trote suave durante 10 minutos sin agotarnos trabaja principalmente la...', o: ['Resistencia', 'Velocidad máxima', 'Flexibilidad', 'Puntería'], a: 0, e: 'La resistencia es la capacidad de mantener un esfuerzo durante un tiempo prolongado.' },
    { t: 'Coordinación', q: 'Conducir un balón con los pies sorteando conos trabaja la coordinación...', o: ['Óculo-pédica (ojo-pie)', 'Óculo-manual (ojo-mano)', 'Auditiva', 'Respiratoria'], a: 0, e: 'En fútbol o fútbol sala coordinamos la vista con el movimiento de los pies.' },
    { t: 'Primeros auxilios', q: 'Si durante un juego en el patio nos damos un golpe leve en la rodilla, ¿qué conviene aplicar?', o: ['Frío local envuelto en un paño y reposo', 'Calor muy fuerte', 'Seguir corriendo sin mirar', 'Apretar muy fuerte la zona'], a: 0, e: 'El frío local (sin contacto directo del hielo con la piel) reduce la inflamación y alivia el dolor.' },
    { t: 'Pilota valenciana', q: 'En el juego tradicional de la pilota valenciana (como el raspall), ¿con qué parte del cuerpo se golpea la pelota?', o: ['Con la mano (protegida con esparadrapo o guante)', 'Con una raqueta de tenis', 'Con el pie', 'Con un bate de madera'], a: 0, e: 'La pilota valenciana se juega golpeando la pelota con la mano.' },
    { t: 'Higiene postural', q: 'Cuando estamos sentados estudiando o usando el ordenador, ¿cómo debe estar nuestra espalda?', o: ['Recta y apoyada en el respaldo de la silla', 'Muy encorvada hacia delante', 'Torcida hacia un lado', 'Sin apoyar nunca'], a: 0, e: 'Mantener la espalda recta y apoyada evita dolores musculares y cuida la columna.' },
    { t: 'Deportes colectivos', q: 'En minibasket / baloncesto, ¿qué ocurre si das más de dos pasos con el balón en las manos sin botarlo?', o: ['Se pita "pasos" y el balón pasa al otro equipo', 'Vale 3 puntos', 'Puedes seguir corriendo', 'Se repite el saque de centro'], a: 0, e: 'No se puede caminar o correr con el balón cogido sin botarlo.' },
    { t: 'Hábitos saludables', q: 'Además de hacer ejercicio, ¿qué dos hábitos son fundamentales para estar sanos?', o: ['Alimentación equilibrada e higiene y descanso diario', 'Ver pantallas hasta muy tarde', 'Beber solo refrescos con azúcar', 'No desayunar nunca'], a: 0, e: 'Ejercicio, alimentación variada, hidratación con agua, higiene y dormir 9-10 horas.' }
  ]
};
