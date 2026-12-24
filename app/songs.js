// Las canciones: solo letras libres de derechos (canciones tradicionales y un versículo de la Biblia).
//   sections: líneas con th (francés), rom (guía), en (significado) y gloss: pares [español, francés]
//   words: las palabras clave, que se enseñan primero y también entran en Palabras
const yt = q => 'https://www.youtube.com/results?search_query=' + encodeURIComponent(q);
window.SONGS = [
  {
    id: 'frere-jacques', title: 'frère Jacques', titleEn: 'Frère Jacques', artist: 'Tradicional · una ronda infantil',
    source: 'https://www.youtube.com/results?search_query=Fr%C3%A8re%20Jacques%20chanson', sourceLabel: 'Oírla en YouTube', video: '',
    about: 'Ya conoces la melodía: es Martinillo, o Campanero, en su original francés. Un fraile se quedó dormido y no toca las campanas. La más fácil para empezar.',
    sections: [
      { name: 'Canción', lines: [
        { th: 'frère Jacques, frère Jacques', rom: 'frèr zhak, frèr zhak', en: 'Fray Santiago, fray Santiago',
          gloss: [['Fray', 'frère'], ['Santiago', 'Jacques']] },
        { th: 'dormez-vous? dormez-vous?', rom: 'dor-mé-VU? dor-mé-VU?', en: '¿duerme usted?, ¿duerme usted?',
          gloss: [['duerme usted', 'dormez-vous']] },
        { th: 'sonnez les matines, sonnez les matines', rom: 'so-NÉ lé ma-TIN, so-NÉ lé ma-TIN', en: 'toque los maitines, toque los maitines',
          gloss: [['toque', 'sonnez'], ['los', 'les'], ['maitines', 'matines']] },
        { th: 'ding, dang, dong, ding, dang, dong', rom: 'ding, dãg, dõg, ding, dãg, dõg', en: 'ding, dang, dong',
          gloss: [['ding', 'ding'], ['dang', 'dang'], ['dong', 'dong']] },
      ] },
    ],
    words: [
      { id: 'song-frere', en: 'el hermano; el fraile', th: 'frère', rom: 'frèr' },
      { id: 'song-dormez-vous', en: '¿duerme usted?', th: 'dormez-vous?', rom: 'dor-mé-VU?' },
      { id: 'song-sonnez', en: '¡toque! (una campana)', th: 'sonnez', rom: 'so-NÉ' },
      { id: 'song-matines', en: 'los maitines, las campanas de la mañana', th: 'les matines', rom: 'lé ma-TIN' },
    ],
  },
  {
    id: 'clair-de-la-lune', title: 'au clair de la lune', titleEn: 'Au Clair de la Lune', artist: 'Tradicional · siglo dieciocho',
    source: 'https://www.youtube.com/results?search_query=Au%20clair%20de%20la%20lune%20chanson', sourceLabel: 'Oírla en YouTube', video: '',
    about: 'A la luz de la luna, un hombre toca la puerta de su amigo Pierrot: se le apagó la vela y necesita una pluma. Una de las primeras melodías que aprenden los niños franceses.',
    sections: [
      { name: 'Estrofa', lines: [
        { th: 'au clair de la lune', rom: 'o klèr dö la lün', en: 'a la luz de la luna',
          gloss: [['a la', 'au'], ['luz', 'clair'], ['de la', ['de', 'la']], ['luna', 'lune']] },
        { th: 'mon ami Pierrot', rom: 'mõ na-MI piè-RO', en: 'mi amigo Pierrot',
          gloss: [['mi', 'mon'], ['amigo', 'ami'], ['Pierrot', 'Pierrot']] },
        { th: 'prête-moi ta plume', rom: 'prè-tö-MUA ta plüm', en: 'préstame tu pluma',
          gloss: [['préstame', 'prête-moi'], ['tu', 'ta'], ['pluma', 'plume']] },
        { th: 'pour écrire un mot', rom: 'pu ré-KRIR ẽ mo', en: 'para escribir una palabra',
          gloss: [['para', 'pour'], ['escribir', 'écrire'], ['una', 'un'], ['palabra', 'mot']] },
        { th: 'ma chandelle est morte', rom: 'ma shã-DÈL è mort', en: 'mi vela se apagó',
          gloss: [['mi', 'ma'], ['vela', 'chandelle'], ['se apagó', ['est', 'morte']]] },
        { th: 'je n\'ai plus de feu', rom: 'zhö nè plü dö fö', en: 'ya no tengo fuego',
          gloss: [['ya no', 'plus'], ['tengo', 'n\'ai'], ['fuego', 'feu']] },
        { th: 'ouvre-moi ta porte', rom: 'u-vrö-MUA ta port', en: 'ábreme tu puerta',
          gloss: [['ábreme', 'ouvre-moi'], ['tu', 'ta'], ['puerta', 'porte']] },
        { th: 'pour l\'amour de Dieu', rom: 'pur la-MUR dö diö', en: 'por el amor de Dios',
          gloss: [['por', 'pour'], ['el amor', 'l\'amour'], ['de', 'de'], ['Dios', 'Dieu']] },
      ] },
    ],
    words: [
      { id: 'song-lune', en: 'la luna', th: 'la lune', rom: 'la lün' },
      { id: 'song-plume', en: 'una pluma', th: 'une plume', rom: 'ün plüm' },
      { id: 'song-ecrire', en: 'escribir', th: 'écrire', rom: 'é-KRIR' },
      { id: 'song-mot', en: 'una palabra', th: 'un mot', rom: 'ẽ mo' },
      { id: 'song-porte', en: 'la puerta', th: 'la porte', rom: 'la port' },
    ],
  },
  {
    id: 'pont-avignon', title: 'sur le pont d\'Avignon', titleEn: 'Sur le Pont d\'Avignon', artist: 'Tradicional · para bailar',
    source: 'https://www.youtube.com/results?search_query=Sur%20le%20pont%20d\'Avignon%20chanson', sourceLabel: 'Oírla en YouTube', video: '',
    about: 'En el puente de Aviñón, todos bailan en ronda. El puente medieval sigue ahí, la mitad: termina en medio del río Ródano.',
    sections: [
      { name: 'Coro', lines: [
        { th: 'sur le pont d\'Avignon', rom: 'sür lö põ da-vi-ÑÕ', en: 'en el puente de Aviñón',
          gloss: [['en', 'sur'], ['el', 'le'], ['puente', 'pont'], ['de Aviñón', 'd\'Avignon']] },
        { th: 'on y danse, on y danse', rom: 'õ ni dãs, õ ni dãs', en: 'ahí bailamos, ahí bailamos',
          gloss: [['ahí', 'y'], ['bailamos', ['on', 'danse']]] },
        { th: 'sur le pont d\'Avignon', rom: 'sür lö põ da-vi-ÑÕ', en: 'en el puente de Aviñón',
          gloss: [['en', 'sur'], ['el', 'le'], ['puente', 'pont'], ['de Aviñón', 'd\'Avignon']] },
        { th: 'on y danse tous en rond', rom: 'õ ni dãs tu sã rõ', en: 'ahí bailamos todos en ronda',
          gloss: [['ahí', 'y'], ['bailamos', ['on', 'danse']], ['todos', 'tous'], ['en', 'en'], ['ronda', 'rond']] },
      ] },
    ],
    words: [
      { id: 'song-pont', en: 'el puente', th: 'le pont', rom: 'lö põ' },
      { id: 'song-danser', en: 'bailar', th: 'danser', rom: 'dã-SÉ' },
      { id: 'song-en-rond', en: 'en ronda, en círculo', th: 'en rond', rom: 'ã rõ' },
    ],
  },
  {
    id: 'divin-enfant', title: 'il est né le divin enfant', titleEn: 'Il Est Né le Divin Enfant', artist: 'Villancico tradicional · siglo diecinueve',
    source: 'https://www.youtube.com/results?search_query=Il%20est%20n%C3%A9%20le%20divin%20enfant', sourceLabel: 'Oírla en YouTube', video: '',
    about: 'Ha nacido el niño divino: el villancico más querido de Francia, que se canta en todas las iglesias y alrededor de la mesa en Navidad.',
    sections: [
      { name: 'Coro', lines: [
        { th: 'il est né le divin enfant', rom: 'i lè né lö di-VI nã-FÃ', en: 'ha nacido el niño divino',
          gloss: [['ha nacido', ['est', 'né']], ['el', 'le'], ['niño', 'enfant'], ['divino', 'divin']] },
        { th: 'jouez hautbois, résonnez musettes', rom: 'zhu-É o-BUA, ré-zo-NÉ mü-ZÈT', en: 'toquen, oboes; suenen, gaitas',
          gloss: [['toquen', 'jouez'], ['oboes', 'hautbois'], ['suenen', 'résonnez'], ['gaitas', 'musettes']] },
        { th: 'il est né le divin enfant', rom: 'i lè né lö di-VI nã-FÃ', en: 'ha nacido el niño divino',
          gloss: [['ha nacido', ['est', 'né']], ['el', 'le'], ['niño', 'enfant'], ['divino', 'divin']] },
        { th: 'chantons tous son avènement', rom: 'shã-TÕ tu sõ na-vèn-MÃ', en: 'cantemos todos su llegada',
          gloss: [['cantemos', 'chantons'], ['todos', 'tous'], ['su', 'son'], ['llegada', 'avènement']] },
      ] },
    ],
    words: [
      { id: 'song-il-est-ne', en: 'ha nacido', th: 'il est né', rom: 'i lè né' },
      { id: 'song-enfant', en: 'un niño, una niña', th: 'un enfant', rom: 'ẽ nã-FÃ' },
      { id: 'song-chanter', en: 'cantar', th: 'chanter', rom: 'shã-TÉ' },
    ],
  },
  {
    id: 'mon-berger', title: 'l\'Éternel est mon berger', titleEn: 'L\'Éternel Est Mon Berger', artist: 'Salmo 23:1 · muchas melodías',
    source: 'https://www.youtube.com/results?search_query=L\'%C3%89ternel%20est%20mon%20berger%20chant', sourceLabel: 'Oírla en YouTube', video: '',
    about: 'Salmo 23:1: el Señor es mi pastor, nada me faltará, en las palabras de la Biblia Louis Segond.',
    sections: [
      { name: 'Canción', lines: [
        { th: 'l\'Éternel est mon berger', rom: 'lé-tèr-NÈL è mõ bèr-ZHÉ', en: 'el Señor es mi pastor',
          gloss: [['el Señor', 'l\'Éternel'], ['es', 'est'], ['mi', 'mon'], ['pastor', 'berger']] },
        { th: 'je ne manquerai de rien', rom: 'zhö nö mã-kö-RÉ dö riẽ', en: 'nada me faltará',
          gloss: [['nada', 'rien'], ['faltará', 'manquerai']] },
      ] },
    ],
    words: [
      { id: 'song-eternel', en: 'el Eterno, el Señor', th: 'l\'Éternel', rom: 'lé-tèr-NÈL' },
      { id: 'song-berger', en: 'el pastor', th: 'le berger', rom: 'lö bèr-ZHÉ' },
      { id: 'song-manquer', en: 'faltar', th: 'manquer', rom: 'mã-KÉ' },
    ],
  },
];

// Las palabras de cada canción son también una unidad de Palabras, con su repaso.
for (const song of window.SONGS) {
  song.more = song.more || [];
  window.COURSE.units.push({ key: `song-${song.id}`, title: `Canción · ${song.titleEn}`, items: [...song.words, ...song.more], song: song.id });
}
