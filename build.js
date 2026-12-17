/* Kuck mol! - fabrique les pages du site, une par langue, avec tout le texte écrit dans la page
   (pour Google et pour les assistants IA, qui ne lisent pas le JavaScript).

   Lancer :  node build.js
   Sources : modeles/*.html, i18n.js, tele-letzebuerg.m3u, ressources.json
   Produit : index.html, ressources.html (luxembourgeois), fr/, de/, en/, lb/ (renvoi vers la racine), sitemap.xml  (ne pas modifier ces fichiers à la main) */
const fs = require('fs'), path = require('path'), vm = require('vm');
const SITE = 'https://kuckmol.lu';
/* Crédit en pied de page : nom et profil LinkedIn de l'auteur (laisser LINKEDIN vide pour afficher le nom sans lien) */
const AUTEUR = 'Christophe Regnault', LINKEDIN = 'https://www.linkedin.com/in/tochristopheregnault/';
const R = f => fs.readFileSync(path.join(__dirname, f), 'utf8');

/* Textes : on exécute i18n.js dans un bac à sable pour récupérer KM.T */
const bac = { window: {}, document: { documentElement: { lang: 'fr' }, addEventListener(){}, referrer: '' },
  location: { search: '', pathname: '/', hash: '' }, URLSearchParams, localStorage: { getItem: () => null }, history: { replaceState(){} } };
bac.window = bac; vm.createContext(bac); vm.runInContext(R('i18n.js'), bac);
const KM = bac.KM, LANGS = KM.LANGS;
const t = (k, l) => { const e = KM.T[k]; if (!e) throw new Error('Texte manquant : ' + k); return e[l] || e.fr; };
const pick = (o, l) => o ? (o[l] || o.fr) : '';
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const att = s => esc(s).replace(/"/g, '&quot;');
const DEFAUT = LANGS[0];   /* langue servie à la racine du site */
const url = (l, page) => (l === DEFAUT ? '/' : '/' + l + '/') + (page === 'index.html' ? '' : page);
const LOCALE = { fr: 'fr_LU', en: 'en_GB', de: 'de_LU', lb: 'lb_LU' };

/* Playlist : même lecture que tele.js */
function lire(texte){
  const out = []; let info = null;
  texte.split(/\r?\n/).forEach(l => {
    l = l.trim();
    if (l.indexOf('#EXTINF') === 0) {
      const i = l.search(/,(?=[^"]*$)/), brut = (i > -1 ? l.slice(i + 1) : '').trim();
      const g = /group-title="([^"]*)"/.exec(l), lo = /tvg-logo="([^"]*)"/.exec(l), tag = /^\[([^\]]+)\]\s*/.exec(brut);
      let logo = lo ? lo[1] : '';
      ['https://chrisbotsarmy.github.io/kuckmol/', 'https://kuckmol.lu/'].forEach(b => { if (logo.indexOf(b) === 0) logo = '/' + logo.slice(b.length); });
      info = { nom: brut.replace(/^\[[^\]]+\]\s*/, '').replace(/\s*\[[^\]]+\]$/, '').replace(/\s*\(\d+p\)$/, '').replace('100komma7', '100,7'),
        langue: tag ? tag[1].replace(/\s*RADIO/i, '').trim() : '', groupe: g ? g[1] : '', logo };
    } else if (l && l[0] !== '#' && info) { info.url = l; out.push(info); info = null; }
  });
  return out;
}
const GROUPES = { 'Tele op Lëtzebuergesch': ['g-tv-lb', false], 'Aner Chaînen zu Lëtzebuerg': ['g-tv-other', false],
  'Radio op Lëtzebuergesch': ['g-radio-lb', true], 'Aner Radioen zu Lëtzebuerg': ['g-radio-other', true] };
const chaines = lire(R('tele-letzebuerg.m3u'));
const data = JSON.parse(R('ressources.json'));
const hote = u => { try { return new URL(u).hostname.replace(/^www\./, ''); } catch (e) { return ''; } };

function remplir(html, id, contenu){
  const re = new RegExp('(<[a-z0-9]+\\b[^>]*\\bid="' + id + '"[^>]*>)([\\s\\S]*?)(</)', 'i');
  if (!re.test(html)) throw new Error('Bloc introuvable : #' + id);
  return html.replace(re, (m, a, b, c) => a + contenu + c);
}

function grilles(html, l){
  const par = {};
  chaines.forEach(c => {
    const conf = GROUPES[c.groupe] || ['g-tv-other', /radio/i.test(c.groupe)];
    const img = c.logo ? '<img alt="" loading="lazy" decoding="async" src="' + att(c.logo) + '">' : '<span class="init">' + esc(c.nom) + '</span>';
    (par[conf[0]] = par[conf[0]] || []).push('<li><button type="button" class="tuile"><span class="fond">' + img + '</span><span class="nom">' + esc(c.nom) +
      '</span><span class="meta">' + (c.langue ? '<span class="code">' + esc(c.langue) + '</span>' : '') + esc(t(conf[1] ? 'kind_radio' : 'kind_tv', l)) + '</span></button></li>');
  });
  Object.keys(par).forEach(id => { html = remplir(html, id, par[id].join('')); });
  return html;
}

function ressources(html, l){
  let liste = '', index = '', puces = '', total = 0, fav = '';
  data.rubriques.forEach(r => {
    const liens = r.liens.slice().sort((a, b) => (b.vedette ? 1 : 0) - (a.vedette ? 1 : 0));
    total += liens.length;
    puces += '<a href="#' + att(r.id) + '">' + esc(pick(r.titre, l)) + '</a>';
    index += '<li><a href="#' + att(r.id) + '">' + esc(pick(r.titre, l)) + '<span>' + liens.length + '</span></a></li>';
    liste += '<section class="rub" id="' + att(r.id) + '"><h2>' + esc(pick(r.titre, l)) + '</h2><p>' + esc(pick(r.intro, l)) + '</p><ul class="res">' +
      liens.map(x => {
        if (x.vedette) fav = pick(x.desc, l);
        const lettre = (x.nom.replace(/^[^A-Za-zÀ-ÿ]+/, '')[0] || '?').toUpperCase();
        return '<li' + (x.vedette ? ' class="vedette"' : '') + '><a href="' + att(x.url) + '" target="_blank" rel="noopener"><span class="ico">' + esc(lettre) +
          '</span><span class="nom">' + esc(x.nom) + '</span><span class="desc">' + esc(pick(x.desc, l)) + '</span><span class="tags"><span class="tag">' +
          esc(t('p_' + x.prix, l)) + '</span><span class="dom">' + esc(hote(x.url)) + '</span></span></a></li>';
      }).join('') + '</ul></section>';
  });
  html = remplir(html, 'liste', liste); html = remplir(html, 'index', index); html = remplir(html, 'puces', puces);
  html = remplir(html, 'compte', total + ' ' + esc(t('results_count', l)));
  return remplir(html, 'fav-desc', esc(fav));
}

function tete(l, page){
  const accueil = page === 'index.html';
  const titre = accueil ? t('meta_title_home', l) : t('res_title_doc', l) + ' - Kuck mol!';
  const desc = t(accueil ? 'meta_desc_home' : 'meta_desc_res', l);
  const og = t(accueil ? 'og_desc_home' : 'res_lead', l);
  const ici = SITE + url(l, page);
  return ['<title>' + esc(titre) + '</title>',
    '<meta name="description" content="' + att(desc) + '">',
    '<link rel="canonical" href="' + ici + '">']
    .concat(LANGS.map(x => '<link rel="alternate" hreflang="' + x + '" href="' + SITE + url(x, page) + '">'))
    .concat(['<link rel="alternate" hreflang="x-default" href="' + SITE + url(DEFAUT, page) + '">',
    '<meta property="og:type" content="website">', '<meta property="og:site_name" content="Kuck mol!">',
    '<meta property="og:url" content="' + ici + '">', '<meta property="og:locale" content="' + LOCALE[l] + '">',
    '<meta property="og:title" content="' + att(titre) + '">', '<meta property="og:description" content="' + att(og) + '">',
    '<meta property="og:image" content="' + SITE + '/og-image.png">',
    '<meta name="twitter:card" content="summary_large_image">']).join('\n');
}

function donnees(l, page){
  const ici = SITE + url(l, page), g = [];
  const site = { '@type': 'WebSite', '@id': SITE + '/#site', url: SITE + '/', name: 'Kuck mol!', description: t('tagline', l), inLanguage: LANGS };
  if (page === 'index.html') {
    g.push(site, { '@type': 'WebPage', '@id': ici, url: ici, name: t('meta_title_home', l), description: t('meta_desc_home', l), inLanguage: l, isPartOf: { '@id': SITE + '/#site' } },
      { '@type': 'FAQPage', inLanguage: l, mainEntity: [1, 2, 3, 4, 5, 6].map(n => ({ '@type': 'Question', name: t('faq_q' + n, l), acceptedAnswer: { '@type': 'Answer', text: t('faq_a' + n, l) + (n === 6 ? ' ' + t('vlc_dl_pc', l) + ' (https://www.videolan.org/vlc/) ; ' + t('vlc_dl_ios', l) + ' (https://apps.apple.com/app/vlc-media-player/id650377962) ; ' + t('vlc_dl_android', l) + ' (https://play.google.com/store/apps/details?id=org.videolan.vlc)' : '') } })) },
      { '@type': 'ItemList', name: t('guide_title', l), itemListElement: chaines.map((c, i) => ({ '@type': 'ListItem', position: i + 1, name: c.nom })) });
  } else {
    g.push(site, { '@type': 'CollectionPage', '@id': ici, url: ici, name: t('res_title_doc', l), description: t('meta_desc_res', l), inLanguage: l, isPartOf: { '@id': SITE + '/#site' },
      hasPart: data.rubriques.map(r => ({ '@type': 'ItemList', name: pick(r.titre, l), url: ici + '#' + r.id, numberOfItems: r.liens.length })) });
  }
  return '<script type="application/ld+json">' + JSON.stringify({ '@context': 'https://schema.org', '@graph': g }).replace(/</g, '\\u003c') + '</script>';
}

function page(l, nom){
  let h = R('modeles/' + nom);
  h = h.replace('<!--AUTEUR-->', LINKEDIN ? '<a href="' + att(LINKEDIN) + '" target="_blank" rel="noopener author">' + esc(AUTEUR) + '</a>' : esc(AUTEUR));
  h = h.replace('{{lang}}', l).replace('<!--SEO-->', tete(l, nom)).replace('<!--JSONLD-->', donnees(l, nom));
  LANGS.forEach(x => { h = h.split('{{url_' + x + '}}').join(url(x, nom)); });
  h = h.replace(/<a data-lang="(\w+)"/g, (m, x) => x === l ? m + ' aria-current="true"' : m);
  /* attributs traduits, puis textes traduits */
  h = h.replace(/data-i18n-attr="([^"]+)"/g, (m, v) => m + v.split(';').map(p => { const kv = p.split(':'); return ' ' + kv[0] + '="' + att(t(kv[1], l)) + '"'; }).join(''));
  h = h.replace(/(<([a-z0-9]+)\b[^>]*\bdata-i18n="([^"]+)"[^>]*>)([^<]*)(<\/\2>)/g, (m, a, tag, k, vieux, z) => a + esc(t(k, l)) + z);
  h = nom === 'index.html' ? grilles(h, l) : ressources(h, l);
  if (/\{\{|<!--SEO|<!--JSONLD|<!--AUTEUR/.test(h)) throw new Error('Marqueur non remplacé dans ' + nom + ' (' + l + ')');
  const dossier = l === DEFAUT ? __dirname : path.join(__dirname, l);
  fs.mkdirSync(dossier, { recursive: true });
  fs.writeFileSync(path.join(dossier, nom), h.replace('<!DOCTYPE html>', '<!DOCTYPE html>\n<!-- Page fabriquée par build.js : modifier modeles/' + nom + ' ou i18n.js, puis relancer "node build.js" -->'));
}

const PAGES = ['index.html', 'ressources.html'];
LANGS.forEach(l => PAGES.forEach(p => page(l, p)));

/* L'adresse /lb/ renvoie vers la racine, où se trouve la version luxembourgeoise */
PAGES.forEach(p => {
  const cible = SITE + url(DEFAUT, p);
  fs.mkdirSync(path.join(__dirname, DEFAUT), { recursive: true });
  fs.writeFileSync(path.join(__dirname, DEFAUT, p), '<!DOCTYPE html>\n<html lang="' + DEFAUT + '"><head><meta charset="utf-8"><title>Kuck mol!</title><link rel="canonical" href="' + cible +
    '"><meta name="robots" content="noindex"><meta http-equiv="refresh" content="0; url=' + url(DEFAUT, p) + '"><script>location.replace("' + url(DEFAUT, p) + '" + location.hash)</script></head><body><a href="' + url(DEFAUT, p) + '">Kuck mol!</a></body></html>\n');
});

/* Plan du site, avec les équivalences entre langues */
const jour = new Date().toISOString().slice(0, 10);
fs.writeFileSync(path.join(__dirname, 'sitemap.xml'), '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n' +
  PAGES.map(p => LANGS.map(l => '  <url>\n    <loc>' + SITE + url(l, p) + '</loc>\n    <lastmod>' + jour + '</lastmod>\n' +
    LANGS.map(x => '    <xhtml:link rel="alternate" hreflang="' + x + '" href="' + SITE + url(x, p) + '"/>\n').join('') +
    '    <xhtml:link rel="alternate" hreflang="x-default" href="' + SITE + url(DEFAUT, p) + '"/>\n  </url>\n').join('')).join('') + '</urlset>\n');
console.log('OK : ' + LANGS.length * PAGES.length + ' pages, ' + chaines.length + ' chaînes, ' + data.rubriques.reduce((n, r) => n + r.liens.length, 0) + ' ressources.');
