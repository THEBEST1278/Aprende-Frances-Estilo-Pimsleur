// De dónde vienen las palabras: sale al tocar una palabra en el texto que se ilumina (subrayada con puntos).
//   en: qué significa; parts: sus piezas [francés, guía, significado]; note: la historia
window.ETYMOLOGY = {
  'bonjour': { en: 'buenos días, hola', parts: [['bon', 'bõ', 'buen'], ['jour', 'zhur', 'día']], note: 'Buen día. Jour es primo de jornada.' },
  'bonsoir': { en: 'buenas tardes, buenas noches', parts: [['bon', 'bõ', 'buena'], ['soir', 'suar', 'tarde, noche']] },
  'merci': { en: 'gracias', parts: [['merci', 'mèr-SI', 'del latín mercedem, un favor']], note: 'La misma palabra que merced: una merced es un favor.' },
  'revoir': { en: 'volver a ver', parts: [['re', 'rö', 'otra vez'], ['voir', 'vuar', 'ver']], note: 'Au revoir: hasta volver a ver.' },
  'bienvenue': { en: 'bienvenida', parts: [['bien', 'biẽ', 'bien'], ['venue', 'vö-NÜ', 'venida']] },
  'bienvenu': { en: 'bienvenido', parts: [['bien', 'biẽ', 'bien'], ['venu', 'vö-NÜ', 'venido']] },
  'aujourd\'hui': { en: 'hoy', parts: [['au', 'o', 'en el'], ['jour', 'zhur', 'día'], ['d\'hui', 'düi', 'de hoy (del latín hodie)']], note: 'Hui solo ya quería decir hoy. Con los siglos los franceses le añadieron más: en el día de hoy.' },
  'dimanche': { en: 'domingo', parts: [['dimanche', 'di-MÃSH', 'del latín dies dominicus, día del Señor']], note: 'La misma historia que domingo.' },
  'lundi': { en: 'lunes', parts: [['lune', 'lün', 'luna'], ['di', 'di', 'día']], note: 'Martes es de Marte, miércoles de Mercurio, jueves de Júpiter y viernes de Venus, igual que en español. El francés solo les pega el día al final: mardi, mercredi, jeudi, vendredi.' },
  'croissant': { en: 'croissant', parts: [['croissant', 'krua-SÃ', 'creciente: la luna creciente']], note: 'Se llama así por su forma. Llegó a París desde Viena en el siglo diecinueve.' },
  'restaurant': { en: 'restaurante', parts: [['restaurant', 'rès-to-RÃ', 'que restaura']], note: 'En el París del siglo dieciocho, un restaurant era un caldo que restauraba las fuerzas. Luego el lugar que lo servía tomó su nombre.' },
  'petit-déjeuner': { en: 'el desayuno', parts: [['petit', 'pö-TI', 'pequeño'], ['dé', 'dé', 'des-, dejar de'], ['jeûner', 'zhö-NÉ', 'ayunar']], note: 'Déjeuner es des-ayunar, y es el almuerzo. El pequeño des-ayuno es el de la mañana.' },
  'week-end': { en: 'el fin de semana', parts: [['week-end', 'ui-KÈND', 'del inglés weekend']], note: 'En Quebec dicen la fin de semaine, igual que en español.' },
  'l\'apéro': { en: 'la copa antes de cenar', parts: [['apéritif', 'a-pé-ri-TIF', 'del latín aperire, abrir']], note: 'Abre el apetito, como el aperitivo.' },
  'santé': { en: 'salud', parts: [['santé', 'sã-TÉ', 'salud, sanidad']], note: 'Corto de à votre santé, a su salud. Prima de sano y sanidad.' },
  'baguette': { en: 'una baguette', parts: [['baguette', 'ba-GUÈT', 'varita, palito']], note: 'Del italiano bacchetta. La varita mágica también es una baguette.' },
  'boulangerie': { en: 'la panadería', parts: [['boulanger', 'bu-lã-ZHÉ', 'panadero'], ['-ie', 'i', 'el lugar, como -ía']], note: 'Viene de boule, bola: los panaderos daban al pan forma de bola.' },
  'parapluie': { en: 'el paraguas', parts: [['para', 'pa-RA', 'contra'], ['pluie', 'plüi', 'lluvia']], note: 'Para la lluvia, en el sentido de pararla. Como parasol y paracaídas.' },
  'portefeuille': { en: 'la cartera', parts: [['porte', 'port', 'lleva'], ['feuille', 'föi', 'hoja']], note: 'Lleva las hojas: papeles y billetes.' },
  'Noël': { en: 'la Navidad', parts: [['Noël', 'no-ÈL', 'del latín natalis, del nacimiento']], note: 'La misma raíz que natal y Navidad.' },
  'quatre-vingts': { en: 'ochenta', parts: [['quatre', 'katr', 'cuatro'], ['vingts', 'vẽ', 'veintes']], note: 'Cuatro veintes: se contaba de veinte en veinte. Noventa es quatre-vingt-dix, cuatro veintes y diez. En Bélgica y Suiza dicen septante y nonante.' },
  'soixante-dix': { en: 'setenta', parts: [['soixante', 'sua-SÃT', 'sesenta'], ['dix', 'dis', 'diez']], note: 'Sesenta y diez.' },
  'aller-retour': { en: 'ida y vuelta', parts: [['aller', 'a-LÉ', 'ir'], ['retour', 'rö-TUR', 'regreso']] },
  'au-dessus': { en: 'arriba; una talla más', parts: [['au', 'o', 'en el'], ['dessus', 'dö-SÜ', 'encima']] },
  'pourquoi': { en: '¿por qué?', parts: [['pour', 'pur', 'por'], ['quoi', 'kua', 'qué']] },
};

// Familias: cómo cambian las palabras del español al francés, y los falsos amigos (Palabras › Familias).
//   { root, en, note, words: [[francés, guía, significado], ...] }
window.ROOTS = [
  { root: '-tion', en: 'español -ción', note: 'Se escribe con t, pero suena siõ. Cambia -ción por -tion y ya sabes cientos de palabras.', words: [['réservation', 'ré-zèr-va-SIÕ', 'reservación'], ['information', 'ẽ-for-ma-SIÕ', 'información'], ['addition', 'a-di-SIÕ', 'adición; la cuenta'], ['nation', 'na-SIÕ', 'nación']] },
  { root: '-té', en: 'español -dad, -tad', words: [['université', 'ü-ni-vèr-si-TÉ', 'universidad'], ['liberté', 'li-bèr-TÉ', 'libertad'], ['qualité', 'ka-li-TÉ', 'calidad'], ['société', 'so-sié-TÉ', 'sociedad'], ['vérité', 'vé-ri-TÉ', 'verdad']] },
  { root: '-ment', en: 'español -mente', note: 'La ment final suena mã.', words: [['lentement', 'lãt-MÃ', 'lentamente'], ['exactement', 'èg-zak-tö-MÃ', 'exactamente'], ['finalement', 'fi-nal-MÃ', 'finalmente'], ['seulement', 'söl-MÃ', 'solamente']] },
  { root: '-eux', en: 'español -oso', note: 'Para una mujer: -euse.', words: [['délicieux', 'dé-li-SIÖ', 'delicioso'], ['nerveux', 'nèr-VÖ', 'nervioso'], ['curieux', 'kü-RIÖ', 'curioso'], ['joyeux', 'zhua-IÖ', 'gozoso, feliz']] },
  { root: '-ique', en: 'español -ico, -ica', words: [['magnifique', 'ma-ñi-FIK', 'magnífico'], ['musique', 'mü-ZIK', 'música'], ['fantastique', 'fã-tas-TIK', 'fantástico'], ['politique', 'po-li-TIK', 'política']] },
  { root: '-aire', en: 'español -ario', words: [['anniversaire', 'za-ni-vèr-SÈR', 'aniversario; cumpleaños'], ['nécessaire', 'né-sè-SÈR', 'necesario'], ['dictionnaire', 'dik-sio-NÈR', 'diccionario'], ['vocabulaire', 'vo-ka-bü-LÈR', 'vocabulario']] },
  { root: '-eur', en: 'español -or', words: [['docteur', 'dok-TÖR', 'doctor'], ['acteur', 'ak-TÖR', 'actor'], ['moteur', 'mo-TÖR', 'motor'], ['couleur', 'ku-LÖR', 'color']] },
  { root: 'ch-', en: 'español ca-', note: 'Donde el español empieza con ca, el francés muchas veces tiene ch, que suena sh.', words: [['chat', 'sha', 'gato'], ['cher', 'shèr', 'caro'], ['chaud', 'sho', 'cálido, caliente'], ['chandelle', 'shã-DÈL', 'candela, vela'], ['château', 'sha-TO', 'castillo'], ['chanter', 'shã-TÉ', 'cantar']] },
  { root: 'ê, ô, â', en: 'español s', note: 'El sombrerito guarda el lugar de una s que el francés perdió y el español conserva.', words: [['fête', 'fèt', 'fiesta'], ['forêt', 'fo-RÈ', 'floresta, bosque'], ['île', 'il', 'isla'], ['côte', 'kot', 'costa'], ['bête', 'bèt', 'bestia']] },
  { root: 'é-', en: 'español es-', note: 'Al principio también perdió la s: es- quedó en é-.', words: [['étudiant', 'zé-tü-DIÃ', 'estudiante'], ['école', 'é-KOL', 'escuela'], ['état', 'é-TA', 'estado'], ['éponge', 'é-PÕZH', 'esponja'], ['étoile', 'é-TUAL', 'estrella']] },
  { root: 'f-', en: 'español h-', note: 'El español perdió la f del latín y dejó una h muda. El francés la conservó.', words: [['faire', 'fèr', 'hacer'], ['fils', 'fis', 'hijo'], ['faim', 'fẽ', 'hambre'], ['four', 'fur', 'horno'], ['feuille', 'föi', 'hoja']] },
  { root: '¡Ojo!', en: 'falsos amigos', note: 'Se parecen al español, pero quieren decir otra cosa.', words: [['entendre', 'ã-TÃDR', 'oír'], ['mais', 'mè', 'pero'], ['subir', 'sü-BIR', 'sufrir, aguantar'], ['constipé', 'kõ-sti-PÉ', 'estreñido'], ['nombre', 'nõbr', 'número, cantidad'], ['équipage', 'é-ki-PAZH', 'tripulación'], ['gâteau', 'ga-TO', 'pastel'], ['carte', 'kart', 'tarjeta; menú; mapa'], ['mari', 'ma-RI', 'esposo'], ['rater', 'ra-TÉ', 'fallar, perder (un tren)']] },
];
