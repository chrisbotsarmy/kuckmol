// Sonde : teste les sources de l'étape 1 depuis GitHub Actions et garde un extrait de chaque réponse.
const fs = require('fs');
const U = {
  meteo_fr: 'https://metapi.ana.lu/api/v1/metapp/weather?langcode=fr&lat=49.6116&long=6.1319',
  meteo_lb: 'https://metapi.ana.lu/api/v1/metapp/weather?langcode=lb&lat=49.6116&long=6.1319',
  alertes: 'https://metapi.ana.lu/api/v1/metweb/warnings?lang=fr&lat=49.6116&long=6.1319',
  feries_cat: 'https://data.public.lu/api/1/datasets/jours-feries-legaux-au-luxembourg/',
  vacances_cat: 'https://data.public.lu/api/1/datasets/vacances-et-conges-scolaires/',
  vacances_ics: 'https://www.educdesign.lu/resources/calendar/1/calendar.ics',
  lod_jour: 'https://lod.lu/api/lb/word-of-the-day',
  cameras_kml: 'https://www.cita.lu/kml/cameras.kml',
  meteo_de: 'https://metapi.ana.lu/api/v1/metapp/weather?langcode=de&lat=49.6116&long=6.1319',
  meteo_en: 'https://metapi.ana.lu/api/v1/metapp/weather?langcode=en&lat=49.6116&long=6.1319',
  lod_entree: 'https://lod.lu/api/lb/entry/VALIDEIEREN1',
  lod_entree_fr: 'https://lod.lu/api/fr/entry/VALIDEIEREN1',
  feries_json: 'https://download.data.public.lu/resources/jours-feries-legaux-au-luxembourg/20261201-050008/holidays.json',
};
(async () => {
  const out = {};
  for (const [k, u] of Object.entries(U)) {
    try {
      const r = await fetch(u, { headers: { 'User-Agent': 'kuckmol.lu (moien@kuckmol.lu)', 'Origin': 'https://kuckmol.lu' } });
      const t = await r.text();
      fs.writeFileSync(`essai/${k}.txt`, k==='vacances_ics' ? t.slice(-12000) : t.slice(0, 60000));
      out[k] = { status: r.status, type: r.headers.get('content-type'), cors: r.headers.get('access-control-allow-origin'), taille: t.length };
    } catch (e) { out[k] = { erreur: String(e) }; }
  }
  fs.writeFileSync('essai/resume.json', JSON.stringify(out, null, 2));
  console.log(out);
})();
