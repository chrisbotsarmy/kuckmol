/* Kuck mol! - page « Haut zu Lëtzebuerg » : webcams du CITA affichées à la demande, et alerte si les données sont anciennes. */
(function(){
  var p = document.querySelector('.lv-ancien');
  /* Alerte si les données ont plus de 2 heures, ou si elles datent d'un autre jour que celui du visiteur (heure de Luxembourg) */
  function jourDe(t){ try { return new Date(t).toLocaleDateString('en-CA', { timeZone: 'Europe/Luxembourg' }); } catch (e) { return ''; } }
  function verifAncien(){ if (!p) return; var t = Date.parse(p.getAttribute('data-collecte')); if (t && (Date.now() - t > 2 * 3600e3 || (Date.now() - t > 20 * 60e3 && jourDe(t) !== jourDe(Date.now())))) p.hidden = false; }
  verifAncien(); setInterval(verifAncien, 60000);
  /* Date du jour : afficher le bloc du jour à Luxembourg, et basculer à minuit si la page reste ouverte */
  var blocs = document.querySelectorAll('.lv-jour-date');
  function jourLux(){ try { return new Date().toLocaleDateString('en-CA', { timeZone: 'Europe/Luxembourg' }); } catch (e) { return ''; } }
  function majJour(){
    var j = jourLux(), trouve = false, i;
    for (i = 0; i < blocs.length; i++) if (blocs[i].getAttribute('data-jour') === j) trouve = true;
    if (trouve) for (i = 0; i < blocs.length; i++) blocs[i].hidden = blocs[i].getAttribute('data-jour') !== j;
  }
  if (blocs.length > 1) { majJour(); setInterval(majJour, 60000); }
  document.addEventListener('click', function(e){
    var b = e.target.closest && e.target.closest('.lv-cam-btn'); if (!b) return;
    var f = b.parentNode, id = f.getAttribute('data-cam'), img = new Image();
    img.alt = f.querySelector('figcaption').textContent; img.width = 400; img.height = 320; img.decoding = 'async';
    img.src = 'https://www.cita.lu/info_trafic/cameras/images/cccam_' + id + '.jpg?t=' + Math.floor(Date.now() / 60000);
    img.onerror = function(){ f.classList.add('lv-cam-ko'); };
    b.replaceWith(img);
  });
})();
