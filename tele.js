/* Kuck mol! - page Télé et radio : guide des chaînes et lecteur */
(function(){
  var FICHIER = 'tele-letzebuerg.m3u';
  var GROUPES = {
    'Tele op Lëtzebuergesch':     { cle: 'grp_tv_lb',      col: 0, radio: false },
    'Aner Chaînen zu Lëtzebuerg': { cle: 'grp_tv_other',   col: 0, radio: false },
    'Radio op Lëtzebuergesch':    { cle: 'grp_radio_lb',   col: 1, radio: true },
    'Aner Radioen zu Lëtzebuerg': { cle: 'grp_radio_other',col: 1, radio: true }
  };
  var ICO_TV = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 5h18v12H3zM8 20h8v-1.5H8z"/></svg>';
  var ICO_RADIO = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 8h16v12H4zM6 7l11-4 .6 1.5L9.5 7z"/><circle cx="9" cy="14" r="3" fill="#fff"/></svg>';
  var ICO_PLAY = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 4v16l14-8z"/></svg>';

  var chaines = [], courante = null, hls = null, majDate = null;
  var $ = function(id){ return document.getElementById(id); };
  var lecteur = $('lecteur'), video = $('video'), affiche = $('affiche'), erreur = $('erreur');

  /* ---- Lien de la playlist ---- */
  var urlPlaylist = new URL(FICHIER, location.href.split('?')[0].split('#')[0]).href;
  $('url-playlist').value = urlPlaylist;
  $('copier').addEventListener('click', function(){
    var b = this, s = b.querySelector('span');
    function ok(){ s.textContent = KM.t('copied'); setTimeout(function(){ s.textContent = KM.t('copy'); }, 2200); }
    if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(urlPlaylist).then(ok, fallback); else fallback();
    function fallback(){ $('url-playlist').select(); try { document.execCommand('copy'); } catch(e) {} ok(); }
  });

  /* ---- Onglets appareils ---- */
  var onglets = document.querySelectorAll('[role=tab]');
  function ouvrir(id){
    onglets.forEach(function(o){ var on = o.id === id; o.setAttribute('aria-selected', on); $(o.getAttribute('aria-controls')).hidden = !on; });
  }
  onglets.forEach(function(o){ o.addEventListener('click', function(){ ouvrir(o.id); }); });
  if (/Android/i.test(navigator.userAgent)) ouvrir('o-and');
  else if (!/iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent)) ouvrir('o-pc');

  /* ---- Lecture de la playlist ---- */
  function lire(texte){
    var out = [], info = null;
    texte.split(/\r?\n/).forEach(function(l){
      l = l.trim();
      if (l.indexOf('#EXTINF') === 0) {
        var i = l.search(/,(?=[^"]*$)/);
        var nom = (i > -1 ? l.slice(i + 1) : '').trim();
        var g = /group-title="([^"]*)"/.exec(l), lo = /tvg-logo="([^"]*)"/.exec(l);
        var tag = /^\[([^\]]+)\]\s*/.exec(nom);
        info = { nom: nom.replace(/^\[[^\]]+\]\s*/, '').replace(/\s*\[[^\]]+\]$/, '').replace(/\s*\(\d+p\)$/, ''),
                 langue: tag ? tag[1].replace(/\s*RADIO/i, '').trim() : '', groupe: g ? g[1] : '', logo: lo ? lo[1] : '' };
      } else if (l && l[0] !== '#' && info) { info.url = l; out.push(info); info = null; }
    });
    return out;
  }

  function el(tag, cls, html){ var e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; }
  function txt(tag, cls, t){ var e = document.createElement(tag); if (cls) e.className = cls; e.textContent = t; return e; }

  function afficher(){
    var guide = $('guide'); guide.innerHTML = '';
    var cols = [el('div'), el('div')], ordre = [];
    chaines.forEach(function(c){ if (ordre.indexOf(c.groupe) < 0) ordre.push(c.groupe); });
    ordre.forEach(function(g){
      var conf = GROUPES[g] || { cle: null, col: 0, radio: /radio/i.test(g) };
      var liste = chaines.filter(function(c){ return c.groupe === g; });
      var bloc = el('div', 'groupe'); bloc.style.marginBottom = '28px';
      var h = txt('h3', null, conf.cle ? KM.t(conf.cle) : g);
      h.appendChild(txt('span', 'nb', '(' + liste.length + ')'));
      var ul = el('ul', 'liste');
      liste.forEach(function(c){
        c.radio = conf.radio;
        var li = el('li'), b = el('button', 'chaine'); b.type = 'button';
        var v = el('span', 'vign', conf.radio ? ICO_RADIO : ICO_TV);
        if (c.logo) { var im = new Image(); im.alt = ''; im.loading = 'lazy'; im.onload = function(){ v.innerHTML = ''; v.appendChild(im); }; im.src = c.logo; }
        var t = el('span');
        t.appendChild(txt('span', 'nom', c.nom));
        var bloque = location.protocol === 'https:' && c.url.indexOf('http:') === 0;
        var meta = el('span', 'meta');
        if (c.langue) meta.appendChild(txt('b', 'code', c.langue));
        meta.appendChild(document.createTextNode(KM.t(conf.radio ? 'kind_radio' : 'kind_tv') + (bloque ? ', ' + KM.t('vlc_only') : '')));
        t.appendChild(meta);
        b.appendChild(v); b.appendChild(t); b.appendChild(el('span', 'jouer', ICO_PLAY));
        b.setAttribute('aria-label', c.nom);
        if (bloque) b.disabled = true; else b.addEventListener('click', function(){ jouer(c); });
        if (courante && courante.url === c.url) b.setAttribute('aria-current', 'true');
        c.bouton = b;
        li.appendChild(b); ul.appendChild(li);
      });
      bloc.appendChild(h); bloc.appendChild(ul); cols[conf.col].appendChild(bloc);
    });
    guide.appendChild(cols[0]); guide.appendChild(cols[1]);
    $('maj').textContent = majDate ? KM.t('updated') + ' ' + majDate.toLocaleDateString(KM.lang === 'lb' ? 'de-LU' : KM.lang, { day: 'numeric', month: 'long', year: 'numeric' }) : '';
  }

  /* ---- Lecteur ---- */
  function chargerHls(cb){
    if (window.Hls) return cb();
    var s = document.createElement('script');
    s.src = 'https://cdn.jsdelivr.net/npm/hls.js@1/dist/hls.min.js';
    s.onload = cb; s.onerror = cb; document.head.appendChild(s);
  }
  function jouer(c){
    if (!c) return;
    courante = c;
    erreur.classList.remove('vis');
    chaines.forEach(function(x){ if (x.bouton) x.bouton.removeAttribute('aria-current'); });
    if (c.bouton) c.bouton.setAttribute('aria-current', 'true');
    affiche.hidden = true; video.hidden = false; $('fermer').hidden = false;
    lecteur.classList.toggle('son', !!c.radio);
    lecteur.classList.add('colle');
    $('en-cours').textContent = c.nom; $('radio-nom').textContent = c.nom;
    if (hls) { hls.destroy(); hls = null; }
    video.removeAttribute('src'); video.load();
    var estHls = /\.m3u8(\?|$)/i.test(c.url) || /\/hls\//.test(c.url);
    if (estHls && !video.canPlayType('application/vnd.apple.mpegurl')) {
      chargerHls(function(){
        if (window.Hls && Hls.isSupported()) {
          hls = new Hls(); hls.loadSource(c.url); hls.attachMedia(video);
          hls.on(Hls.Events.MANIFEST_PARSED, function(){ video.play().catch(function(){}); });
          hls.on(Hls.Events.ERROR, function(e, d){ if (d.fatal) erreur.classList.add('vis'); });
        } else { video.src = c.url; video.play().catch(function(){}); }
      });
    } else { video.src = c.url; video.play().catch(function(){}); }
    var haut = lecteur.getBoundingClientRect().top;
    if (haut < 0 || haut > window.innerHeight * .6) lecteur.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
  video.addEventListener('error', function(){ if (video.getAttribute('src')) erreur.classList.add('vis'); });
  $('fermer').addEventListener('click', function(){
    if (hls) { hls.destroy(); hls = null; }
    video.pause(); video.removeAttribute('src'); video.load();
    video.hidden = true; affiche.hidden = false; this.hidden = true;
    lecteur.classList.remove('son', 'colle'); erreur.classList.remove('vis');
    if (courante && courante.bouton) courante.bouton.removeAttribute('aria-current');
    courante = null;
  });
  function premiere(){ return chaines.filter(function(c){ return !(location.protocol === 'https:' && c.url.indexOf('http:') === 0); })[0]; }
  affiche.addEventListener('click', function(){ jouer(premiere()); });
  $('lancer').addEventListener('click', function(){ jouer(premiere()); });

  fetch(FICHIER, { cache: 'no-cache' })
    .then(function(r){ if (!r.ok) throw 0; var d = r.headers.get('last-modified'); if (d) majDate = new Date(d); return r.text(); })
    .then(function(t){ chaines = lire(t); afficher(); })
    .catch(function(){ $('guide').innerHTML = ''; $('guide').appendChild(txt('p', 'etat', KM.t('load_error'))); });

  document.addEventListener('km:lang', function(){ if (chaines.length) afficher(); });
})();
