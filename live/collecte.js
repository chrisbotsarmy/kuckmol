/* Kuck mol! - page « Haut zu Lëtzebuerg » : collecte des données ouvertes.
   Lancé chaque heure par .github/workflows/live.yml, puis "node build.js" fabrique les pages.
   Écrit _live/donnees.json. Une source en panne garde sa dernière valeur, marquée "ancienne".
   Sources (toutes publiques, gratuites, sans clé) :
   - MeteoLux (Administration de la navigation aérienne), CC0
   - Jours fériés légaux (Open Data Lëtzebuerg, via data.public.lu), CC0
   - Vacances et congés scolaires (EducDesign, via data.public.lu), CC0
   - Mot du jour du Lëtzebuerger Online Dictionnaire (Zenter fir d'Lëtzebuerger Sprooch), CC0
   Les webcams CITA ne sont pas collectées : leurs images sont affichées à la demande par le navigateur. */
const fs = require('fs'), path = require('path');
const FICHIER = path.join(__dirname, '..', '_live', 'donnees.json');
const UA = { 'User-Agent': 'kuckmol.lu (moien@kuckmol.lu)' };
const LAT = 49.6116, LON = 6.1319;   /* Luxembourg-Ville, point fixe : aucune donnée sur le visiteur */

async function lireUrl(u, type){
  const ctl = new AbortController(), minuteur = setTimeout(() => ctl.abort(), 20000);
  try {
    const r = await fetch(u, { headers: UA, signal: ctl.signal });
    if (!r.ok) throw new Error('HTTP ' + r.status);
    const ct = r.headers.get('content-type') || '';
    if (type === 'json' && !/json/.test(ct)) throw new Error('réponse non JSON (' + ct + ')');
    return type === 'json' ? r.json() : r.text();
  } finally { clearTimeout(minuteur); }
}

/* ---------- Météo, dans les 4 langues fournies par MeteoLux ---------- */
async function meteo(){
  const par = {};
  for (const l of ['lb', 'fr', 'de', 'en']) par[l] = await lireUrl(`https://metapi.ana.lu/api/v1/metapp/weather?langcode=${l}&lat=${LAT}&long=${LON}`, 'json');
  const b = par.lb, f = b.forecast;
  if (!f || !f.current || !Array.isArray(f.daily)) throw new Error('structure météo inattendue');
  const noms = {};   /* id d'icône -> nom dans chaque langue */
  for (const l in par) {
    const pf = par[l].forecast;
    [pf.current].concat(pf.daily || [], pf.hourly || []).forEach(x => { if (x && x.icon) { (noms[x.icon.id] = noms[x.icon.id] || {})[l] = x.icon.name; } });
  }
  const temp = o => (o && typeof o.temperature === 'number') ? o.temperature : null;
  let alertes = [];
  try { const a = await lireUrl(`https://metapi.ana.lu/api/v1/metweb/warnings?lang=fr&lat=${LAT}&long=${LON}`, 'json'); if (Array.isArray(a)) alertes = a; } catch (e) { /* sans alerte lisible, rien n'est affiché */ }
  return {
    ville: b.city && b.city.name,
    actuel: { date: f.current.date, icone: f.current.icon && f.current.icon.id, temp: temp(f.current.temperature), vent: f.current.wind, pluie: f.current.rain, neige: f.current.snow },
    jours: f.daily.slice(0, 5).map(d => ({ date: d.date.slice(0, 10), icone: d.icon && d.icon.id, min: temp(d.temperatureMin), max: temp(d.temperatureMax), pluie: d.rain, neige: d.snow })),
    soleil: b.ephemeris ? { lever: b.ephemeris.sunrise, coucher: b.ephemeris.sunset, date: b.ephemeris.date } : null,
    vigilances: (b.vigilances || []).length + alertes.length,
    noms
  };
}

/* ---------- Jours fériés légaux : ressource JSON la plus récente du catalogue ---------- */
async function feries(){
  const cat = await lireUrl('https://data.public.lu/api/1/datasets/jours-feries-legaux-au-luxembourg/', 'json');
  const res = (cat.resources || []).filter(r => /json/i.test(r.format || '') || /\.json$/.test(r.url)).sort((a, b) => String(b.last_modified).localeCompare(String(a.last_modified)))[0];
  if (!res) throw new Error('ressource JSON introuvable');
  const liste = await lireUrl(res.url, 'json');
  if (!Array.isArray(liste)) throw new Error('liste des jours fériés inattendue');
  return liste.filter(j => /^\d{4}-\d{2}-\d{2}$/.test(j.date)).map(j => ({ date: j.date, lb: j.lb, fr: j.fr, de: j.de, en: j.en })).sort((a, b) => a.date.localeCompare(b.date));
}

/* ---------- Vacances scolaires (iCal, date de fin exclusive) ---------- */
async function vacances(){
  const t = await lireUrl('https://www.educdesign.lu/resources/calendar/1/calendar.ics', 'text');
  const ev = [];
  for (const m of t.replace(/\r\n[ \t]/g, '').matchAll(/BEGIN:VEVENT([\s\S]*?)END:VEVENT/g)) {
    const s = (m[1].match(/\nSUMMARY[^:]*:(.*)/) || [])[1], a = (m[1].match(/\nDTSTART[^:]*:(\d{8})/) || [])[1], b = (m[1].match(/\nDTEND[^:]*:(\d{8})/) || [])[1];
    if (!s || !a || !b) continue;
    const iso = x => x.slice(0, 4) + '-' + x.slice(4, 6) + '-' + x.slice(6, 8);
    const fin = new Date(iso(b) + 'T12:00:00Z'); fin.setUTCDate(fin.getUTCDate() - 1);
    const debut = iso(a), dernier = fin.toISOString().slice(0, 10);
    const jours = (fin - new Date(debut + 'T12:00:00Z')) / 864e5 + 1;
    if (jours >= 3) ev.push({ titre: s.trim().replace(/\\,/g, ','), debut, fin: dernier });   /* seulement les vraies vacances, pas les jours isolés */
  }
  if (!ev.length) throw new Error('aucune période de vacances lue');
  return ev.sort((x, y) => x.debut.localeCompare(y.debut));
}

/* ---------- Mot du jour du LOD ---------- */
async function motDuJour(){
  const j = await lireUrl('https://lod.lu/api/lb/word-of-the-day', 'json');
  if (!j.lod_id) throw new Error('mot du jour absent');
  const e = (await lireUrl('https://lod.lu/api/lb/entry/' + encodeURIComponent(j.lod_id), 'json')).entry || {};
  const sens = (((e.microStructures || [])[0] || {}).grammaticalUnits || [])[0] || {};
  const m = (sens.meanings || [])[0] || {};
  const trad = {};
  for (const l of ['fr', 'de', 'en']) {
    const parts = ((m.targetLanguages || {})[l] || {}).parts || [];
    const mots = parts.filter(p => p.type === 'translation').map(p => p.content), precis = parts.filter(p => p.type === 'semanticClarifier').map(p => p.content);
    if (mots.length) trad[l] = mots.join(', ') + (precis.length ? ' (' + precis.join(', ') + ')' : '');
  }
  let exemple = '';
  const ex = (m.examples || [])[0];
  if (ex) {
    const morceaux = [];
    const parcourir = ps => (ps || []).forEach(p => { if (p.parts) parcourir(p.parts); else if (p.content) morceaux.push((p.joinWithPreviousWord ? '' : ' ') + p.content); });
    parcourir(ex.parts);
    exemple = morceaux.join('').trim();
    if (exemple) exemple = exemple.charAt(0).toUpperCase() + exemple.slice(1);
  }
  return { id: j.lod_id, mot: e.lemma || j.lemma, date: j.start_at, nature: e.partOfSpeech || '', trad, exemple };
}

(async () => {
  let ancien = {};
  try { ancien = JSON.parse(fs.readFileSync(FICHIER, 'utf8')); } catch (e) {}
  const maintenant = new Date().toISOString();
  const out = { collecte: maintenant, sources: {} };
  const taches = { meteo, feries, vacances, motDuJour };
  let ok = 0;
  for (const [nom, f] of Object.entries(taches)) {
    try { out[nom] = await f(); out.sources[nom] = { etat: 'frais', lu: maintenant }; ok++; }
    catch (e) {
      console.log('Source ' + nom + ' en échec : ' + e.message);
      if (ancien[nom]) { out[nom] = ancien[nom]; out.sources[nom] = { etat: 'ancien', lu: (ancien.sources && ancien.sources[nom] && ancien.sources[nom].lu) || null, erreur: e.message }; }
      else out.sources[nom] = { etat: 'indisponible', erreur: e.message };
    }
  }
  /* Rien de nouveau si aucune source n'a répondu : on garde le fichier tel quel */
  if (!ok) { console.log('Aucune source disponible, fichier inchangé.'); return; }
  /* Écrire seulement si le contenu a changé (hors heure de collecte), pour ne pas multiplier les mises en ligne */
  const sansHeure = o => JSON.stringify(Object.assign({}, o, { collecte: '', sources: Object.fromEntries(Object.entries(o.sources || {}).map(([k, v]) => [k, v.etat])) }));
  if (sansHeure(out) === sansHeure(ancien)) { console.log('Données inchangées.'); return; }
  fs.mkdirSync(path.dirname(FICHIER), { recursive: true });
  fs.writeFileSync(FICHIER, JSON.stringify(out, null, 1) + '\n');
  console.log('Données écrites : ' + ok + ' source(s) fraîche(s).');
})();
