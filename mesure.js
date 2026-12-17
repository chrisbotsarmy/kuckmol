/* Kuck mol! - mesure d'audience sans cookie (Umami Cloud, données dans l'Union européenne).
   Aucun cookie, aucun bandeau. Tant que KM.STATS_ID (dans i18n.js) est vide : aucune mesure.
   Le réglage « Ne pas me pister » du navigateur est respecté. */
(function(){
  try { localStorage.removeItem('km_consent'); } catch (e) {}   /* ancien choix du bandeau, devenu inutile */
  var ID = (window.KM && KM.STATS_ID) || '';
  if (!ID) return;
  var s = document.createElement('script');
  s.defer = true;
  s.src = 'https://cloud.umami.is/script.js';
  s.setAttribute('data-website-id', ID);
  s.setAttribute('data-domains', 'kuckmol.lu');
  s.setAttribute('data-do-not-track', 'true');
  document.head.appendChild(s);
})();
