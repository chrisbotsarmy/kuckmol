/* Kuck mol! - fabrique la page « Haut zu Lëtzebuerg » dans les 4 langues, à partir de _live/donnees.json.
   Appelé par build.js. Tout est calculé à partir de la date de collecte (pas de l'heure de construction),
   pour que la publication programmée du blog ne modifie pas cette page sans nouvelles données. */
const fs = require('fs'), path = require('path');

const CH = require('../challenge/page.js');
const SLUG = { lb: 'haut-zu-letzebuerg/', fr: 'aujourd-hui-au-luxembourg/', de: 'heute-in-luxemburg/', en: 'today-in-luxembourg/' };

const JOURS = { lb: ['Sonndeg', 'Méindeg', 'Dënschdeg', 'Mëttwoch', 'Donneschdeg', 'Freideg', 'Samschdeg'],
  fr: ['dimanche', 'lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi'],
  de: ['Sonntag', 'Montag', 'Dienstag', 'Mittwoch', 'Donnerstag', 'Freitag', 'Samstag'],
  en: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'] };
const MOIS = { lb: ['Januar', 'Februar', 'Mäerz', 'Abrëll', 'Mee', 'Juni', 'Juli', 'August', 'September', 'Oktober', 'November', 'Dezember'],
  fr: ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre'],
  de: ['Januar', 'Februar', 'März', 'April', 'Mai', 'Juni', 'Juli', 'August', 'September', 'Oktober', 'November', 'Dezember'],
  en: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'] };
/* Article luxembourgeois devant une date : « de » si le nombre dit commence par v ou f, sinon « den » (règle du n) */
const artLB = j => [4, 5, 6, 7, 14, 15, 16, 17, 24, 25, 26, 27].includes(j) ? 'de' : 'den';
/* Règle du n (Eifeler Regel) devant un nombre : « an » reste « an » si le nombre dit commence par une voyelle ou n, d, t, z, h ; sinon « a » */
const INIT = ['n', 'e', 'z', 'd', 'v', 'f', 's', 's', 'a', 'n', 'z', 'e', 'z', 'd', 'v', 'f', 's', 's', 'u', 'n'], DIZ = { 2: 'z', 3: 'd', 4: 'v', 5: 'f', 6: 's', 7: 's', 8: 'a', 9: 'n' };
const initiale = n => n < 0 ? 'm' : n < 20 ? INIT[n] : (n % 10 === 0 ? DIZ[Math.floor(n / 10) % 10] || 'h' : INIT[n % 10]);
const anLB = n => /[aeiouéëändtzh]/.test(initiale(n)) ? 'an' : 'a';
const parts = iso => { const [a, m, j] = iso.slice(0, 10).split('-').map(Number); return { a, m, j, js: new Date(Date.UTC(a, m - 1, j)).getUTCDay() }; };
/* Date en toutes lettres. avecJour : avec le jour de la semaine ; annee : avec l'année ; art : article luxembourgeois */
function date(iso, l, o){
  o = o || {}; const p = parts(iso), mois = MOIS[l][p.m - 1], jour = JOURS[l][p.js];
  if (l === 'lb') return (o.avecJour ? jour + ', ' : '') + (o.art !== false ? artLB(p.j) + ' ' : '') + p.j + '. ' + mois + (o.annee ? ' ' + p.a : '');
  if (l === 'fr') return (o.avecJour ? jour + ' ' : '') + (p.j === 1 ? '1er' : p.j) + ' ' + mois + (o.annee ? ' ' + p.a : '');
  if (l === 'de') return (o.avecJour ? jour + ', ' : '') + p.j + '. ' + mois + (o.annee ? ' ' + p.a : '');
  return (o.avecJour ? jour + ' ' : '') + p.j + ' ' + mois + (o.annee ? ' ' + p.a : '');
}
const utc = iso => { const p = parts(iso); return Date.UTC(p.a, p.m - 1, p.j); };
const ecart = (de, a) => Math.round((utc(a) - utc(de)) / 864e5);
const jourLux = iso => new Date(iso).toLocaleDateString('en-CA', { timeZone: 'Europe/Luxembourg' });
const heureLux = iso => new Date(iso).toLocaleTimeString('fr-FR', { timeZone: 'Europe/Luxembourg', hour: '2-digit', minute: '2-digit' });

/* Noms des vacances scolaires (le calendrier source est en français) */
const VAC = [
  [/no[eë]l/i, { lb: 'Chrëschtvakanz', fr: 'vacances de Noël', de: 'Weihnachtsferien', en: 'Christmas holidays' }],
  [/carnaval/i, { lb: 'Fuesvakanz', fr: 'congé de Carnaval', de: 'Faschingsferien', en: 'carnival holidays' }],
  [/p[âa]ques/i, { lb: 'Ouschtervakanz', fr: 'vacances de Pâques', de: 'Osterferien', en: 'Easter holidays' }],
  [/pentec[ôo]te/i, { lb: 'Péngschtvakanz', fr: 'congé de la Pentecôte', de: 'Pfingstferien', en: 'Whitsun holidays' }],
  [/[ée]t[ée]/i, { lb: 'Summervakanz', fr: 'vacances d\'été', de: 'Sommerferien', en: 'summer holidays' }],
  [/toussaint/i, { lb: 'Allerhellegevakanz', fr: 'congé de la Toussaint', de: 'Allerheiligenferien', en: 'All Saints\' holidays' }]];
const nomVac = titre => { const v = VAC.find(x => x[0].test(titre)); return v ? v[1] : { lb: titre, fr: titre, de: titre, en: titre }; };


/* Petite icône du temps, déduite du nom donné par MeteoLux */
function icone(n){
  const t = [n.en, n.fr, n.de].filter(Boolean).join(' ').toLowerCase();
  const R = [[/thunder|orage|gewitter/, '⛈️'], [/(snow|neige|schnee).*(rain|pluie|regen)|(rain|pluie|regen).*(snow|neige|schnee)|schneeregen/, '🌨️'], [/snow|neige|schnee|hail|grêle|hagel/, '❄️'],
    [/shower|averse|schauer/, '🌦️'], [/rain|pluie|regen|drizzle|bruine|sprüh/, '🌧️'], [/fog|mist|brouillard|brume|nebel/, '🌫️'], [/overcast|couvert|bedeckt/, '☁️'],
    [/partly|few|peu nuageux|éclaircie|heiter|leicht bewölkt/, '🌤️'], [/cloud|nuage|nuageux|voilé|wolk|bewölkt/, '⛅'], [/clear|sun|soleil|dégagé|ensoleillé|klar|sonnig/, '☀️']];
  const r = R.find(x => x[0].test(t)); return r ? r[1] : '🌡️';
}

/* Textes de la page */
const T = {
  titre: { lb: 'Haut zu Lëtzebuerg: Wieder, Feierdeeg, Vakanz an Autobunnen op Lëtzebuergesch', fr: 'Aujourd\'hui au Luxembourg : météo, jours fériés, vacances et autoroutes en luxembourgeois', de: 'Heute in Luxemburg: Wetter, Feiertage, Ferien und Autobahnen auf Luxemburgisch', en: 'Today in Luxembourg: weather, holidays and motorways in Luxembourgish' },
  desc: { lb: 'D\'Wieder vu MeteoLux, den nächste Feierdag, d\'Schoulvakanz an d\'Kameraen vun den Autobunnen: all Stonn nei, mat de Wierder op Lëtzebuergesch.', fr: 'Météo MeteoLux, prochain jour férié, vacances scolaires et webcams des autoroutes : chaque heure, les infos du Luxembourg avec leurs mots en luxembourgeois.', de: 'Wetter von MeteoLux, nächster Feiertag, Schulferien und Autobahn-Webcams: stündlich aktuell, mit den Wörtern auf Luxemburgisch.', en: 'MeteoLux weather, next public holiday, school holidays and motorway webcams: updated every hour, with the words in Luxembourgish.' },
  h1: { lb: 'Haut zu Lëtzebuerg', fr: 'Aujourd\'hui au Luxembourg', de: 'Heute in Luxemburg', en: 'Today in Luxembourg' },
  lede: { lb: 'D\'Wieder, déi nächst Feierdeeg an d\'Autobunnen: all Stonn nei, mat de Wierder op Lëtzebuergesch. Esou léiert Dir d\'Sprooch mat dem Liewen vun haut.', fr: 'La météo, les prochains jours fériés et les autoroutes : chaque heure, des infos utiles avec leurs mots en luxembourgeois. Pour apprendre la langue avec la vie de tous les jours.', de: 'Wetter, die nächsten Feiertage und die Autobahnen: stündlich aktuell, mit den Wörtern auf Luxemburgisch. So lernen Sie die Sprache mit dem Alltag.', en: 'The weather, upcoming public holidays and the motorways: updated every hour, with the words in Luxembourgish. Learn the language through everyday life.' },
  maj: { lb: 'Aktualiséiert den', fr: 'Mis à jour le', de: 'Aktualisiert am', en: 'Updated' },
  a: { lb: 'um', fr: 'à', de: 'um', en: 'at' },
  ancien: { lb: 'Dës Donnéeë sinn net méi ganz frësch.', fr: 'Ces données ne sont plus toutes fraîches.', de: 'Diese Daten sind nicht mehr ganz aktuell.', en: 'This data is no longer fully up to date.' },
  sou: { lb: 'Sou seet een et', fr: 'En luxembourgeois', de: 'Auf Luxemburgisch', en: 'In Luxembourgish' },
  mots: { lb: 'D\'Wierder', fr: 'Les mots', de: 'Die Wörter', en: 'The words' },
  plus: { lb: 'Fir méi', fr: 'Pour aller plus loin', de: 'Mehr dazu', en: 'Go further' },
  source: { lb: 'Quell', fr: 'Source', de: 'Quelle', en: 'Source' },
  wieder: { lb: 'D\'Wieder', fr: 'La météo', de: 'Das Wetter', en: 'The weather' },
  elo: { lb: 'Elo zu Lëtzebuerg', fr: 'En ce moment à Luxembourg', de: 'Jetzt in Luxemburg', en: 'Now in Luxembourg' },
  vent: { lb: 'Wand', fr: 'Vent', de: 'Wind', en: 'Wind' },
  jour: { lb: 'Dag', fr: 'Jour', de: 'Tag', en: 'Day' },
  temps: { lb: 'Wieder', fr: 'Temps', de: 'Wetter', en: 'Weather' },
  pluie: { lb: 'Reen', fr: 'Pluie', de: 'Regen', en: 'Rain' },
  alerte: { lb: 'MeteoLux huet eng Warnung erausginn. Kuckt op meteolux.lu.', fr: 'MeteoLux a émis un avertissement. Consultez meteolux.lu.', de: 'MeteoLux hat eine Warnung herausgegeben. Siehe meteolux.lu.', en: 'MeteoLux has issued a warning. See meteolux.lu.' },
  fester: { lb: 'Feierdeeg a Vakanz', fr: 'Jours fériés et vacances', de: 'Feiertage und Ferien', en: 'Holidays' },
  prochains: { lb: 'Déi nächst Feierdeeg', fr: 'Les prochains jours fériés', de: 'Die nächsten Feiertage', en: 'Upcoming public holidays' },
  autob: { lb: 'D\'Autobunnen', fr: 'Les autoroutes en images', de: 'Die Autobahnen im Bild', en: 'The motorways in pictures' },
  autobLede: { lb: 'Bilder vun de Kameraen vum CITA, all Minutt nei. Dréckt op e Knäppchen, fir d\'Bild ze gesinn.', fr: 'Les images des caméras du CITA, renouvelées chaque minute. Appuyez sur un bouton pour voir l\'image.', de: 'Bilder der CITA-Kameras, jede Minute neu. Tippen Sie auf eine Schaltfläche, um das Bild zu sehen.', en: 'Pictures from the CITA cameras, refreshed every minute. Tap a button to see the picture.' },
  voir: { lb: 'Bild weisen', fr: 'Voir l\'image', de: 'Bild zeigen', en: 'Show picture' },
  kamera: { lb: 'Kamera', fr: 'caméra', de: 'Kamera', en: 'camera' },
  observer: { lb: 'Kuckt d\'Bild: wéi ee Saz passt?', fr: 'Regardez l\'image : quelle phrase correspond ?', de: 'Schauen Sie sich das Bild an: Welcher Satz passt?', en: 'Look at the picture: which sentence fits?' },
  sources: { lb: 'Quellen', fr: 'Sources', de: 'Quellen', en: 'Sources' },
  avert: { lb: 'Dës Säit gëtt all Stonn automatesch aktualiséiert. Si ass keen offiziellen Déngscht: fir Warnungen, kuckt op meteolux.lu an op cita.lu.', fr: 'Cette page est mise à jour automatiquement chaque heure. Ce n\'est pas un service officiel : pour les alertes, consultez meteolux.lu et cita.lu.', de: 'Diese Seite wird jede Stunde automatisch aktualisiert. Sie ist kein offizieller Dienst: Warnungen finden Sie auf meteolux.lu und cita.lu.', en: 'This page updates automatically every hour. It is not an official service: for warnings, see meteolux.lu and cita.lu.' },
  renvoi: { lb: 'Dräi nei Wierder all Moien: de Challenge 2027', fr: 'Trois nouveaux mots chaque matin : le Challenge 2027', de: 'Drei neue Wörter jeden Morgen: die Challenge 2027', en: 'Three new words every morning: Challenge 2027' },
  resTitre: { lb: 'Haut zu Lëtzebuerg', fr: 'Le Luxembourg en direct', de: 'Luxemburg live', en: 'Luxembourg live' },
  resVoir: { lb: 'Wieder, Feierdeeg an Autobunnen', fr: 'Météo, jours fériés et autoroutes', de: 'Wetter, Feiertage und Autobahnen', en: 'Weather, holidays and motorways' },
  indispo: { lb: 'Dës Informatioun ass grad net disponibel.', fr: 'Cette information est indisponible pour le moment.', de: 'Diese Information ist gerade nicht verfügbar.', en: 'This information is not available right now.' }
};

const SOURCES = [
  ['MeteoLux, Administration de la navigation aérienne', 'CC0', 'https://data.public.lu/fr/datasets/meteolux-api/'],
  ['Jours fériés légaux, Open Data Lëtzebuerg', 'CC0', 'https://data.public.lu/fr/datasets/jours-feries-legaux-au-luxembourg/'],
  ['Vacances et congés scolaires, EducDesign', 'CC0', 'https://data.public.lu/fr/datasets/vacances-et-conges-scolaires/'],
  ['Webcams CITA, Administration des ponts et chaussées', 'cita.lu', 'https://cita.lu/fr/faq.html']];

const CAMERAS = [['A1', 46], ['A3', 48], ['A4', 36], ['A6', 11], ['A7', 466], ['A13', 147]];

module.exports = function fabriquer(ctx){
  const { LANGS, SITE, esc, att, habiller, ecrire, R, jsonld, url } = ctx;
  const fichier = path.join(__dirname, '..', '_live', 'donnees.json');
  if (!fs.existsSync(fichier)) return null;
  const D = JSON.parse(fs.readFileSync(fichier, 'utf8'));
  const auj = jourLux(D.collecte);
  const pageUrl = l => (l === LANGS[0] ? '/' : '/' + l + '/') + SLUG[l];
  const tr = (k, l) => T[k][l];

  /* Bloc « phrase en luxembourgeois + traduction » */
  const phrase = (lb, trads, l) => '<div class="lv-phrase"><span class="lv-etiq">' + esc(tr('sou', l)) + '</span><p lang="lb">' + esc(lb) + '</p>' +
    (l === 'lb' ? CH.iwwersetzung(trads) : '<p class="lv-trad">' + esc(trads[l]) + '</p>') + '</div>';
  /* Liste de vocabulaire : terme luxembourgeois + traduction(s) */
  const vocab = (items, l) => '<div class="lv-mots"><b>' + esc(tr('mots', l)) + '</b><ul>' + items.map(it => '<li><strong lang="lb">' + esc(it.lb) + '</strong> : ' +
    esc(l === 'lb' ? ['fr', 'de', 'en'].map(x => it[x]).filter(Boolean).join(' · ') : (it[l] || '')) + '</li>').join('') + '</ul></div>';
  const src = (txt, l) => '<p class="lv-source">' + esc(tr('source', l)) + ' : ' + txt + '</p>';
  const indispo = l => '<p class="lv-indispo">' + esc(tr('indispo', l)) + '</p>';

  function carteMeteo(l){
    const m = D.meteo; if (!m) return indispo(l);
    const nom = (id, x) => { const n = m.noms[id] || {}; return n[x] || n.fr || n.de || n.en || n.lb || ''; };
    const ico = id => '<span class="lv-ico" aria-hidden="true">' + icone(m.noms[id] || {}) + '</span>';
    const a = m.actuel, t = a.temp, n = t === null ? '?' : (t < 0 ? 'minus ' + Math.abs(t) : String(t));
    const lbEtat = Math.abs(t) === 1 ? 'Zu Lëtzebuerg ass et elo ' + n + ' Grad.' : 'Zu Lëtzebuerg sinn et elo ' + n + ' Grad.';
    const tN = t === null ? '?' : String(t);
    const muer = m.jours.find(j => j.date > auj) || m.jours[0];
    let h = '<div class="lv-meteo"><div class="lv-temp"><span class="lv-ico lv-ico-grand" aria-hidden="true">' + icone(m.noms[a.icone] || {}) + '</span><span class="lv-deg">' + esc(tN) + '°C</span><span class="lv-ciel"><span lang="lb">' + esc(nom(a.icone, 'lb')) + '</span>' +
      (l === 'lb' ? '' : '<small>' + esc(nom(a.icone, l)) + '</small>') + '</span></div><p class="lv-quand">' + esc(tr('elo', l)) + ' · ' + (a.date.slice(0, 10) !== auj ? esc(date(a.date.slice(0, 10), l, { art: false })) + ', ' : '') + esc(a.date.slice(11, 16)) +
      (a.vent && a.vent.speed ? ' · ' + esc(tr('vent', l)) + ' ' + esc(a.vent.speed) + ' km/h' : '') + '</p></div>';
    if (m.vigilances > 0) h += '<p class="lv-alerte"><a href="https://meteolux.public.lu/" rel="noopener">' + esc(tr('alerte', l)) + '</a></p>';
    h += phrase(lbEtat, { fr: 'Il fait actuellement ' + tN + ' degrés à Luxembourg.', de: 'In Luxemburg sind es gerade ' + tN + ' Grad.', en: 'It is currently ' + tN + ' degrees in Luxembourg.' }, l);
    if (muer && muer.min !== null && muer.max !== null)
      h += phrase('Muer gëtt et tëscht ' + (muer.min < 0 ? 'minus ' + Math.abs(muer.min) : muer.min) + ' ' + anLB(muer.max) + ' ' + (muer.max < 0 ? 'minus ' + Math.abs(muer.max) : muer.max) + ' Grad.', { fr: 'Demain, entre ' + muer.min + ' et ' + muer.max + ' degrés.', de: 'Morgen zwischen ' + muer.min + ' und ' + muer.max + ' Grad.', en: 'Tomorrow, between ' + muer.min + ' and ' + muer.max + ' degrees.' }, l);
    if (m.soleil && m.soleil.lever && m.soleil.coucher)
      h += phrase('D\'Sonn geet um ' + m.soleil.lever + ' op an um ' + m.soleil.coucher + ' ënner.', { fr: 'Le soleil se lève à ' + m.soleil.lever + ' et se couche à ' + m.soleil.coucher + '.', de: 'Die Sonne geht um ' + m.soleil.lever + ' auf und um ' + m.soleil.coucher + ' unter.', en: 'The sun rises at ' + m.soleil.lever + ' and sets at ' + m.soleil.coucher + '.' }, l);
    h += '<div class="lv-tableau"><table><thead><tr><th>' + esc(tr('jour', l)) + '</th><th>' + esc(tr('temps', l)) + '</th><th>min</th><th>max</th><th>' + esc(tr('pluie', l)) + '</th></tr></thead><tbody>' +
      m.jours.map(j => '<tr><td>' + esc(JOURS[l][parts(j.date).js]) + '</td><td>' + ico(j.icone) + '<span lang="lb">' + esc(nom(j.icone, 'lb')) + '</span>' + (l === 'lb' ? '' : '<small>' + esc(nom(j.icone, l)) + '</small>') + '</td><td>' +
        (j.min === null ? '' : j.min + '°') + '</td><td>' + (j.max === null ? '' : j.max + '°') + '</td><td>' + esc(j.pluie || '0') + ' mm</td></tr>').join('') + '</tbody></table></div>';
    /* Vocabulaire : les noms officiels du temps, alignés dans les 4 langues par MeteoLux */
    const ids = [...new Set([a.icone].concat(m.jours.map(j => j.icone)).filter(x => x !== undefined && x !== null))];
    h += vocab(ids.map(id => ({ lb: nom(id, 'lb'), fr: nom(id, 'fr'), de: nom(id, 'de'), en: nom(id, 'en') })).concat([
      { lb: 'd\'Temperatur', fr: 'la température', de: 'die Temperatur', en: 'temperature' }, { lb: 'muer', fr: 'demain', de: 'morgen', en: 'tomorrow' },
      { lb: 'd\'Sonn geet op', fr: 'le soleil se lève', de: 'die Sonne geht auf', en: 'the sun rises' }]), l);
    return h + src('<a href="https://meteolux.public.lu/" rel="noopener">MeteoLux</a> (CC0)', l);
  }

  function carteFetes(l){
    let h = '';
    const f = (D.feries || []).filter(x => x.date >= auj);
    if (f.length) {
      const p = f[0], n = ecart(auj, p.date);
      const quandLb = n === 0 ? 'Haut ass Feierdag!' : n === 1 ? 'Dat ass muer.' : 'Nach ' + n + ' Deeg.';
      const quand = { fr: n === 0 ? 'C\'est aujourd\'hui !' : n === 1 ? 'C\'est demain.' : 'C\'est dans ' + n + ' jours.', de: n === 0 ? 'Heute ist Feiertag!' : n === 1 ? 'Das ist morgen.' : 'Das ist in ' + n + ' Tagen.', en: n === 0 ? 'It\'s today!' : n === 1 ? 'It\'s tomorrow.' : 'It\'s in ' + n + ' days.' };
      h += phrase('Den nächste Feierdag ass ' + p.lb + ': ' + date(p.date, 'lb', { avecJour: true, annee: true }) + '. ' + quandLb,
        { fr: 'Prochain jour férié : ' + p.fr + ', ' + date(p.date, 'fr', { avecJour: true, annee: true }) + '. ' + quand.fr, de: 'Nächster Feiertag: ' + p.de + ', ' + date(p.date, 'de', { avecJour: true, annee: true }) + '. ' + quand.de, en: 'Next public holiday: ' + p.en + ', ' + date(p.date, 'en', { avecJour: true, annee: true }) + '. ' + quand.en }, l);
      h += '<div class="lv-liste"><b>' + esc(tr('prochains', l)) + '</b><ul>' + f.slice(0, 4).map(x => '<li><span lang="lb">' + esc(x.lb) + '</span>' + (l === 'lb' ? '' : ' <small>' + esc(x[l]) + '</small>') +
        '<time datetime="' + x.date + '">' + esc(date(x.date, l, { avecJour: true, art: false })) + '</time></li>').join('') + '</ul></div>';
    } else h += indispo(l);
    const v = D.vacances || [];
    const enCours = v.find(x => x.debut <= auj && x.fin >= auj), suiv = v.find(x => x.debut > auj);
    if (enCours) {
      const nv = nomVac(enCours.titre);
      h += phrase('Elo ass ' + nv.lb + ', bis ' + date(enCours.fin, 'lb', { avecJour: true }) + '.',
        { fr: 'En ce moment : ' + nv.fr + ', jusqu\'au ' + date(enCours.fin, 'fr', { avecJour: true }) + '.', de: 'Gerade sind ' + nv.de + ', bis ' + date(enCours.fin, 'de', { avecJour: true }) + '.', en: 'It\'s the ' + nv.en + ' now, until ' + date(enCours.fin, 'en', { avecJour: true }) + '.' }, l);
    }
    if (suiv) {
      const nv = nomVac(suiv.titre);
      h += phrase('Déi nächst Schoulvakanz ass d\'' + nv.lb + ': vum ' + date(suiv.debut, 'lb', { art: false }) + ' bis ' + date(suiv.fin, 'lb') + '.',
        { fr: 'Prochaines vacances scolaires : ' + nv.fr + ', du ' + date(suiv.debut, 'fr') + ' au ' + date(suiv.fin, 'fr') + '.', de: 'Nächste Schulferien: ' + nv.de + ', vom ' + date(suiv.debut, 'de') + ' bis ' + date(suiv.fin, 'de') + '.', en: 'Next school holidays: ' + nv.en + ', from ' + date(suiv.debut, 'en') + ' to ' + date(suiv.fin, 'en') + '.' }, l);
    }
    h += vocab([{ lb: 'de Feierdag', fr: 'le jour férié', de: 'der Feiertag', en: 'public holiday' }, { lb: 'd\'Vakanz', fr: 'les vacances', de: 'die Ferien', en: 'holidays' },
      { lb: 'd\'Schoul', fr: 'l\'école', de: 'die Schule', en: 'school' }, { lb: 'nächst', fr: 'prochain', de: 'nächste', en: 'next' }, { lb: 'haut', fr: 'aujourd\'hui', de: 'heute', en: 'today' }], l);
    h += '<p class="lv-plus">' + esc(tr('plus', l)) + ' : <a href="{{blog}}">' + esc(ctx.t('nav_blog', l)) + '</a></p>';
    return h + src('<a href="https://data.public.lu/fr/datasets/jours-feries-legaux-au-luxembourg/" rel="noopener">Open Data Lëtzebuerg</a>, <a href="https://data.public.lu/fr/datasets/vacances-et-conges-scolaires/" rel="noopener">EducDesign</a> (CC0)', l);
  }


  function carteRoutes(l){
    let h = '<p class="lv-intro">' + esc(tr('autobLede', l)) + '</p><div class="lv-cams">' + CAMERAS.map(([r, id]) =>
      '<figure class="lv-cam" data-cam="' + id + '"><button type="button" class="lv-cam-btn">' + esc(tr('voir', l)) + '</button><figcaption>' + r + ' · ' + esc(tr('kamera', l)) + ' ' + id + '</figcaption></figure>').join('') + '</div>';
    h += '<p class="lv-etiq lv-obs">' + esc(tr('observer', l)) + '</p>';
    const S = [['D\'Strooss ass fräi.', { fr: 'La route est dégagée.', de: 'Die Straße ist frei.', en: 'The road is clear.' }], ['Et ass vill Verkéier.', { fr: 'Il y a beaucoup de circulation.', de: 'Es ist viel Verkehr.', en: 'There is a lot of traffic.' }],
      ['Et ass Stau.', { fr: 'Il y a un bouchon.', de: 'Es ist Stau.', en: 'There is a traffic jam.' }], ['Et ass donkel.', { fr: 'Il fait nuit.', de: 'Es ist dunkel.', en: 'It is dark.' }], ['Et reent.', { fr: 'Il pleut.', de: 'Es regnet.', en: 'It is raining.' }]];
    h += '<ul class="lv-sets">' + S.map(s => '<li><span lang="lb">' + esc(s[0]) + '</span>' + (l === 'lb' ? '' : '<small>' + esc(s[1][l]) + '</small>') + '</li>').join('') + '</ul>';
    h += vocab([{ lb: 'd\'Autobunn', fr: 'l\'autoroute', de: 'die Autobahn', en: 'motorway' }, { lb: 'de Verkéier', fr: 'la circulation', de: 'der Verkehr', en: 'traffic' }, { lb: 'de Stau', fr: 'le bouchon', de: 'der Stau', en: 'traffic jam' },
      { lb: 'd\'Spuer', fr: 'la voie', de: 'die Spur', en: 'lane' }, { lb: 'lues', fr: 'lentement', de: 'langsam', en: 'slowly' }], l);
    h += '<p class="lv-plus">' + esc(tr('plus', l)) + ' : <a href="https://cita.lu/" rel="noopener">cita.lu</a></p>';
    return h + src('<a href="https://cita.lu/" rel="noopener">CITA, Administration des ponts et chaussées</a>', l);
  }

  const ICONES = { fester: '📅', autob: '🛣️' };   /* pas d'icône pour la météo : la carte a déjà la grande icône du temps */
  const carte = (id, titre, corps, l) => '<section class="lv-carte" id="' + id + '"><h2>' + (ICONES[titre] ? '<span class="lv-ico-titre" aria-hidden="true">' + ICONES[titre] + '</span>' : '') + '<span lang="lb">' + esc(T[titre].lb) + '</span>' + (l === 'lb' ? '' : '<small>' + esc(T[titre][l]) + '</small>') + '</h2>' + corps + '</section>';

  LANGS.forEach(l => {
    const autres = {}; LANGS.forEach(x => { autres[x] = pageUrl(x); });
    const ici = SITE + pageUrl(l);
    const titreDoc = tr('titre', l) + ' - Kuck mol!';
    const seo = ['<title>' + esc(titreDoc) + '</title>', '<meta name="description" content="' + att(tr('desc', l)) + '">', '<link rel="canonical" href="' + ici + '">']
      .concat(LANGS.map(x => '<link rel="alternate" hreflang="' + x + '" href="' + SITE + pageUrl(x) + '">'))
      .concat(['<link rel="alternate" hreflang="x-default" href="' + SITE + pageUrl(LANGS[0]) + '">', '<meta property="og:type" content="website">', '<meta property="og:site_name" content="Kuck mol!">',
        '<meta property="og:url" content="' + ici + '">', '<meta property="og:title" content="' + att(titreDoc) + '">', '<meta property="og:description" content="' + att(tr('desc', l)) + '">',
        '<meta property="og:image" content="' + SITE + '/og-image.png">', '<meta name="twitter:card" content="summary_large_image">']).join('\n');
    const ld = jsonld([{ '@type': 'WebSite', '@id': SITE + '/#site', url: SITE + '/', name: 'Kuck mol!' },
      { '@type': 'WebPage', '@id': ici, url: ici, name: tr('titre', l), description: tr('desc', l), inLanguage: l, isPartOf: { '@id': SITE + '/#site' }, dateModified: D.collecte,
        isBasedOn: SOURCES.map(s => s[2]) }]);
    /* Bloc de la date : celui du jour de la collecte et des 2 jours suivants. live.js affiche celui du jour
       (heure de Luxembourg), pour que la date change à minuit même si la page n'a pas encore été reconstruite. */
    const jourTxt = j => ({ lb: 'Haut ass ' + date(j, 'lb', { avecJour: true, annee: true }) + '.', fr: 'Nous sommes le ' + date(j, 'fr', { avecJour: true, annee: true }) + '.', de: 'Heute ist ' + date(j, 'de', { avecJour: true, annee: true }) + '.', en: 'Today is ' + date(j, 'en', { avecJour: true, annee: true }) + '.' });
    const plus = (j, n) => new Date(utc(j) + n * 864e5).toISOString().slice(0, 10);
    const majTxt = tr('maj', l) + ' ' + date(auj, l === 'lb' ? 'lb' : l, { art: false, annee: true }) + ' ' + tr('a', l) + ' ' + heureLux(D.collecte);
    const regle = '<details class="ch-regle"><summary>' + esc(l === 'lb' ? 'Widderhuelung: wéi seet een den Datum?' : l === 'fr' ? 'Révision : comment dire la date ?' : l === 'de' ? 'Wiederholung: Wie sagt man das Datum?' : 'Review: how do you say the date?') + '</summary><ul>' + CH.REGEL_DATUM[l].map(x => '<li>' + esc(x) + '</li>').join('') + '</ul></details>';
    const lettres = j => '<p class="lv-lettres"><span class="lv-etiq">' + esc({ lb: 'Ausgeschriwwen', fr: 'En toutes lettres', de: 'Ausgeschrieben', en: 'In words' }[l]) + '</span><span lang="lb">Haut ass ' + esc(CH.dateLettres(j, true, true)) + '.</span></p>';
    const blocJour = [0, 1, 2].map(n => { const j = plus(auj, n), t = jourTxt(j); return '<div class="lv-jour-date" data-jour="' + j + '"' + (n ? ' hidden' : '') + '>' + phrase(t.lb, t, l) + lettres(j) + '</div>'; }).join('');
    const corps = '<div class="lv-jour">' + blocJour + regle + '</div>' +
      '<div class="lv-grille">' + carte('wieder', 'wieder', carteMeteo(l), l) + carte('feierdeeg', 'fester', carteFetes(l), l) + carte('autobunnen', 'autob', carteRoutes(l), l) + '</div>' +
      '<p class="lv-renvoi"><a href="{{challenge}}">' + esc(tr('renvoi', l)) + '</a></p>' +
      '<section class="lv-sources"><h2>' + esc(tr('sources', l)) + '</h2><p>' + esc(tr('avert', l)) + '</p><ul>' + SOURCES.map(s => '<li><a href="' + s[2] + '" rel="noopener">' + esc(s[0]) + '</a> (' + esc(s[1]) + ')</li>').join('') + '</ul></section>';
    let h = R('modeles/live.html').replace('<!--SEO-->', seo).replace('<!--JSONLD-->', ld);
    h = h.replace('<!--H1-->', esc(tr('h1', l))).replace('<!--LEDE-->', esc(tr('lede', l)))
      .replace('<!--MAJ-->', '<time datetime="' + D.collecte + '">' + esc(majTxt) + '</time>')
      .replace('<!--ANCIEN-->', '<p class="lv-ancien" hidden data-collecte="' + D.collecte + '">' + esc(tr('ancien', l)) + '</p>')
      .replace('<!--CORPS-->', corps).replace('href="{{haut}}" data-i18n="nav_haut">', 'href="{{haut}}" aria-current="page" data-i18n="nav_haut">');
    h = habiller(h, l, autres);
    ecrire((l === LANGS[0] ? '' : l + '/') + SLUG[l], 'index.html', h, 'modeles/live.html, live/page.js ou _live/donnees.json');
  });
  const u = {}; LANGS.forEach(l => { u[l] = pageUrl(l); });
  /* Bloc pour la page d'accueil : température et prochain jour férié, en luxembourgeois avec la traduction */
  function resume(l){
    const lignes = [];
    if (D.meteo && D.meteo.actuel && D.meteo.actuel.temp !== null) {
      const t = D.meteo.actuel.temp, n = t < 0 ? 'minus ' + Math.abs(t) : String(t);
      lignes.push([Math.abs(t) === 1 ? 'Zu Lëtzebuerg ass et elo ' + n + ' Grad.' : 'Zu Lëtzebuerg sinn et elo ' + n + ' Grad.', { fr: 'Il fait ' + t + ' degrés à Luxembourg.', de: 'In Luxemburg sind es ' + t + ' Grad.', en: 'It is ' + t + ' degrees in Luxembourg.' }]);
    }
    const f = (D.feries || []).find(x => x.date >= auj);
    if (f) lignes.push(['Den nächste Feierdag: ' + f.lb + ', ' + date(f.date, 'lb', { avecJour: true }) + '.', { fr: 'Prochain jour férié : ' + f.fr + ', ' + date(f.date, 'fr', { avecJour: true }) + '.', de: 'Nächster Feiertag: ' + f.de + ', ' + date(f.date, 'de', { avecJour: true }) + '.', en: 'Next public holiday: ' + f.en + ', ' + date(f.date, 'en', { avecJour: true }) + '.' }]);
    return '<div class="acc-carte acc-live"><h2>' + esc(tr('resTitre', l)) + '</h2>' + lignes.map(x => phrase(x[0], x[1], l)).join('') +
      '<a class="btn btn-line" href="' + u[l] + '">' + esc(tr('resVoir', l)) + '</a></div>';
  }
  return { maj: auj, u, resume };
};
module.exports.SLUG = SLUG;
