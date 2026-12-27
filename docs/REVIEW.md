# Checking the French (and the Spanish): a guide for the native speaker

The course was written by Claude, not by a native speaker, so every phrase needs a native speaker's eye
before learners rely on it. The phrases are in [app/course.js](../app/course.js), the conversations in
[app/dialogues.js](../app/dialogues.js). Most of the French is the same as in the
[course for English speakers](https://github.com/THEBEST1278/Learn-French-Pimsleur-Style); the Spanish side is new.

## What to look for

1. **Would a French person actually say it this way?** The course teaches everyday French, as spoken in France.
2. **The Spanish meanings and notes.** They are in Latin American Spanish (mostly Mexican). Change anything
   that sounds wrong or too regional.
3. **The pronunciation guide,** written in Spanish spelling (bonjour: bõ-ZHUR).
4. **The computer voice.** Listen in the app: if a voice says something wrong, note it. Your recording
   (see [RECORDING-GUIDE.md](RECORDING-GUIDE.md)) replaces it.

Edit the file on GitHub (the pencil icon), or tell Claude the phrase id (like `hello`) and the fix. After
changing a phrase, run `node tools/check_course.js` and `python3 tools/generate_audio.py`.

Also worth a look: the sounds in [app/letters.js](../app/letters.js), the sound pairs in
[app/tones.js](../app/tones.js), the new sentences in [app/drills.js](../app/drills.js), the word stories
and false friends in [app/etymology.js](../app/etymology.js), the songs in [app/songs.js](../app/songs.js) and
the word meanings in [app/lexicon.js](../app/lexicon.js).

## Please check these first

| Phrase id | Question |
|---|---|
| `live-america`, `from-us`, `american`, `born-america` | The learner is from Mexico in the examples: *je viens du Mexique*, *j'habite au Mexique*. Natural? |
| `speak-english` | *Vous parlez espagnol?* to a stranger: right, or *vous parlez l'espagnol?* |
| `im-full` | The note says *plein* for being full of food sounds rude. Is that fair? |
| `galette` | *Rosca de reyes* for *galette des rois*: explained well enough? |
| `un` (sound) | It is taught as the same sound as *in*, as in Paris. Fine for you? |
| false friends | *subir*, *constipé*, *équipage*, *gâteau*: are the Spanish meanings right? |
| All of B1 | Units 39 to 50, their conversations and the five longer texts: written by the author, not read by a native speaker yet. |
| `what-were-you-like` | *tu étais comment, enfant?*: natural, or *comment tu étais, petit?* |
| `so-you-know` | *pour que tu saches*: natural for a friendly "just so you know"? |
| `hope-no-rain` | *j'espère qu'il ne va pas pleuvoir*: or *qu'il ne pleuvra pas*? |
| `wish-could` | *j'aimerais pouvoir y aller*: natural? |
| `have-receipt` | *j'ai le ticket de caisse*: still what people say in a shop? |
| `let-me-know` | *tiens-moi au courant*: or *tu me diras*? |
| `lord-thank-you` | *Seigneur, nous te remercions*: or *nous te rendons grâce*? |
