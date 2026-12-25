/* Signale à IndexNow (Bing, Yandex, Seznam, Naver) les pages du site qui viennent de changer.
   Usage : node indexnow.js <fichier> [<fichier> ...]   (chemins des fichiers modifiés dans le dépôt)
   ou    node indexnow.js --tout                      (tout le plan du site, pour un premier signalement)
   Sans fichier index.html modifié, rien n'est envoyé. */
const https = require('https');
const KEY = 'c05bb5e24dd08528b5ae950802d3ccfb', HOTE = 'kuckmol.lu';
const fs = require('fs');
const tout = process.argv[2] === '--tout';   /* --tout : toutes les adresses du plan du site */
const urls = tout ? [...fs.readFileSync(__dirname + '/sitemap.xml', 'utf8').matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => m[1]) : [...new Set(process.argv.slice(2)
  .filter(f => /(^|\/)index\.html$/.test(f) && !/^(_articles|modeles|lb)\//.test(f))
  .map(f => 'https://' + HOTE + '/' + f.replace(/index\.html$/, '')))];
if (!urls.length) { console.log('IndexNow : aucune page modifiée.'); process.exit(0); }
const corps = JSON.stringify({ host: HOTE, key: KEY, keyLocation: 'https://' + HOTE + '/' + KEY + '.txt', urlList: urls.slice(0, 10000) });
const req = https.request({ hostname: 'api.indexnow.org', path: '/indexnow', method: 'POST', headers: { 'Content-Type': 'application/json; charset=utf-8', 'Content-Length': Buffer.byteLength(corps) } },
  res => { console.log('IndexNow : ' + urls.length + ' page(s) signalée(s), réponse ' + res.statusCode); res.resume(); });
req.on('error', e => console.log('IndexNow : envoi impossible (' + e.message + '), sans conséquence pour le site.'));
req.end(corps);
