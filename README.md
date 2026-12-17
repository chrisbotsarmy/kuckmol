# Kuck mol!

Télé et radio luxembourgeoises en direct, et toutes les ressources pour apprendre le luxembourgeois.
Site en 4 langues, une adresse par langue : https://kuckmol.lu/ (luxembourgeois, langue par défaut), https://kuckmol.lu/fr/, https://kuckmol.lu/de/, https://kuckmol.lu/en/

## Mettre à jour

- **Chaînes** : modifier `tele-letzebuerg.m3u` (une ligne `#EXTINF` + une ligne d'adresse par chaîne).
  Les groupes reconnus sont : `Tele op Lëtzebuergesch`, `Radio op Lëtzebuergesch`,
  `Aner Chaînen zu Lëtzebuerg`, `Aner Radioen zu Lëtzebuerg`. Le site se met à jour tout seul.
- **Ressources** : modifier `ressources.json`. Chaque lien a un `nom`, une `url`, un `prix`
  (`free`, `paid`, `freemium`, `aid`, `official`, `tiktok`, `instagram`), des `langs`
  (langues d'explication) et une `desc` en `fr`, `en`, `de`, `lb`. `"vedette": true` met un lien en avant.
- **Textes du site** : `i18n.js` (une entrée par texte, dans les 4 langues).

## Pages par langue (référencement)

Les pages `index.html`, `ressources.html` et les dossiers `fr/`, `de/`, `en/`, `lb/` sont fabriqués par `build.js`
à partir de `modeles/`, `i18n.js`, `tele-letzebuerg.m3u` et `ressources.json`. Ne pas les modifier à la main.

Après un changement de texte, de chaîne ou de ressource, relancer : `node build.js`
(le site affiché se met à jour tout seul ; cette commande met à jour la version lue par Google et les assistants IA,
ainsi que `sitemap.xml`).

- `robots.txt`, `sitemap.xml` : moteurs de recherche
- `llms.txt` : présentation du site pour les assistants IA
- `mesure.js` : mesure d'audience sans cookie (Umami), sans bandeau. L'identifiant du site se règle dans `i18n.js` (`KM.STATS_ID`). Vide = aucune mesure.

## Fichiers

- `modeles/index.html`, `modeles/ressources.html` : structure des deux pages
- `build.js` : fabrique les pages de chaque langue
- `tele.js` : page Télé et radio (lecteur et guide des chaînes)
- `ressources.js` : page Apprendre
- `style.css`, `logo.svg`, `favicon.svg`, `og-image.png`

## Blog

Un dossier par article dans `_articles/` (exemple : `_articles/2026-12-17-tele-radio/`), avec :

- `meta.json` : `date` et `maj` (AAAA-MM-JJ), `categorie` (`apprendre`, `projet` ou `actu`)
- un fichier par langue, obligatoire dans les 4 langues : `lb.txt`, `fr.txt`, `de.txt`, `en.txt`

Chaque fichier commence par `titre:`, `description:`, `chapo:`, `slug:`, puis une ligne `---`, puis le texte en HTML (`<p>`, `<h2>`, `<h3>`, `<ul>`, `<div class="encadre">`).
Dans le texte, `{{home}}`, `{{res}}` et `{{blog}}` donnent les liens vers l'accueil, la page Apprendre et le blog dans la bonne langue.

`node build.js` fabrique ensuite `/blog/`, `/fr/blog/`, `/de/blog/`, `/en/blog/`, une page par article, les flux RSS et le plan du site.
