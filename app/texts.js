// Short texts to read (Letters › Read › Short texts): signs, messages and a story, from words of the course.
// after: the unit that has most of its words. voice: who reads it ('male', 'female'; null: the learner's own voice).
//   lines: [francés, pronunciation guide, meaning]
//   questions: [question, right answer, wrong, wrong]; a number stands for that line of the text (0: the first)
window.TEXTS = [
  { key: "signs", level: "A1", after: "directions", voice: null, title: "Letreros en la calle", kind: "Letreros", lines: [
    ["ouvert", "tu-VÈR", "Abierto"],
    ["fermé aujourd'hui", "fèr-MÉ o-zhur-DÜI", "Cerrado hoy"],
    ["sortie", "sor-TI", "Salida"],
    ["toilettes", "tua-LÈT", "Baño"],
    ["pharmacie", "far-ma-SI", "Farmacia"],
  ], questions: [
    ["¿Qué letrero indica por dónde salir?", 2, 0, 4],
    ["Te duele la cabeza. ¿Qué letrero buscas?", 4, 3, 2],
    ["¿Cuál te dice que vuelvas mañana?", 1, 0, 3],
  ] },
  { key: "hello-note", level: "A1", after: "about-you", voice: "female", title: "Claire se presenta", kind: "Una presentación", lines: [
    ["bonjour! je m'appelle Claire.", "bõ-ZHUR! zhö ma-PÈL klèr.", "¡Hola! Me llamo Claire."],
    ["j'habite à Paris.", "zha-BIT a pa-RI.", "Vivo en París."],
    ["j'ai trente ans, et je suis professeure.", "zhé trã TÃ, é zhö süi pro-fè-SÖR.", "Tengo treinta años y soy maestra."],
    ["je suis mariée, et j'ai deux enfants.", "zhö süi ma-RIÉ, é zhé dö zã-FÃ.", "Estoy casada y tengo dos hijos."],
    ["j'aime la musique.", "zhèm la mü-ZIK.", "Me gusta la música."],
  ], questions: [
    ["¿Cuántos años tiene Claire?", "Treinta", "Veinte", "Cincuenta"],
    ["¿En qué trabaja?", "Es maestra", "Es doctora", "Es estudiante"],
    ["¿Cuántos hijos tiene?", "Dos", "Uno", "Tres"],
  ] },
  { key: "late-friend", level: "A1", after: "telling-time", voice: "male", title: "Un amigo que llega tarde", kind: "Un mensaje", lines: [
    ["salut! pardon, je suis en retard.", "sa-LÜ! par-DÕ, zhö süi ã rö-TAR.", "¡Hola! Perdón, voy tarde."],
    ["il pleut beaucoup.", "il plö bo-KU.", "Está lloviendo mucho."],
    ["je suis dans le bus.", "zhö süi dã lö büs.", "Estoy en el autobús."],
    ["je suis au café dans dix minutes.", "zhö süi o ka-FÉ dã di mi-NÜT.", "Llego al café en diez minutos."],
    ["j'ai très faim! à plus tard!", "zhé trè fẽ! a plü tar!", "¡Tengo mucha hambre! ¡Nos vemos pronto!"],
  ], questions: [
    ["¿Qué tiempo hace?", "Está lloviendo", "Hace sol", "Está nevando"],
    ["¿Cómo viene tu amigo?", "En autobús", "En tren", "A pie"],
    ["¿Dónde se van a ver?", "En el café", "En la estación", "En el hotel"],
  ] },
  { key: "shopping-list", level: "A1", after: "shopping", voice: "female", title: "La lista de compras", kind: "Una nota", lines: [
    ["va au marché, s'il te plaît.", "va o mar-SHÉ, sil tö PLÈ.", "Por favor, ve al mercado."],
    ["on a besoin de pain, de lait et d'œufs.", "õ a bö-ZUẼ dö pẽ, dö lè é dö.", "Necesitamos pan, leche y huevos."],
    ["et un kilo de tomates.", "é ẽ ki-LO dö to-MAT.", "Y un kilo de tomates."],
    ["n'achète pas de poisson: c'est trop cher.", "na-SHÈT pa dö pua-SÕ: sé tro shèr.", "No compres pescado: es demasiado caro."],
    ["merci! à ce soir.", "mèr-SI! a sö suar.", "¡Gracias! Nos vemos esta noche."],
  ], questions: [
    ["¿Cuántos tomates tienes que comprar?", "Un kilo", "Medio kilo", "Dos kilos"],
    ["¿Qué no debes comprar?", "Pescado", "Huevos", "Pan"],
    ["¿Cuándo se van a ver?", "Esta noche", "Mañana", "El domingo"],
  ] },
  { key: "trip-message", level: "A2", after: "past-1", voice: "female", title: "Un mensaje desde Lyon", kind: "Un mensaje", lines: [
    ["salut! je suis à Lyon maintenant.", "sa-LÜ! zhö süi a liõ mẽt-NÃ.", "¡Hola! Ahora estoy en Lyon."],
    ["c'est ma première fois ici, et c'est très beau.", "sé ma prö-MIÈR fua i-SI, é sé trè bo.", "Es mi primera vez aquí, y es muy bonito."],
    ["hier, je suis allée au musée.", "ièr, zhö süi za-LÉ o mü-ZÉ.", "Ayer fui al museo."],
    ["la cuisine est très bonne, et ce n'est pas cher.", "la küi-ZIN è trè bun, é sö nè pa shèr.", "La comida es muy buena y no es cara."],
    ["demain il pleuvra, donc je reste à l'hôtel.", "dö-MẼ il plö-VRA, dõk zhö rèst a lo-TÈL.", "Mañana va a llover, así que me quedo en el hotel."],
    ["tu me manques!", "tü mö mãk!", "¡Te extraño!"],
  ], questions: [
    ["¿Qué hizo ayer tu amiga?", "Fue al museo", "Fue al mercado", "Fue a la playa"],
    ["¿Cómo es la comida?", "Buena y barata", "Buena pero cara", "No muy buena"],
    ["¿Por qué se queda mañana en el hotel?", "Va a llover", "Va a hacer mucho calor", "El museo está cerrado"],
  ] },
  { key: "get-well", level: "A2", after: "health", voice: "female", title: "Un mensaje de la abuela", kind: "Un mensaje", lines: [
    ["bonjour, mon cœur! comment ça va aujourd'hui?", "bõ-ZHUR, mõ kör! ko-MÃ sa va o-zhur-DÜI?", "¡Hola, mi amor! ¿Cómo estás hoy?"],
    ["ta mère dit que tu as de la fièvre.", "ta mèr di kö tü a dö la fièvr.", "Tu mamá dice que tienes fiebre."],
    ["bois du thé et dors beaucoup.", "bua dü té é dor bo-KU.", "Toma té y duerme mucho."],
    ["ne va pas au travail demain.", "nö va pa o tra-VAI dö-MẼ.", "No vayas al trabajo mañana."],
    ["je prie pour toi.", "zhö pri pur tua.", "Estoy orando por ti."],
    ["bon rétablissement! que Dieu te bénisse!", "bõ ré-ta-blis-MÃ! kö diö tö bé-NIS!", "Que te mejores pronto. ¡Dios te bendiga!"],
  ], questions: [
    ["¿Qué dice mamá?", "Que tienes fiebre", "Que te duele la cabeza", "Que llegas tarde"],
    ["¿Qué debes tomar?", "Té", "Café", "Leche"],
    ["¿Qué no debes hacer mañana?", "Ir al trabajo", "Dormir mucho", "Tomar té"],
  ] },
  { key: "lost-wallet", level: "A2", after: "story", voice: null, title: "La billetera perdida", kind: "Un cuento", lines: [
    ["un jour, Julie est allée au marché.", "ẽ zhur, zhü-LI è za-LÉ o mar-SHÉ.", "Un día, Julie fue al mercado."],
    ["tout à coup, elle a dit: \"où est mon portefeuille?\"", "tu a ku, èl a di: \"u è mõ port-FÖI?\"", "De repente dijo: «¿Dónde está mi billetera?»."],
    ["elle était très inquiète.", "èl é-TÈ trè zẽ-KIÈT.", "Estaba muy preocupada."],
    ["un homme a dit: \"c'est votre portefeuille?\"", "ẽ om a di: \"sé votr port-FÖI?\"", "Un hombre dijo: «¿Esta es tu billetera?»."],
    ["\"oui! merci!\" a dit Julie.", "\"ui! mèr-SI!\" a di zhü-LI.", "«¡Sí! ¡Gracias!», dijo Julie."],
    ["finalement, elle était contente. \"Dieu merci!\"", "fi-nal-MÃ, èl é-TÈ kõ-TÃT. \"diö mèr-SI!\"", "Al final estaba feliz. «¡Gracias a Dios!»."],
  ], questions: [
    ["¿Adónde fue Julie?", "Al mercado", "Al banco", "Al hotel"],
    ["¿Qué le faltaba?", "La billetera", "El teléfono", "La llave"],
    ["¿Quién la tenía?", "Un hombre", "Una amiga", "Su esposo"],
  ] },
];
