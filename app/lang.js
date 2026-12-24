// El idioma que enseña esta app: francés de Francia, explicado en español. Todo lo que el motor (app.js)
// necesita saber del francés está aquí. El narrador habla español; las voces hablan francés.
(function () {
  const api = {
    code: 'fr',
    bcp47: 'fr-FR',
    // el narrador del navegador
    narrator: 'es-US',
    narratorPrefer: ['es-us', 'es-mx', 'es-419', 'es'],
    name: 'francés',
    dir: 'ltr',
    // Las dos personas de cada conversación (las voces Henri y Denise de Microsoft, hasta que las
    // grabaciones de un hablante nativo las reemplacen).
    speakers: { male: 'Lucas', female: 'Camille' },
    testPhrase: "bonjour, comment ça va?",
    // Lo que no es parte de una palabra: se quedan las letras con sus tildes, el apóstrofo (c'est) y el guion.
    notLetters: /[^A-Za-zÀ-ÖØ-öø-ÿŒœ'-]/g,
    wordRe: /[A-Za-zÀ-ÖØ-öø-ÿŒœ]/,
    // La guía de pronunciación: una por palabra, en letras del español, con las sílabas separadas por
    // guiones y la sílaba fuerte en mayúsculas (bonjour: bõ-ZHUR).
    romUnit: /[^\s]+/g,
    plainReading: false,
    stripPoints: s => s,
    // Reconocimiento de voz: sin tildes, mayúsculas ni puntuación.
    speechNorm: s => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[\s.,!?…'’"«»-]/g, ''),
    syncUrl: 'https://aprende-frances-sync.businessempire767.workers.dev',

    // Sonidos: qué letras de `text` hacen el sonido de la tarjeta `it`, para resaltarlas (it.th, y sus
    // otras escrituras en it.also).
    part(it, text) {
      const chars = [...text], low = chars.map(c => c.toLowerCase()), on = chars.map(() => false);
      const VOWEL = 'aeiouyàâéèêëîïôûùüœ';
      if (it.kind === 'vowel') {
        const v = it.th.toLowerCase();
        // a plain vowel letter: not when it is part of a team (ou, au, eu, ai, oi) or a nasal (an, on…)
        const free = i => !VOWEL.includes(low[i + 1] || '-') && !VOWEL.includes(low[i - 1] || '-') && !('nm'.includes(low[i + 1] || '-') && !VOWEL.includes(low[i + 2] || '-'));
        let i = low.findIndex((c, k) => c === v && free(k));
        if (i < 0) i = low.indexOf(v);
        if (i >= 0) on[i] = true;
        return on;
      }
      for (const sp of [it.th.replace(/^-/, ''), ...(it.also || [])].map(s => [...s.toLowerCase()])) {
        for (let i = 0; i + sp.length <= chars.length; i++) {
          if (!sp.every((c, k) => low[i + k] === c)) continue;
          if (it.th[0] === '-' && i + sp.length < chars.length) continue; // -t: solo al final
          const next = low[i + sp.length] || '-';
          if (it.kind === 'nasal' && (VOWEL.includes(next) || 'nm'.includes(next))) continue;
          sp.forEach((c, k) => { on[i + k] = true; });
        }
      }
      return on;
    },

    // La pestaña Sonidos: los sonidos que el español no tiene, o escribe de otra manera.
    letters: {
      tab: 'Sonidos',
      kinds: { vowel: 'vocal', team: 'equipo de vocales', nasal: 'sonido nasal', consonant: 'escritura' },
      intro: k => 'Este sonido se dice así:',
      ask: k => '¿Cómo se dice este sonido?',
      which: k => '¿Qué letras hacen este sonido? Imagínalas.',
      soundAsk: it => '¿Cómo se dice?',
      soundIntro: n => `${n} sonidos, unos pocos nuevos en cada ronda`,
      spoken: false,            // el nombre de la tarjeta es una palabra clave: "suena como" muestra la escritura
      today: 'Cinco minutos con los sonidos del francés.',
    },

    // Formas que cambian:
    //   {m|f}      la forma de quien habla: hombre | mujer
    //   {>m|f}     la forma de quien escucha: a un hombre | a una mujer
    fillForms(s, speakerFemale, listenerFemale) {
      return s
        .replace(/\{>([^|{}]*)\|([^|{}]*)\}/g, (m, man, woman) => (listenerFemale ? woman : man))
        .replace(/\{([^|{}>]*)\|([^|{}]*)\}/g, (m, man, woman) => (speakerFemale ? woman : man));
    },
  };
  if (typeof window !== 'undefined') window.LANG = api;
  if (typeof module !== 'undefined') module.exports = api;
})();
