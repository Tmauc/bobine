---
title: "Stabiliser sans abîmer"
seoTitle: "Stabiliser une vidéo dans DaVinci Resolve sans déformer"
description: "Règle le stabilisateur de Resolve plan par plan, garde un mouvement naturel et reconnais le moment où il vaut mieux ne rien stabiliser."
slug: "stabiliser-sans-abimer"
guide: "editing"
track: "Travailler longtemps"
order: 35
level: 2
updated: "2026-12-26"
---

Tu vas calmer un plan à main levée en perdant le moins de cadre possible, sans bords noirs ni décor qui gondole.

Deux plans d'une même randonnée vont servir de test. Le premier suit un ami sur un sentier en marchant. Le second est un panneau, filmé à l'arrêt, les mains un peu tremblantes. Ils ne demandent pas le même réglage.

![La stabilisation échange du cadre contre du calme](diagram:stabilizer-crop)

## 1. Décider avant de cliquer

Regarde le plan une fois et réponds à une question : ce mouvement, je le veux ?

- **La caméra devait bouger** (le sentier) : adoucis, sans supprimer le mouvement.
- **La caméra devait rester fixe** (le panneau) : bloque-la.
- **La secousse raconte quelque chose** (une chute, un fou rire) : ne touche à rien.

Au tournage, cadre un peu plus large que voulu. La stabilisation déplace et agrandit l'image : ce qui touche le bord aujourd'hui sera dehors demain.

## 2. Les réglages de l'Inspecteur

Page **Edit**, sélectionne le clip, ouvre l'Inspecteur, section *Stabilization*. Choisis d'abord le mode, puis clique sur *Stabilize*. L'analyse lit le plan et applique la correction. La fonction est dans la version gratuite. [Manuel Resolve 21, p. 1247 et 1248](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf)

| Réglage | Ce qu'il change |
|---|---|
| Mode | Le type de mouvement analysé |
| *Camera Lock* | Vise un plan fixe, désactive *Cropping Ratio* et *Smooth* |
| *Zoom* | Agrandit pour cacher les bords noirs |
| *Cropping Ratio* | Plus il est bas, plus la correction peut aller loin, et plus tu perds de cadre |
| *Smooth* | Plus il est haut, plus le mouvement est lissé |
| *Strength* | Dose la correction calculée, 0 l'annule |

Après un changement de mode, de *Cropping Ratio* ou de *Smooth*, clique à nouveau sur *Stabilize* , sinon l'image ne change pas. Fais de même après *Camera Lock*, pour être sûr de juger le bon résultat.

### Les trois modes, du plus complet au plus sage

1. *Perspective* corrige la perspective, le panoramique, la hauteur, le zoom et la rotation. Essaie-le en premier.
2. *Similarity* retire la perspective. Prends-le si le décor se tord.
3. *Translation* ne corrige que gauche-droite et haut-bas. Le plus limité, et celui qui déforme le moins.

## 3. Les deux plans, pas à pas

**Le sentier.** Mode *Perspective*, *Camera Lock* décoché, *Stabilize*. Lis le plan : les arbres ondulent sur les bords ? Passe en *Similarity* et relance. Le résultat flotte, comme sur un bateau ? Baisse *Strength* : une part de la marche revient et le plan paraît plus naturel. [Manuel Resolve 21, p. 1248](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf)

**Le panneau.** Coche *Camera Lock*, *Stabilize*. Le texte doit rester cloué. S'il respire ou penche, essaie *Similarity*.

Pour comparer, coupe et rallume la section *Stabilization* avec son interrupteur. Compare en lecture, pas à l'arrêt : à l'arrêt, tous les plans sont stables.

## 4. Compter ce que tu perds

Avec *Zoom* coché, Resolve agrandit l'image jusqu'à faire disparaître les bords noirs. Décoche-le pour les voir : tu mesures ce que la correction déplace.

Un fichier 4K dans une timeline 1080p a deux fois plus de pixels en largeur que nécessaire : l'agrandissement se voit peu. Un fichier 1080p dans une timeline 1080p perd de la netteté dès le premier cran. Dans ce cas, garde *Cropping Ratio* haut.

## 5. Quand aller sur la page Color

La page **Color** a les mêmes réglages dans la palette *Tracker*, en mode *Stabilizer*. Deux raisons d'y aller. [Manuel Resolve 21, p. 3572 à 3574](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf)

- **Gyroscope.** Si le plan vient d'une caméra Blackmagic Cinema avec gyroscope, un mode *Camera Gyro* apparaît et utilise le mouvement enregistré dans le fichier.
- **Choisir le point à tenir.** Dans le menu d'options de la palette, *Classic Stabilizer*. Avec le *Point Tracker*, pose une croix sur le panneau : c'est lui qui restera immobile, même si des passants bougent autour.

Ne confonds pas avec *Color Stabilizer*, un effet [Studio](https://documents.blackmagicdesign.com/SupportNotes/DaVinci_Resolve_Studio_Features.pdf) qui ne traite pas les secousses.

## Ce que le stabilisateur ne répare pas

- **Le flou de bougé.** Une image floue reste floue, et le flou qui continue dans un plan devenu calme se remarque davantage. Studio peut en réduire une partie : télécharge d'abord le modèle *Motion DeBlur* dans *DaVinci Resolve > Extras Download Manager*, puis clic droit sur le clip dans le Media Pool, **AI Tools > Remove Motion Blur**. Le calcul crée un nouveau fichier et peut prendre jusqu'à une minute par seconde de vidéo. [Manuel Resolve 21, p. 471 à 472](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf) [TikTok @resolvedtools](https://www.tiktok.com/@resolvedtools/video/7712493811045371167)
- **La gelée.** Si les verticales ondulent à cause des vibrations, essaie *Translation* avec une force plus faible. Si elles ondulent encore, raccourcis le plan.
- **Un plan trop long.** Deux secondes calmes dans un plan agité valent mieux que dix secondes corrigées à fond. Coupe.

## Erreurs fréquentes

| Ce que tu vois | Cause | Remède |
|---|---|---|
| Le décor se tord | Mode *Perspective* sur un premier plan proche | *Similarity*, puis *Translation* |
| Bords noirs | *Zoom* décoché | Recoche-le |
| Image molle | Agrandissement trop fort | Monte *Cropping Ratio*, relance |
| Rien ne change après un réglage | Analyse non relancée | Clique sur *Stabilize* |
| Le plan flotte | Correction trop serrée | Baisse *Strength* |
| La tête sort du cadre | Cadrage trop serré au tournage | Moins de correction |

## Contrôle

- [ ] J'ai décidé si le mouvement devait rester
- [ ] Le plan a été relu en lecture, pas à l'arrêt
- [ ] Les bords et les lignes droites ne gondolent pas
- [ ] La netteté tient en plein écran
- [ ] Aucun plan stabilisé par réflexe

Pour filmer plus stable la prochaine fois, revois [cadre et composition](/montage/cadre-et-composition).
