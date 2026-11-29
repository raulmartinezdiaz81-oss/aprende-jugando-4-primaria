/* =========================================================================
   ASIGNATURA: VALENCIÀ · 4t DE PRIMÀRIA (asignaturas/valencia.js)
   - Accentuació (oberta/tancada en agudes, planes i esdrúixoles), apòstrof i
     contraccions (del, al, pel), ortografia (b/v, s/ss/c/ç, g/j, x/ix, l·l),
     pronoms forts i febles bàsics, verbs (present, passat perifràstic, futur),
     sinònims/antònims i cultura d'Alacant i la Comunitat Valenciana.
   ========================================================================= */
window.ASIGNATURAS_MODULOS.valencia = {
  id: 'valencia',
  name: 'Valencià',
  icon: '🍊',
  desc: 'Accents, apòstrof, verbs i pronoms',
  bg: 'bg-valencia',

  studyTitle: '🍊 Repàs de Valencià · 4t de Primària',
  studyBlocks: {
    accentuacio: {
      label: '🎯 Accentuació (´ / `)',
      title: '🎯 Normes bàsiques d’accentuació en valencià',
      practiceMode: 'accentuacio',
      items: [
        { es: 'Paraules agudes (última síl·laba)', va: 'Porten accent si acaben en vocal, vocal+s, -en, -in (camí, cafè, berlín)' },
        { es: 'Paraules planes (penúltima síl·laba)', va: 'Porten accent si NO acaben en vocal, vocal+s, -en, -in (arbre→sense; llapis→sense; fàcil→amb)' },
        { es: 'Paraules esdrúixoles', va: 'Porten accent SEMPRE (música, història, brúixola)' },
        { es: 'Accent obert (`) i tancat (´)', va: 'La "a" sempre porta obert (à); la "i" i la "u" sempre tancat (í, ú)' },
        { es: 'La "e" i la "o" tòniques', va: 'Poden dur accent obert (è, ò: cafè, arròs) o tancat (é, ó: més, cançó)' },
        { es: 'Dièresi (ü)', va: 'Fa sonar la u en güe, güi (pingüí, aigües)' }
      ]
    },
    articles: {
      label: '🏷️ Apòstrof i Contraccions',
      title: '🏷️ L’apòstrof (l’) i les contraccions (al, del, pel)',
      practiceMode: 'articles',
      items: [
        { es: 'Masc./Fem. singular + vocal o h', va: "S'apostrofa: l'arbre, l'escola, l'home, l'hora" },
        { es: 'EXCEPCIÓ femení (i / u àtones)', va: 'NO s’apostrofa: la universitat, la història, la illa, la humitat' },
        { es: 'Preposició DE + article', va: "de + el = del  ·  de + els = dels  ·  de + l' = de l'" },
        { es: 'Preposició A + article', va: "a + el = al  ·  a + els = als  ·  a + l' = a l'" },
        { es: 'Preposició PER + article', va: "per + el = pel  ·  per + els = pels  ·  per + l' = per l'" },
        { es: 'Plural (els / les)', va: 'Mai s’apostrofen: els arbres, les escoles, les hores' }
      ]
    },
    verbs: {
      label: '⚡ Verbs i Pronoms',
      title: '⚡ Conjugació verbal i pronoms personals forts i febles',
      practiceMode: 'verbs',
      items: [
        { es: 'Pronoms personals forts', va: 'Jo, tu, ell/ella, nosaltres, vosaltres, ells/elles' },
        { es: 'Pronoms febles (em / et / es)', va: 'Em dic Cruz · Et veig · Es renta les mans' },
        { es: 'Pronoms febles (ens / us / li / els)', va: 'Ens agrada · Us espere · Li done un llibre' },
        { es: 'Present regular (cantar)', va: 'Cante, cantes, canta, cantem, canteu, canten' },
        { es: 'Passat perifràstic (anar + inf.)', va: 'Vaig cantar, vas cantar, va cantar, vam/vàrem cantar...' },
        { es: 'Futur simple (cantar)', va: 'Cantaré, cantaràs, cantarà, cantarem, cantareu, cantaran' },
        { es: 'Verb SER (present)', va: 'Sóc, eres, és, som, sou, són' },
        { es: 'Verb TENIR (present)', va: 'Tinc, tens, té, tenim, teniu, tenen' }
      ]
    },
    ortografia: {
      label: '✍️ Ortografia 4t',
      title: '✍️ Consonants conflictives: s/ss/c/ç, g/j, x/ix, b/v, l·l',
      practiceMode: 'vocab',
      items: [
        { es: 'So essa sorda entre vocals', va: 'ss (tassa, passos) o c/ç (cigró, plaça, cançó)' },
        { es: 'So essa sonora entre vocals', va: 's (casa, rosa, cosa) o z a principi (zebra, zero)' },
        { es: 'So g/j davant e, i vs a, o, u', va: 'g + e/i (gel, girafa) · j + a/o/u (joc, jugar, pluja)' },
        { es: 'Dígraf ix després de vocal', va: 'Caixa, peix, coixí, maduixa (però xocolata, xiquet a principi)' },
        { es: 'Ela geminada (l·l)', va: 'Col·legi, pel·lícula, intel·ligent, goril·la' },
        { es: 'B / V (imperfect en -ava)', va: 'Cantava, jugava, estudiava (sempre amb v)' }
      ]
    },
    cultura: {
      label: '🏰 Alacant i Territori',
      title: '🏰 Cultura, geografia i vocabulari de la Comunitat Valenciana',
      practiceMode: 'vocab',
      items: [
        { es: 'Les 3 províncies valencianes', va: 'Alacant, València i Castelló' },
        { es: 'El riu que passa per Elx', va: 'El riu Vinalopó (i el Segura al sud)' },
        { es: 'Castell d’Alacant', va: 'El Castell de Santa Bàrbara (al mont Benacantil)' },
        { es: 'Esport tradicional valencià', va: 'La pilota valenciana (raspall, escala i corda)' },
        { es: 'Instrument tradicional', va: 'La dolçaina i el tabalet' },
        { es: 'Sinònims: bonic / ràpid / content', va: 'formós / veloç / alegre' }
      ]
    }
  },

  generateQuestion: function (state) {
    const { randInt, pick, shuffle } = window.APP_UTILS;
    let mode = (state && state.playMode === 'subject' && state.currentSubject === 'valencia')
      ? (state.valenciaMode || 'mixto')
      : 'mixto';

    if (mode === 'mixto') {
      mode = pick(['accentuacio', 'articles', 'verbs', 'vocab']);
    }

    if (mode === 'accentuacio') {
      const items = [
        { q: 'Quina d’aquestes paraules ESDRÚIXOLES està ben accentuada?', ok: 'música', bad: ['musica', 'musíca', 'mùsica'], e: 'Totes les paraules esdrúixoles porten accent, i la "u" sempre duu accent tancat (ú).' },
        { q: 'Per què porta accent la paraula "fàcil"?', ok: 'Perquè és plana i acaba en -l (no acaba en vocal, -s, -en, -in)', bad: ['Perquè és aguda acabada en vocal', 'Perquè és esdrúixola', 'Perquè té dièresi'], e: 'Fà-cil és plana i acaba en -l, per això porta accent obert.' },
        { q: 'Quina paraula porta dièresi per a fer sonar la "u"?', ok: 'pingüí', bad: ['pinguí', 'píngui', 'pingüi'], e: 'En "pingüí" la dièresi indica que la u es pronuncia.' },
        { q: 'Quina paraula aguda porta accent obert en la "e"?', ok: 'cafè', bad: ['café', 'cafe', 'càfe'], e: 'Cafè és aguda acabada en vocal i la e és oberta: cafè.' },
        { q: 'Com s’escriu correctament el plural de "llapis" en valencià?', ok: 'llapis (invariable) / ll llapis', bad: ['llàpis', 'llapís', 'llapissos sense accent'], e: 'Llapis és plana acabada en -s, per tant no porta accent.' },
        { q: 'Quina paraula porta accent tancat en la "o"?', ok: 'cançó', bad: ['cançò', 'cànço', 'canço'], e: 'Cançó és aguda acabada en vocal i porta accent tancat.' }
      ];
      const it = pick(items);
      const opts = shuffle([it.ok, it.bad[0], it.bad[1], it.bad[2]]);
      return {
        subject: 'valencia', type: 'choice', topic: 'Accentuació · 4t Primària',
        q: it.q, options: opts, answer: opts.indexOf(it.ok), explanation: it.e
      };
    }

    if (mode === 'articles') {
      const items = [
        { q: 'Tria l’opció correcta (recorda l’excepció amb i/u àtones): "___ universitat"', ok: 'la universitat', bad: ["l'universitat", 'el universitat', 'les universitat'], e: 'Els noms femenins que comencen per i/u àtones NO s’apostrofen: la universitat, la història.' },
        { q: 'Tria l’opció correcta: "___ història d’Alacant"', ok: 'la història', bad: ["l'història", 'el història', 'els història'], e: '"Història" és femení i comença per h + i àtona: la història.' },
        { q: 'Completa amb la contracció correcta: "Anem ___ parc (a + el)"', ok: 'al', bad: ['a el', "a l'", 'del'], e: 'La preposició "a" + l’article "el" es contreuen en "al".' },
        { q: 'Completa amb la contracció correcta: "Venim ___ col·legi (de + el)"', ok: 'del', bad: ['de el', "de l'", 'pel'], e: 'La preposició "de" + l’article "el" es contreuen en "del".' },
        { q: 'Completa correctament (no es contreu davant vocal): "Sortim ___ escola (de + l’)"', ok: "de l'", bad: ['del', 'de la', 'dels'], e: "Com que "escola" s'apostrofa (l'escola), no hi ha contracció: de l'escola." },
        { q: 'Completa amb la contracció correcta: "Passegem ___ carrers (per + els)"', ok: 'pels', bad: ['per els', 'pel', 'dels'], e: 'Per + els = pels.' }
      ];
      const it = pick(items);
      const opts = shuffle([it.ok, it.bad[0], it.bad[1], it.bad[2]]);
      return {
        subject: 'valencia', type: 'choice', topic: 'Apòstrof i Contraccions',
        q: it.q, options: opts, answer: opts.indexOf(it.ok), explanation: it.e
      };
    }

    if (mode === 'verbs') {
      const items = [
        { q: 'Quina forma correspon al PASSAT PERIFRÀSTIC de "nosaltres / jugar"?', ok: 'vam jugar / vàrem jugar', bad: ['jugarem', 'juguem', 'jugàvem'], e: 'El passat perifràstic es forma amb el present d’anar (vaig, vas, va, vam, vau, van) + infinitiu.' },
        { q: 'En quin temps verbal està "Demà estudiarem Ciències del Medi"?', ok: 'Futur', bad: ['Present', 'Passat perifràstic', 'Imperatiu'], e: '"Estudiarem" expressa una acció que passarà demà: futur.' },
        { q: 'Completa amb el pronom feble adequat: "A Joan ___ agrada molt jugar a pilota."', ok: 'li', bad: ['el', 'em', 'ens'], e: 'Per a 3a persona singular (a ell / a ella) fem servir el pronom feble "li".' },
        { q: 'Completa amb el pronom feble adequat: "Cada matí jo ___ rente les dents."', ok: 'em', bad: ['et', 'es', 'us'], e: 'Per a 1a persona singular (jo) fem servir "em".' },
        { q: 'Com s’escriu la 1a persona del present del verb TENIR?', ok: 'Jo tinc', bad: ['Jo teng', 'Jo teno', 'Jo tinch'], e: 'El present de tenir és: tinc, tens, té, tenim, teniu, tenen.' },
        { q: 'Com s’escriu el verb en passat: "Abans jo ___ molt al parc"?', ok: 'jugava', bad: ['jugaba', 'jugaba', 'jugaua'], e: 'Les terminacions de l’imperfet (-ava, -aves, -ava...) sempre s’escriuen amb v.' }
      ];
      const it = pick(items);
      const opts = shuffle([it.ok, it.bad[0], it.bad[1], it.bad[2]]);
      return {
        subject: 'valencia', type: 'choice', topic: 'Verbs i Pronoms · 4t',
        q: it.q, options: opts, answer: opts.indexOf(it.ok), explanation: it.e
      };
    }

    const items = [
      { q: 'Quina paraula s’escriu amb ela geminada (l·l)?', ok: 'pel·lícula', bad: ['película', 'pel-lícula', 'pellícula'], e: 'Pel·lícula, col·legi i goril·la porten ela geminada (l·l).' },
      { q: 'Com s’escriu correctament "caja" en valencià?', ok: 'caixa', bad: ['caxa', 'caisha', 'cajja'], e: 'Després de vocal (a, e, o, u) s’escriu el dígraf ix: caixa, peix, coixí.' },
      { q: 'Com s’escriu correctament "plaza" en valencià?', ok: 'plaça', bad: ['plasa', 'plassa', 'plaza'], e: 'Davant de a, o, u el so /s/ sorda s’escriu amb ce trencada (ç): plaça, cançó.' },
      { q: 'Quin és el sinònim de "xicotet"?', ok: 'menut / petit', bad: ['gran', 'enorme', 'llarg'], e: 'Xicotet, menut i petit tenen un significat semblant.' },
      { q: 'Com es diu el castell que corona el mont Benacantil a la ciutat d’Alacant?', ok: 'Castell de Santa Bàrbara', bad: ['Castell de Bellver', 'Castell de Peníscola', 'Castell de Xàtiva'], e: 'El Castell de Santa Bàrbara es troba dalt del mont Benacantil, a Alacant.' },
      { q: 'Com s’anomena l’esport autòcton tradicional de la Comunitat Valenciana?', ok: 'Pilota valenciana', bad: ['Hoquei sobre herba', 'Rugbi', 'Bàdminton'], e: 'La pilota valenciana (amb modalitats com el raspall o escala i corda) és el nostre esport tradicional.' }
    ];
    const it = pick(items);
    const opts = shuffle([it.ok, it.bad[0], it.bad[1], it.bad[2]]);
    return {
      subject: 'valencia', type: 'choice', topic: 'Ortografia, Vocabulari i Cultura',
      q: it.q, options: opts, answer: opts.indexOf(it.ok), explanation: it.e
    };
  }
};
