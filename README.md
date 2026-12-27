# Aprende francés de oído

*Le français à l'oreille*

Un curso de **francés de Francia** gratis, explicado en español, que se aprende **escuchando y hablando, sin
tener que leer al principio**. Funciona como Pimsleur y Anki juntos. El narrador habla español; las voces
hablan francés. Como el francés
no se dice como se escribe, el curso entrena desde la primera semana **los sonidos que el español no tiene**:
la u de *tu*, las vocales por la nariz, la z que zumba y la r de la garganta.

Está hecho a partir de [Learn Thai by Ear](https://github.com/newhopelaw/learn-thai) de NewhopeLaw: el mismo
método y el mismo motor.

## Cómo usarlo

1. **Cada día: Palabras.** Toca Empezar. Unos 15 minutos.
2. **Después de cada unidad: Conversar.** Su lección pone las palabras en una conversación. Sin manos,
   de 20 a 30 minutos.
3. **Desde la segunda semana: Sonidos.** Los sonidos del francés, unos minutos al día.
4. **Unos minutos, cuando puedas: Escuchar › Sonidos difíciles.**

La tarjeta **Hoy** en Palabras siempre dice qué sigue. Ver [docs/FIRST-MONTH.md](docs/FIRST-MONTH.md).

## La pronunciación

- **Una guía de pronunciación con letras del español,** con la sílaba fuerte en mayúsculas: *bonjour* es
  *bõ-ZHUR*, *merci* es *mèr-SI*. La virgulilla (*ã*, *ẽ*, *õ*) marca lo que va por la nariz; *ü* es la u de *tu*
  (labios de u, lengua de i); *ö* es la e de *le* (labios de o, lengua de e); *é* es cerrada y *è* abierta;
  *z* zumba; *sh* es la de pedir silencio; *zh* es la y de Argentina.
- **Sonidos:** tarjetas en 5 grupos: las vocales, las vocales en equipo (ou, oi, eau), los sonidos por la nariz,
  y las consonantes en dos grupos.
- **Escuchar › Sonidos difíciles:** pares como *tu / tout*, *le / les*, *poisson / poison*, *vin / vent*.
- **Toca cualquier palabra** en el texto que se ilumina: la tarjeta de la palabra muestra cómo se dice y qué
  significa.

## El método

- **Palabras** son tarjetas de audio con repaso espaciado. Cada frase tiene dos tarjetas: *¿Qué significa?*
  (francés → español, entrena el oído) y *¿Cómo se dice…?* (español → francés, entrena la boca).
- **Conversar** es una lección al estilo Pimsleur para cada unidad, alrededor de una conversación entre
  Lucas y Camille ([app/dialogues.js](app/dialogues.js)).
- **Canciones:** *Frère Jacques*, *Au Clair de la Lune*, *Sur le Pont d'Avignon*, *Il Est Né le Divin Enfant* y el Salmo 23.
- **Familias de palabras:** cómo pasa una palabra del español al francés (-ción → *-tion*, -dad → *-té*, ca- → *ch-*), y los
  falsos amigos.

### Las voces

Las voces son las voces neuronales de Microsoft, Henri (aquí Lucas) y Denise (Camille), hechas con
[edge-tts](https://github.com/rany2/edge-tts) (`tools/generate_audio.py`). El narrador en español es la voz del
navegador. Las grabaciones de un hablante nativo reemplazan a las voces de computadora frase por frase: se
graban en [record.html](record.html), con los pasos de [docs/RECORDING-GUIDE.md](docs/RECORDING-GUIDE.md).

## Estado

- **50 unidades (A1, A2 y B1)**: 561 frases, 50 conversaciones, frases nuevas para escuchar, 5 canciones.
- El nivel B1 (Unidades 39 a 50) todavía no lo ha leído un hablante nativo de francés.
- Cada frase debe revisarla un hablante nativo: [docs/REVIEW.md](docs/REVIEW.md).

## Cómo está organizado

```
index.html              la app
app/lang.js             lo que el motor necesita saber del francés
app/course.js           el curso: unidades y frases  ← aquí se agrega material
app/dialogues.js        una conversación para cada unidad
app/lexicon.js          el significado de cada palabra, para la tarjeta de la palabra
app/letters.js          los sonidos, para la pestaña Sonidos
app/tones.js            los pares de Sonidos difíciles
app/drills.js           frases nuevas para Escuchar › Frases nuevas
app/texts.js            short texts to read, with questions (Letters › Read)
app/etymology.js        de dónde vienen las palabras, las familias y los falsos amigos
app/songs.js            las canciones
app/app.js              el motor (del curso de tailandés), en español
audio/male, audio/female    las voces de computadora (tools/generate_audio.py)
audio/native            las grabaciones de un hablante nativo (tools/add_native.py)
worker/                 la sincronización entre dispositivos (un Cloudflare Worker)
```

### Agregar frases

Agrega un item a una unidad de `app/course.js`:

```js
I('want-tea', 'quisiera un té', 'je voudrais un thé', 'zhö vu-DRÈ ẽ té', 'La th es solo una t.'),
```

Y luego:

```sh
pip install edge-tts
node tools/check_course.js          # errores: palabras sin guía, repetidas, sin significado
python3 tools/generate_audio.py     # las voces para cada frase nueva
node tools/recording_list.js        # las listas para grabar
sh tools/bump.sh                    # versión nueva, para que las apps instaladas se actualicen
```

## Mazo de Anki

Todo el curso (menos las canciones) es también un mazo de Anki, con submazos para las unidades, los sonidos,
las conversaciones, las frases nuevas y las familias de palabras, y las mismas grabaciones (la de un hablante
nativo donde la hay). `.github/workflows/anki.yml` lo vuelve a crear cada vez que cambian el curso o sus audios
y lo adjunta a la [versión anki](../../releases/tag/anki); la pestaña Ayuda tiene el enlace. Para crearlo tú
mismo: `pip install genanki && python tools/make_anki.py`.

## Publicar

La app son archivos estáticos: no hay nada que compilar. Con **GitHub Pages**: **Settings › Pages**,
**Deploy from a branch**, rama `main`, carpeta `/ (root)`. La sincronización entre dispositivos corre en
un Cloudflare Worker (`worker/`), en la dirección `syncUrl` de `app/lang.js`.

## Licencia

CC BY-SA 4.0, como el curso de tailandés del que viene. Ver [LICENSE](LICENSE).
