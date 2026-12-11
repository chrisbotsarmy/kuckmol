# Kuck mol!

Site de la playlist « Tele a Radio op Lëtzebuergesch » : télé et radio luxembourgeoises gratuites, pour pratiquer le luxembourgeois.

## Mettre à jour la liste des chaînes

Tout se passe dans un seul fichier : `tele-letzebuerg.m3u`. Le site lit ce fichier et affiche les chaînes tout seul.

1. Sur GitHub, ouvrez le fichier `tele-letzebuerg.m3u`.
2. Cliquez sur le crayon (Edit this file) en haut à droite.
3. Modifiez, ajoutez ou supprimez des chaînes (voir le format ci-dessous).
4. Cliquez sur le bouton vert **Commit changes**, puis encore **Commit changes**.
5. Le site est à jour en une à deux minutes. Les personnes qui ont collé le lien dans VLC reçoivent la nouvelle liste automatiquement.

## Format d'une chaîne

Chaque chaîne tient sur deux lignes :

```
#EXTINF:-1 tvg-logo="ADRESSE-DU-LOGO" group-title="NOM-DU-GROUPE",[LB] Nom de la chaîne
https://adresse-du-flux
```

- `group-title` : le groupe où la chaîne s'affiche. Groupes existants : `Tele op Lëtzebuergesch`, `Radio op Lëtzebuergesch`, `Aner Chaînen zu Lëtzebuerg`, `Aner Radioen zu Lëtzebuerg`. Un nouveau nom crée un nouveau groupe.
- Entre crochets, la langue : `[LB]`, `[FR]`, `[DE]`, `[EN]`. Pour une radio, ajoutez `RADIO` : `[LB RADIO]`.
- `tvg-logo` est facultatif.
- Les flux en `http://` (sans « s ») ne se lisent pas dans le navigateur : ils restent marqués « dans VLC uniquement ».

## Fichiers

- `index.html` : la page du site
- `tele-letzebuerg.m3u` : la playlist (le seul fichier à modifier)
- `ressources.html` et `ressources.json` : la page des ressources et sa liste
- `style.css` : la mise en forme commune
- `logo.svg`, `favicon.svg`, `og-image.png` : logo, icône d'onglet, image de partage

## Mettre à jour la page Ressources

La page `ressources.html` lit le fichier `ressources.json`. Chaque ressource s'écrit ainsi :

```
{"nom": "Nom affiché", "url": "https://adresse", "texte": "Une phrase d'explication.", "prix": "Gratuit"},
```

Attention : une virgule après chaque ressource, sauf la dernière d'une rubrique. Le plus simple : demander à Claude de faire la modification.
