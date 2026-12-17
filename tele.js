/* Kuck mol! - page Télé et radio : scène en direct, grilles de chaînes, lecteur radio */
(function(){
  var FICHIER = '/tele-letzebuerg.m3u';
  var BASES_LOGO = ['https://chrisbotsarmy.github.io/kuckmol/', 'https://kuckmol.lu/'];
  var GROUPES = {
    'Tele op Lëtzebuergesch':     { grille: 'g-tv-lb',       radio: false },
    'Aner Chaînen zu Lëtzebuerg': { grille: 'g-tv-other',    radio: false },
    'Radio op Lëtzebuergesch':    { grille: 'g-radio-lb',    radio: true },
    'Aner Radioen zu Lëtzebuerg': { grille: 'g-radio-other', radio: true }
  };
  var SOMBRES = ['rtl-webradio'];               /* logos clairs, à poser sur fond sombre */
  var COULEURS = ['#1d4f91', '#7a1f3d', '#0f6b5c', '#5b3aa0', '#a2461b', '#24577a'];
  var ICO = {
    mute: 'M4 9v6h4l5 4V5L8 9zm12.5 3 2.6-2.6-1.1-1.1-2.6 2.6-2.6-2.6-1.1 1.1 2.6 2.6-2.6 2.6 1.1 1.1 2.6-2.6 2.6 2.6 1.1-1.1z',
    son: 'M4 9v6h4l5 4V5L8 9zm11.5 3A4.5 4.5 0 0 0 13 8v8a4.5 4.5 0 0 0 2.5-4zM13 3.2v2.1a7 7 0 0 1 0 13.4v2.1a9 9 0 0 0 0-17.6z',
    pause: 'M7 5h3.5v14H7zm6.5 0H17v14h-3.5z',
    lire: 'M7 4.5v15l12.5-7.5z'
  };

  var $ = function(id){ return document.getElementById(id); };
  var scene = $('live'), video = $('video'), audio = $('audio'), dock = $('dock');
  var chaines = [], tvCourante = null, radioCourante = null, hls = null, majDate = null;
  var https = location.protocol === 'https:';

  /* ---------- En-tête qui devient opaque au défilement ---------- */
  function nav(){ $('nav').classList.toggle('solid', window.scrollY > 40); }
  window.addEventListener('scroll', nav, { passive: true }); nav();

  /* ---------- Playlist ---------- */
  function lire(texte){
    var out = [], info = null;
    texte.split(/\r?\n/).forEach(function(l){
      l = l.trim();
      if (l.indexOf('#EXTINF') === 0) {
        var i = l.search(/,(?=[^"]*$)/);
        var brut = (i > -1 ? l.slice(i + 1) : '').trim();
        var g = /group-title="([^"]*)"/.exec(l), lo = /tvg-logo="([^"]*)"/.exec(l);
        var tag = /^\[([^\]]+)\]\s*/.exec(brut);
        var logo = lo ? lo[1] : '';
        BASES_LOGO.forEach(function(b){ if (logo.indexOf(b) === 0) logo = '/' + logo.slice(b.length); });
        info = {
          nom: brut.replace(/^\[[^\]]+\]\s*/, '').replace(/\s*\[[^\]]+\]$/, '').replace(/\s*\(\d+p\)$/, '').replace('100komma7', '100,7'),
          langue: tag ? tag[1].replace(/\s*RADIO/i, '').trim() : '',
          groupe: g ? g[1] : '', logo: logo
        };
      } else if (l && l[0] !== '#' && info) { info.url = l; out.push(info); info = null; }
    });
    return out;
  }
  function el(tag, cls, txt){ var e = document.createElement(tag); if (cls) e.className = cls; if (txt != null) e.textContent = txt; return e; }
  var COURTS = { 'Free Radio Luxembourg (FRL)': 'FRL', "L'essentiel Radio": "L'essentiel", 'Luxembourg Global Radio': 'Global Radio', 'Luxembourg Global Radio TV': 'Global Radio', 'Radio C Luxembourg': 'Radio C', 'Generation Dance Radio': 'Generation Dance' };
  function initiales(nom){ return COURTS[nom] || nom.replace(/\(.*?\)/g, '').trim(); }
  function teinte(nom){ var h = 0; for (var i = 0; i < nom.length; i++) h = (h * 31 + nom.charCodeAt(i)) >>> 0; return COULEURS[h % COULEURS.length]; }
  function bloquee(c){ return https && c.url.indexOf('http:') === 0; }

  /* Fond d'une tuile : logo, ou nom de la chaîne en grand si le logo manque */
  function fond(c){
    var f = el('span', 'fond');
    var cle = (c.logo.match(/logos\/([^.]+)\./) || [])[1];
    if (SOMBRES.indexOf(cle) > -1) f.classList.add('sombre');
    function repli(){
      f.querySelectorAll('img').forEach(function(i){ i.remove(); });
      f.classList.add('sombre');
      f.style.background = 'linear-gradient(145deg,' + teinte(c.nom) + ',#0c1a2e)';
      f.insertBefore(el('span', 'init', initiales(c.nom)), f.firstChild);
    }
    if (c.logo) {
      var im = document.createElement('img');
      im.alt = ''; im.decoding = 'async';
      im.onerror = repli;
      im.src = c.logo;
      f.appendChild(im);
    } else repli();
    return f;
  }

  function tuile(c){
    var li = el('li'), b = el('button', 'tuile'); b.type = 'button';
    var f = fond(c);
    var etat = el('span', 'etat'); etat.innerHTML = '<span class="eq"><i></i><i></i><i></i></span>';
    etat.appendChild(document.createTextNode(KM.t('playing')));
    f.appendChild(etat);
    b.appendChild(f);
    b.appendChild(el('span', 'nom', c.nom));
    var meta = el('span', 'meta');
    if (c.langue) meta.appendChild(el('span', 'code', c.langue));
    if (bloquee(c)) meta.appendChild(el('span', 'vlc-seul', KM.t('vlc_only')));
    else meta.appendChild(document.createTextNode(KM.t(c.radio ? 'kind_radio' : 'kind_tv')));
    b.appendChild(meta);
    if (bloquee(c)) b.disabled = true;
    else b.addEventListener('click', function(){ c.radio ? ecouter(c) : regarder(c, true); });
    c.boutons.push(b);
    li.appendChild(b);
    return li;
  }

  function afficher(){
    Object.keys(GROUPES).forEach(function(g){ $(GROUPES[g].grille).innerHTML = ''; });
    var rail = $('rail'); rail.innerHTML = '';
    chaines.forEach(function(c){
      c.boutons = [];
      var conf = GROUPES[c.groupe] || { grille: 'g-tv-other', radio: /radio/i.test(c.groupe) };
      c.radio = conf.radio;
      $(conf.grille).appendChild(tuile(c));
      if (c.groupe === 'Tele op Lëtzebuergesch' && !bloquee(c)) {
        var r = el('button'); r.type = 'button'; r.title = c.nom; r.setAttribute('aria-label', c.nom);
        var im = document.createElement('img'); im.alt = ''; im.src = c.logo; r.appendChild(im);
        r.addEventListener('click', function(){ regarder(c, true); });
        c.boutons.push(r); rail.appendChild(r);
      }
    });
    marquer();
    $('maj').textContent = majDate ? KM.t('updated') + ' ' + majDate.toLocaleDateString(KM.lang === 'lb' ? 'de-LU' : KM.lang, { day: 'numeric', month: 'long', year: 'numeric' }) : '';
  }

  function marquer(){
    chaines.forEach(function(c){
      var actif = (c === tvCourante && scene.classList.contains('son')) || (c === radioCourante && !audio.paused);
      (c.boutons || []).forEach(function(b){ if (actif) b.setAttribute('aria-current', 'true'); else b.removeAttribute('aria-current'); });
    });
  }

  /* ---------- Télé : la scène en haut de page ---------- */
  function chargerHls(cb){
    if (window.Hls) return cb();
    var s = document.createElement('script');
    s.src = '/vendor/hls.min.js';   /* lecteur hébergé sur le site (hls.js, licence Apache 2.0) */
    s.onload = cb; s.onerror = cb; document.head.appendChild(s);
  }
  var MSE = !!(window.MediaSource || window.ManagedMediaSource);
  function natif(url){ video.src = url; video.play().catch(function(){}); }
  function brancher(url, essai){
    if (hls) { hls.destroy(); hls = null; }
    video.removeAttribute('src');
    $('erreur').classList.remove('vis');
    if (/\.m3u8(\?|$)/i.test(url) && MSE) {
      chargerHls(function(){
        if (!(window.Hls && Hls.isSupported())) return natif(url);
        hls = new Hls({ maxBufferLength: 20, liveSyncDurationCount: 3 });
        hls.loadSource(url); hls.attachMedia(video);
        hls.on(Hls.Events.MANIFEST_PARSED, function(){ video.play().catch(function(){}); });
        hls.on(Hls.Events.ERROR, function(e, d){
          if (!d.fatal) return;
          if (d.type === Hls.ErrorTypes.MEDIA_ERROR) hls.recoverMediaError();
          else if (!essai) brancher(url, 1);
          else echec();
        });
      });
    } else natif(url);
  }
  function echec(){ if (scene.classList.contains('son')) $('erreur').classList.add('vis'); scene.classList.remove('vivant'); }
  video.addEventListener('playing', function(){ scene.classList.add('vivant'); $('erreur').classList.remove('vis'); });
  video.addEventListener('error', function(){ if (video.getAttribute('src') && tvCourante) { if (!video._essai) { video._essai = 1; brancher(tvCourante.url, 1); } else echec(); } });

  function majSon(){
    $('son-ico').setAttribute('d', video.muted ? ICO.mute : ICO.son);
    $('son').setAttribute('aria-label', KM.t(video.muted ? 'unmute' : 'mute'));
  }
  function regarder(c, avecSon){
    if (!c) return;
    var change = c !== tvCourante || (!video.getAttribute('src') && !hls);
    tvCourante = c;
    $('onair-nom').textContent = c.nom;
    video.setAttribute('aria-label', c.nom);
    if (avecSon) {
      if (dock.classList.contains('vis')) stopRadio();
      scene.classList.add('son');
      video.muted = false;
      var haut = scene.getBoundingClientRect().top;
      if (haut < 0 || haut > window.innerHeight * .5) scene.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
    if (change) { video._essai = 0; brancher(c.url); } else video.play().catch(function(){});
    majSon(); marquer();
  }
  function premiere(){ return chaines.filter(function(c){ return !c.radio && !bloquee(c); })[0]; }
  $('regarder').addEventListener('click', function(){ regarder(tvCourante || premiere(), true); });
  $('activer').addEventListener('click', function(){ regarder(tvCourante || premiere(), true); });
  $('son').addEventListener('click', function(){
    if (!tvCourante) return regarder(premiere(), true);
    if (video.muted) regarder(tvCourante, true);
    else { video.muted = true; scene.classList.remove('son'); majSon(); marquer(); }
  });
  $('plein').addEventListener('click', function(){
    regarder(tvCourante || premiere(), true);
    if (video.requestFullscreen) video.requestFullscreen().catch(function(){});
    else if (video.webkitEnterFullscreen) video.webkitEnterFullscreen();
  });

  /* ---------- Radio : barre fixe en bas ---------- */
  function ecouter(c){
    radioCourante = c;
    if (!video.muted) { video.muted = true; scene.classList.remove('son'); majSon(); }
    var lg = $('dock-logo'); lg.innerHTML = '';
    var f = fond(c); f.querySelector('.etat') && f.querySelector('.etat').remove();
    f.style.cssText += ';width:100%;height:100%;padding:0;aspect-ratio:auto;border-radius:0';
    lg.appendChild(f);
    $('dock-nom').textContent = c.nom;
    dock.classList.add('vis');
    if (audio._hls) { audio._hls.destroy(); audio._hls = null; }
    if (/\.m3u8(\?|$)/i.test(c.url) && MSE) {
      chargerHls(function(){
        if (window.Hls && Hls.isSupported()) { audio._hls = new Hls(); audio._hls.loadSource(c.url); audio._hls.attachMedia(audio); audio.play().catch(function(){}); }
      });
    } else { audio.src = c.url; audio.play().catch(function(){}); }
    marquer();
  }
  function stopRadio(){
    audio.pause();
    if (audio._hls) { audio._hls.destroy(); audio._hls = null; }
    audio.removeAttribute('src'); audio.load();
    dock.classList.remove('vis'); marquer();
  }
  audio.addEventListener('play', function(){ $('dock-ico').setAttribute('d', ICO.pause); $('dock-lire').setAttribute('aria-label', KM.t('pause')); marquer(); });
  audio.addEventListener('pause', function(){ $('dock-ico').setAttribute('d', ICO.lire); $('dock-lire').setAttribute('aria-label', KM.t('play')); marquer(); });
  $('dock-lire').addEventListener('click', function(){ if (audio.paused) { if (radioCourante) ecouter(radioCourante); } else audio.pause(); });
  $('dock-stop').addEventListener('click', stopRadio);

  /* ---------- Lien de la playlist et onglets ---------- */
  var urlPlaylist = new URL(FICHIER, location.origin).href;
  $('url-playlist').value = urlPlaylist;
  $('copier').addEventListener('click', function(){
    var s = this.querySelector('span');
    function ok(){ s.textContent = KM.t('copied'); setTimeout(function(){ s.textContent = KM.t('copy'); }, 2200); }
    function repli(){ $('url-playlist').select(); try { document.execCommand('copy'); } catch (e) {} ok(); }
    if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(urlPlaylist).then(ok, repli); else repli();
  });
  var onglets = document.querySelectorAll('[role=tab]');
  function ouvrir(id){ onglets.forEach(function(o){ var on = o.id === id; o.setAttribute('aria-selected', on); $(o.getAttribute('aria-controls')).hidden = !on; }); }
  onglets.forEach(function(o){ o.addEventListener('click', function(){ ouvrir(o.id); }); });
  if (/Android/i.test(navigator.userAgent)) ouvrir('o-and');
  else if (!/iPhone|iPad|iPod/i.test(navigator.userAgent)) ouvrir('o-pc');

  /* ---------- Démarrage : le direct tourne sans le son derrière le titre ---------- */
  fetch(FICHIER, { cache: 'no-cache' })
    .then(function(r){ if (!r.ok) throw 0; var d = r.headers.get('last-modified'); if (d) majDate = new Date(d); return r.text(); })
    .then(function(t){
      chaines = lire(t); afficher();
      var p = premiere();
      var econome = navigator.connection && navigator.connection.saveData;
      if (p && !econome && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) regarder(p, false);
      else tvCourante = p || null;
    })
    .catch(function(){ $('g-tv-lb').appendChild(el('li', 'maj', KM.t('load_error'))); });

  document.addEventListener('km:lang', function(){ if (chaines.length) afficher(); majSon(); });
})();
