/* Contrôle hebdomadaire des liens de Kuck mol!
   - liens internes de toutes les pages construites (fichier présent ou non) ;
   - liens externes (sites, sources des photos, ressources) ;
   - flux des chaînes de la playlist (le flux répond-il ?).
   Écrit rapport-liens.json, lu par le « Point Search Console du samedi ».
   Usage : node verif-liens.js   (à lancer après node build.js) */
const fs = require('fs'), path = require('path');
const RACINE = __dirname, SITE = 'https://kuckmol.lu';
const EXCLUS = new Set(['.git', 'node_modules', '_articles', 'modeles', 'vendor', 'fonts', 'img', 'lb']);

function pages(dir){
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap(e => {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) return EXCLUS.has(e.name) && dir === RACINE ? [] : pages(p);
    return /\.html$/.test(e.name) ? [p] : [];
  });
}
const internes = new Map(), externes = new Map();
for (const f of pages(RACINE)) {
  const rel = '/' + path.relative(RACINE, f).replace(/index\.html$/, '');
  const html = fs.readFileSync(f, 'utf8');
  for (const m of html.matchAll(/\s(?:href|src)="([^"#]+)/g)) {
    let u = m[1];
    if (/^(mailto:|tel:|javascript:|data:)/.test(u)) continue;
    if (u.startsWith(SITE)) u = u.slice(SITE.length) || '/';
    const table = /^https?:\/\//.test(u) ? externes : (u.startsWith('/') ? internes : null);
    if (!table) continue;
    if (!table.has(u)) table.set(u, new Set());
    table.get(u).add(rel);
  }
}
const internesCasses = [...internes].filter(([u]) => {
  const p = path.join(RACINE, decodeURIComponent(u.split('?')[0]));
  return !(fs.existsSync(p) && (fs.statSync(p).isFile() || fs.existsSync(path.join(p, 'index.html'))));
}).map(([u, de]) => ({ url: u, pages: [...de].slice(0, 5) }));

const flux = [];
const m3u = fs.readFileSync(path.join(RACINE, 'tele-letzebuerg.m3u'), 'utf8').split(/\r?\n/);
for (let i = 0; i < m3u.length; i++) if (m3u[i].startsWith('#EXTINF')) flux.push({ nom: m3u[i].split(',').pop().trim(), url: (m3u[i + 1] || '').trim() });

async function tester(url, estFlux){
  for (const methode of estFlux ? ['GET'] : ['HEAD', 'GET']) {
    try {
      const r = await fetch(url, { method: methode, redirect: 'follow', signal: AbortSignal.timeout(20000),
        headers: { 'User-Agent': 'Mozilla/5.0 (compatible; KuckmolLinkCheck/1.0; +https://kuckmol.lu)' } });
      if (estFlux && r.ok) {   /* un flux radio ne finit jamais : on lit seulement le premier morceau */
        const lecteur = r.body.getReader(); const { value } = await lecteur.read(); lecteur.cancel().catch(() => {});
        return { statut: r.status, ok: !!(value && value.length) };
      }
      if (r.status === 405 && methode === 'HEAD') continue;
      /* 401, 403 et 429 : le site refuse les robots (réseaux sociaux, boutiques d'applis) ; la page existe sans doute */
      return { statut: r.status, ok: r.status < 400, bloque: [401, 403, 429].includes(r.status) };
    } catch (e) { if (methode === 'GET' || estFlux) return { statut: 0, ok: false, erreur: String(e.cause && e.cause.code || e.name) }; }
  }
}
async function parPaquets(liste, f, n = 6){ const res = []; for (let i = 0; i < liste.length; i += n) res.push(...await Promise.all(liste.slice(i, i + n).map(f))); return res; }

(async () => {
  const ext = await parPaquets([...externes], async ([u, de]) => ({ url: u, pages: [...de].slice(0, 5), ...(await tester(u, false)) }));
  const fl = await parPaquets(flux, async c => ({ ...c, ...(await tester(c.url, true)) }));
  const rapport = {
    date: new Date().toISOString().slice(0, 10),
    resume: { liens_internes: internes.size, internes_casses: internesCasses.length, liens_externes: ext.length,
      externes_en_erreur: ext.filter(x => !x.ok && !x.bloque).length, externes_bloques_aux_robots: ext.filter(x => x.bloque).length, flux: fl.length, flux_en_erreur: fl.filter(x => !x.ok).length },
    internes_casses: internesCasses,
    externes_en_erreur: ext.filter(x => !x.ok && !x.bloque),
    externes_bloques_aux_robots: ext.filter(x => x.bloque).map(x => x.url),
    flux_en_erreur: fl.filter(x => !x.ok).map(({ nom, url, statut, erreur }) => ({ nom, url, statut, erreur }))
  };
  fs.writeFileSync(path.join(RACINE, 'rapport-liens.json'), JSON.stringify(rapport, null, 2) + '\n');
  console.log('Rapport : ' + JSON.stringify(rapport.resume));
})();
