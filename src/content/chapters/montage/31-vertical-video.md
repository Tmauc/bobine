---
title: "Monter pour l'écran vertical"
seoTitle: "Montage vidéo vertical 9:16 : zones sûres et cadrage"
description: "Passe en 1080 par 1920, garde l'essentiel dans les zones sûres publiées par YouTube et TikTok, recadre et soigne la première seconde."
slug: "monter-pour-l-ecran-vertical"
guide: "editing"
track: "Selon ton projet"
order: 31
level: 2
updated: "2026-12-26"
---

À la fin, tu auras une vidéo verticale dont le sujet et les textes restent visibles sous les boutons des applications, et qui commence sans temps mort.

L'exemple est inventé : une recette de crêpes filmée à l'horizontale, à réduire à trente secondes debout.

![La zone commune à YouTube et TikTok, sur une image de 1080 par 1920](diagram:vertical-safe-zone)

## Si tu tournes encore

Filme debout quand la vidéo ne sortira que sur téléphone. S'il te faut aussi la version horizontale, filme en 4K, place le sujet au centre et garde de l'air autour : une bande verticale d'une image 16:9 ne conserve qu'environ un tiers de sa largeur. Vois [cadre et composition](/montage/cadre-et-composition).

## 1. Régler la timeline

Si tu pars d'un montage horizontal, duplique d'abord la timeline, pour garder les deux versions.

1. Dans le Media Pool, clic droit sur la copie, *Timelines > Timeline Settings*.
2. Active *Use Custom Settings*.
3. Résolution de timeline : **1080 × 1920**.
4. *Mismatched resolution files* : **Scale full frame with crop**. L'image remplit le cadre, les côtés sortent.
5. Valide.

[Manuel Resolve 21, p. 978](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf)

## 2. Recadrer plan par plan

**En version gratuite**, sélectionne un plan et ajuste *Position* et *Zoom* dans l'Inspecteur. Si le sujet se déplace, place la tête de lecture au début du plan, clique sur le losange à côté de *Position*, puis va à la fin et recadre : une seconde image clé se pose. Le *Dynamic Zoom* de l'Inspecteur fait aussi un mouvement simple entre deux cadrages. [Manuel Resolve 21, p. 944](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf)

**Avec Studio**, *Smart Reframe* analyse le plan et déplace le cadre pour suivre le sujet. Ouvre *Smart Reframe* dans l'Inspecteur, laisse *Object of Interest* sur *Auto*, clique sur *Reframe*. S'il se trompe, choisis *Reference Point* et entoure le sujet toi-même. [Manuel Resolve 21, p. 978 et 979](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf)

Vérifie ensuite chaque coupe. L'œil ne doit pas sauter d'un bord à l'autre : garde le sujet à peu près à la même hauteur. Deux personnes dans un plan large ne tiennent pas côte à côte ? Montre-les tour à tour, ou empile deux copies du plan, chacune recadrée sur un visage.

## 3. Les zones sûres

L'application pose ses boutons, la légende et le nom du compte sur ton image. Les régies publicitaires publient des gabarits. En voici les marges, relevées le 26 décembre 2026 sur une image de 1080 × 1920.

| Gabarit | Haut | Bas | Gauche | Droite |
|---|---|---|---|---|
| YouTube, publicité verticale | 288 px | 672 px | 48 px | 192 px |
| TikTok, publicité dans le fil | 240 px | 660 px | 120 px | 120 px, puis 300 px sous la hauteur 840 |
| **Commun prudent** | **288 px** | **672 px** | **120 px** | **300 px** |

[Google, zones sûres](https://support.google.com/google-ads/answer/13547298?hl=en) [TikTok, annonces dans le fil](https://ads.tiktok.com/help/article/tiktok-auction-in-feed-ads)

La ligne « commun prudent » est notre calcul. Elle laisse un rectangle de **660 × 960 px** pour les visages, les textes et le produit. Les marges de TikTok viennent de son fichier à télécharger, dessiné en 720 × 1280 et converti ici. TikTok précise que la zone change avec la longueur de la légende et le format de l'annonce.

Deux limites. Ces gabarits concernent la publicité : pour une publication ordinaire, prends-les comme une précaution. Pour Instagram, nous n'avons pas pu lire la page officielle, donc aucun chiffre ici : affiche l'aperçu de l'application avant de publier.

### Voir la zone dans Resolve

1. Télécharge le [gabarit vertical de YouTube](https://services.google.com/fh/files/misc/youtubesafezoneoverlay_vertical_final.png), une image transparente.
2. Pose-le sur la piste vidéo la plus haute, sur toute la durée.
3. Avant d'exporter, sélectionne-le et appuie sur **D** pour le désactiver. [Manuel Resolve 21, p. 973](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf)

Le guide *9:16* du viseur montre un cadrage, pas les boutons d'une application. [Manuel Resolve 21, p. 1214](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf)

## 4. La première seconde

Dans un fil, personne n'a choisi ta miniature. La première image doit déjà donner une raison de rester.

- Commence **dans** l'action : la pâte touche la poêle, pas « bonjour ».
- Fais démarrer le son avec l'image.
- Écris la promesse en quelques mots, dans la zone commune.
- Choisis en premier le point le plus fort de ton histoire. Jack y pense dès l'écriture de ses vidéos verticales. [Jack 7:20](https://youtu.be/wfuzaWH3D8Q?t=440)
- Cherche le contraste plutôt que le cri : faire ce que les autres ne font pas dans ton domaine surprend davantage. [Jack 1:00](https://youtu.be/3OtxvvGx2oY?t=60)

Les modèles d'accroche sont dans [l'ouverture](/montage/l-ouverture).

Pour les crêpes : la crêpe qui retombe dans la poêle, puis les ingrédients, puis le geste raté, puis la bonne.

## 5. Textes et rythme

Sur un petit écran, un plan serré se lit mieux qu'un plan large. Une idée par plan, un texte à la fois, gros et contrasté. Les règles sont dans [textes et habillage](/montage/textes-et-habillage), la cadence dans [le rythme](/montage/le-rythme).

## 6. Exporter

Sur la page Deliver, choisis le préréglage *TikTok* et coche **Use Vertical Resolution**, ou règle 1080 × 1920 à la main. Vérifie que la case est cochée : le préréglage part en 1920 × 1080 sinon. [Manuel Resolve 21, p. 4188](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf) N'ajoute pas de bandes noires pour remplir le cadre. [YouTube, formats](https://support.google.com/youtube/answer/6375112?hl=fr)

## Erreurs fréquentes

| Ce que tu vois | Cause | Remède |
|---|---|---|
| Sous-titres cachés par la légende | Texte trop bas | Remonte dans la zone commune |
| Bandes noires en haut et en bas | Réglage *Mismatched resolution* inchangé | Choisis *Scale full frame with crop* |
| Sujet coupé au bord | Recadrage non vérifié | Regarde chaque plan jusqu'à la fin |
| Image floue | Zoom trop fort sur un petit fichier | Filme plus large ou en plus grand |
| Le gabarit apparaît dans l'export | Clip resté actif | Désactive-le avec **D** |

## Avant de publier

- [ ] La timeline est en 1080 × 1920
- [ ] Visages et textes tiennent dans la zone commune
- [ ] Le gabarit est désactivé
- [ ] La première image se comprend sans le son
- [ ] Regardé sur un téléphone, dans l'aperçu de l'application
