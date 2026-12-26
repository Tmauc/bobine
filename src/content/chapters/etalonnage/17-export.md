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

Tu exportes, tu ouvres le fichier, et l'image n'a plus les mêmes couleurs. Sur Mac, c'est souvent le **décalage gamma** (*gamma shift*) : QuickTime montre des ombres trop claires ou trop écrasées. Tu vas comprendre d'où il vient, choisir le bon gamma pour ta destination et sortir un fichier que tu peux vérifier.

## Pourquoi macOS décale l'image

Le **gamma** règle la luminosité des tons moyens à l'affichage. La norme [ITU](https://www.itu.int/rec/R-REC-BT.709-6-201506-I/en) Rec.709 fixe les couleurs de la HD. La norme [ITU](https://www.itu.int/rec/R-REC-BT.1886-0-201103-I/en) BT.1886 fixe un gamma de **2,4** pour un écran de studio. Aucune des deux n'impose un gamma pour le web.

Sur Mac, *ColorSync*, la gestion des couleurs du système, ajoute sa propre conversion. Selon Chloé, QuickTime Player, Safari et Aperçu affichent avec un gamma proche de **1,96**. [Chloé 1:48](https://youtu.be/LnICPQ9vZII?t=108) [Chloé 1:33](https://youtu.be/rLr4rhBvkrw?t=93) Nous n'avons pas trouvé ce chiffre chez Apple. Un export en **gamma 2,4** y paraît alors délavé ou écrasé. [Chloé 3:37](https://youtu.be/LnICPQ9vZII?t=217)

![Même fichier, trois lectures : d’où vient le décalage de gamma](diagram:gamma-shift-mac)

Chloé affirme qu'il est impossible de contourner ColorSync sur Mac. [Chloé 4:09](https://youtu.be/LnICPQ9vZII?t=249) En studio, on l'évite avec un [boîtier vidéo dédié](/etalonnage/l-ecran-et-la-piece) relié à un moniteur calibré. [Manuel Resolve 21, p. 4348](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf)

## Rec.709-A, Rec.709 (Scene) et étiquettes NCLC

Un fichier vidéo porte une étiquette de trois chiffres, le code **NCLC**, qui dit au lecteur comment décoder l'image [Manuel Resolve 21, p. 236](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf) :

| Réglage Resolve | Code NCLC | Rôle et risque |
|---|---|---|
| `Rec.709` / `Rec.709 (Scene)` | `1-1-1` | Code HD reconnu par Apple. Limite le décalage sur Mac. [Chloé 4:51](https://youtu.be/LnICPQ9vZII?t=291) |
| `Rec.709-A` | `1-1-1` ([Blackmagic, forum](https://forum.blackmagicdesign.com/viewtopic.php?p=629393)) | Contournement pour les lecteurs Apple. Peut boucher les noirs ailleurs. [Chloé 2:16](https://youtu.be/rLr4rhBvkrw?t=136) |
| `Gamma 2.4` | `1-2-1`, à vérifier sur ta version | Télévision. [Chloé 5:55](https://youtu.be/LnICPQ9vZII?t=355) |
| `Gamma 2.2` | `1-4-1`, à vérifier sur ta version | Web, ordinateur et téléphone. [Chloé 68:22](https://youtu.be/qBv4stfM8gU?t=4102) |

Depuis **Resolve 20.2.2**, une option aligne le viewer sur QuickTime en mode `Rec.709 (Scene)`. [Manuel Resolve 21, p. 110](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf) [Chloé 2:31](https://youtu.be/rLr4rhBvkrw?t=151) Elle ne change rien en `Gamma 2.4`. [Chloé 7:26](https://youtu.be/rLr4rhBvkrw?t=446) Dans le test de Chloé en `Gamma 2.4`, les étiquettes `Rec.709` et `Rec.709-A` donnent une image délavée dans QuickTime, alors que `Gamma 2.4` et `Same as project` restent proches du viewer. [Chloé 7:05](https://youtu.be/rLr4rhBvkrw?t=425) Sur Frame.io et YouTube, toutes les étiquettes testées sortent délavées. [Chloé 7:18](https://youtu.be/rLr4rhBvkrw?t=438)

## Choisir ton gamma selon la destination

Le bon réglage dépend de qui reçoit le fichier :

- **Télévision ou publicité TV** : `Rec.709` / `Gamma 2.4`. Chloé ignore alors le décalage qu'elle voit dans QuickTime, et livre un fichier conforme. [Chloé 6:12](https://youtu.be/LnICPQ9vZII?t=372)
- **Quelqu'un travaille encore l'image après toi** : `Gamma 2.4` (TV) ou `Gamma 2.2` (web). [Chloé 7:26](https://youtu.be/LnICPQ9vZII?t=446)
- **Livraison finale web gérée seul sur Mac** : `Rec.709 (Scene)`. [Chloé 7:49](https://youtu.be/LnICPQ9vZII?t=469)
- **Salle de cinéma (DCP)** : Chloé a utilisé les deux approches, mais préfère sortir directement en **P3** si elle le contrôle en salle. Le DCP lui-même code ensuite l'image en X'Y'Z', comme l'explique [livrer](/etalonnage/livrer-web-client-festival). [Chloé 64:28](https://youtu.be/qBv4stfM8gU?t=3868) [Chloé 65:11](https://youtu.be/qBv4stfM8gU?t=3911)

## Exporter pour le web, pas à pas, sur Mac

Il te faut Resolve 20.2.2 ou plus récent. La méthode est celle de Chloé et de son invité Adelain. [Chloé 3:20](https://youtu.be/rLr4rhBvkrw?t=200) [Chloé 5:25](https://youtu.be/LnICPQ9vZII?t=325)

1. Ouvre **DaVinci Resolve > Preferences > System > General**. Coche **`Viewers match QuickTime Player when using Rec.709 Scene`** (sur Resolve 20.2.2+). **Décoche** `Automatically tag Rec.709 Scene clips as Rec.709-A`, qui remplacerait ton étiquette à l'export. [Chloé 3:28](https://youtu.be/rLr4rhBvkrw?t=208) [Chloé 5:27](https://youtu.be/rLr4rhBvkrw?t=327)
2. Ouvre **Project Settings > Color Management** : `Color science: DaVinci YRGB`, `Timeline color space: DaVinci WG/Intermediate`, `Output color space: Rec.709 (Scene)`. [Chloé 1:16](https://youtu.be/LnICPQ9vZII?t=76)
3. Ton arbre se termine par un **Color Space Transform (CST)** ? Règle sa sortie sur `Rec.709` : là et sur la page `Deliver`, le menu n'affiche pas « Scene ».
4. Page **Deliver**, profil **`Custom Export`**, `Format: QuickTime`. [Chloé 3:11](https://youtu.be/LnICPQ9vZII?t=191) Choisis ensuite ton codec, par exemple `Apple ProRes 422 HQ` pour un master ou `H.264` pour une diffusion légère. Garde `Resolution` et `Frame rate` identiques à la timeline.
5. Ouvre **`Advanced Settings`** (`Color Space Tag` et `Gamma Tag` valent `Same as project` par défaut [Manuel Resolve 21, p. 251](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf)) : `Pixel aspect ratio: Square`, `Data Levels: Auto`, `Color Space Tag: Rec.709`, `Gamma Tag: Rec.709` (ou `Same as project` si le projet est déjà sur `Rec.709 (Scene)`). [Chloé 41:33](https://youtu.be/oANK-EZ4FaM?t=2493) [Chloé 5:41](https://youtu.be/rLr4rhBvkrw?t=341)
6. Clique sur **Add to Render Queue**, puis **Render All**.

::map{page="deliver" zones="settings,add,queue,start"}

**Tu dois rester en `Gamma 2.4` ?** Chloé compense avec un nœud `COMP` au niveau `Timeline` : roue **Gamma** à **`-0.06`**, puis export avec l'étiquette `Rec.709` ou `Rec.709-A`. [Chloé 7:43](https://youtu.be/rLr4rhBvkrw?t=463) [Chloé 8:34](https://youtu.be/rLr4rhBvkrw?t=514) C'est un essai sur son plan : règle la valeur sur le tien. Désactive `COMP` quand tu compares dans Resolve. [Chloé 8:16](https://youtu.be/rLr4rhBvkrw?t=496)

## Contrôler avant d'envoyer

1. Exporte dix secondes et ouvre-les dans QuickTime.
2. Regarde le même extrait sur un iPad ou un téléphone. Sans moniteur calibré, c'est ton meilleur recours. [Chloé 45:30](https://youtu.be/ITwIkrQQC7c?t=2730) [Chloé 72:56](https://youtu.be/qBv4stfM8gU?t=4376)
3. Mets l'extrait en ligne en privé, sur YouTube ou Vimeo : le décalage vu dans QuickTime s'y retrouve. [Chloé 3:59](https://youtu.be/LnICPQ9vZII?t=239)

Pour les débits, les masters et les sous-titres, passe à [livrer](/etalonnage/livrer-web-client-festival).

## Contrôle

- [ ] L'option d'auto-tag `Rec.709-A` est décochée si je livre en `Rec.709 (Scene)`
- [ ] `Output color space`, `CST` de sortie et `Gamma Tag` disent la même chose
- [ ] Le gamma choisi correspond à la destination (TV, web ou cinéma)
- [ ] `Data Levels` est resté sur `Auto` pour un export standard
- [ ] J'ai testé dix secondes dans QuickTime et sur un second appareil
