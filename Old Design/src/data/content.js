// ── Opleidingen (used across Info, Verhalen, Activiteiten views) ─────────────
export const OPLEIDINGEN = [
  {
    id: 'sd', name: 'Software development',
    description: 'Leer programmeren, apps bouwen en digitale oplossingen ontwikkelen voor het bedrijfsleven. Je werkt met moderne technologieën en frameworks.',
    carriere: ['Web developer', 'App developer', 'Software engineer'],
    duur: '4 jaar', stages: '2 × 6 maanden', code: '8108210',
    activiteiten: [
      { tijd: '18:00', type: 'Voorlichting' },
      { tijd: '18:15', type: 'Voorlichting' },
      { tijd: '18:30', type: 'Voorlichting' },
      { tijd: '18:45', type: 'Voorlichting' },
      { tijd: '19:00', type: 'Voorlichting' },
      { tijd: '19:15', type: 'Demo' },
      { tijd: '19:30', type: 'Demo' },
    ],
  },
  {
    id: 'av', name: 'Audio visueel',
    description: 'Maak films, video\'s en audioproducties. Je leert werken met camera\'s, geluid en montageprogramma\'s.',
    carriere: ['Cameraman', 'Video editor', 'Geluidstechnicus'],
    duur: '4 jaar', stages: '2 × 6 maanden', code: '8204110',
    activiteiten: [
      { tijd: '18:00', type: 'Voorlichting' },
      { tijd: '18:30', type: 'Demo' },
      { tijd: '19:00', type: 'Voorlichting' },
      { tijd: '19:30', type: 'Demo' },
    ],
  },
  {
    id: 'pet', name: 'Podium evt techniek',
    description: 'Werk achter de schermen bij evenementen, concerten en shows. Je beheert licht, geluid en techniek.',
    carriere: ['Licht technicus', 'Geluidstechnicus', 'Event technician'],
    duur: '4 jaar', stages: '1 × 6 maanden', code: '8130010',
    activiteiten: [
      { tijd: '18:15', type: 'Voorlichting' },
      { tijd: '18:45', type: 'Demo' },
      { tijd: '19:15', type: 'Voorlichting' },
    ],
  },
  {
    id: 'ss', name: 'Sign specialist',
    description: 'Ontwerp en maak bewegwijzering, displays en visuele communicatie voor publieke ruimtes.',
    carriere: ['Sign designer', 'Visual communicator', 'Grafisch ontwerper'],
    duur: '3 jaar', stages: '1 × 6 maanden', code: '8220010',
    activiteiten: [
      { tijd: '18:00', type: 'Workshop' },
      { tijd: '18:45', type: 'Workshop' },
      { tijd: '19:30', type: 'Workshop' },
    ],
  },
  {
    id: 'ga', name: 'Game arstist',
    description: 'Ontwerp characters, omgevingen en assets voor games. Je combineert kunst met technologie.',
    carriere: ['Game artist', '3D modeler', 'Concept artist'],
    duur: '4 jaar', stages: '2 × 6 maanden', code: '8340010',
    activiteiten: [
      { tijd: '18:00', type: 'Demo' },
      { tijd: '18:30', type: 'Demo' },
      { tijd: '19:00', type: 'Voorlichting' },
    ],
  },
  {
    id: 'mv', name: 'Media vormgever',
    description: 'Creëer visuele content voor print en digitaal. Van logo\'s tot campagnes en alles daartussenin.',
    carriere: ['Grafisch ontwerper', 'Art director', 'Brand designer'],
    duur: '4 jaar', stages: '2 × 6 maanden', code: '8209010',
    activiteiten: [
      { tijd: '18:15', type: 'Portfolio show' },
      { tijd: '18:45', type: 'Voorlichting' },
      { tijd: '19:15', type: 'Portfolio show' },
    ],
  },
  {
    id: 'ac', name: 'Acteur',
    description: 'Train je acteervaardigheden voor theater, film en televisie. Leer je stem en lichaam als instrument gebruiken.',
    carriere: ['Theateracteur', 'Filmacteur', 'Voice-over artiest'],
    duur: '4 jaar', stages: '2 × 6 maanden', code: '8410010',
    activiteiten: [
      { tijd: '18:00', type: 'Voorlichting' },
      { tijd: '19:00', type: 'Show' },
      { tijd: '19:30', type: 'Voorlichting' },
    ],
  },
  {
    id: 'pet2', name: 'Podium evt techniek',
    description: 'Specialiseer je in podiumtechnologie voor grote evenementen en producties.',
    carriere: ['Technisch producent', 'Stagemanager', 'Evenement technicus'],
    duur: '4 jaar', stages: '1 × 6 maanden', code: '8130011',
    activiteiten: [
      { tijd: '18:30', type: 'Voorlichting' },
      { tijd: '19:00', type: 'Demo' },
    ],
  },
  {
    id: 'mr', name: 'Media redactie',
    description: 'Schrijf, redigeer en produceer content voor kranten, websites, radio en TV.',
    carriere: ['Journalist', 'Redacteur', 'Content creator'],
    duur: '4 jaar', stages: '2 × 6 maanden', code: '8105210',
    activiteiten: [
      { tijd: '18:00', type: 'Voorlichting' },
      { tijd: '18:30', type: 'Redactie live' },
      { tijd: '19:00', type: 'Voorlichting' },
    ],
  },
];

// ── Student verhalen ──────────────────────────────────────────────────────────
export const VERHALEN = [
  { id: 1, naam: 'Lisa de Vries',     opleiding: 'sd',  tekst: 'Het leukste aan mijn opleiding vind ik de lessen in … In het begin was het lastig maar de goede begeleiding heeft het verschil gemaakt!' },
  { id: 2, naam: 'Daan Bakker',       opleiding: 'av',  tekst: 'Het leukste aan mijn opleiding vind ik de lessen in … In het begin was het lastig maar de goede begeleiding heeft het verschil gemaakt!' },
  { id: 3, naam: 'Sara Jansen',       opleiding: 'ga',  tekst: 'Het leukste aan mijn opleiding vind ik de lessen in … In het begin was het lastig maar de goede begeleiding heeft het verschil gemaakt!' },
  { id: 4, naam: 'Mike Pietersen',    opleiding: 'mv',  tekst: 'Het leukste aan mijn opleiding vind ik de lessen in … In het begin was het lastig maar de goede begeleiding heeft het verschil gemaakt!' },
  { id: 5, naam: 'Emma Visser',       opleiding: 'mr',  tekst: 'Het leukste aan mijn opleiding vind ik de lessen in … In het begin was het lastig maar de goede begeleiding heeft het verschil gemaakt!' },
  { id: 6, naam: 'Tom van der Berg',  opleiding: 'ac',  tekst: 'Het leukste aan mijn opleiding vind ik de lessen in … In het begin was het lastig maar de goede begeleiding heeft het verschil gemaakt!' },
];
