/* Kuck mol! - page Ressources : liste filtrable en 4 langues */
(function(){
  var data = null;
  var $ = function(id){ return document.getElementById(id); };
  var q = $('q'), gratuit = $('gratuit'), expl = $('expl');
  var PAYANT = { paid: true };
  var CLASSE = { free: 'free', freemium: 'free', aid: 'aid', official: 'official' };

  function el(tag, cls, t){ var e = document.createElement(tag); if (cls) e.className = cls; if (t != null) e.textContent = t; return e; }
  function norm(s){ return (s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, ''); }
  function hote(u){ try { return new URL(u).hostname.replace(/^www\./, ''); } catch (e) { return ''; } }

  function filtre(l){
    if (gratuit.checked && PAYANT[l.prix]) return false;
    if (expl.value && (l.langs || []).indexOf(expl.value) < 0) return false;
    var s = norm(q.value.trim());
    if (s && norm(l.nom + ' ' + KM.pick(l.desc) + ' ' + l.url).indexOf(s) < 0) return false;
    return true;
  }

  /* Icône : le favicon du site, ou l'initiale si elle ne charge pas */
  function icone(l){
    var i = el('span', 'ico'), h = hote(l.url);
    var lettre = (l.nom.replace(/^[^A-Za-zÀ-ÿ]+/, '')[0] || '?').toUpperCase();
    if (h) {
      var im = new Image(); im.alt = ''; im.decoding = 'async';
      im.onerror = function(){ i.textContent = lettre; };
      im.onload = function(){ if (im.naturalWidth < 20) i.textContent = lettre; };
      im.src = 'https://www.google.com/s2/favicons?sz=64&domain=' + encodeURIComponent(h);
      i.appendChild(im);
    } else i.textContent = lettre;
    return i;
  }

  function rendre(){
    if (!data) return;
    var liste = $('liste'), index = $('index'), puces = $('puces'), total = 0;
    liste.innerHTML = ''; index.innerHTML = ''; puces.innerHTML = '';
    data.rubriques.forEach(function(r){
      var liens = r.liens.filter(filtre);
      liens.sort(function(a, b){ return (b.vedette ? 1 : 0) - (a.vedette ? 1 : 0); });
      var p = el('a', null, KM.pick(r.titre)); p.href = '#' + r.id; puces.appendChild(p);
      var ia = el('a', null, KM.pick(r.titre)); ia.href = '#' + r.id;
      ia.appendChild(el('span', null, String(liens.length)));
      var li = el('li'); li.appendChild(ia); index.appendChild(li);
      if (!liens.length) return;
      total += liens.length;
      var s = el('section', 'rub'); s.id = r.id;
      s.appendChild(el('h2', null, KM.pick(r.titre)));
      s.appendChild(el('p', null, KM.pick(r.intro)));
      var ul = el('ul', 'res');
      liens.forEach(function(l){
        var item = el('li', l.vedette ? 'vedette' : null);
        var a = el('a'); a.href = l.url; a.target = '_blank'; a.rel = 'noopener';
        a.appendChild(icone(l));
        a.appendChild(el('span', 'nom', l.nom));
        a.appendChild(el('span', 'desc', KM.pick(l.desc)));
        var tags = el('span', 'tags');
        tags.appendChild(el('span', 'tag ' + (CLASSE[l.prix] || ''), KM.t('p_' + l.prix)));
        if (l.langs && l.langs.length && l.langs.length < 4) tags.appendChild(el('span', 'tag lng', l.langs.map(function(x){ return x.toUpperCase(); }).join(' ')));
        tags.appendChild(el('span', 'dom', hote(l.url)));
        a.appendChild(tags);
        item.appendChild(a); ul.appendChild(item);
      });
      s.appendChild(ul); liste.appendChild(s);
    });
    if (!total) liste.appendChild(el('p', 'vide', KM.t('results_none')));
    $('compte').textContent = total + ' ' + KM.t(total === 1 ? 'results_one' : 'results_count');
    data.rubriques.forEach(function(r){ r.liens.forEach(function(l){ if (l.vedette) $('fav-desc').textContent = KM.pick(l.desc); }); });
  }

  q.addEventListener('input', function(){ rendre(); });
  q.addEventListener('keydown', function(e){ if (e.key === 'Enter') { var t = document.querySelector('.ressources'); if (t) t.scrollIntoView({ behavior: 'smooth' }); } });
  [gratuit, expl].forEach(function(e){ e.addEventListener('change', rendre); });
  document.addEventListener('km:lang', rendre);

  fetch('/ressources.json', { cache: 'no-cache' })
    .then(function(r){ return r.json(); })
    .then(function(d){
      data = d; rendre();
      if (location.hash) { var t = document.querySelector(location.hash); if (t) setTimeout(function(){ t.scrollIntoView(); }, 50); }
    })
    .catch(function(){ $('liste').innerHTML = ''; $('liste').appendChild(el('p', 'vide', KM.t('load_error'))); });
})();
