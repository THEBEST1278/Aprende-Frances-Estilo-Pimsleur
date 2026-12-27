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
  // ----- B1 -----
  { key: "grandma-story", level: "B1", after: "used-to", voice: "female", title: "Cuando era niña", kind: "Un recuerdo", lines: [
    ["quand j'étais petite, je vivais dans un tout petit village.", "kã zhé-TÈ pö-TIT, zhö vi-VÈ dã zẽ tu pö-TI vi-LAZH.", "Cuando era niña, vivía en un pueblo muy chico."],
    ["il n'y avait pas d'électricité, et le soir, mon père nous racontait des histoires.", "il ni a-VÈ pa dé-lèk-tri-si-TÉ, é lö suar, mõ pèr nu ra-kõ-TÈ dé zis-TUAR.", "No había luz, y en la noche mi papá nos contaba historias."],
    ["mes frères et moi, on marchait une heure pour aller à l'école.", "mé frèr é mua, õ mar-SHÈ ün ÖR pur a-LÉ a lé-KOL.", "Mis hermanos y yo caminábamos una hora para ir a la escuela."],
    ["un jour, il a commencé à pleuvoir, et la rivière est montée très vite.", "ẽ zhur, i la ko-mã-SÉ a plö-VUAR, é la ri-VIÈR è mõ-TÉ trè vit.", "Un día empezó a llover, y el río subió muy rápido."],
    ["on ne pouvait pas rentrer, et un homme nous a ramenés sur son cheval.", "õ nö pu-VÈ pa rã-TRÉ, é ẽ nom nu za ram-NÉ sür sõ shö-VAL.", "No podíamos regresar a la casa, y un hombre nos llevó de vuelta en su caballo."],
    ["aujourd'hui, il y a un pont, mais je me souviens encore de ce cheval.", "o-zhur-DÜI, il i a ẽ põ, mè zhö mö su-VIẼ ã-KOR dö sö shö-VAL.", "Hoy hay un puente, pero todavía me acuerdo de ese caballo."],
  ], questions: [
    ["¿Cómo iban los niños a la escuela?", "A pie", "En autobús", "A caballo"],
    ["¿Por qué no podían volver a casa?", "El río había subido", "Estaba oscuro", "El puente se había roto"],
    ["¿Qué hay hoy que antes no había?", "Un puente", "Una escuela", "Un río"],
  ] },
  { key: "apartment-ad", level: "B1", after: "renting", voice: "male", title: "Se renta departamento", kind: "Un anuncio", lines: [
    ["appartement à louer dans le centre-ville, près du métro.", "a-par-tö-MÃ a lu-É dã lö sã-trö-VIL, prè dü mé-TRO.", "Se renta departamento en el centro, cerca del metro."],
    ["deux chambres, une salle de bains, une cuisine avec frigo et cuisinière.", "dö shãbr, ün sal dö bẽ, ün küi-ZIN a-VÈK fri-GO é küi-zi-NIÈR.", "Dos recámaras, un baño, cocina con refri y estufa."],
    ["loyer: huit cents euros par mois, plus un mois de caution.", "lua-IÉ: üi sã zö-RO par mua, plüs ẽ mua dö ko-SIÕ.", "Renta: ochocientos euros al mes, más un mes de depósito."],
    ["l'eau est comprise. l'électricité et internet ne sont pas compris.", "lo è kõ-PRIZ. lé-lèk-tri-si-TÉ é ẽ-tèr-NÈT nö sõ pa kõ-PRI.", "El agua está incluida. La luz y el internet no están incluidos."],
    ["les animaux ne sont pas acceptés.", "lé za-ni-MO nö sõ pa zak-sèp-TÉ.", "No se aceptan mascotas."],
    ["pour visiter, appelez après dix-huit heures.", "pur vi-zi-TÉ, a-PLÉ a-PRÈ di-ZÜIT ÖR.", "Para visitarlo, llame después de las seis de la tarde."],
  ], questions: [
    ["Tienes un perro. ¿Lo puedes rentar?", "No, no aceptan mascotas", "Sí", "Solo con más depósito"],
    ["¿Qué pagas aparte de la renta?", "La luz y el internet", "El agua", "Nada"],
    ["¿Cuándo debes llamar?", "Después de las seis de la tarde", "Antes de las seis", "En la mañana"],
  ] },
  { key: "shop-email", level: "B1", after: "complaints", voice: "female", title: "Un correo a una tienda", kind: "Un correo", lines: [
    ["bonjour. il y a deux semaines, j'ai acheté une lampe dans votre magasin.", "bõ-ZHUR. il i a dö sö-MÈN, zhé ash-TÉ ün lãp dã votr ma-ga-ZẼ.", "Buenos días. Hace dos semanas compré una lámpara en su tienda."],
    ["on m'a dit qu'elle arrivait dans trois jours, mais elle est arrivée hier.", "õ ma di kèl a-ri-VÈ dã trua zhur, mè èl è ta-ri-VÉ ièr.", "Me dijeron que llegaba en tres días, pero llegó ayer."],
    ["en plus, elle est cassée, et ce n'est pas la couleur que j'ai commandée.", "ã plüs, èl è ka-SÉ, é sö nè pa la ku-LÖR kö zhé ko-mã-DÉ.", "Además, está rota, y no es del color que pedí."],
    ["j'ai appelé deux fois, mais personne ne m'a aidée.", "zhé a-PLÉ dö fua, mè pèr-SON nö ma è-DÉ.", "Llamé dos veces, pero nadie me ayudó."],
    ["j'aimerais que vous me l'échangiez, ou que vous me remboursiez.", "zhèm-RÈ kö vu mö lé-shã-ZHIÉ, u kö vu mö rã-bur-SIÉ.", "Me gustaría que me la cambiaran o que me devolvieran el dinero."],
    ["merci de votre aide. Anne Martin", "mèr-SI dö votr èd. an mar-TẼ", "Gracias por su ayuda. Anne Martin"],
  ], questions: [
    ["¿Qué compró Anne?", "Una lámpara", "Una mesa", "Un teléfono"],
    ["¿Cuántas cosas están mal con la lámpara?", "Dos: está rota y es del color equivocado", "Una: está rota", "Ninguna: solo llegó tarde"],
    ["¿Qué quiere ella?", "Una nueva o su dinero", "Un descuento", "Una llamada"],
  ] },
  { key: "the-wallet", level: "B1", after: "work", voice: null, title: "La billetera", kind: "Un cuento", lines: [
    ["Nicolas était dans le bus quand il a vu un portefeuille par terre.", "ni-ko-LA é-TÈ dã lö büs kã ti la vü ẽ port-FÖI par tèr.", "Nicolas estaba en el autobús cuando vio una billetera en el piso."],
    ["il y avait beaucoup d'argent, et la photo d'une famille.", "il i a-VÈ bo-KU dar-ZHÃ, é la fo-TO dün fa-MIY.", "Había mucho dinero y la foto de una familia."],
    ["un ami lui a dit: si j'étais toi, je ne dirais rien.", "ẽ na-MI lüi a di: si zhé-TÈ tua, zhö nö di-RÈ riẽ.", "Un amigo le dijo: si yo fuera tú, no diría nada."],
    ["mais Nicolas a cherché l'adresse, et il est allé à la maison le soir même.", "mè ni-ko-LA a shèr-SHÉ la-DRÈS, é i lè ta-LÉ a la mè-ZÕ lö suar mèm.", "Pero Nicolas buscó la dirección y fue a la casa esa misma noche."],
    ["une dame a ouvert. quand elle a vu le portefeuille, elle a pleuré.", "ün dam a u-VÈR. kã tèl a vü lö port-FÖI, èl a plö-RÉ.", "Una señora abrió. Cuando vio la billetera, lloró."],
    ["c'était l'argent pour l'opération de son fils.", "sé-TÈ lar-ZHÃ pur lo-pé-ra-SIÕ dö sõ fis.", "Era el dinero para la operación de su hijo."],
    ["elle lui a demandé comment le remercier. il a dit: avec un café.", "èl lüi a dö-mã-DÉ ko-MÃ lö rö-mèr-SIÉ. i la di: a-VÈK ẽ ka-FÉ.", "Ella le preguntó cómo darle las gracias. Él dijo: con un café."],
  ], questions: [
    ["¿Dónde encontró Nicolas la billetera?", "En un autobús", "En un café", "En la casa de la señora"],
    ["Según su amigo, ¿qué debía hacer?", "No decir nada", "Ir a la policía", "Buscar la dirección"],
    ["¿Para qué era el dinero?", "Para la operación de un hijo", "Para un viaje", "Para la renta"],
    ["¿Qué pidió Nicolas?", "Un café", "Dinero", "Nada"],
  ] },
  { key: "friend-letter", level: "B1", after: "share-faith", voice: "female", title: "Noticias de una amiga", kind: "Una carta", lines: [
    ["chère Sarah, j'espère que tu vas bien, et ta famille aussi.", "shèr sa-RA, zhès-PÈR kö tü va biẽ, é ta fa-MIY o-SI.", "Querida Sarah: espero que estés bien, y tu familia también."],
    ["ma mère est sortie de l'hôpital, Dieu merci.", "ma mèr è sor-TI dö lo-pi-TAL, diö mèr-SI.", "Mi mamá ya salió del hospital, gracias a Dios."],
    ["quand elle était malade, j'avais très peur, et je ne pouvais pas dormir.", "kã tèl é-TÈ ma-LAD, zha-VÈ trè pör, é zhö nö pu-VÈ pa dor-MIR.", "Cuando estaba enferma, yo tenía mucho miedo y no podía dormir."],
    ["un soir, j'ai lu un verset: n'aie pas peur, car je suis avec toi.", "ẽ suar, zhé lü ẽ vèr-SÈ: né pa pör, kar zhö süi a-VÈK tua.", "Una noche leí un versículo: no tengas miedo, porque yo estoy contigo."],
    ["depuis ce jour, je me sens en paix. je sais que tu as prié pour nous.", "dö-PUI sö zhur, zhö mö sã zã pè. zhö sè kö tü a pri-IÉ pur nu.", "Desde ese día me siento en paz. Sé que oraste por nosotros."],
    ["j'aimerais que tu viennes à Noël. tu nous manques!", "zhèm-RÈ kö tü vièn a no-ÈL. tü nu mãk!", "Me gustaría que vinieras en Navidad. ¡Te extrañamos!"],
  ], questions: [
    ["¿Cómo está la mamá ahora?", "Ya salió del hospital", "Sigue en el hospital", "Está de visita con Sarah"],
    ["¿Qué ayudó a la amiga a tener paz?", "Un versículo que leyó", "Una medicina", "Una llamada"],
    ["¿Qué quiere ella?", "Que Sarah venga en Navidad", "Que Sarah escriba más", "Poder viajar"],
  ] },
];
