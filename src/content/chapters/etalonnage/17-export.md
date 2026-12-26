---
title: "Exporter sans mauvaise surprise"
seoTitle: "Couleurs délavées à l'export sur Mac : que régler"
description: "Pourquoi macOS décale l'image, Rec.709-A ou Rec.709 (Scene), les réglages pas à pas et le contrôle avant envoi."
slug: "exporter-sans-mauvaise-surprise"
guide: "grading"
track: "Progresser"
order: 17
level: 3
updated: "2026-12-26"
---

Un export réussi reproduit l'image validée dans DaVinci Resolve sur l'écran du spectateur. Sur Mac, le lecteur QuickTime affiche souvent des ombres trop claires ou trop écrasées : c'est le **décalage gamma** (*gamma shift*).

## Pourquoi macOS décale l'image

La norme [ITU](https://www.itu.int/rec/R-REC-BT.709-6-201506-I/en) Rec.709 définit les couleurs primaires et l'encodage caméra. La courbe de lecture de référence en studio est fixée par [ITU](https://www.itu.int/rec/R-REC-BT.1886-0-201103-I/en) BT.1886 avec un gamma de **2,4**, pour un moniteur de référence en HD. Elle ne fixe aucun gamma officiel pour le web : teste ton export sur les écrans visés et suis la demande de ton destinataire.

Sur Mac, un même fichier peut paraître différent selon son balisage, le lecteur, l'écran et la gestion des couleurs de macOS (*ColorSync*). Chloé l'explique par une courbe voisine de **1,96** dans QuickTime Player, Safari et Aperçu. [Chloé 1:40](https://youtu.be/LnICPQ9vZII?t=100) [Chloé 1:40](https://youtu.be/rLr4rhBvkrw?t=100) Ce chiffre vient de la communauté technique, pas d'une spécification d'Apple que nous ayons trouvée. Selon son explication, un export en **gamma 2,4** y paraît délavé (*lifté*) ou écrasé (*crushé*). [Chloé 3:40](https://youtu.be/LnICPQ9vZII?t=220)

![Même fichier, trois lectures : d’où vient le décalage de gamma](diagram:gamma-shift-mac)

Chloé affirme qu'il est impossible de contourner ColorSync sur Mac. [Chloé 4:20](https://youtu.be/LnICPQ9vZII?t=260) En studio, le manuel conseille un boîtier DeckLink ou UltraStudio vers un moniteur calibré pour un contrôle des couleurs fidèle. [Manuel Resolve 21, p. 4348](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf)

## Rec.709-A, Rec.709 (Scene) et étiquettes NCLC

Les fichiers vidéo portent trois étiquettes numériques **NCLC** (*primaires - transfert - matrice*) qui indiquent au lecteur comment décoder l'image (table des codes, [Manuel Resolve 21, p. 236](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf)) :

| Réglage Resolve | Code NCLC | Rôle et risque |
|---|---|---|
| `Rec.709` / `Rec.709 (Scene)` | `1-1-1` | Code HD officiel reconnu par Apple. Limite le décalage sur Mac en fin de chaîne. [Chloé 5:00](https://youtu.be/LnICPQ9vZII?t=300) |
| `Rec.709-A` | `1-1-1` ([Blackmagic, forum](https://forum.blackmagicdesign.com/viewtopic.php?p=629393)) | Contournement pour les lecteurs Apple. Peut boucher les noirs hors Apple. [Chloé 2:20](https://youtu.be/rLr4rhBvkrw?t=140) |
| `Gamma 2.4` | `1-2-1` *(tests d'utilisateurs, à vérifier sur ta version : dans la table du manuel, `2` veut dire « non précisé »)* | Standard télévision et diffusion TV. [Chloé 6:00](https://youtu.be/LnICPQ9vZII?t=360) |
| `Gamma 2.2` | `1-4-1` *(tests d'utilisateurs, à vérifier sur ta version)* | Standard web, ordinateur et téléphone. [Chloé 68:20](https://youtu.be/qBv4stfM8gU?t=4100) |

Depuis **DaVinci Resolve 20.2.2**, une nouvelle option aligne le visualiseur interne sur QuickTime en mode `Rec.709 (Scene)` (préférences, [Manuel Resolve 21, p. 110](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf)). [Chloé 2:40](https://youtu.be/rLr4rhBvkrw?t=160) Elle ne corrige pas le décalage de `Gamma 2.4`. [Chloé 7:20](https://youtu.be/rLr4rhBvkrw?t=440) Si tu travailles en version antérieure à 20.2.2, cette case est absente.

## Choisir ton gamma selon la destination

Avant d'exporter, vérifie ta place dans la chaîne de post-production :

- **Télévision ou publicité TV** : `Rec.709` / `Gamma 2.4`. Chloé accepte et ignore le décalage visuel dans QuickTime sur son Mac pour livrer un fichier conforme en diffusion. [Chloé 6:00](https://youtu.be/LnICPQ9vZII?t=360)
- **Pipeline avec VFX ou finition après toi** : `Gamma 2.4` (TV) ou `Gamma 2.2` (web). [Chloé 7:20](https://youtu.be/LnICPQ9vZII?t=440)
- **Livraison finale web gérée seul sur Mac** : `Rec.709 (Scene)`. [Chloé 7:40](https://youtu.be/LnICPQ9vZII?t=460)
- **Salle de cinéma (DCP)** : Chloé a utilisé les deux approches, mais préfère sortir directement en **P3** si elle le contrôle en salle. [Chloé 64:20](https://youtu.be/qBv4stfM8gU?t=3860) [Chloé 64:40](https://youtu.be/qBv4stfM8gU?t=3880)

*Note de divergence* : Chloé dit à l'oral de sélectionner « Rec.709 Scene » partout, mais dans le CST et la page `Deliver`, le menu affiche uniquement **`Rec.709`**. [Chloé 5:20](https://youtu.be/LnICPQ9vZII?t=320)

## Réglages pas à pas (livrable web sur Mac)

Ce flux correspond au réglage **Resolve 20.2.2 et Resolve 21** montré par Chloé et son invité Adelain. [Chloé 3:20](https://youtu.be/rLr4rhBvkrw?t=200) [Chloé 5:20](https://youtu.be/LnICPQ9vZII?t=320)

1. Ouvre **DaVinci Resolve > Preferences > System > General**. Coche **`Viewers match QuickTime Player when using Rec.709 Scene`** (sur Resolve 20.2.2+). **Décoche** `Automatically tag Rec.709 Scene clips as Rec.709-A` pour éviter d'écraser ton tag à l'export. [Chloé 3:20](https://youtu.be/rLr4rhBvkrw?t=200) [Chloé 3:40](https://youtu.be/rLr4rhBvkrw?t=220)
2. Ouvre **Project Settings > Color Management** : `Color science: DaVinci YRGB`, `Timeline color space: DaVinci WG/Intermediate`, `Output color space: Rec.709 (Scene)`. [Chloé 1:20](https://youtu.be/LnICPQ9vZII?t=80)
3. Dans **Project Settings > Color Management**, vérifie que `Output Color Space` et `Output Gamma` sont sur `Rec.709 (Scene)`. [Chloé 4:20](https://youtu.be/LnICPQ9vZII?t=260) Si ton arbre contient un **Color Space Transform (CST)** de sortie sur `Group Post-Clip`, règle-le sur `Rec.709` : son menu n'affiche pas « Scene ».
4. Page **Deliver**, profil **`Custom Export`**, `Format: QuickTime`. [Chloé 3:00](https://youtu.be/LnICPQ9vZII?t=180) Choisis ensuite ton codec, par exemple `Apple ProRes 422 HQ` pour un master ou `H.264` pour une diffusion légère : Chloé ne détaille pas ce choix. Garde `Resolution` et `Frame rate` identiques à la timeline.
5. Ouvre **`Advanced Settings`** (`Color Space Tag` et `Gamma Tag` valent `Same as project` par défaut [Manuel Resolve 21, p. 251](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf)) : `Pixel aspect ratio: Square`, `Data Levels: Auto`, `Color Space Tag: Rec.709`, `Gamma Tag: Rec.709` (ou `Same as project` si le projet est déjà sur `Rec.709 (Scene)`). [Chloé 41:40](https://youtu.be/oANK-EZ4FaM?t=2500) [Chloé 5:40](https://youtu.be/rLr4rhBvkrw?t=340)
6. Clique sur **Add to Render Queue**, puis **Render All**.

*Astuce Gamma 2.4* : dans son test Resolve 20.2.2 en `Rec.709 Gamma 2.4`, Chloé place un nœud `COMP` sur la portée `Timeline` et abaisse la roue **Gamma** à **`-0.06`** (elle prononce « -6 » à l'oral) avant d'exporter avec un tag `Rec.709` ou `Rec.709-A`. [Chloé 7:40](https://youtu.be/rLr4rhBvkrw?t=460) [Chloé 8:40](https://youtu.be/rLr4rhBvkrw?t=520) Cette valeur est un essai empirique sur son plan, pas une règle mathématique universelle. Désactive `COMP` si tu compares directement dans Resolve. [Chloé 8:20](https://youtu.be/rLr4rhBvkrw?t=500)

## Contrôler avant d'envoyer

Vérifie ton export sur un iPad si tu n'as pas de moniteur calibré [Chloé 45:40](https://youtu.be/ITwIkrQQC7c?t=2740), ou sur un téléphone/iPad pour contrôler un livrable en gamma 2,2. [Chloé 72:40](https://youtu.be/qBv4stfM8gU?t=4360)

Pour un contrôle fiable en studio, la recommandation [UIT-R BT.2035](https://www.itu.int/rec/R-REC-BT.2035-0-201307-I/en) prévoit un blanc à **100 nits** en **D65**, un fond derrière l'écran autour de **10 %** de ce blanc et une pièce éclairée à **10 lux**. Vérifie aussi le rendu sur YouTube ou Vimeo : le décalage observé dans QuickTime s'y retrouve [Chloé 4:00](https://youtu.be/LnICPQ9vZII?t=240), et en `Gamma 2.4` tous les tags testés y sortent également liftés. [Chloé 7:20](https://youtu.be/rLr4rhBvkrw?t=440)

## Contrôle

- [ ] L'option d'auto-tag `Rec.709-A` est décochée si je livre en `Rec.709 (Scene)`
- [ ] `Output color space`, `CST` de sortie et `Gamma Tag` sont alignés
- [ ] Le gamma choisi correspond à la destination (TV, web ou cinéma)
- [ ] `Data Levels` est resté sur `Auto` pour un export standard
- [ ] J'ai testé 5 à 10 secondes dans QuickTime et sur un second appareil
