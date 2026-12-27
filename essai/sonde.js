// Sonde 3 : webcams CITA (image et page officielle) et adresse des articles du LOD.
const fs = require('fs');
const ids = { A1: 46, A3: 48, A4: 36, A6: 11, A7: 466, A13: 147 };
const U = { lod_artikel: 'https://lod.lu/artikel/VALIDEIEREN1', lod_fr: 'https://lod.lu/fr/artikel/VALIDEIEREN1' };
for (const [r, i] of Object.entries(ids)) { U['jpg_' + r] = `https://www.cita.lu/info_trafic/cameras/images/cccam_${i}.jpg`; U['map_' + r] = `https://www.cita.lu/webcam/map/${i}`; }
(async () => {
  const out = {};
  for (const [k, u] of Object.entries(U)) {
    try {
      const r = await fetch(u, { headers: { 'User-Agent': 'kuckmol.lu (moien@kuckmol.lu)' }, redirect: 'follow' });
      const b = Buffer.from(await r.arrayBuffer());
      out[k] = { status: r.status, url: r.url, type: r.headers.get('content-type'), taille: b.length, xfo: r.headers.get('x-frame-options'), csp: (r.headers.get('content-security-policy') || '').slice(0, 300), modif: r.headers.get('last-modified'), cors: r.headers.get('access-control-allow-origin') };
      if (k.startsWith('map_')) fs.writeFileSync(`essai/${k}.html`, b.toString('utf8').slice(0, 8000));
    } catch (e) { out[k] = { erreur: String(e) }; }
  }
  fs.writeFileSync('essai/resume3.json', JSON.stringify(out, null, 2));
})();
