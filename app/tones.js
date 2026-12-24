// El francés no tiene tonos: las herramientas de tonos del motor (del curso de tailandés) quedan apagadas.
// Lo que se usa aquí es SOUNDS, los pares de Escuchar › Sonidos difíciles: palabras que cambian por un solo
// sonido que al oído hispano se le escapa; y KINDS, sus nombres.
//   { key, kind, title, words: [[francés, guía, significado], ...] }
(function () {
  const SOUNDS = [
    { key: 'u-1', kind: 'u', title: 'ü (tu) o u (tout)', words: [['tu', 'tü', 'tú'], ['tout', 'tu', 'todo']] },
    { key: 'u-2', kind: 'u', title: 'ü (tu) o u (tout)', words: [['rue', 'rü', 'calle'], ['roue', 'ru', 'rueda']] },
    { key: 'u-3', kind: 'u', title: 'ü (tu) o u (tout)', words: [['dessus', 'dö-SÜ', 'encima'], ['dessous', 'dö-SU', 'debajo']] },
    { key: 'u-4', kind: 'u', title: 'ü (tu) o u (tout)', words: [['vu', 'vü', 'visto'], ['vous', 'vu', 'usted']] },
    { key: 'e-1', kind: 'e', title: 'ö o é', words: [['le', 'lö', 'el'], ['les', 'lé', 'los, las']] },
    { key: 'e-2', kind: 'e', title: 'ö o é', words: [['ce', 'sö', 'este'], ['ces', 'sé', 'estos']] },
    { key: 'e-3', kind: 'e', title: 'ö o é', words: [['de', 'dö', 'de'], ['des', 'dé', 'unos, de los']] },
    { key: 'e-4', kind: 'e', title: 'ö o é', words: [['je', 'zhö', 'yo'], ['j\'ai', 'zhé', 'tengo']] },
    { key: 'z-1', kind: 'z', title: 's o z que zumba', words: [['poisson', 'pua-SÕ', 'pescado'], ['poison', 'pua-ZÕ', 'veneno']] },
    { key: 'z-2', kind: 'z', title: 's o z que zumba', words: [['dessert', 'dè-SÈR', 'postre'], ['désert', 'dé-ZÈR', 'desierto']] },
    { key: 'z-3', kind: 'z', title: 's o z que zumba', words: [['ils sont', 'il sõ', 'ellos son'], ['ils ont', 'il zõ', 'ellos tienen']] },
    { key: 'bv-1', kind: 'bv', title: 'b o v', words: [['boire', 'buar', 'beber'], ['voir', 'vuar', 'ver']] },
    { key: 'bv-2', kind: 'bv', title: 'b o v', words: [['bain', 'bẽ', 'baño'], ['vin', 'vẽ', 'vino']] },
    { key: 'sh-1', kind: 'sh', title: 'sh o zh', words: [['chou', 'shu', 'col'], ['joue', 'zhu', 'mejilla']] },
    { key: 'nasal-1', kind: 'nasal', title: 'por la nariz', words: [['beau', 'bo', 'bello'], ['bon', 'bõ', 'bueno']] },
    { key: 'nasal-2', kind: 'nasal', title: 'por la nariz', words: [['vin', 'vẽ', 'vino'], ['vent', 'vã', 'viento']] },
    { key: 'nasal-3', kind: 'nasal', title: 'por la nariz', words: [['banc', 'bã', 'banca'], ['bon', 'bõ', 'bueno']] },
    { key: 'nasal-4', kind: 'nasal', title: 'por la nariz', words: [['lent', 'lã', 'lento'], ['long', 'lõ', 'largo']] },
  ];
  const KINDS = { u: 'ü o u', e: 'ö o é', z: 's o z', bv: 'b o v', sh: 'sh o zh', nasal: 'Por la nariz' };
  const api = {
    check: () => null,
    SOUNDS, KINDS,
    // lo que el motor espera de un idioma con tonos o acento, vacío:
    LIST: [], LABEL: {}, SHORT: {}, CONTOUR: {}, CONTRASTS: [], CHANGES: [],
    CHART: { heads: [], rows: {}, cols: [] },
  };
  if (typeof window !== 'undefined') window.TONES = api;
  if (typeof module !== 'undefined') module.exports = api;
})();
