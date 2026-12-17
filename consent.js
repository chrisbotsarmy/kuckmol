/* Kuck mol! - mesure d'audience Google Analytics 4, chargée seulement après accord du visiteur.
   Tant que KM.GA_ID (dans i18n.js) est vide : aucun bandeau, aucune mesure. */
(function(){
  var ID = (window.KM && KM.GA_ID) || '';
  if (!ID) return;
  var CLE = 'km_consent';
  var lien = document.getElementById('cookies-ouvrir');
  function lu(){ try { return localStorage.getItem(CLE); } catch (e) { return null; } }
  function note(v){ try { localStorage.setItem(CLE, v); } catch (e) {} }

  function charger(){
    if (window.gtag) return;
    window.dataLayer = window.dataLayer || [];
    window.gtag = function(){ dataLayer.push(arguments); };
    gtag('js', new Date());
    gtag('config', ID, { anonymize_ip: true });
    var s = document.createElement('script');
    s.async = true; s.src = 'https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(ID);
    document.head.appendChild(s);
  }

  function bandeau(){
    if (document.querySelector('.consent')) return;
    var b = document.createElement('div');
    b.className = 'consent'; b.setAttribute('role', 'dialog'); b.setAttribute('aria-live', 'polite'); b.setAttribute('aria-label', 'Cookies');
    var p = document.createElement('p'); p.textContent = KM.t('cookie_text'); b.appendChild(p);
    var a = document.createElement('div'); a.className = 'actions';
    [['cookie_refuse', 'non'], ['cookie_accept', 'oui']].forEach(function(x){
      var bt = document.createElement('button'); bt.type = 'button'; bt.textContent = KM.t(x[0]);
      bt.addEventListener('click', function(){
        var avant = lu();
        note(x[1]); b.remove();
        if (x[1] === 'oui') charger();
        else if (avant === 'oui') location.reload();   /* retrait de l'accord : on recharge sans la mesure */
      });
      a.appendChild(bt);
    });
    b.appendChild(a); document.body.appendChild(b);
  }

  if (lien) { lien.hidden = false; lien.addEventListener('click', bandeau); }
  var choix = lu();
  if (choix === 'oui') charger();
  else if (choix !== 'non') bandeau();
})();
