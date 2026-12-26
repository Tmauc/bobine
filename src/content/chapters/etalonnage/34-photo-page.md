---
title: "La page Photo"
seoTitle: "Page Photo de DaVinci Resolve 21 : trier, étalonner, exporter"
description: "Importe tes photos dans Resolve 21, range-les en albums, règle-les avec les outils de la page Color et exporte-les. Ce qui est gratuit, ce qui demande Studio."
slug: "la-page-photo"
guide: "grading"
track: "Selon ton projet"
order: 34
level: 2
updated: "2026-12-26"
---

Resolve 21 ajoute une page pour les photos. Tu vas importer une série, la trier, lui donner la même couleur et sortir des fichiers prêts à publier.

Prenons quarante photos d'un repas entre amis : la lumière passe du jour à la lampe, et tu veux qu'elles se tiennent.

::map{page="photo" zones="pool,viewer,inspector,album"}

## À qui elle sert

- Tu étalonnes déjà sous Resolve et tu veux les mêmes outils pour les photos d'un tournage : miniature, affiche, photos de plateau.
- Tu veux trier et développer une série sans autre logiciel.

Si tu as des années de retouches dans Lightroom, attends. Resolve importe un catalogue, mais les photos arrivent sans tes réglages ni tes préréglages. [Manuel Resolve 21, p. 604](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf)

## Gratuit ou Studio

La page est dans la version gratuite, d'après les [notes de version 21.0](https://www.blackmagicdesign.com/support/content/readme/6aefbffe870f4ba686e61ecb83b19ec0), fournies avec la version gratuite. La prise de vue reliée à l'appareil (*Capture*) demande Studio. [Manuel Resolve 21, p. 644 et 645](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf) Les effets gardent leur règle habituelle : *CineFocus* ou *Film Look Creator* demandent Studio. Voir [gratuit ou Studio](/gratuit-ou-studio).

## 1. Importer

1. Ouvre la page **Photo** dans la barre du bas.
2. Clic droit dans le Media Pool, *Import Media*. L'icône d'import propose aussi un dossier entier, et Apple Photos sur Mac. [Manuel Resolve 21, p. 604](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf)
3. Pour un catalogue Lightroom : *File > Import > Lightroom Catalog*.

Le manuel cite les RAW Canon CR3, Fujifilm RAF, Apple ProRAW, Nikon NEF, Sony ARW et Panasonic RW2. [Manuel Resolve 21, p. 628](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf)

## 2. Ranger en albums

L'album est ici ce que la timeline est à la vidéo : la liste des photos que tu travailles, sans résolution ni cadence imposée.

1. Clic droit dans le Media Pool, *New Photo Album*.
2. Sélectionne tes photos, clic droit, *Add Photo(s) to Album*. [Manuel Resolve 21, p. 607 et 608](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf)
3. Trie : les touches **1** à **5** donnent des étoiles, **0** les retire, **S** marque une bonne prise, **X** un rejet. [Manuel Resolve 21, p. 599](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf)
4. Filtre l'album sur les étoiles ou les marques pour ne garder que les bonnes. L'ordre ne se change pas à la souris : il suit le critère de tri. [Manuel Resolve 21, p. 608 et 609](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf)

Une même photo dans deux albums garde un seul réglage. Pour deux rendus, clic droit sur la photo, *New Version*. [Manuel Resolve 21, p. 611 et 615](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf)

## 3. Régler dans la page Photo

Tes originaux ne sont jamais modifiés : les réglages vivent dans le projet. [Manuel Resolve 21, p. 615](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf) Sauvegarde donc le projet autant que les photos : [sauvegarder](/montage/sauvegarder-et-travailler-a-plusieurs).

Dans l'Inspector, dans cet ordre :

1. Onglet **RAW**, si le fichier en est un : balance des blancs, puis *Exposure*, *Highlights* et *Shadows*. Sur un JPEG, l'onglet est grisé. [Manuel Resolve 21, p. 627 et 628](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf)
2. Onglet **Photo** : recadrage (*Ratio*), puis *Temp*, *Tint*, *Contrast*, *Pivot*, *Saturation*. [Manuel Resolve 21, p. 629 et 630](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf)
3. Surveille l'histogramme : un tas collé à droite, ce sont des blancs perdus.

Pour reporter un réglage : sélectionne la photo réglée, **Cmd + C** (Ctrl + C), sélectionne les autres, **Option + V** (Alt + V), coche ce que tu veux, *Apply*. [Manuel Resolve 21, p. 632](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf)

Pour le repas : règle une photo à la lampe, reporte sur toutes celles prises à la lampe, puis reprends une par une celles qui jurent.

## 4. Passer dans la page Color

Avec l'album ouvert, clique sur **Color** dans la barre du bas. L'album se présente comme une timeline : nœuds, roues, courbes, sélecteurs (*Qualifiers*) et *Power Windows* travaillent sur tes photos. Ce que tu as fait dans la page Photo forme le premier nœud. Au retour, le résultat apparaît dans l'album. [Manuel Resolve 21, p. 612](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf)

Les gestes sont ceux de la vidéo : [les primaires](/etalonnage/la-correction-primaire), [raccorder les plans](/etalonnage/raccorder-les-plans), [la peau](/etalonnage/la-peau). Fusion s'ouvre de la même façon pour composer des images. Cut, Edit et Fairlight n'apportent presque rien à un album. [Manuel Resolve 21, p. 613](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf)

## 5. Exporter

Seule la version sélectionnée de chaque photo sort. [Manuel Resolve 21, p. 611](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf)

**Vite** : *Quick Export* en haut, choisis JPEG, PNG, HEIC ou TIFF, l'album entier ou la sélection, *Export*. [Manuel Resolve 21, p. 649](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf)

**Avec plus de choix** : page **Deliver**, album actif. Règle format, taille (*Long Side* pour le grand côté) et qualité, coche ou non *Include Metadata*, puis *Add to Render Queue* et *Render All*. [Manuel Resolve 21, p. 650 et 651](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf)

Avant de publier, décoche *Include Metadata* : les métadonnées peuvent contenir le lieu de la prise de vue.

## Limites

- L'aperçu réduit à la 4K les photos plus grandes. L'export, lui, part de la taille d'origine. [Manuel Resolve 21, p. 621](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf)
- La version gratuite limite ses sorties à l'Ultra HD selon les [notes de version 21.0](https://www.blackmagicdesign.com/support/content/readme/6aefbffe870f4ba686e61ecb83b19ec0). Elles ne disent pas si cela vaut pour une photo. Exporte une grande photo et vérifie sa taille avant de compter dessus.
- Le manuel parle de Canon et Sony pour la prise de vue reliée. Les notes de la [21.1](https://www.blackmagicdesign.com/support/content/readme/baf7c071c0524fbf8ccc961925c9f443) ajoutent Fujifilm et Leica. Linux et iPad n'en ont pas, d'après le manuel. (Notes lues le 26 décembre 2026.)
- Le manuel ne couvre pas les toutes dernières versions : un menu peut différer un peu chez toi.

## Erreurs fréquentes

| Ce que tu vois | Cause | Remède |
|---|---|---|
| Onglet *RAW* grisé | Le fichier est un JPEG ou un autre format développé | Règle dans l'onglet *Photo* |
| La photo change dans un autre album | Un seul réglage par photo et par projet | Crée une *New Version* |
| Les effets ne se copient pas au clic milieu | Ce geste ne prend pas les effets | *Paste Attributes*, case *Plugins* |
| L'export n'a pas le bon rendu | Une autre version est sélectionnée | Choisis la version sous l'image |

## Contrôle

- [ ] Les photos à traiter sont dans un album
- [ ] Les rejets sont filtrés
- [ ] Les photos d'une même lumière ont le même réglage de départ
- [ ] La bonne version est sélectionnée
- [ ] J'ai ouvert un fichier exporté et vérifié sa taille
