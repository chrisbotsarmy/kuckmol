# Kuck mol!

Télé et radio luxembourgeoises en direct, et toutes les ressources pour apprendre le luxembourgeois.
Site en 4 langues (FR, EN, DE, LB) : https://chrisbotsarmy.github.io/kuckmol/

## Mettre à jour

- **Chaînes** : modifier `tele-letzebuerg.m3u` (une ligne `#EXTINF` + une ligne d'adresse par chaîne).
  Les groupes reconnus sont : `Tele op Lëtzebuergesch`, `Radio op Lëtzebuergesch`,
  `Aner Chaînen zu Lëtzebuerg`, `Aner Radioen zu Lëtzebuerg`. Le site se met à jour tout seul.
- **Ressources** : modifier `ressources.json`. Chaque lien a un `nom`, une `url`, un `prix`
  (`free`, `paid`, `freemium`, `aid`, `official`, `tiktok`, `instagram`), des `langs`
  (langues d'explication) et une `desc` en `fr`, `en`, `de`, `lb`. `"vedette": true` met un lien en avant.
- **Textes du site** : `i18n.js` (une entrée par texte, dans les 4 langues).

## Fichiers

- `index.html` + `tele.js` : page Télé et radio (lecteur et guide des chaînes)
- `ressources.html` + `ressources.js` : page Apprendre
- `style.css`, `logo.svg`, `favicon.svg`, `og-image.png`
