/* Kuck mol! - fabrique les pages du site, une par langue, avec tout le texte écrit dans la page
   (pour Google et pour les assistants IA, qui ne lisent pas le JavaScript).

   Lancer :  node build.js
   Sources : modeles/*.html, i18n.js, tele-letzebuerg.m3u, ressources.json, _articles/ (le blog), _live/donnees.json (page Haut zu Lëtzebuerg)
   Produit : index.html, ressources.html, blog/ (luxembourgeois), fr/, de/, en/, lb/ (renvoi vers la racine), sitemap.xml  (ne pas modifier ces fichiers à la main)

   Blog : un dossier par article dans _articles/, avec meta.json (date, categorie) et un fichier par langue (lb.txt, fr.txt, de.txt, en.txt).
   Chaque fichier commence par "titre:", "description:", "chapo:", "slug:", puis une ligne "---", puis le texte de l'article en HTML. */
const fs = require('fs'), path = require('path'), vm = require('vm');
const SITE = 'https://kuckmol.lu';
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
const HAUT_SLUG = require('./live/page.js').SLUG, CHALLENGE_SLUG = require('./challenge/page.js').SLUG;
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
/* Date de dernière modification des pages fixes (accueil, ressources, page légale) : sert au plan du site
   et aux données structurées (dateModified). À avancer à la main quand on modifie ces pages ou les modèles. */
const MAJ_SITE = '2026-12-25';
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
  const accueil = page === 'index.html', legal = page === 'legal.html';
  const titre = accueil ? t('meta_title_home', l) : (legal ? t('legal_title', l) : t('res_title_doc', l)) + ' - Kuck mol!';
  const desc = t(accueil ? 'meta_desc_home' : legal ? 'meta_desc_legal' : 'meta_desc_res', l);
  const og = t(accueil ? 'og_desc_home' : legal ? 'meta_desc_legal' : 'res_lead', l);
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
    g.push(site, { '@type': 'WebPage', '@id': ici, url: ici, name: t('meta_title_home', l), description: t('meta_desc_home', l), inLanguage: l, isPartOf: { '@id': SITE + '/#site' }, dateModified: MAJ_SITE },
      { '@type': 'FAQPage', inLanguage: l, mainEntity: [1, 2, 3, 4, 5, 6, 7].map(n => ({ '@type': 'Question', name: t('faq_q' + n, l), acceptedAnswer: { '@type': 'Answer', text: t('faq_a' + n, l) + (n === 6 ? ' ' + t('vlc_dl_pc', l) + ' (https://www.videolan.org/vlc/) ; ' + t('vlc_dl_ios', l) + ' (https://apps.apple.com/app/vlc-media-player/id650377962) ; ' + t('vlc_dl_android', l) + ' (https://play.google.com/store/apps/details?id=org.videolan.vlc)' : '') } })) },
      { '@type': 'ItemList', name: t('guide_title', l), itemListElement: chaines.map((c, i) => ({ '@type': 'ListItem', position: i + 1, name: c.nom })) });
  } else if (page === 'legal.html') {
    g.push(site, { '@type': 'WebPage', '@id': ici, url: ici, name: t('legal_title', l), description: t('meta_desc_legal', l), inLanguage: l, isPartOf: { '@id': SITE + '/#site' }, dateModified: MAJ_SITE });
  } else {
    g.push(site, { '@type': 'CollectionPage', '@id': ici, url: ici, name: t('res_title_doc', l), description: t('meta_desc_res', l), inLanguage: l, isPartOf: { '@id': SITE + '/#site' },
      hasPart: data.rubriques.map(r => ({ '@type': 'ItemList', name: pick(r.titre, l), url: ici + '#' + r.id, numberOfItems: r.liens.length })) });
  }
  return '<script type="application/ld+json">' + JSON.stringify({ '@context': 'https://schema.org', '@graph': g }).replace(/</g, '\\u003c') + '</script>';
}

/* Étapes communes à toutes les pages : auteur, langue, liens vers les autres langues, textes traduits */
function habiller(h, l, autres){
  h = h.replace('{{lang}}', l);
  LANGS.forEach(x => { h = h.split('{{url_' + x + '}}').join(autres[x]); });
  h = h.split('{{home}}').join(url(l, 'index.html')).split('{{res}}').join(url(l, 'ressources.html')).split('{{blog}}').join(blogUrl(l)).split('{{legal}}').join(url(l, 'legal.html'));
  h = h.split('{{haut}}').join(url(l, 'index.html') + HAUT_SLUG[l]).split('{{challenge}}').join(url(l, 'index.html') + CHALLENGE_SLUG[l]);
  h = h.replace(/<a data-lang="(\w+)"/g, (m, x) => x === l ? m + ' aria-current="true"' : m);
  /* attributs traduits, puis textes traduits */
  h = h.replace(/data-i18n-attr="([^"]+)"/g, (m, v) => m + v.split(';').map(p => { const kv = p.split(':'); return ' ' + kv[0] + '="' + att(t(kv[1], l)) + '"'; }).join(''));
  return h.replace(/(<([a-z0-9]+)\b[^>]*\bdata-i18n="([^"]+)"[^>]*>)([^<]*)(<\/\2>)/g, (m, a, tag, k, vieux, z) => a + esc(t(k, l)) + z);
}
function ecrire(chemin, nom, h, source){
  if (/\{\{|<!--(SEO|JSONLD|CORPS)/.test(h)) throw new Error('Marqueur non remplacé dans ' + source);
  const dossier = path.join(__dirname, chemin);
  fs.mkdirSync(dossier, { recursive: true });
  fs.writeFileSync(path.join(dossier, nom), h.replace('<!DOCTYPE html>', '<!DOCTYPE html>\n<!-- Page fabriquée par build.js : modifier ' + source + ', puis relancer "node build.js" -->'));
}

function page(l, nom){
  const autres = {}; LANGS.forEach(x => { autres[x] = url(x, nom); });
  let h = R('modeles/' + nom).replace('<!--SEO-->', tete(l, nom)).replace('<!--JSONLD-->', donnees(l, nom));
  h = habiller(h, l, autres);
  h = nom === 'index.html' ? remplir(grilles(h, l), 'acc-duo', challenge.accueil(l) + (live ? live.resume(l) : '')) : nom === 'ressources.html' ? ressources(h, l) : h;
  ecrire(l === DEFAUT ? '' : l, nom, h, 'modeles/' + nom + ' ou i18n.js');
}

/* ---------- Blog ---------- */
const blogUrl = l => url(l, 'index.html') + 'blog/';
const MOIS = { fr: ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre'],
  en: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'],
  de: ['Januar', 'Februar', 'März', 'April', 'Mai', 'Juni', 'Juli', 'August', 'September', 'Oktober', 'November', 'Dezember'],
  lb: ['Januar', 'Februar', 'Mäerz', 'Abrëll', 'Mee', 'Juni', 'Juli', 'August', 'September', 'Oktober', 'November', 'Dezember'] };
const dateTexte = (iso, l) => { const p = iso.split('-').map(Number), m = MOIS[l][p[1] - 1]; return l === 'fr' || l === 'en' ? p[2] + ' ' + m + ' ' + p[0] : p[2] + '. ' + m + ' ' + p[0]; };

/* Décalage horaire du Luxembourg à une date donnée : +01:00 en hiver, +02:00 en été. */
function decalage(jourIso){
  const d = new Date(jourIso + 'T12:00:00Z');
  const h = Number(new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/Luxembourg', hour: '2-digit', hour12: false }).format(d));
  return '+0' + (h - 12) + ':00';
}
function lireArticles(){
  const base = path.join(__dirname, '_articles');
  if (!fs.existsSync(base)) return [];
  return fs.readdirSync(base).filter(d => fs.statSync(path.join(base, d)).isDirectory()).map(id => {
    const meta = JSON.parse(R('_articles/' + id + '/meta.json'));
    if (!/^\d{4}-\d\d-\d\d$/.test(meta.date || '')) throw new Error('Date manquante ou mal écrite (AAAA-MM-JJ) : _articles/' + id + '/meta.json');
    if (!KM.T['cat_' + meta.categorie]) throw new Error('Catégorie inconnue dans _articles/' + id + '/meta.json : ' + meta.categorie);
    if (meta.heure && !/^\d\d:\d\d$/.test(meta.heure)) throw new Error('Heure mal écrite (HH:MM) : _articles/' + id + '/meta.json');
    const a = { id, date: meta.date, heure: meta.heure || '08:00', maj: meta.maj || meta.date, categorie: meta.categorie };
    if (meta.image) {   /* photo facultative : fichier sur le site, auteur et licence obligatoires */
      ['fichier', 'partage', 'largeur', 'hauteur', 'auteur', 'licence', 'licenceUrl', 'source'].forEach(k => { if (!meta.image[k]) throw new Error('Champ image.' + k + ' manquant dans _articles/' + id + '/meta.json'); });
      ['fichier', 'partage'].forEach(k => { if (!fs.existsSync(path.join(__dirname, meta.image[k]))) throw new Error('Photo introuvable : ' + meta.image[k]); });
      a.image = meta.image;
    }
    a.quand = a.date + 'T' + a.heure + ':00' + decalage(a.date);   /* date et heure de publication, heure du Luxembourg */
    LANGS.forEach(l => {
      const f = '_articles/' + id + '/' + l + '.txt';
      if (!fs.existsSync(path.join(__dirname, f))) throw new Error('Il manque la version "' + l + '" de l\'article : ' + f);
      const brut = R(f), i = brut.search(/^---\s*$/m);
      if (i < 0) throw new Error('Ligne "---" introuvable dans ' + f);
      const v = { corps: brut.slice(i).replace(/^---\s*\n?/, '').trim() };
      brut.slice(0, i).split(/\r?\n/).forEach(x => { const m = /^(\w+)\s*:\s*(.+)$/.exec(x.trim()); if (m) v[m[1]] = m[2].trim(); });
      ['titre', 'description', 'chapo', 'slug'].forEach(k => { if (!v[k]) throw new Error('Champ "' + k + '" manquant dans ' + f); });
      if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(v.slug)) throw new Error('Slug invalide dans ' + f + ' (minuscules, chiffres et tirets uniquement) : ' + v.slug);
      if (a.image) ['image_alt', 'legende'].forEach(k => { if (!v[k]) throw new Error('Champ "' + k + '" manquant dans ' + f + ' (obligatoire avec une photo)'); });
      v.minutes = Math.max(1, Math.round(v.corps.replace(/<[^>]+>/g, ' ').split(/\s+/).filter(Boolean).length / 200));
      a[l] = v;
    });
    return a;
  }).filter(a => process.env.KM_TOUT === '1' || new Date(a.quand) <= new Date())   /* un article daté dans le futur attend son heure */
    .sort((x, y) => x.quand < y.quand ? 1 : x.quand > y.quand ? -1 : (x.id < y.id ? -1 : 1));
}
const articles = lireArticles();
const artUrl = (a, l) => blogUrl(l) + a[l].slug + '/';
/* Lien vers un autre article : {{article:dossier|texte}}. Tant que l'article visé n'est pas publié, seul le texte s'affiche (pas de lien mort) ;
   le lien apparaît tout seul à la construction qui suit sa publication. */
const articleUrl = (id, l) => { const a = articles.find(x => x.id === id); return a ? artUrl(a, l) : null; };
const liensArticles = (h, l) => h.replace(/\{\{article:([\w-]+)\|([^}]+)\}\}/g, (m, id, txt) => {
  if (!fs.existsSync(path.join(__dirname, '_articles', id))) throw new Error('Lien vers un article inconnu : ' + id);
  const u = articleUrl(id, l); return u ? '<a href="' + u + '">' + txt + '</a>' : txt; });

function teteBlog(l, o){
  const ici = SITE + o.autres[l];
  return ['<title>' + esc(o.titre) + '</title>',
    '<meta name="description" content="' + att(o.desc) + '">',
    '<link rel="canonical" href="' + ici + '">']
    .concat(LANGS.map(x => '<link rel="alternate" hreflang="' + x + '" href="' + SITE + o.autres[x] + '">'))
    .concat(['<link rel="alternate" hreflang="x-default" href="' + SITE + o.autres[DEFAUT] + '">',
    '<link rel="alternate" type="application/rss+xml" title="Kuck mol! - Blog" href="' + SITE + blogUrl(l) + 'feed.xml">',
    '<meta property="og:type" content="' + (o.article ? 'article' : 'website') + '">', '<meta property="og:site_name" content="Kuck mol!">',
    '<meta property="og:url" content="' + ici + '">', '<meta property="og:locale" content="' + LOCALE[l] + '">',
    '<meta property="og:title" content="' + att(o.titre) + '">', '<meta property="og:description" content="' + att(o.desc) + '">',
    '<meta property="og:image" content="' + SITE + (o.image ? '/' + o.image.partage : '/og-image.png') + '">'])
    .concat(o.image ? ['<meta property="og:image:width" content="' + o.image.largeur + '">', '<meta property="og:image:height" content="' + o.image.hauteur + '">',
      '<meta property="og:image:alt" content="' + att(o.imageAlt) + '">'] : [])
    .concat(o.article ? ['<meta property="article:published_time" content="' + o.article.quand + '">', '<meta property="article:modified_time" content="' + o.article.maj + '">'] : [])
    .concat(['<meta name="twitter:card" content="summary_large_image">']).join('\n');
}
const jsonld = g => '<script type="application/ld+json">' + JSON.stringify({ '@context': 'https://schema.org', '@graph': g }).replace(/</g, '\\u003c') + '</script>';
const SITE_LD = l => ({ '@type': 'WebSite', '@id': SITE + '/#site', url: SITE + '/', name: 'Kuck mol!', description: t('tagline', l), inLanguage: LANGS });
const EDITEUR_LD = { '@type': 'Organization', '@id': SITE + '/#editeur', name: 'Kuck mol!', url: SITE + '/', logo: { '@type': 'ImageObject', url: SITE + '/favicon-192.png' } };

const carte = (a, l) => '<li class="b-carte"><a href="' + artUrl(a, l) + '"><span class="b-cat">' + esc(t('cat_' + a.categorie, l)) + '</span><h3>' + esc(a[l].titre) +
  '</h3><p>' + esc(a[l].chapo) + '</p><span class="b-pied"><time datetime="' + a.date + '">' + esc(dateTexte(a.date, l)) + '</time><span>' + a[l].minutes + ' ' + esc(t('blog_read', l)) +
  '</span></span></a></li>';

/* Photo d'un article : affichage avec crédit visible, et description pour les moteurs (auteur, licence) */
const MOT_MAJ = { lb: 'Aktualiséiert den', fr: 'Mis à jour le', de: 'Aktualisiert am', en: 'Updated' };
const MOT_PHOTO = { lb: 'Foto:', fr: 'Photo :', de: 'Foto:', en: 'Photo:' };
const figure = (im, v, l) => '<figure class="b-photo"><img src="/' + att(im.fichier) + '" width="' + im.largeur + '" height="' + im.hauteur + '" alt="' + att(v.image_alt) +
  '" fetchpriority="high" decoding="async"><figcaption>' + esc(v.legende) + ' ' + MOT_PHOTO[l] + ' <a href="' + att(im.source) + '" rel="noopener">' + esc(im.auteur) +
  '</a>, <a href="' + att(im.licenceUrl) + '" rel="license noopener">' + esc(im.licence) + '</a>, via Wikimedia Commons.</figcaption></figure>';
const imageLd = (im, v, l) => ({ '@type': 'ImageObject', url: SITE + '/' + im.partage, contentUrl: SITE + '/' + im.partage, width: im.largeur, height: im.hauteur,
  caption: v.legende, description: v.image_alt, creator: { '@type': 'Person', name: im.auteur }, creditText: im.auteur + ' / Wikimedia Commons', copyrightNotice: im.auteur + ', ' + im.licence,
  license: im.licenceUrl, acquireLicensePage: im.source, inLanguage: l });

function pagesBlog(l){
  /* la liste des articles */
  const autres = {}; LANGS.forEach(x => { autres[x] = blogUrl(x); });
  const ici = SITE + blogUrl(l);
  let h = R('modeles/blog.html')
    .replace('<!--SEO-->', teteBlog(l, { titre: t('blog_title_doc', l) + ' - Kuck mol!', desc: t('meta_desc_blog', l), autres }))
    .replace('<!--JSONLD-->', jsonld([SITE_LD(l), EDITEUR_LD, { '@type': 'Blog', '@id': ici, url: ici, name: t('blog_title_doc', l), description: t('meta_desc_blog', l), inLanguage: l,
      isPartOf: { '@id': SITE + '/#site' }, publisher: { '@id': SITE + '/#editeur' },
      blogPost: articles.map(a => ({ '@type': 'BlogPosting', headline: a[l].titre, url: SITE + artUrl(a, l), datePublished: a.quand, dateModified: a.maj })) }]));
  h = remplir(habiller(h, l, autres), 'b-liste', articles.map(a => carte(a, l)).join(''));
  ecrire(blogUrl(l), 'index.html', h, 'modeles/blog.html ou i18n.js');

  /* une page par article */
  articles.forEach(a => {
    const v = a[l], alt = {}; LANGS.forEach(x => { alt[x] = artUrl(a, x); });
    const adr = SITE + artUrl(a, l), src = '_articles/' + a.id + '/' + l + '.txt';
    let p = R('modeles/article.html')
      .replace('<!--SEO-->', teteBlog(l, { titre: (v.titre + ' - Kuck mol!').length <= 60 ? v.titre + ' - Kuck mol!' : v.titre, desc: v.description, autres: alt, article: a, image: a.image, imageAlt: v.image_alt }))
      .replace('<!--JSONLD-->', jsonld([SITE_LD(l), EDITEUR_LD,
        { '@type': 'BlogPosting', '@id': adr + '#article', mainEntityOfPage: adr, url: adr, headline: v.titre, description: v.description, inLanguage: l,
          datePublished: a.quand, dateModified: a.maj, author: { '@id': SITE + '/#editeur' }, publisher: { '@id': SITE + '/#editeur' }, image: a.image ? imageLd(a.image, v, l) : SITE + '/og-image.png',
          articleSection: t('cat_' + a.categorie, l), isPartOf: { '@id': SITE + blogUrl(l) } },
        { '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Kuck mol!', item: SITE + url(l, 'index.html') },
          { '@type': 'ListItem', position: 2, name: t('nav_blog', l), item: SITE + blogUrl(l) }, { '@type': 'ListItem', position: 3, name: v.titre, item: adr }] }]));
    p = habiller(p, l, alt).replace('<!--CORPS-->', (a.image ? figure(a.image, v, l) + '\n' : '') + liensArticles(v.corps, l).split('{{home}}').join(url(l, 'index.html')).split('{{res}}').join(url(l, 'ressources.html')).split('{{blog}}').join(blogUrl(l)).split('{{challenge}}').join(url(l, 'index.html') + CHALLENGE_SLUG[l]));
    p = remplir(p, 'b-meta', '<span class="b-cat">' + esc(t('cat_' + a.categorie, l)) + '</span><time datetime="' + a.quand + '">' + esc(dateTexte(a.date, l)) + '</time>' +
      (a.maj > a.date ? '<span>' + MOT_MAJ[l] + ' <time datetime="' + a.maj + '">' + esc(dateTexte(a.maj, l)) + '</time></span>' : '') + '<span>' +
      v.minutes + ' ' + esc(t('blog_read', l)) + '</span>');
    p = remplir(remplir(p, 'b-titre', esc(v.titre)), 'b-chapo', esc(v.chapo));
    const suite = articles.filter(x => x !== a).slice(0, 3);
    p = suite.length ? remplir(p, 'b-suite', suite.map(x => carte(x, l)).join('')) : p.replace(/<section class="b-suite"[\s\S]*?<\/section>\s*/, '');
    ecrire(artUrl(a, l), 'index.html', p, src);
  });

  /* le flux RSS de la langue */
  const d = iso => new Date(iso + 'T08:00:00Z').toUTCString();
  fs.writeFileSync(path.join(__dirname, blogUrl(l), 'feed.xml'), '<?xml version="1.0" encoding="UTF-8"?>\n<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom"><channel>\n<title>Kuck mol! - ' +
    esc(t('nav_blog', l)) + '</title>\n<link>' + ici + '</link>\n<description>' + esc(t('blog_lead', l)) + '</description>\n<language>' + l + '</language>\n<atom:link href="' + ici +
    'feed.xml" rel="self" type="application/rss+xml"/>\n' + articles.map(a => '<item><title>' + esc(a[l].titre) + '</title><link>' + SITE + artUrl(a, l) + '</link><guid>' + SITE + artUrl(a, l) +
    '</guid><pubDate>' + new Date(a.quand).toUTCString() + '</pubDate><description>' + esc(a[l].chapo) + '</description></item>\n').join('') + '</channel></rss>\n');
}

/* Page « Haut zu Lëtzebuerg » (météo, jours fériés, autoroutes), si les données de _live/ existent,
   et page « Challenge 2027 » (3 mots par jour). Fabriquées avant l'accueil, qui affiche un résumé des deux. */
const live = require('./live/page.js')({ LANGS, SITE, esc, att, habiller, ecrire, R, jsonld, url, t });
const challenge = require('./challenge/page.js')({ LANGS, SITE, esc, att, habiller, ecrire, R, jsonld, articleUrl });

const PAGES = ['index.html', 'ressources.html', 'legal.html'];
LANGS.forEach(l => PAGES.forEach(p => page(l, p)));
LANGS.forEach(pagesBlog);

/* L'adresse /lb/ renvoie vers la racine, où se trouve la version luxembourgeoise */
PAGES.forEach(p => {
  const cible = SITE + url(DEFAUT, p);
  fs.mkdirSync(path.join(__dirname, DEFAUT), { recursive: true });
  fs.writeFileSync(path.join(__dirname, DEFAUT, p), '<!DOCTYPE html>\n<html lang="' + DEFAUT + '"><head><meta charset="utf-8"><title>Kuck mol!</title><link rel="canonical" href="' + cible +
    '"><meta name="robots" content="noindex"><meta http-equiv="refresh" content="0; url=' + url(DEFAUT, p) + '"><script>location.replace("' + url(DEFAUT, p) + '" + location.hash)</script></head><body><a href="' + url(DEFAUT, p) + '">Kuck mol!</a></body></html>\n');
});

/* Plan du site, avec les équivalences entre langues */
/* Date de mise à jour des pages fixes dans le plan du site : stable d'une construction à l'autre
   (sinon la publication programmée modifierait le site chaque jour pour rien).
   MAJ_SITE est à avancer à la main quand on modifie les pages ou les modèles. */
const jour = [MAJ_SITE].concat(articles.map(a => a.maj)).sort().pop();
const entrees = PAGES.map(p => { const e = { maj: jour, u: {} }; LANGS.forEach(l => { e.u[l] = url(l, p); }); return e; })
  .concat([{ maj: articles.length ? articles.map(a => a.maj).sort().pop() : jour, u: LANGS.reduce((o, l) => (o[l] = blogUrl(l), o), {}) }])
  .concat(articles.map(a => ({ maj: a.maj, u: LANGS.reduce((o, l) => (o[l] = artUrl(a, l), o), {}) })))
  .concat(live ? [live] : []).concat([challenge]);
fs.writeFileSync(path.join(__dirname, 'sitemap.xml'), '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n' +
  entrees.map(e => LANGS.map(l => '  <url>\n    <loc>' + SITE + e.u[l] + '</loc>\n    <lastmod>' + e.maj + '</lastmod>\n' +
    LANGS.map(x => '    <xhtml:link rel="alternate" hreflang="' + x + '" href="' + SITE + e.u[x] + '"/>\n').join('') +
    '    <xhtml:link rel="alternate" hreflang="x-default" href="' + SITE + e.u[DEFAUT] + '"/>\n  </url>\n').join('')).join('') + '</urlset>\n');
console.log('OK : ' + LANGS.length * PAGES.length + ' pages, ' + articles.length + ' article(s) de blog en ' + LANGS.length + ' langues, ' + chaines.length + ' chaînes, ' + data.rubriques.reduce((n, r) => n + r.liens.length, 0) + ' ressources.');
