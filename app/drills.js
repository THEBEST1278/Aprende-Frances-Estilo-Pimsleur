// Frases nuevas para Escuchar › Frases nuevas: cosas que el estudiante nunca ha oído, hechas solo con
// palabras que ya sabe. No se enseñan en ningún otro lado ni se repasan. Un grupo por unidad, que se abre
// cuando se aprenden sus palabras. Las respuestas equivocadas son los significados de las otras del grupo.
//   [francés, guía de pronunciación, significado]
window.SENTENCES = [
  { unit: 'greetings', items: [
    ['bonjour, ça va?', 'bõ-ZHUR, sa va?', 'Hola, ¿cómo estás?'],
    ['bonsoir, ça va?', 'bõ-SUAR, sa va?', 'Buenas noches, ¿cómo estás?'],
    ['ça va, et toi?', 'sa va, é tua?', 'Estoy bien, ¿y tú?'],
    ['non, merci', 'nõ, mèr-SI', 'No, gracias.'],
    ['oui, s\'il vous plaît', 'ui, sil vu PLÈ', 'Sí, por favor.'],
  ] },
  { unit: 'getting-by', items: [
    ['je ne parle pas français', 'zhö nö parl pa frã-SÈ', 'No hablo francés.'],
    ['vous parlez un peu espagnol?', 'vu par-LÉ ẽ pö ès-pa-ÑOL?', '¿Habla un poco de español?'],
    ['je comprends un peu', 'zhö kõ-PRÃ ẽ pö', 'Entiendo un poco.'],
    ['je ne sais pas, pardon', 'zhö nö sè pa, par-DÕ', 'No sé, perdón.'],
  ] },
  { unit: 'numbers', items: [
    ['j\'ai vingt ans', 'zhé vẽ TÃ', 'Tengo veinte años.'],
    ['j\'ai cinquante ans', 'zhé sẽ-kã TÃ', 'Tengo cincuenta años.'],
    ['tu as trente ans?', 'tü a trã TÃ?', '¿Tienes treinta años?'],
    ['trois, quatre, cinq', 'trua, katr, sẽk', 'Tres, cuatro, cinco.'],
  ] },
  { unit: 'money', items: [
    ['ça fait vingt euros', 'sa fè vẽ tö-RO', 'Son veinte euros.'],
    ['ça fait cinquante euros', 'sa fè sẽ-kã tö-RO', 'Son cincuenta euros.'],
    ['c\'est trop cher pour moi', 'sé tro shèr pur mua', 'Es demasiado caro para mí.'],
    ['je peux payer en espèces?', 'zhö pö pè-IÉ ã nè-SPÈS?', '¿Puedo pagar en efectivo?'],
  ] },
  { unit: 'want-have-can', items: [
    ['je voudrais un croissant', 'zhö vu-DRÈ zẽ krua-SÃ', 'Quisiera un croissant.'],
    ['je ne veux pas de café', 'zhö nö vö pa dö ka-FÉ', 'No quiero café.'],
    ['tu as faim? moi, j\'ai soif', 'tü a fẽ? mua, zhé suaf', '¿Tienes hambre? Yo tengo sed.'],
    ['je peux entrer demain?', 'zhö pö ã-TRÉ dö-MẼ?', '¿Puedo entrar mañana?'],
  ] },
  { unit: 'question-words', items: [
    ['où est le café?', 'u è lö ka-FÉ?', '¿Dónde está el café?'],
    ['le café est ouvert?', 'lö ka-FÉ è tu-VÈR?', '¿Está abierto el café?'],
    ['ça ouvre quand?', 'sa uvr kã?', '¿Cuándo abre?'],
    ['pourquoi est-ce fermé?', 'pur-KUA ès fèr-MÉ?', '¿Por qué está cerrado?'],
  ] },
  { unit: 'cafe', items: [
    ['deux cafés, s\'il vous plaît', 'dö ka-FÉ, sil vu PLÈ', 'Dos cafés, por favor.'],
    ['un croissant à emporter', 'ẽ krua-SÃ a ã-por-TÉ', 'Un croissant para llevar.'],
    ['une table en terrasse?', 'ün tabl ã tè-RAS?', '¿Una mesa en la terraza?'],
    ['un autre café crème', 'ẽ notr ka-fé KRÈM', 'Otro café con leche.'],
  ] },
  { unit: 'food', items: [
    ['c\'est très bon', 'sé trè bõ', 'Está muy bueno.'],
    ['le fromage est délicieux', 'lö fro-MAZH è dé-li-SIÖ', 'El queso está delicioso.'],
    ['un verre de vin blanc', 'ẽ vèr dö vẽ blã', 'Una copa de vino blanco.'],
    ['je n\'ai plus soif', 'zhö nè plü suaf', 'Ya no tengo sed.'],
  ] },
  { unit: 'shopping', items: [
    ['c\'est trop petit', 'sé tro pö-TI', 'Es demasiado pequeño.'],
    ['vous avez un sac?', 'vu za-VÉ zẽ sak?', '¿Tiene una bolsa?'],
    ['je prends deux kilos', 'zhö prã dö ki-LO', 'Me llevo dos kilos.'],
    ['je regarde les tomates', 'zhö rö-GARD lé to-MAT', 'Estoy mirando los tomates.'],
  ] },
  { unit: 'directions', items: [
    ['la gare est à gauche', 'la gar è ta gosh', 'La estación está a la izquierda.'],
    ['le métro est à droite', 'lö mé-TRO è ta druat', 'El metro está a la derecha.'],
    ['c\'est à dix minutes', 'sé ta di mi-NÜT', 'Está a diez minutos.'],
    ['tournez à gauche, et tout droit', 'tur-NÉ a gosh, é tu drua', 'Dé vuelta a la izquierda, y todo derecho.'],
  ] },
  { unit: 'transport', items: [
    ['un billet pour Lyon', 'ẽ bi-IÈ pur liõ', 'Un boleto para Lyon.'],
    ['le bus a du retard', 'lö büs a dü rö-TAR', 'El autobús viene con retraso.'],
    ['je descends au prochain arrêt', 'zhö dè-SÃ o pro-SHẼ na-RÈ', 'Me bajo en la próxima parada.'],
    ['le train part à quelle heure?', 'lö trẽ par a kè LÖR?', '¿A qué hora sale el tren?'],
  ] },
  { unit: 'about-you', items: [
    ['j\'habite à Paris', 'zha-BIT a pa-RI', 'Vivo en París.'],
    ['tu travailles où?', 'tü tra-VAI u?', '¿Dónde trabajas?'],
    ['tu apprends le français?', 'tü a-PRÃ lö frã-SÈ?', '¿Estás aprendiendo francés?'],
    ['je viens de France', 'zhö viẽ dö frãs', 'Soy de Francia.'],
  ] },
  { unit: 'family', items: [
    ['j\'ai deux frères', 'zhé dö frèr', 'Tengo dos hermanos.'],
    ['j\'ai une sœur', 'zhé ün sör', 'Tengo una hermana.'],
    ['ma fille a vingt ans', 'ma fiy a vẽ TÃ', 'Mi hija tiene veinte años.'],
    ['mes parents habitent en France', 'mé pa-RÃ za-BIT ã frãs', 'Mis padres viven en Francia.'],
  ] },
  { unit: 'free-time', items: [
    ['j\'aime le cinéma', 'zhèm lö si-né-MA', 'Me gusta el cine.'],
    ['je n\'aime pas le foot', 'zhö nèm pa lö fut', 'No me gusta el fútbol.'],
    ['on va au musée?', 'õ va o mü-ZÉ?', '¿Vamos al museo?'],
    ['tu aimes lire?', 'tü èm lir?', '¿Te gusta leer?'],
  ] },
  { unit: 'days', items: [
    ['aujourd\'hui, c\'est samedi', 'o-zhur-DÜI, sé sam-DI', 'Hoy es sábado.'],
    ['demain, c\'est dimanche', 'dö-MẼ, sé di-MÃSH', 'Mañana es domingo.'],
    ['à mardi!', 'a mar-DI!', '¡Hasta el martes!'],
    ['hier, c\'était jeudi', 'ièr, sé-TÈ zhö-DI', 'Ayer fue jueves.'],
  ] },
  { unit: 'telling-time', items: [
    ['il est cinq heures', 'i lè sẽ KÖR', 'Son las cinco.'],
    ['il est six heures et demie', 'i lè si ZÖR é dö-MI', 'Son las seis y media.'],
    ['à dix heures, ce matin', 'a di ZÖR, sö ma-TẼ', 'A las diez, esta mañana.'],
    ['on se retrouve à midi?', 'õ sö rö-TRUV a mi-DI?', '¿Nos vemos al mediodía?'],
  ] },
  { unit: 'weather', items: [
    ['aujourd\'hui, il fait chaud', 'o-zhur-DÜI, il fè sho', 'Hoy hace calor.'],
    ['demain, il fait froid', 'dö-MẼ, il fè frua', 'Mañana hace frío.'],
    ['il pleut ce matin', 'il plö sö ma-TẼ', 'Está lloviendo esta mañana.'],
    ['il neige à la montagne', 'il nèzh a la mõ-TAÑ', 'Está nevando en la montaña.'],
  ] },
  { unit: 'feelings', items: [
    ['je suis très {content|contente}', 'zhö süi trè {kõ-TÃ|kõ-TÃT}', 'Estoy muy {contento|contenta}.'],
    ['tu es triste?', 'tü è trist?', '¿Estás triste?'],
    ['je ne suis pas {fatigué|fatiguée}', 'zhö nö süi pa {fa-ti-GUÉ|fa-ti-GUÉ}', 'No estoy {cansado|cansada}.'],
    ['ma mère me manque', 'ma mèr mö mãk', 'Extraño a mi madre.'],
  ] },
  { unit: 'health', items: [
    ['j\'ai mal au pied', 'zhé mal o pié', 'Me duele el pie.'],
    ['mon fils est malade', 'mõ fis è ma-LAD', 'Mi hijo está enfermo.'],
    ['ma fille a de la fièvre', 'ma fiy a dö la fièvr', 'Mi hija tiene fiebre.'],
    ['j\'ai besoin d\'une pharmacie', 'zhé bö-ZUẼ dün far-ma-SI', 'Necesito una farmacia.'],
  ] },
  { unit: 'past-1', items: [
    ['j\'ai mangé un croissant', 'zhé mã-ZHÉ ẽ krua-SÃ', 'Comí un croissant.'],
    ['tu as bien dormi?', 'tü a biẽ dor-MI?', '¿Dormiste bien?'],
    ['hier, j\'ai vu ma mère', 'ièr, zhé vü ma mèr', 'Ayer vi a mi madre.'],
    ['on a mangé au restaurant', 'õ na mã-ZHÉ o rès-to-RÃ', 'Comimos en el restaurante.'],
  ] },
  { unit: 'future-1', items: [
    ['ce soir, je vais au cinéma', 'sö suar, zhö vè o si-né-MA', 'Esta noche voy al cine.'],
    ['la semaine prochaine, je vais à Paris', 'la sö-MÈN pro-SHÈN, zhö vè a pa-RI', 'La próxima semana voy a París.'],
    ['qu\'est-ce que tu fais ce soir?', 'kès kö tü fè sö suar?', '¿Qué haces esta noche?'],
    ['demain, je vais travailler', 'dö-MẼ, zhö vè tra-va-IÉ', 'Mañana voy a trabajar.'],
  ] },
];
