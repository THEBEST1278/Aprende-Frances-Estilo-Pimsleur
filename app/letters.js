// Los sonidos del francés, para la pestaña Sonidos: lo que el español no tiene, o escribe de otra manera.
//   th: la escritura; name: una palabra clave con ese sonido, y rom su guía; kind: la clase;
//   sound: el sonido, corto; say: lo que explica el narrador; example: otra palabra {th, rom, en};
//   also: otras escrituras del mismo sonido; same: suena igual que…; note: una nota
// Un hablante nativo debe revisar cada palabra (docs/REVIEW.md).
(() => {
  const S = (kind, th, name, rom, sound, say, example, more = {}) => ({ id: 'L:' + th, th, name, rom, kind, sound, say, example, ...more });
  const ex = (th, rom, en) => ({ th, rom, en });

  window.LETTERS = {
    groups: [
      {
        key: 'vowels', title: 'Sonidos 1 · Las vocales',
        items: [
          S('vowel', 'u', 'tu', 'tü', 'ü', 'la u francesa no existe en español: di i, y sin mover la lengua redondea los labios como para decir u', ex('rue', 'rü', 'calle')),
          S('vowel', 'e', 'le', 'lö', 'ö', 'la e sin tilde es un sonido corto y flojo: redondea los labios como para la o, y di e. Al final de la palabra casi nunca se dice', ex('petit', 'pö-TI', 'pequeño'), { note: 'table suena tabl: la e final es muda' }),
          S('vowel', 'é', 'café', 'ka-FÉ', 'é', 'la é, con tilde aguda, es la e del español, con la boca más cerrada', ex('été', 'té-TÉ', 'verano')),
          S('vowel', 'è', 'mère', 'mèr', 'è', 'la è, con tilde grave, es una e abierta: abre más la boca', ex('très', 'trè', 'muy'), { note: 'la ê suena igual: fête, fiesta' }),
          S('vowel', 'o', 'vélo', 'vé-LO', 'o', 'la o es como la nuestra, sin nada al final', ex('mot', 'mo', 'palabra')),
        ],
      },
      {
        key: 'teams', title: 'Sonidos 2 · Vocales en equipo',
        items: [
          S('team', 'ou', 'vous', 'vu', 'u', 'ou es la u del español. La u sola es la otra, la de los labios redondos', ex('rouge', 'ruzh', 'rojo')),
          S('team', 'oi', 'moi', 'mua', 'ua', 'oi se dice ua', ex('trois', 'trua', 'tres')),
          S('team', 'au', 'beaucoup', 'bo-KU', 'o', 'au y también eau se dicen o', ex('eau', 'o', 'agua'), { also: ['eau'] }),
          S('team', 'eu', 'deux', 'dö', 'ö', 'eu es una e con los labios redondos, como para la o', ex('sœur', 'sör', 'hermana'), { also: ['œu'] }),
          S('team', 'ai', 'lait', 'lè', 'è', 'ai se dice è, una e abierta', ex('mais', 'mè', 'pero')),
        ],
      },
      {
        key: 'nasals', title: 'Sonidos 3 · Por la nariz',
        items: [
          S('nasal', 'an', 'France', 'frãs', 'ã', 'an y en son una a por la nariz. La n no se dice: la lengua no toca nada', ex('enfant', 'nã-FÃ', 'niño'), { also: ['en'] }),
          S('nasal', 'on', 'bonjour', 'bõ-ZHUR', 'õ', 'on es una o por la nariz, sin la n', ex('non', 'nõ', 'no')),
          S('nasal', 'in', 'vin', 'vẽ', 'ẽ', 'in, ain y ein son una e muy abierta por la nariz, casi hacia una a', ex('pain', 'pẽ', 'pan'), { also: ['ain', 'ein'] }),
          S('nasal', 'un', 'un', 'ẽ', 'ẽ', 'un, por la nariz. En París y en casi toda Francia suena igual que in', ex('lundi', 'lẽ-DI', 'lunes'), { same: 'in' }),
        ],
      },
      {
        key: 'consonants-1', title: 'Sonidos 4 · ch, j, v, z, gn',
        items: [
          S('consonant', 'ch', 'chat', 'sha', 'sh', 'la ch es sh, como al pedir silencio', ex('chaud', 'sho', 'caliente')),
          S('consonant', 'j', 'je', 'zhö', 'zh', 'la j, y la g antes de e o i, es la y de Argentina con vibración: zh', ex('rouge', 'ruzh', 'rojo'), { also: ['ge', 'gi'] }),
          S('consonant', 'v', 'vous', 'vu', 'v', 'la v no es b: los dientes de arriba tocan el labio de abajo, y vibra', ex('vie', 'vi', 'vida')),
          S('consonant', 's', 'maison', 'mè-ZÕ', 'z', 'una sola s entre vocales zumba, como una abeja: zzz', ex('rose', 'roz', 'rosa'), { also: ['z'] }),
          S('consonant', 'gn', 'montagne', 'mõ-TAÑ', 'ñ', 'gn es la ñ', ex('champagne', 'shã-PAÑ', 'champaña')),
          S('consonant', 'ç', 'ça', 'sa', 's', 'la ç es siempre s. También la c antes de e o i', ex('merci', 'mèr-SI', 'gracias'), { also: ['ce', 'ci'] }),
          S('consonant', 'qu', 'quatre', 'katr', 'k', 'qu es siempre k, sin la u: quatre suena catr', ex('qui', 'ki', 'quién')),
        ],
      },
      {
        key: 'consonants-2', title: 'Sonidos 5 · r, h, ill y lo que no se dice',
        items: [
          S('consonant', 'r', 'rouge', 'ruzh', 'r', 'la r francesa no vibra en la lengua: se hace atrás, en la garganta, cerca de donde dices la j', ex('Paris', 'pa-RI', 'París')),
          S('consonant', 'h', 'hôtel', 'o-TÈL', 'muda', 'la h es muda, como en español', ex('hier', 'ièr', 'ayer')),
          S('consonant', 'ill', 'fille', 'fiy', 'y', 'ill suena muchas veces como una i corta al final. Después de a o e puede ser il: travail', ex('travail', 'tra-VAI', 'trabajo'), { also: ['il'] }),
          S('consonant', '-t', 'petit', 'pö-TI', 'muda', 'casi todas las consonantes del final son mudas: petit, trois, grand', ex('trois', 'trua', 'tres'), { note: 'si sigue una vocal, a veces despiertan y se pegan a ella: les amis suena le-za-MI' }),
        ],
      },
    ],
  };
})();
