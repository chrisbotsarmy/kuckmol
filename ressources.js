/* Kuck mol! - page Ressources : liste filtrable en 4 langues */
(function(){
  var data = null;
  var $ = function(id){ return document.getElementById(id); };
  var q = $('q'), gratuit = $('gratuit'), expl = $('expl');
  var PAYANT = { paid: true };
  var CLASSE = { free: 'free', freemium: 'free', aid: 'aid', official: 'official' };

  function txt(tag, cls, t){ var e = document.createElement(tag); if (cls) e.className = cls; if (t != null) e.textContent = t; return e; }
  function norm(s){ return (s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, ''); }

  function filtre(l){
    if (gratuit.checked && PAYANT[l.prix]) return false;
    if (expl.value && (l.langs || []).indexOf(expl.value) < 0) return false;
    var s = norm(q.value.trim());
    if (s && norm(l.nom + ' ' + KM.pick(l.desc) + ' ' + l.url).indexOf(s) < 0) return false;
    return true;
  }

  function rendre(){
    if (!data) return;
    var liste = $('liste'), index = $('index'), total = 0;
    liste.innerHTML = ''; index.innerHTML = '';
    data.rubriques.forEach(function(r){
      var liens = r.liens.filter(filtre);
      liens.sort(function(a, b){ return (b.vedette ? 1 : 0) - (a.vedette ? 1 : 0); });
      var ia = txt('a', null, KM.pick(r.titre)); ia.href = '#' + r.id;
      ia.appendChild(txt('span', null, String(liens.length)));
      var li = document.createElement('li'); li.appendChild(ia); index.appendChild(li);
      if (!liens.length) return;
      total += liens.length;
      var s = txt('section', 'rub'); s.id = r.id;
      s.appendChild(txt('h2', null, KM.pick(r.titre)));
      s.appendChild(txt('p', null, KM.pick(r.intro)));
      var ul = txt('ul', 'res');
      liens.forEach(function(l){
        var item = txt('li', l.vedette ? 'vedette' : null);
        var a = txt('a'); a.href = l.url; a.target = '_blank'; a.rel = 'noopener';
        a.appendChild(txt('span', 'nom', l.nom));
        var tags = txt('span', 'tags');
        tags.appendChild(txt('span', 'tag ' + (CLASSE[l.prix] || ''), KM.t('p_' + l.prix)));
        if (l.langs && l.langs.length && l.langs.length < 4) tags.appendChild(txt('span', 'tag lng', l.langs.map(function(x){ return x.toUpperCase(); }).join(' ')));
        a.appendChild(tags);
        a.appendChild(txt('span', 'desc', KM.pick(l.desc)));
        try { a.appendChild(txt('span', 'dom', new URL(l.url).hostname.replace(/^www\./, ''))); } catch (e) {}
        item.appendChild(a); ul.appendChild(item);
      });
      s.appendChild(ul); liste.appendChild(s);
    });
    if (!total) liste.appendChild(txt('p', 'vide', KM.t('results_none')));
    $('compte').textContent = total + ' ' + KM.t(total === 1 ? 'results_one' : 'results_count');
    var fav = null;
    data.rubriques.forEach(function(r){ r.liens.forEach(function(l){ if (l.vedette) fav = l; }); });
    if (fav) $('fav-desc').textContent = KM.pick(fav.desc);
  }

  [q, gratuit, expl].forEach(function(e){ e.addEventListener('input', rendre); e.addEventListener('change', rendre); });
  document.addEventListener('km:lang', rendre);

  fetch('ressources.json', { cache: 'no-cache' })
    .then(function(r){ return r.json(); })
    .then(function(d){
      data = d; rendre();
      if (location.hash) { var t = document.querySelector(location.hash); if (t) t.scrollIntoView(); }
    })
    .catch(function(){ $('liste').innerHTML = ''; $('liste').appendChild(txt('p', 'vide', KM.t('load_error'))); });
})();
