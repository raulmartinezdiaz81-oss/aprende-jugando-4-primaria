/* =========================================================================
   ASIGNATURA: CONOCIMIENTO DEL MEDIO · 4º PRIMARIA (asignaturas/cmedio.js)
   - Función de nutrición (digestivo, respiratorio, circulatorio, excretor),
     animales vertebrados e invertebrados, plantas y ecosistemas, materia y
     energía (renovables/no renovables, máquinas simples), relieve y ríos de
     España y Comunitat Valenciana / Alicante, instituciones, Prehistoria y Edad Antigua.
   ========================================================================= */
window.ASIGNATURAS_MODULOS.cmedio = {
  id: 'cmedio',
  name: 'C. Medio',
  icon: '🌍',
  desc: 'Nutrición, energía, Alicante e Historia',
  bg: 'bg-cmedio',

  studyTitle: '🌍 Repaso de Conocimiento del Medio · 4º Primaria',
  studyBlocks: {
    nutricion: {
      label: '🫀 Aparatos Nutrición',
      title: '🫀 Los 4 aparatos de la función de nutrición',
      items: [
        { es: 'Aparato digestivo', va: 'Transforma alimentos en nutrientes (boca, esófago, estómago, intestinos)' },
        { es: 'Aparato respiratorio', va: 'Toma oxígeno (O₂) y expulsa dióxido de carbono (CO₂) en los alvéolos' },
        { es: 'Aparato circulatorio', va: 'Corazón y vasos (arterias, venas, capilares) reparten sangre' },
        { es: 'Aparato excretor', va: 'Riñones filtran la sangre y producen orina; glándulas sudoríparas el sudor' },
        { es: 'Nutrientes principales', va: 'Hidratos de carbono, grasas, proteínas, vitaminas y minerales' }
      ]
    },
    seresvivos: {
      label: '🦎 Seres Vivos y Ecosistemas',
      title: '🦎 Vertebrados, invertebrados, plantas y ecosistemas',
      items: [
        { es: '5 grupos de vertebrados', va: 'Mamíferos, aves, reptiles, anfibios y peces' },
        { es: 'Grupos de invertebrados', va: 'Artrópodos (insectos, arácnidos), moluscos, gusanos, equinodermos, medusas, esponjas' },
        { es: 'Savia bruta vs Savia elaborada', va: 'Bruta: agua+sales (sube por tallo) · Elaborada: alimento tras fotosíntesis' },
        { es: 'Ecosistema', va: 'Seres vivos (biocenosis) + medio físico (biotopo) + sus relaciones' },
        { es: 'Cadena alimentaria', va: 'Productores (plantas) → Consumidores (herbívoros/carnívoros) → Descomponedores' }
      ]
    },
    materia: {
      label: '⚡ Materia y Energía',
      title: '⚡ Cambios de estado, mezclas, energías y máquinas simples',
      items: [
        { es: 'Fusión / Solidificación', va: 'Sólido → Líquido (fusión)  ·  Líquido → Sólido (solidificación)' },
        { es: 'Vaporización / Condensación', va: 'Líquido → Gas (vaporización)  ·  Gas → Líquido (condensación)' },
        { es: 'Mezclas homogéneas vs heterogéneas', va: 'Homogénea: no se distinguen componentes (agua+sal) · Heterogénea: sí (ensalada)' },
        { es: 'Energías renovables', va: 'Solar, eólica (viento), hidráulica (agua), biomasa (no se agotan)' },
        { es: 'Energías no renovables', va: 'Carbón, petróleo, gas natural y uranio (se agotan)' },
        { es: 'Máquinas simples', va: 'Palanca, polea, plano inclinado, rueda y torno' }
      ]
    },
    geografia: {
      label: '🗺️ Alicante, CV y España',
      title: '🗺️ Relieve, ríos, clima e instituciones',
      items: [
        { es: 'Capital de la Comunitat Valenciana', va: 'València (provincias: Alacant, València y Castelló)' },
        { es: 'Ríos principales de la CV', va: 'Segura, Vinalopó, Xúquer (Júcar), Túria y Millars' },
        { es: 'Clima de la costa de Alicante', va: 'Clima mediterráneo (inviernos suaves, veranos calurosos, pocas lluvias)' },
        { es: 'Instituciones de la CV', va: 'La Generalitat Valenciana (Consell, President y Les Corts)' },
        { es: 'Gobierno del municipio', va: 'El Ayuntamiento (alcalde/alcaldesa y concejales)' },
        { es: '3 sectores económicos', va: 'Primario (agricultura/pesca), Secundario (industria), Terciario (servicios/turismo)' }
      ]
    },
    historia: {
      label: '🏛️ Prehistoria y Edad Antigua',
      title: '🏛️ Etapas de la Prehistoria y Edad Antigua en nuestras tierras',
      items: [
        { es: 'Paleolítico', va: 'Nómadas, cazadores-recolectores, descubren el fuego, arte rupestre' },
        { es: 'Neolítico', va: 'Sedentarios (aldeas), inventan agricultura, ganadería y cerámica' },
        { es: 'Edad de los Metales', va: 'Uso de cobre, bronce y hierro; inventan rueda, vela y arado' },
        { es: 'Pueblos prerromanos en Alicante', va: 'Los íberos (Dama de Elche / Dama d’Elx)' },
        { es: 'La Romanización (Hispania)', va: 'Latín, calzadas, acueductos, teatros y ciudades como Lucentum (Alicante)' }
      ]
    }
  },

  questions: [
    // Nutrición
    { t: 'Función de nutrición', q: '¿En qué órgano del aparato respiratorio pasa el oxígeno del aire a la sangre?', o: ['En los alvéolos pulmonares', 'En la tráquea', 'En las fosas nasales', 'En el estómago'], a: 0, e: 'En los alvéolos de los pulmones se realiza el intercambio de gases entre el aire y la sangre.' },
    { t: 'Aparato digestivo', q: '¿Dónde se absorben los nutrientes de los alimentos para pasar a la sangre?', o: ['En el intestino delgado', 'En el esófago', 'En el intestino grueso', 'En la faringe'], a: 0, e: 'En el intestino delgado los nutrientes pasan a la sangre; en el grueso se absorbe agua y se forman las heces.' },
    { t: 'Aparato circulatorio', q: '¿Qué vasos sanguíneos llevan la sangre que sale del corazón hacia todo el cuerpo?', o: ['Las arterias', 'Las venas', 'Los bronquios', 'Los uréteres'], a: 0, e: 'Las arterias salen del corazón y las venas devuelven la sangre al corazón.' },
    { t: 'Aparato excretor', q: '¿Qué órganos limpian la sangre de sustancias de desecho y fabrican la orina?', o: ['Los riñones', 'Los pulmones', 'El hígado', 'El páncreas'], a: 0, e: 'Los riñones filtran la sangre y producen la orina, que baja por los uréteres hasta la vejiga.' },
    // Seres vivos y ecosistemas
    { t: 'Invertebrados', q: '¿A qué grupo de invertebrados pertenecen el pulpo, el caracol y el mejillón?', o: ['Moluscos', 'Artrópodos', 'Equinodermos', 'Anélidos'], a: 0, e: 'Los moluscos tienen el cuerpo blando y muchos lo protegen con una concha (como el caracol o el mejillón).' },
    { t: 'Plantas', q: '¿Cómo se llama la mezcla de agua y sales minerales que absorbe la raíz de la planta?', o: ['Savia bruta', 'Savia elaborada', 'Clorofila', 'Polen'], a: 0, e: 'La raíz absorbe savia bruta, que sube hasta las hojas donde se transforma en savia elaborada.' },
    { t: 'Ecosistemas', q: 'En un ecosistema, ¿qué papel desempeñan las plantas que fabrican su propio alimento?', o: ['Productores', 'Consumidores primarios', 'Consumidores secundarios', 'Descomponedores'], a: 0, e: 'Las plantas y algas son los productores porque fabrican materia orgánica mediante la fotosíntesis.' },
    // Materia y energía
    { t: 'Materia · Mezclas', q: '¿Qué tipo de mezcla es el agua del mar (agua con sal disuelta), donde no se distinguen sus componentes a simple vista?', o: ['Mezcla homogénea (disolución)', 'Mezcla heterogénea', 'Sustancia pura', 'Estado gaseoso'], a: 0, e: 'En las mezclas homogéneas no se distinguen los componentes a simple vista.' },
    { t: 'Energía', q: '¿Cuál de estas fuentes de energía es RENOVABLE y no se agota al usarla?', o: ['Energía eólica (del viento)', 'Petróleo', 'Carbón', 'Gas natural'], a: 0, e: 'El viento, el Sol y el agua son fuentes de energía renovables.' },
    { t: 'Máquinas simples', q: '¿Qué máquina simple consiste en una barra rígida que gira sobre un punto de apoyo para levantar peso con menos esfuerzo?', o: ['La palanca', 'La polea', 'El plano inclinado', 'El engranaje'], a: 0, e: 'La palanca multiplica la fuerza gracias a un punto de apoyo (como un balancín o una carretilla).' },
    // Geografía Alicante, CV y España
    { t: 'Geografía · Alicante', q: '¿Qué río pasa por la ciudad de Elche y desemboca cerca de Santa Pola?', o: ['El río Vinalopó', 'El río Ebro', 'El río Duero', 'El río Guadalquivir'], a: 0, e: 'El Vinalopó atraviesa de norte a sur la provincia de Alicante pasando por Villena, Elda, Novelda y Elche.' },
    { t: 'Geografía · Comunitat Valenciana', q: '¿Cuáles son las tres provincias que forman la Comunitat Valenciana?', o: ['Alicante (Alacant), Valencia (València) y Castellón (Castelló)', 'Alicante, Murcia y Albacete', 'Valencia, Tarragona y Teruel', 'Alicante, Baleares y Castellón'], a: 0, e: 'La Comunitat Valenciana está dividida en tres provincias: Castellón, Valencia y Alicante.' },
    { t: 'Sectores económicos', q: '¿A qué sector económico pertenece el turismo y el comercio, muy importantes en Alicante?', o: ['Sector terciario (servicios)', 'Sector primario', 'Sector secundario', 'Sector minero'], a: 0, e: 'El turismo, el transporte, la sanidad y el comercio pertenecen al sector terciario.' },
    { t: 'Instituciones', q: '¿Cómo se llama el conjunto de instituciones de autogobierno de la Comunitat Valenciana?', o: ['La Generalitat Valenciana', 'El Senado', 'La Diputación Provincial', 'La Mancomunidad'], a: 0, e: 'La Generalitat Valenciana está formada por Les Corts, el President y el Consell.' },
    { t: 'El municipio', q: '¿Quiénes gobiernan y gestionan los servicios públicos de un municipio?', o: ['El alcalde o alcaldesa y los concejales en el Ayuntamiento', 'Solo los jueces', 'El presidente del Gobierno únicamente', 'Los vecinos por sorteo'], a: 0, e: 'El Ayuntamiento, dirigido por el alcalde/alcaldesa y los concejales, gestiona el municipio.' },
    // Prehistoria y Edad Antigua
    { t: 'Prehistoria · Neolítico', q: '¿Qué gran cambio ocurrió en el Neolítico respecto al Paleolítico?', o: ['Las personas descubrieron la agricultura y la ganadería y se hicieron sedentarias', 'Descubrieron el fuego por primera vez', 'Construyeron acueductos romanos', 'Inventaron la imprenta'], a: 0, e: 'Al cultivar plantas y criar animales, dejaron de ser nómadas y construyeron aldeas estables.' },
    { t: 'Edad Antigua · Alicante', q: '¿A qué cultura prerromana pertenece la famosa escultura de la Dama de Elche?', o: ['A los íberos', 'A los celtas', 'A los vikingos', 'A los visigodos'], a: 0, e: 'La Dama de Elche es la obra maestra más conocida del arte íbero.' },
    { t: 'Edad Antigua · Romanización', q: '¿Cómo llamaban los romanos a la antigua ciudad situada en la Albufereta de Alicante?', o: ['Lucentum', 'Tarraco', 'Emerita Augusta', 'Saguntum'], a: 0, e: 'Lucentum (ciudad de la luz) es el yacimiento íbero-romano situado en Alicante.' }
  ]
};
