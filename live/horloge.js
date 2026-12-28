/* Kuck mol! - horloge du site.
   Le planificateur de GitHub (cron) saute beaucoup de passages : la page « Haut zu Lëtzebuerg »
   et la publication programmée restaient parfois des heures sans mise à jour.
   Ce script tourne dans une tâche GitHub Actions d'environ 5 h 40, puis la tâche se relance elle-même.
   Il fait un tour à 4, 19, 34 et 49 minutes de chaque heure (heure de Luxembourg) :
   - collecte des données ouvertes (live/collecte.js décide s'il faut réécrire : données changées,
     nouveau jour, ou dernière écriture de plus de 55 minutes) ;
   - reconstruction du site (publie aussi les articles et les mots du Challenge dont l'heure est passée) ;
   - mise en ligne seulement s'il y a du nouveau.
   Gratuit : dépôt public. Aucun compte ni clé en plus. */
const { execSync } = require('child_process');
const DUREE = (5 * 60 + 40) * 60e3;            /* durée d'une tâche, sous la limite de 6 h de GitHub */
const MINUTES = [4, 19, 34, 49];
const debut = Date.now();
const sh = c => execSync(c, { stdio: 'inherit' });
const dort = ms => new Promise(r => setTimeout(r, ms));

/* Prochain tour : prochaine minute de MINUTES (le fuseau n'a pas d'effet, les fuseaux de Luxembourg et UTC ont les mêmes minutes) */
function prochain(){
  const t = new Date(Date.now() + 5000);
  t.setUTCSeconds(20, 0);
  for (let i = 0; i < 70; i++) {
    if (MINUTES.includes(t.getUTCMinutes()) && t.getTime() > Date.now()) return t.getTime();
    t.setUTCMinutes(t.getUTCMinutes() + 1);
  }
  return Date.now() + 15 * 60e3;
}

function tour(){
  sh('git fetch -q origin main && git reset -q --hard origin/main');
  try { sh('node live/collecte.js'); } catch (e) { console.log('Collecte en échec, on garde les dernières données.'); }
  sh('node build.js');
  sh('git add -A');
  try { execSync('git diff --cached --quiet'); console.log('Rien de nouveau.'); return; } catch (e) { /* il y a des changements */ }
  sh('git commit -q -m "Mise à jour automatique : données de l\'heure et publications programmées"');
  sh('git push -q origin HEAD:main');
}

(async () => {
  sh('git config user.name "kuckmol-horloge"');
  sh('git config user.email "41898282+github-actions[bot]@users.noreply.github.com"');
  while (true) {
    const t = prochain();
    if (t - debut > DUREE) break;
    await dort(t - Date.now());
    const h = new Date().toLocaleTimeString('fr-FR', { timeZone: 'Europe/Luxembourg' });
    console.log('--- Tour de ' + h);
    for (let essai = 1; essai <= 3; essai++) {
      try { tour(); break; }
      catch (e) { console.log('Tour en échec (essai ' + essai + ') : ' + e.message); await dort(20000); }
    }
  }
  /* Fin normale : on relance la tâche suivante (une tâche lancée ainsi par la tâche elle-même est autorisée par GitHub).
     Si le script plante avant, pas de relance en rafale : le passage horaire de secours redémarre l'horloge. */
  try { sh('gh workflow run horloge.yml --ref main'); console.log('Tâche suivante lancée.'); }
  catch (e) { console.log('Relance impossible, le passage de secours prendra le relais.'); }
})();
