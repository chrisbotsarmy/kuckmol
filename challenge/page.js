/* Kuck mol! - Challenge 2027 : 3 mots de luxembourgeois par jour, du 1er janvier au 31 décembre 2027.
   Sources : _challenge/AAAA-MM.txt (un fichier par mois, 3 lignes par jour, dans l'ordre des jours).
   Chaque ligne : type | mot | pluriel ou participe | fr | de | en | phrase lb | phrase fr | phrase de | phrase en
   Types : m, f, n (noms, avec leur genre), pl (nom au pluriel seulement), v (verbe : « huet gemaach »), adj, adv, ausdr (expression), prep, pron, konj, num.
   Les mots d'un jour apparaissent à HEURE (heure de Luxembourg) : la publication programmée reconstruit le site
   quatre fois par heure, sans intervention. Pour tester une autre date : KM_JOUR=2027-03-14T07:00:00+01:00 node build.js */
const fs = require('fs'), path = require('path');

const SLUG = { lb: 'challenge-2027/', fr: 'challenge-2027/', de: 'challenge-2027/', en: 'challenge-2027/' };
const DEBUT = '2027-01-01', FIN = '2027-12-31', HEURE = '06:03';
const TOTAL = 1095;
const DOSSIER = path.join(__dirname, '..', '_challenge');
const ARTICLE = '2026-12-30-challenge-2027';   /* article de lancement */

const THEMES = [
  { lb: 'D\'Famill an d\'Doheem', fr: 'La famille et la maison', de: 'Familie und Zuhause', en: 'Family and home' },
  { lb: 'Iessen an Drénken', fr: 'Manger et boire', de: 'Essen und Trinken', en: 'Food and drink' },
  { lb: 'D\'Kleeder an de Kierper', fr: 'Les vêtements et le corps', de: 'Kleidung und Körper', en: 'Clothes and the body' },
  { lb: 'D\'Stad an d\'Geschäfter', fr: 'La ville et les magasins', de: 'Stadt und Geschäfte', en: 'Town and shops' },
  { lb: 'Transport a Reesen', fr: 'Les transports et les voyages', de: 'Verkehr und Reisen', en: 'Transport and travel' },
  { lb: 'D\'Natur an d\'Wieder', fr: 'La nature et la météo', de: 'Natur und Wetter', en: 'Nature and weather' },
  { lb: 'Fräizäit a Sport', fr: 'Les loisirs et le sport', de: 'Freizeit und Sport', en: 'Leisure and sport' },
  { lb: 'D\'Vakanz', fr: 'Les vacances', de: 'Urlaub und Ferien', en: 'Holidays' },
  { lb: 'Schoul an Aarbecht', fr: 'L\'école et le travail', de: 'Schule und Arbeit', en: 'School and work' },
  { lb: 'Gesondheet an Dokter', fr: 'La santé et le médecin', de: 'Gesundheit und Arzt', en: 'Health and the doctor' },
  { lb: 'Zuelen, Auer a Formalitéiten', fr: 'Les chiffres, l\'heure et les démarches', de: 'Zahlen, Uhrzeit und Behördengänge', en: 'Numbers, time and paperwork' },
  { lb: 'Fester a Gefiller', fr: 'Les fêtes et les sentiments', de: 'Feste und Gefühle', en: 'Celebrations and feelings' }];

const JOURS = { lb: ['Sonndeg', 'Méindeg', 'Dënschdeg', 'Mëttwoch', 'Donneschdeg', 'Freideg', 'Samschdeg'],
  fr: ['dimanche', 'lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi'],
  de: ['Sonntag', 'Montag', 'Dienstag', 'Mittwoch', 'Donnerstag', 'Freitag', 'Samstag'],
  en: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'] };
const MOIS = { lb: ['Januar', 'Februar', 'Mäerz', 'Abrëll', 'Mee', 'Juni', 'Juli', 'August', 'September', 'Oktober', 'November', 'Dezember'],
  fr: ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre'],
  de: ['Januar', 'Februar', 'März', 'April', 'Mai', 'Juni', 'Juli', 'August', 'September', 'Oktober', 'November', 'Dezember'],
  en: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'] };
const artDate = j => [4, 5, 6, 7, 14, 15, 16, 17, 24, 25, 26, 27].includes(j) ? 'de' : 'den';
const parts = iso => { const [a, m, j] = iso.slice(0, 10).split('-').map(Number); return { a, m, j, js: new Date(Date.UTC(a, m - 1, j)).getUTCDay() }; };
function dateTxt(iso, l, avecJour){
  const p = parts(iso), mois = MOIS[l][p.m - 1], jour = avecJour ? JOURS[l][p.js] : '';
  if (l === 'lb') return (jour ? jour + ', ' : '') + artDate(p.j) + ' ' + p.j + '. ' + mois;
  if (l === 'fr') return (jour ? jour + ' ' : '') + (p.j === 1 ? '1er' : p.j) + ' ' + mois;
  if (l === 'de') return (jour ? jour + ', ' : '') + p.j + '. ' + mois;
  return (jour ? jour + ' ' : '') + p.j + ' ' + mois;
}
/* Date en toutes lettres en luxembourgeois : « Freideg, den éischte Januar ».
   Ordinal : jusqu'à 19, -t (zweet, nonzéngt) ; à partir de 20, -st (zwanzegst, drëssegst).
   Article : « den » devant voyelle ou n, d, t, z, h, sinon « de » (règle du n).
   Fin -en de l'ordinal : gardée devant voyelle ou n, d, t, z, h (den éischten Abrëll), sinon -e (den éischte Januar). */
const ORD = ['', 'éischt', 'zweet', 'drëtt', 'véiert', 'fënneft', 'sechst', 'siwent', 'aacht', 'néngt', 'zéngt', 'eeleft', 'zwieleft', 'dräizéngt', 'véierzéngt',
  'fofzéngt', 'siechzéngt', 'siwwenzéngt', 'uechtzéngt', 'nonzéngt', 'zwanzegst', 'eenanzwanzegst', 'zweeanzwanzegst', 'dräianzwanzegst', 'véieranzwanzegst',
  'fënnefanzwanzegst', 'sechsanzwanzegst', 'siwenanzwanzegst', 'aachtanzwanzegst', 'nénganzwanzegst', 'drëssegst', 'eenandrëssegst'];
const garderN = mot => /^[aeiouäéëöüàâèêîôûndtzh]/i.test(mot);
/* Année en toutes lettres, en un seul mot : 2026 = zweedausendsechsanzwanzeg (années 2000 à 2099).
   Le « an » de liaison suit la règle du n : eenanzwanzeg, mais eenavéierzeg. */
const UNITES = ['', 'een', 'zwee', 'dräi', 'véier', 'fënnef', 'sechs', 'siwen', 'aacht', 'néng'];
const DIX_NEUF = ['', 'eent', 'zwee', 'dräi', 'véier', 'fënnef', 'sechs', 'siwen', 'aacht', 'néng', 'zéng', 'eelef', 'zwielef', 'dräizéng', 'véierzéng', 'fofzéng', 'siechzéng', 'siwwenzéng', 'uechtzéng', 'nonzéng'];
const DIZAINES = ['', '', 'zwanzeg', 'drësseg', 'véierzeg', 'fofzeg', 'sechzeg', 'siwwenzeg', 'achtzeg', 'nonzeg'];
function joerLettres(a){
  const r = a - 2000; if (r < 0 || r > 99) return String(a);
  if (r < 20) return 'zweedausend' + DIX_NEUF[r];
  const d = DIZAINES[Math.floor(r / 10)], u = r % 10;
  return 'zweedausend' + (u ? UNITES[u] + (garderN(d) ? 'an' : 'a') : '') + d;
}
function dateLettres(iso, avecJour, avecAnnee){
  const p = parts(iso), o = ORD[p.j], mois = MOIS.lb[p.m - 1];
  return (avecJour ? JOURS.lb[p.js] + ', ' : '') + (garderN(o) ? 'den ' : 'de ') + o + (garderN(mois) ? 'en ' : 'e ') + mois + (avecAnnee ? ' ' + joerLettres(p.a) : '');
}
const plusJours = (iso, n) => new Date(Date.parse(iso.slice(0, 10) + 'T12:00:00Z') + n * 864e5).toISOString().slice(0, 10);
const joursDuMois = (a, m) => new Date(Date.UTC(a, m, 0)).getUTCDate();
function decalage(jourIso){
  const d = new Date(jourIso + 'T12:00:00Z');
  const h = Number(new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/Luxembourg', hour: '2-digit', hour12: false }).format(d));
  return '+0' + (h - 12) + ':00';
}
const sortie = iso => Date.parse(iso + 'T' + HEURE + ':00' + decalage(iso));   /* moment où les mots du jour apparaissent */

/* Article défini luxembourgeois : « den » devant une voyelle et devant n, d, t, z, h (règle du n), sinon « de » ; « d' » au féminin, au neutre et au pluriel */
const article = (type, mot) => type === 'm' ? (/^[aeiouäéëöüàâèêîôûnNdDtTzZhHAEIOUÄÉË]/.test(mot) ? 'den' : 'de') : (type === 'f' || type === 'n' || type === 'pl') ? 'd\'' : '';
const NOMS = ['m', 'f', 'n', 'pl'];
const TYPES = ['m', 'f', 'n', 'pl', 'v', 'adj', 'adv', 'ausdr', 'prep', 'pron', 'konj', 'num'];
const ETIQ = {
  m: { lb: 'männlech', fr: 'masculin', de: 'maskulin', en: 'masculine' }, f: { lb: 'weiblech', fr: 'féminin', de: 'feminin', en: 'feminine' },
  n: { lb: 'sächlech', fr: 'neutre', de: 'neutral', en: 'neuter' }, pl: { lb: 'nëmmen am Pluriel', fr: 'toujours au pluriel', de: 'nur Plural', en: 'plural only' },
  v: { lb: 'Verb', fr: 'verbe', de: 'Verb', en: 'verb' }, adj: { lb: 'Adjektiv', fr: 'adjectif', de: 'Adjektiv', en: 'adjective' },
  adv: { lb: 'Adverb', fr: 'adverbe', de: 'Adverb', en: 'adverb' }, ausdr: { lb: 'Ausdrock', fr: 'expression', de: 'Ausdruck', en: 'expression' },
  prep: { lb: 'Präpositioun', fr: 'préposition', de: 'Präposition', en: 'preposition' }, pron: { lb: 'Pronomen', fr: 'pronom', de: 'Pronomen', en: 'pronoun' },
  konj: { lb: 'Konjunktioun', fr: 'conjonction', de: 'Konjunktion', en: 'conjunction' }, num: { lb: 'Zuel', fr: 'nombre', de: 'Zahl', en: 'number' } };
/* Sur les pages en luxembourgeois : la traduction FR, DE, EN reste repliée, pour lire d'abord en luxembourgeois */
const escS = x => String(x).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const iwwersetzung = t => '<details class="iw"><summary>Iwwersetzung</summary><p><b>FR</b> ' + escS(t.fr) + '</p><p><b>DE</b> ' + escS(t.de) + '</p><p><b>EN</b> ' + escS(t.en) + '</p></details>';
const dp = l => l === 'fr' ? ' : ' : ': ';   /* deux-points : espace avant en français seulement */
const COURT = { m: 'm', f: 'f', n: 'n', pl: 'pl' };

const T = {
  titre: { lb: 'Challenge 2027: 1.000 Wierder Lëtzebuergesch an engem Joer', fr: 'Challenge 2027 : 1 000 mots de luxembourgeois en un an', de: 'Challenge 2027: 1.000 Wörter Luxemburgisch in einem Jahr', en: 'Challenge 2027: 1,000 Luxembourgish words in one year' },
  desc: { lb: 'All Moien dräi nei Wierder op Lëtzebuergesch, mam Geschlecht, dem Pluriel an engem Beispillsaz. Gratis, vum 1. Januar bis den 31. Dezember 2027.', fr: 'Chaque matin, trois nouveaux mots de luxembourgeois avec leur genre, leur pluriel et une phrase d\'exemple. Gratuit, du 1er janvier au 31 décembre 2027.', de: 'Jeden Morgen drei neue luxemburgische Wörter mit Geschlecht, Plural und Beispielsatz. Kostenlos, vom 1. Januar bis 31. Dezember 2027.', en: 'Three new Luxembourgish words every morning, with gender, plural and an example sentence. Free, from 1 January to 31 December 2027.' },
  h1: { lb: 'Challenge 2027: 1.000 Wierder', fr: 'Challenge 2027 : 1 000 mots', de: 'Challenge 2027: 1.000 Wörter', en: 'Challenge 2027: 1,000 words' },
  lede: { lb: 'Dräi Wierder pro Dag, all Dag e bëssen. Um Enn vum Joer kennt Dir méi wéi 1.000 Wierder op Lëtzebuergesch.', fr: 'Trois mots par jour, un peu chaque jour. À la fin de l\'année, vous connaissez plus de 1 000 mots de luxembourgeois.', de: 'Drei Wörter pro Tag, jeden Tag ein bisschen. Am Ende des Jahres kennen Sie mehr als 1.000 luxemburgische Wörter.', en: 'Three words a day, a little every day. By the end of the year, you will know more than 1,000 Luxembourgish words.' },
  dag: { lb: 'Dag', fr: 'Jour', de: 'Tag', en: 'Day' },
  wierder: { lb: 'Wierder', fr: 'mots', de: 'Wörter', en: 'words' },
  haut: { lb: 'D\'Wierder vun haut', fr: 'Les mots du jour', de: 'Die Wörter von heute', en: 'Today\'s words' },
  vum: { lb: 'Wierder vum', fr: 'Mots du', de: 'Wörter vom', en: 'Words for' },
  theme: { lb: 'Thema vum Mount', fr: 'Thème du mois', de: 'Thema des Monats', en: 'Theme of the month' },
  pl: { lb: 'Pluriel', fr: 'pluriel', de: 'Plural', en: 'plural' },
  pc: { lb: 'Passé composé', fr: 'passé composé', de: 'Perfekt', en: 'past' },
  revision: { lb: 'Widderhuelung vun der Woch', fr: 'Révision de la semaine', de: 'Wiederholung der Woche', en: 'Review of the week' },
  revLede: { lb: 'All Sonndeg: d\'Wierder vun de leschte siwen Deeg. Wéi vill kennt Dir nach?', fr: 'Chaque dimanche : les mots des sept derniers jours. Combien en connaissez-vous encore ?', de: 'Jeden Sonntag: die Wörter der letzten sieben Tage. Wie viele kennen Sie noch?', en: 'Every Sunday: the words of the last seven days. How many do you still know?' },
  archiv: { lb: 'All d\'Wierder', fr: 'Tous les mots', de: 'Alle Wörter', en: 'All the words' },
  wei: { lb: 'Wéi funktionéiert de Challenge?', fr: 'Comment fonctionne le challenge ?', de: 'Wie funktioniert die Challenge?', en: 'How does the challenge work?' },
  regles: { lb: ['All Moien, géint 6.30 Auer, kommen dräi nei Wierder.', 'All Nomen huet säin Artikel a säi Geschlecht: m (männlech), f (weiblech), n (sächlech). Bei de Verben steet de Passé composé.', 'All Mount huet en Thema, vun der Famill am Januar bis bei d\'Fester am Dezember.', 'Sonndes gëtt d\'Woch widderholl: 21 Wierder.'],
    fr: ['Chaque matin, vers 6 h 30, trois nouveaux mots arrivent.', 'Chaque nom a son article et son genre : m (masculin), f (féminin), n (neutre). Pour les verbes, le passé composé est indiqué.', 'Chaque mois a son thème, de la famille en janvier aux fêtes en décembre.', 'Le dimanche, la semaine est révisée : 21 mots.'],
    de: ['Jeden Morgen gegen 6.30 Uhr kommen drei neue Wörter.', 'Jedes Nomen hat seinen Artikel und sein Geschlecht: m (maskulin), f (feminin), n (neutral). Bei Verben steht das Perfekt.', 'Jeder Monat hat ein Thema, von der Familie im Januar bis zu den Festen im Dezember.', 'Sonntags wird die Woche wiederholt: 21 Wörter.'],
    en: ['Every morning, around 6:30, three new words arrive.', 'Every noun comes with its article and gender: m (masculine), f (feminine), n (neuter). For verbs, the past tense is given.', 'Every month has a theme, from family in January to celebrations in December.', 'On Sundays, the week is reviewed: 21 words.'] },
  astuce: { lb: 'Tipp: liest d\'Sätz haart. Schreift d\'Wierder an e Carnet. Lauschtert dono Radio op Lëtzebuergesch: Dir héiert se ganz séier erëm.', fr: 'Astuce : lisez les phrases à voix haute. Notez les mots dans un carnet. Puis écoutez la radio en luxembourgeois : vous les entendrez très vite.', de: 'Tipp: Lesen Sie die Sätze laut. Schreiben Sie die Wörter in ein Heft. Hören Sie dann luxemburgisches Radio: Sie hören sie sehr schnell wieder.', en: 'Tip: read the sentences out loud. Write the words in a notebook. Then listen to Luxembourgish radio: you will hear them again very soon.' },
  livre: { lb: 'Fir weider ze goen', fr: 'Pour aller plus loin', de: 'Zum Weiterlernen', en: 'To go further' },
  livreTxt: { lb: 'D\'Buch „Meng éischt dausend Wierder op Lëtzebuergesch" (Editions Schortgen, Iwwersetzung: Jacqui Zimmer) ass e schéine Begleeder, mat Biller fir all Wuert. Et gëtt et an de Librairien zu Lëtzebuerg. De Challenge benotzt seng eege Lëscht a seng eege Sätz.',
    fr: 'Le livre « Meng éischt dausend Wierder op Lëtzebuergesch » (Editions Schortgen, adaptation de Jacqui Zimmer) est un bon compagnon, avec une image pour chaque mot. On le trouve en librairie au Luxembourg. Le challenge utilise sa propre liste et ses propres phrases.',
    de: 'Das Buch „Meng éischt dausend Wierder op Lëtzebuergesch" (Editions Schortgen, übersetzt von Jacqui Zimmer) ist ein schöner Begleiter, mit einem Bild zu jedem Wort. Es ist in Luxemburger Buchhandlungen erhältlich. Die Challenge nutzt eine eigene Liste und eigene Sätze.',
    en: 'The book "Meng éischt dausend Wierder op Lëtzebuergesch" (Editions Schortgen, translated by Jacqui Zimmer) is a great companion, with a picture for every word. It is available in bookshops in Luxembourg. The challenge uses its own list and its own sentences.' },
  livreLien: { lb: 'D\'Buch op der Säit vun den Editions Schortgen', fr: 'Le livre sur le site des Editions Schortgen', de: 'Das Buch auf der Website der Editions Schortgen', en: 'The book on the Editions Schortgen website' },
  lancement: { lb: 'Firwat dëse Challenge? Liest den Artikel', fr: 'Pourquoi ce challenge ? Lire l\'article', de: 'Warum diese Challenge? Zum Artikel', en: 'Why this challenge? Read the article' },
  bientot: { lb: 'De Challenge fänkt e Freideg, den 1. Januar 2027 un. Déi éischt dräi Wierder kommen dee Moien.', fr: 'Le challenge commence le vendredi 1er janvier 2027. Les trois premiers mots arrivent ce matin-là.', de: 'Die Challenge beginnt am Freitag, 1. Januar 2027. Die ersten drei Wörter kommen an diesem Morgen.', en: 'The challenge starts on Friday 1 January 2027. The first three words arrive that morning.' },
  programme: { lb: 'D\'Themen vum Joer', fr: 'Les thèmes de l\'année', de: 'Die Themen des Jahres', en: 'The themes of the year' },
  fini: { lb: 'Bravo! De Challenge 2027 ass eriwwer: 1.095 Wierder.', fr: 'Bravo ! Le Challenge 2027 est terminé : 1 095 mots.', de: 'Bravo! Die Challenge 2027 ist vorbei: 1.095 Wörter.', en: 'Well done! Challenge 2027 is over: 1,095 words.' },
  sourcesTxt: { lb: 'D\'Wierder, d\'Sätz an d\'Iwwersetzunge sinn vu Kuck mol!. Fir d\'Schreifweis an d\'Aussprooch: de Lëtzebuerger Online Dictionnaire (lod.lu).', fr: 'Les mots, les phrases et les traductions sont de Kuck mol!. Pour l\'orthographe et la prononciation : le dictionnaire officiel en ligne (lod.lu).', de: 'Wörter, Sätze und Übersetzungen stammen von Kuck mol!. Für Schreibweise und Aussprache: das offizielle Online-Wörterbuch (lod.lu).', en: 'Words, sentences and translations are by Kuck mol!. For spelling and pronunciation: the official online dictionary (lod.lu).' },
  datum: { lb: 'D\'Datum op Lëtzebuergesch', fr: 'La date en luxembourgeois', de: 'Das Datum auf Luxemburgisch', en: 'The date in Luxembourgish' },
  ausgeschriwwen: { lb: 'Ausgeschriwwen', fr: 'En toutes lettres', de: 'Ausgeschrieben', en: 'In words' },
  regelDatum: { lb: ['Bis 19 kritt d\'Zuel -t: den zweeten, den nonzéngten.', 'Vun 20 un kritt se -st: den zwanzegsten, den drëssegsten.', 'De Schluss -en bleift virun engem Vokal oder virun n, d, t, z, h: den éischten Abrëll, den zweeten Dezember. Soss fält den -n ewech: den éischte Januar.', 'Den Artikel: „den" virun engem Vokal oder virun n, d, t, z, h (den aachten), soss „de" (de véierten).', 'D\'Joer seet een an engem Wuert: {{JOER}}.'],
    fr: ['Jusqu\'à 19, le nombre prend -t : den zweeten (le 2), den nonzéngten (le 19).', 'À partir de 20, il prend -st : den zwanzegsten (le 20), den drëssegsten (le 30).', 'La fin -en reste devant une voyelle ou devant n, d, t, z, h : den éischten Abrëll (le 1er avril), den zweeten Dezember. Sinon, le -n tombe : den éischte Januar (le 1er janvier).', 'L\'article : « den » devant une voyelle ou devant n, d, t, z, h (den aachten, le 8), sinon « de » (de véierten, le 4).', 'L\'année se dit en un seul mot : {{JOER}}.'],
    de: ['Bis 19 bekommt die Zahl -t: den zweeten (der 2.), den nonzéngten (der 19.).', 'Ab 20 bekommt sie -st: den zwanzegsten (der 20.), den drëssegsten (der 30.).', 'Die Endung -en bleibt vor einem Vokal oder vor n, d, t, z, h: den éischten Abrëll (der 1. April), den zweeten Dezember. Sonst fällt das -n weg: den éischte Januar (der 1. Januar).', 'Der Artikel: „den" vor einem Vokal oder vor n, d, t, z, h (den aachten, der 8.), sonst „de" (de véierten, der 4.).', 'Das Jahr sagt man in einem Wort: {{JOER}}.'],
    en: ['Up to 19, the number takes -t: den zweeten (the 2nd), den nonzéngten (the 19th).', 'From 20, it takes -st: den zwanzegsten (the 20th), den drëssegsten (the 30th).', 'The ending -en stays before a vowel or before n, d, t, z, h: den éischten Abrëll (1 April), den zweeten Dezember. Otherwise the -n drops: den éischte Januar (1 January).', 'The article: "den" before a vowel or before n, d, t, z, h (den aachten, the 8th), otherwise "de" (de véierten, the 4th).', 'The year is said as one word: {{JOER}}.'] },
  accVoir: { lb: 'All d\'Wierder', fr: 'Voir tous les mots', de: 'Alle Wörter', en: 'See all the words' },
  accTitre: { lb: 'Challenge 2027: d\'Wierder vun haut', fr: 'Challenge 2027 : les mots du jour', de: 'Challenge 2027: die Wörter von heute', en: 'Challenge 2027: today\'s words' },
  accAvant: { lb: '1.000 Wierder an engem Joer, dräi pro Dag. Start e Freideg, den 1. Januar.', fr: '1 000 mots en un an, trois par jour. Départ le vendredi 1er janvier.', de: '1.000 Wörter in einem Jahr, drei pro Tag. Start am Freitag, 1. Januar.', en: '1,000 words in one year, three a day. Starts on Friday 1 January.' },
  accDecouvrir: { lb: 'De Challenge entdecken', fr: 'Découvrir le challenge', de: 'Die Challenge entdecken', en: 'Discover the challenge' }
};


/* Le mot de l'année du Zenter fir d'Lëtzebuerger Sprooch (ZLS). Source : communiqué du 28/12/2026. */
const WVJ = {
  titre: { lb: 'D\'Wuert vum Joer 2026: Hëtztwell', fr: 'Le mot de l\'année 2026 : Hëtztwell', de: 'Das Wort des Jahres 2026: Hëtztwell', en: 'Word of the year 2026: Hëtztwell' },
  intro: { lb: 'Den Zenter fir d\'Lëtzebuerger Sprooch (ZLS) huet d\'Wuert vum Joer 2026 gewielt: d\'Hëtztwell. Et kënnt vun Hëtzt a Well. Am Summer 2026 war et bal 40 Grad, de wäermste Summer zënter 1947.',
    fr: 'Le Zenter fir d\'Lëtzebuerger Sprooch (ZLS, le centre de la langue luxembourgeoise) a choisi le mot de l\'année 2026 : Hëtztwell, la vague de chaleur. Le mot vient de Hëtzt (chaleur) et Well (vague). L\'été 2026 a approché les 40 degrés : l\'été le plus chaud depuis 1947.',
    de: 'Das Zenter fir d\'Lëtzebuerger Sprooch (ZLS, das Zentrum für die luxemburgische Sprache) hat das Wort des Jahres 2026 gewählt: Hëtztwell, die Hitzewelle. Das Wort besteht aus Hëtzt (Hitze) und Well (Welle). Im Sommer 2026 waren es fast 40 Grad: der heißeste Sommer seit 1947.',
    en: 'The Zenter fir d\'Lëtzebuerger Sprooch (ZLS, the centre for the Luxembourgish language) has chosen the word of the year 2026: Hëtztwell, heatwave. It combines Hëtzt (heat) and Well (wave). Summer 2026 came close to 40 degrees: the hottest summer since 1947.' },
  /* Genre et pluriel vérifiés dans le LOD (lod.lu) */
  top: [
    { lb: 'Hëtztwell', type: 'f', pl: 'Hëtztwellen', fr: 'la vague de chaleur', de: 'die Hitzewelle', en: 'heatwave',
      ex: { lb: 'Am Juli hat Lëtzebuerg eng laang Hëtztwell.', fr: 'En juillet, le Luxembourg a connu une longue vague de chaleur.', de: 'Im Juli hatte Luxemburg eine lange Hitzewelle.', en: 'In July, Luxembourg had a long heatwave.' } },
    { lb: 'Logementskris', type: 'f', pl: 'Logementskrisen', fr: 'la crise du logement', de: 'die Wohnungskrise', en: 'housing crisis',
      ex: { lb: 'Wéinst der Logementskris sinn d\'Loyeren ze héich.', fr: 'À cause de la crise du logement, les loyers sont trop élevés.', de: 'Wegen der Wohnungskrise sind die Mieten zu hoch.', en: 'Because of the housing crisis, rents are too high.' } },
    { lb: 'Cyberattack', type: 'f', pl: 'Cyberattacken', fr: 'la cyberattaque', de: 'der Cyberangriff', en: 'cyberattack',
      ex: { lb: 'No der Cyberattack war de Site net méi erreechbar.', fr: 'Après la cyberattaque, le site n\'était plus accessible.', de: 'Nach dem Cyberangriff war die Website nicht mehr erreichbar.', en: 'After the cyberattack, the website was down.' } },
    { lb: 'hybrid', type: 'adj', pl: '', fr: 'hybride', de: 'hybrid', en: 'hybrid',
      ex: { lb: 'Ech schaffe hybrid: zwee Deeg doheem, dräi Deeg am Büro.', fr: 'Je travaille en hybride : deux jours à la maison, trois jours au bureau.', de: 'Ich arbeite hybrid: zwei Tage zu Hause, drei Tage im Büro.', en: 'I work hybrid: two days at home, three days at the office.' } },
    { lb: 'Affenhëtzt', type: 'f', pl: '', fr: 'la chaleur étouffante', de: 'die Affenhitze', en: 'sweltering heat',
      ex: { lb: 'Haut ass eng Affenhëtzt, mir bleiwen dobannen.', fr: 'Aujourd\'hui, il fait une chaleur étouffante : nous restons à l\'intérieur.', de: 'Heute ist eine Affenhitze, wir bleiben drinnen.', en: 'It\'s boiling hot today, so we\'re staying inside.' } }],
  top5: { lb: 'Déi fënnef Wierder vum Palmarès', fr: 'Les cinq mots du palmarès', de: 'Die fünf Wörter der Rangliste', en: 'The top five words' },
  wei: { lb: 'Wéi gëtt d\'Wuert gewielt? Jiddereen dierf e Wuert virschloen, bis Enn November: um Walfer Bicherdeeg oder online. 2026 waren et 750 Virschléi. Eng Jury mat Journalisten (100,7, RTL, Tageblatt, Wort) an dem Sproochekommissär wielt dono d\'Wuert.',
    fr: 'Comment le mot est-il choisi ? Tout le monde peut proposer un mot jusqu\'à fin novembre, aux Walfer Bicherdeeg (le salon du livre de Walferdange) ou en ligne. En 2026, il y a eu 750 propositions. Un jury de journalistes (100,7, RTL, Tageblatt, Wort), avec le commissaire à la langue luxembourgeoise, choisit ensuite le mot.',
    de: 'Wie wird das Wort gewählt? Jeder darf bis Ende November ein Wort vorschlagen: bei den Walfer Bicherdeeg (der Buchmesse in Walferdingen) oder online. 2026 gab es 750 Vorschläge. Eine Jury aus Journalisten (100,7, RTL, Tageblatt, Wort) und dem Kommissar für die luxemburgische Sprache wählt dann das Wort.',
    en: 'How is the word chosen? Anyone can suggest a word until the end of November, at the Walfer Bicherdeeg (the Walferdange book fair) or online. In 2026 there were 750 suggestions. A jury of journalists (100,7, RTL, Tageblatt, Wort), with the commissioner for the Luxembourgish language, then picks the word.' },
  avant: { lb: 'Déi lescht Joren: Trounwiessel (2025), Presidententrick (2024), KI (2023), Ukrainkrich (2022), boosteren (2021), Corona (2020).',
    fr: 'Les années précédentes : Trounwiessel (2025), Presidententrick (2024), KI (2023), Ukrainkrich (2022), boosteren (2021), Corona (2020).',
    de: 'Die letzten Jahre: Trounwiessel (2025), Presidententrick (2024), KI (2023), Ukrainkrich (2022), boosteren (2021), Corona (2020).',
    en: 'Previous years: Trounwiessel (2025), Presidententrick (2024), KI (2023), Ukrainkrich (2022), boosteren (2021), Corona (2020).' },
  suite: { lb: 'D\'Wuert vum Joer 2027? Mir halen Iech um Lafenden. A wien weess: vläicht schléit e Lieser vu Kuck mol! dat nächst Wuert vir!',
    fr: 'Le mot de l\'année 2027 ? Nous vous tiendrons au courant. Et qui sait : un lecteur de Kuck mol! proposera peut-être le prochain !',
    de: 'Das Wort des Jahres 2027? Wir halten Sie auf dem Laufenden. Und wer weiß: Vielleicht schlägt ein Leser von Kuck mol! das nächste vor!',
    en: 'Word of the year 2027? We\'ll keep you posted. And who knows: maybe a Kuck mol! reader will suggest the next one!' },
  liens: { lb: ['D\'Ukënnegung vum ZLS', 'Coursen um INL (Institut national des langues)', 'D\'Wierder am LOD'], fr: ['L\'annonce du ZLS', 'Les cours de l\'INL (Institut national des langues)', 'Les mots dans le LOD, le dictionnaire officiel'],
    de: ['Die Mitteilung des ZLS', 'Kurse am INL (Institut national des langues)', 'Die Wörter im LOD, dem offiziellen Wörterbuch'], en: ['The ZLS announcement', 'Courses at the INL (Institut national des langues)', 'The words in the LOD, the official dictionary'] }
};
const WVJ_LIENS = ['https://zls.gouvernement.lu/lb/actualites.gouvernement2024%2Blb%2Bactualites%2Btoutes_actualites%2Bcommuniques%2B2026%2B12-decembre%2B28-wuert-vum-joer.html', 'https://www.inll.lu/', 'https://lod.lu/'];

/* ---------- Lecture des fichiers de mots ---------- */
function lire(){
  const mois = [], vus = new Map();
  if (!fs.existsSync(DOSSIER)) return mois;
  for (let m = 1; m <= 12; m++) {
    const ym = '2027-' + String(m).padStart(2, '0'), f = path.join(DOSSIER, ym + '.txt');
    if (!fs.existsSync(f)) break;   /* les mois sont préparés dans l'ordre */
    const lignes = fs.readFileSync(f, 'utf8').split(/\r?\n/).map(x => x.trim()).filter(x => x && x[0] !== '#' && x[0] !== '%');
    const nb = joursDuMois(2027, m);
    if (lignes.length !== nb * 3) throw new Error('_challenge/' + ym + '.txt : ' + lignes.length + ' mots au lieu de ' + nb * 3 + ' (3 par jour)');
    const jours = [];
    lignes.forEach((ligne, i) => {
      const c = ligne.split('|').map(x => x.trim());
      if (c.length !== 10) throw new Error('_challenge/' + ym + '.txt, mot ' + (i + 1) + ' : ' + c.length + ' champs au lieu de 10 : ' + ligne);
      if (!TYPES.includes(c[0])) throw new Error('_challenge/' + ym + '.txt, mot ' + (i + 1) + ' : type inconnu « ' + c[0] + ' »');
      if (c.some((x, k) => !x && k !== 2)) throw new Error('_challenge/' + ym + '.txt, mot ' + (i + 1) + ' : champ vide');
      const cle = c[1].toLowerCase() + '|' + (NOMS.includes(c[0]) ? 'nom' : c[0]);
      if (vus.has(cle)) throw new Error('Mot en double : « ' + c[1] + ' » (' + vus.get(cle) + ' et ' + ym + ')');
      vus.set(cle, ym);
      const d = Math.floor(i / 3);
      if (!jours[d]) jours[d] = { date: ym + '-' + String(d + 1).padStart(2, '0'), mots: [] };
      jours[d].mots.push({ type: c[0], lb: c[1], forme: c[2] === '-' ? '' : c[2], fr: c[3], de: c[4], en: c[5], ex: { lb: c[6], fr: c[7], de: c[8], en: c[9] } });
    });
    mois.push({ ym, n: m, theme: THEMES[m - 1], jours });
  }
  return mois;
}

module.exports = function fabriquer(ctx){
  const { LANGS, SITE, esc, att, habiller, ecrire, R, jsonld, articleUrl } = ctx;
  const mois = lire();
  const maintenant = process.env.KM_JOUR ? Date.parse(process.env.KM_JOUR) : Date.now();
  const tous = [].concat(...mois.map(m => m.jours));
  const visibles = tous.filter(j => sortie(j.date) <= maintenant);
  const auj = visibles[visibles.length - 1] || null;
  const nbMots = visibles.length * 3;
  const pageUrl = l => (l === LANGS[0] ? '/' : '/' + l + '/') + SLUG[l];
  const tr = (k, l) => T[k][l];
  const avant = maintenant < sortie(DEBUT);
  if (!avant && tous.length && !auj) throw new Error('Challenge : aucun mot pour aujourd\'hui');
  /* Mots manquants : si le dernier mois préparé est déjà publié, le signaler dans les journaux de la construction */
  if (!avant && auj && auj.date === tous[tous.length - 1].date && auj.date < FIN) console.log('ATTENTION Challenge 2027 : plus de mots préparés après le ' + auj.date);

  const motLb = m => { const a = article(m.type, m.lb); return (a ? '<span class="ch-art">' + esc(a) + (a.endsWith('\'') ? '' : ' ') + '</span>' : '') + esc(m.lb); };
  const traduction = (m, l) => l === 'lb' ? ['fr', 'de', 'en'].map(x => '<span><b>' + x.toUpperCase() + '</b> ' + esc(m[x]) + '</span>').join('') : '<span>' + esc(m[l]) + '</span>';
  const forme = (m, l) => !m.forme ? '' : m.type === 'v' ? '<span class="ch-forme">' + esc(tr('pc', l)) + dp(l) + '<b lang="lb">' + esc(m.forme) + '</b></span>' :
    NOMS.includes(m.type) ? '<span class="ch-forme">' + esc(tr('pl', l)) + dp(l) + '<b lang="lb">d\'' + esc(m.forme) + '</b></span>' : '<span class="ch-forme" lang="lb">' + esc(m.forme) + '</span>';
  const etiquette = (m, l) => '<span class="ch-g ch-g-' + m.type + '" title="' + att(ETIQ[m.type][l]) + '">' + esc(NOMS.includes(m.type) ? COURT[m.type] : ETIQ[m.type][l]) + '</span>';

  /* Une carte de mot, en grand (mots du jour) */
  const carteMot = (m, l) => '<li class="ch-mot ch-t-' + m.type + '"><div class="ch-mot-tete">' + etiquette(m, l) + '<p class="ch-lb" lang="lb">' + motLb(m) + '</p></div>' +
    '<p class="ch-tr">' + traduction(m, l) + '</p>' + forme(m, l) +
    '<div class="ch-ex"><p lang="lb">' + esc(m.ex.lb) + '</p>' + (l === 'lb' ? iwwersetzung(m.ex) : '<p class="ch-ex-tr">' + esc(m.ex[l]) + '</p>') + '</div></li>';
  /* Une ligne de mot, en petit (révision, archives) */
  const ligneMot = (m, l) => '<li>' + etiquette(m, l) + '<span class="ch-l-lb" lang="lb">' + motLb(m) + '</span><span class="ch-l-tr">' + esc(l === 'lb' ? m.fr + ' · ' + m.de + ' · ' + m.en : m[l]) + '</span></li>';
  const ancre = j => 'd-' + j.date;

  /* La date du jour en toutes lettres, avec la règle */
  const tradDate = { fr: iso => 'Nous sommes le ' + dateTxt(iso, 'fr', true) + '.', de: iso => 'Heute ist ' + dateTxt(iso, 'de', true) + '.', en: iso => 'Today is ' + dateTxt(iso, 'en', true) + '.' };
  const blocDate = (j, l) => '<div class="ch-datum"><span class="ch-etiq">' + esc(tr('datum', l)) + '</span><p class="ch-datum-lb" lang="lb">Haut ass ' + esc(dateLettres(j.date, true, true)) + '.</p>' +
    '<p class="ch-datum-ch" lang="lb">' + esc(dateTxt(j.date, 'lb', true)) + '</p>' + (l === 'lb' ? iwwersetzung({ fr: tradDate.fr(j.date), de: tradDate.de(j.date), en: tradDate.en(j.date) }) : '<p class="ch-datum-tr">' + esc(tradDate[l](j.date)) + '</p>') +
    '<details class="ch-regle"><summary>' + esc(l === 'lb' ? 'Wéi seet een den Datum?' : l === 'fr' ? 'La règle de la date' : l === 'de' ? 'Die Regel für das Datum' : 'The date rule') + '</summary><ul>' + T.regelDatum[l].map(x => '<li>' + esc(x) + '</li>').join('') + '</ul></details></div>';
  function corps(l){
    let h = '';
    if (avant || !auj) {
      h += '<section class="ch-bloc ch-bientot"><p class="ch-grand">' + esc(tr('bientot', l)) + '</p></section>';
    } else {
      const p = parts(auj.date), num = visibles.length, pc = Math.min(100, Math.round(nbMots / TOTAL * 100));
      const m = mois[p.m - 1];
      h += '<section class="ch-bloc ch-progres" aria-label="' + att(tr('dag', l)) + '"><div class="ch-chiffres"><span><b>' + num + '</b> / 365 · ' + esc(tr('dag', l)) + '</span><span><b>' + nbMots + '</b> / ' +
        (l === 'en' ? '1,095' : l === 'fr' ? '1 095' : '1.095') + ' ' + esc(tr('wierder', l)) + '</span></div><div class="ch-barre"><i style="width:' + pc + '%"></i></div>' +
        (auj.date === FIN ? '<p class="ch-grand">' + esc(tr('fini', l)) + '</p>' : '') + '</section>';
      h += '<section class="ch-bloc ch-auj" id="haut"><h2><span lang="lb">' + esc(T.haut.lb) + '</span>' + (l === 'lb' ? '' : '<small>' + esc(tr('haut', l)) + '</small>') + '</h2>' +
        '<p class="ch-quand"><time datetime="' + auj.date + '">' + esc(dateTxt(auj.date, l, true)) + '</time> · ' + esc(tr('theme', l)) + dp(l) + '<span lang="lb">' + esc(m.theme.lb) + '</span>' + (l === 'lb' ? '' : ' (' + esc(m.theme[l]) + ')') + '</p>' +
        '<ul class="ch-cartes">' + auj.mots.map(x => carteMot(x, l)).join('') + '</ul>' + blocDate(auj, l) + '</section>';
      /* Le dimanche : révision des 7 derniers jours (21 mots) */
      if (p.js === 0) {
        const semaine = visibles.slice(-7);
        h += '<section class="ch-bloc ch-rev"><h2><span lang="lb">' + esc(T.revision.lb) + '</span>' + (l === 'lb' ? '' : '<small>' + esc(tr('revision', l)) + '</small>') + '</h2><p>' + esc(tr('revLede', l)) + '</p>' +
          '<ul class="ch-liste ch-liste-rev">' + [].concat(...semaine.map(j => j.mots)).map(x => ligneMot(x, l)).join('') + '</ul></section>';
      }
    }
    /* Le mot de l'année : en haut avant le départ, puis en bas, juste avant « Fir weider ze goen » */
    const motAnnee = '<section class="ch-bloc ch-wvj"><h2><span class="lv-ico-titre" aria-hidden="true">🏆</span>' + esc(WVJ.titre[l]) + '</h2><p>' + esc(WVJ.intro[l]) + '</p>' +
      '<p class="ch-sous">' + esc(WVJ.top5[l]) + '</p><ol class="ch-top5">' + WVJ.top.map(x => '<li><div class="ch-top5-tete">' + etiquette(x, l) + '<b lang="lb">' + motLb(x) + '</b><span class="ch-top5-tr">' + esc(l === 'lb' ? x.fr + ' · ' + x.de + ' · ' + x.en : x[l]) + '</span>' +
        (x.pl ? '<span class="ch-forme">' + esc(tr('pl', l)) + dp(l) + '<b lang="lb">d\'' + esc(x.pl) + '</b></span>' : '') + '</div><div class="ch-ex"><p lang="lb">' + esc(x.ex.lb) + '</p>' + (l === 'lb' ? iwwersetzung(x.ex) : '<p class="ch-ex-tr">' + esc(x.ex[l]) + '</p>') + '</div></li>').join('') + '</ol>' +
      '<p>' + esc(WVJ.wei[l]) + '</p><p class="ch-astuce">' + esc(WVJ.avant[l]) + '</p><p><b>' + esc(WVJ.suite[l]) + '</b></p>' +
      '<ul class="ch-liens">' + WVJ.liens[l].map((t, i) => '<li><a href="' + att(WVJ_LIENS[i]) + '" target="_blank" rel="noopener">' + esc(t) + '</a></li>').join('') + '</ul></section>';
    if (avant || !auj) h += motAnnee;
    /* Mode d'emploi */
    h += '<section class="ch-bloc ch-regles"><h2>' + esc(tr('wei', l)) + '</h2><ul>' + T.regles[l].map(x => '<li>' + esc(x) + '</li>').join('') + '</ul>' +
      '<p class="ch-legende"><span class="ch-g ch-g-m">m</span> ' + esc(ETIQ.m[l]) + ' <span class="ch-g ch-g-f">f</span> ' + esc(ETIQ.f[l]) + ' <span class="ch-g ch-g-n">n</span> ' + esc(ETIQ.n[l]) + '</p>' +
      '<p class="ch-astuce">' + esc(tr('astuce', l)) + '</p></section>';
    /* Archives : tous les jours publiés, par mois, le plus récent d'abord */
    if (visibles.length) {
      h += '<section class="ch-bloc ch-archives"><h2>' + esc(tr('archiv', l)) + '</h2>';
      mois.slice().reverse().forEach(m => {
        const js = m.jours.filter(j => visibles.includes(j));
        if (!js.length) return;
        const ouvert = auj && m.n === parts(auj.date).m;
        h += '<details class="ch-mois"' + (ouvert ? ' open' : '') + '><summary><span>' + esc(MOIS[l][m.n - 1]) + ' 2027</span><span lang="lb">' + esc(m.theme.lb) + '</span>' + (l === 'lb' ? '' : '<small>' + esc(m.theme[l]) + '</small>') + '<em>' + js.length * 3 + ' ' + esc(tr('wierder', l)) + '</em></summary>' +
          js.slice().reverse().map(j => '<div class="ch-jour" id="' + ancre(j) + '"><h3><time datetime="' + j.date + '">' + esc(dateTxt(j.date, l, true)) + '</time> <small lang="lb" title="' + att(tr('ausgeschriwwen', l)) + '">' + esc(dateLettres(j.date, false)) + '</small></h3><ul class="ch-liste">' + j.mots.map(x => ligneMot(x, l)).join('') + '</ul></div>').join('') + '</details>';
      });
      h += '</section>';
    }
    /* Les thèmes de l'année */
    h += '<section class="ch-bloc ch-themes"><h2>' + esc(tr('programme', l)) + '</h2><ol>' + THEMES.map((th, i) => '<li' + (auj && parts(auj.date).m === i + 1 ? ' class="ch-actuel"' : '') + '><b>' + esc(MOIS[l][i]) + '</b><span lang="lb">' + esc(th.lb) + '</span>' + (l === 'lb' ? '' : '<small>' + esc(th[l]) + '</small>') + '</li>').join('') + '</ol></section>';
    if (!(avant || !auj)) h += motAnnee;
    /* Le livre, et l'article de lancement */
    const art = articleUrl(ARTICLE, l);
    h += '<section class="ch-bloc ch-livre"><h2>' + esc(tr('livre', l)) + '</h2><p>' + esc(tr('livreTxt', l)) + '</p><p><a href="'+'https://editions-schortgen.lu/buch/meng-eischt-dausend-wierder-op-letzebuergesch-zimmer-jacqui/'+'" target="_blank" rel="noopener">' + esc(tr('livreLien', l)) + '</a></p>' + (art ? '<p><a href="' + att(art) + '">' + esc(tr('lancement', l)) + '</a></p>' : '') + '</section>';
    h += '<section class="lv-sources"><p>' + esc(tr('sourcesTxt', l)).replace('lod.lu', '<a href="https://lod.lu/" target="_blank" rel="noopener">lod.lu</a>') + '</p></section>';
    return h;
  }

  LANGS.forEach(l => {
    const autres = {}; LANGS.forEach(x => { autres[x] = pageUrl(x); });
    const ici = SITE + pageUrl(l);
    const titreDoc = tr('titre', l) + ' - Kuck mol!';
    const seo = ['<title>' + esc(titreDoc) + '</title>', '<meta name="description" content="' + att(tr('desc', l)) + '">', '<link rel="canonical" href="' + ici + '">']
      .concat(LANGS.map(x => '<link rel="alternate" hreflang="' + x + '" href="' + SITE + pageUrl(x) + '">'))
      .concat(['<link rel="alternate" hreflang="x-default" href="' + SITE + pageUrl(LANGS[0]) + '">', '<meta property="og:type" content="website">', '<meta property="og:site_name" content="Kuck mol!">',
        '<meta property="og:url" content="' + ici + '">', '<meta property="og:title" content="' + att(titreDoc) + '">', '<meta property="og:description" content="' + att(tr('desc', l)) + '">',
        '<meta property="og:image" content="' + SITE + '/og-image.png">', '<meta name="twitter:card" content="summary_large_image">']).join('\n');
    /* Données structurées : la page, et les mots du mois en cours comme termes définis */
    const duMois = auj ? mois[parts(auj.date).m - 1].jours.filter(j => visibles.includes(j)) : [];
    const graphe = [{ '@type': 'WebSite', '@id': SITE + '/#site', url: SITE + '/', name: 'Kuck mol!' },
      { '@type': 'WebPage', '@id': ici, url: ici, name: tr('titre', l), description: tr('desc', l), inLanguage: l, isPartOf: { '@id': SITE + '/#site' }, about: { '@type': 'Language', name: 'Luxembourgish', alternateName: 'lb' } }];
    if (duMois.length) graphe.push({ '@type': 'DefinedTermSet', '@id': ici + '#mots', name: tr('titre', l), inLanguage: 'lb',
      hasDefinedTerm: [].concat(...duMois.map(j => j.mots.map(x => ({ '@type': 'DefinedTerm', name: (article(x.type, x.lb) ? article(x.type, x.lb).replace(/([^'])$/, '$1 ') : '') + x.lb, description: l === 'lb' ? x.fr + ' / ' + x.de + ' / ' + x.en : x[l], url: ici + '#' + ancre(j) })))) });
    let h = R('modeles/challenge.html').replace('<!--SEO-->', seo).replace('<!--JSONLD-->', jsonld(graphe));
    h = h.replace('<!--H1-->', esc(tr('h1', l))).replace('<!--LEDE-->', esc(tr('lede', l))).replace('<!--MAJ-->', auj ? '<time datetime="' + auj.date + '">' + esc(dateTxt(auj.date, l, true)) + '</time>' : '').replace('<!--ANCIEN-->', '')
      .replace('<!--CORPS-->', corps(l)).replace('href="{{challenge}}" data-i18n="nav_challenge">', 'href="{{challenge}}" aria-current="page" data-i18n="nav_challenge">');
    h = habiller(h, l, autres);
    ecrire((l === LANGS[0] ? '' : l + '/') + SLUG[l], 'index.html', h, 'modeles/challenge.html, challenge/page.js ou _challenge/');
  });

  const u = {}; LANGS.forEach(l => { u[l] = pageUrl(l); });
  /* Bloc pour la page d'accueil */
  const accueil = l => '<div class="acc-carte acc-ch"><h2>' + esc(tr('accTitre', l)) + '</h2>' + (avant || !auj ? '<p>' + esc(tr('accAvant', l)) + '</p><a class="btn btn-amber" href="' + u[l] + '">' + esc(tr('accDecouvrir', l)) + '</a>' :
    '<p class="acc-quand">' + esc(dateTxt(auj.date, l, true)) + '</p><ul class="acc-mots">' + auj.mots.map(m => '<li>' + etiquette(m, l) + '<b lang="lb">' + motLb(m) + '</b><span>' + esc(l === 'lb' ? m.fr : m[l]) + '</span></li>').join('') + '</ul>' +
    '<a class="btn btn-amber" href="' + u[l] + '">' + esc(tr('accVoir', l)) + '</a>') + '</div>';
  return { maj: auj ? auj.date : '2026-12-30', u, accueil, nbJours: tous.length };
};
module.exports.SLUG = SLUG;
module.exports.lire = lire;
module.exports.dateLettres = dateLettres;
module.exports.joerLettres = joerLettres;
/* Ligne de l'année : calculée à chaque construction (année en cours et suivante), rien à changer au Nouvel An */
const anCourant = Number((process.env.KM_JOUR ? new Date(process.env.KM_JOUR) : new Date()).toLocaleDateString('en-CA', { timeZone: 'Europe/Luxembourg' }).slice(0, 4));
const ligneJoer = anCourant + ' = ' + joerLettres(anCourant) + ', ' + (anCourant + 1) + ' = ' + joerLettres(anCourant + 1);
Object.keys(T.regelDatum).forEach(l => { T.regelDatum[l] = T.regelDatum[l].map(x => x.replace('{{JOER}}', ligneJoer)); });
module.exports.REGEL_DATUM = T.regelDatum;
module.exports.iwwersetzung = iwwersetzung;   /* pour vérifier les fichiers sans construire le site */
