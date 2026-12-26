---
title: "ACES expliqué simplement"
seoTitle: "ACES dans DaVinci Resolve, expliqué simplement"
description: "Comprends ce qu'ACES ajoute, décide si ton projet en a besoin, règle un projet ACEScct dans Resolve et prépare les images à envoyer aux effets visuels."
slug: "aces-explique-simplement"
guide: "grading"
track: "Gérer la couleur jusqu'au bout"
order: 22
level: 3
updated: "2026-12-26"
---

**ACES** (*Academy Color Encoding System*) est un système de couleur publié par l'Académie des Oscars. [Académie, documentation](https://docs.acescentral.com/) Son but : une image interprétée de la même façon d'une station et d'un logiciel à l'autre. [Chloé 0:05](https://youtu.be/O36mhnZLAsw?t=5) Tu vas voir si ton projet en a besoin, le régler, puis envoyer un plan aux effets visuels sans que les couleurs changent en route.

ACES se justifie quand plusieurs personnes touchent aux images. Par exemple, un court métrage de science-fiction : une scène sous des néons, et un hologramme qu'une autre personne ajoute dans un autre logiciel.

## Trois étapes, toujours les mêmes

![La chaîne ACES, de la caméra à l'écran](diagram:aces-chain)

1. Une **transformation d'entrée** (*Input Transform*, ou IDT) traduit chaque caméra vers ACES.
2. Tu étalonnes dans l'espace de travail d'ACES.
3. Une **transformation de sortie** (*Output Transform*, ou ODT) fabrique l'image pour un écran précis : télévision, web, cinéma, HDR.

Deux jeux de couleurs primaires reviennent dans les menus. **AP0** est très large : on le garde pour archiver et échanger (*ACES2065-1*). **AP1** est plus resserré : c'est celui où l'on travaille, en *ACEScg* pour la 3D, en *ACEScct* ou *ACEScc* pour l'étalonnage. [Chloé 0:50](https://youtu.be/O36mhnZLAsw?t=50)

## En as-tu besoin ?

| Ton cas | ACES ? |
|---|---|
| Des effets visuels partent chez quelqu'un et reviennent | Oui |
| La production ou le diffuseur l'exige | Oui |
| Plusieurs logiciels se partagent les images | Souvent |
| Tu fais tout seul, pour le web | Pas nécessaire |
| Ton look repose sur des LUT ordinaires | À éviter |

ACES et la gestion de couleur de Resolve (RCM) répondent au même problème. Le manuel note que RCM est plus simple à utiliser hors d'une chaîne de cinéma bâtie sur ACES. [Manuel Resolve 21, p. 232](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf) Chloé l'emploie surtout avec des équipes d'effets visuels, et remarque que certains l'aiment aussi pour son rendu. [Chloé 13:42](https://youtu.be/O36mhnZLAsw?t=822) Pour les deux autres méthodes, vois [RCM ou CST](/etalonnage/rcm-ou-cst).

## Avant de cliquer : deux questions à poser

À la personne des effets visuels, demande :

1. **Quelle version d'ACES ?** La 2.0 a refait les transformations de sortie : hautes lumières plus douces, meilleure tenue des couleurs très vives. [Académie, ACES 2](https://docs.acescentral.com/background/about-aces-2/) Certains studios attendent encore la 1.3. [Chloé 3:13](https://youtu.be/O36mhnZLAsw?t=193)
2. **Quels fichiers ?** En général des images EXR en linéaire, mais fais-le confirmer.

Change de version en cours de route et l'image change : fixe-la au départ. Pour rouvrir un ancien projet, garde sa version d'origine. [Manuel Resolve 21, p. 153](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf)

## Régler le projet

1. Ouvre les réglages du projet, onglet **Color Management**.
2. *Color science* : **ACEScct**.
3. *ACES version* : celle convenue.
4. *ACES Input Transform* : celle de la caméra principale.
5. *ACES Output Transform* : celle de ton écran de contrôle. Rien ne la choisit pour toi. En SDR, cherche *Rec.709* suivi de *BT.1886* ou de *D60 Sim*, selon la version d'ACES. [Chloé 3:49](https://youtu.be/O36mhnZLAsw?t=229)
6. Coche **Use color space aware grading tools** et **Apply ACES reference gamut compress**, puis enregistre. [Chloé 3:57](https://youtu.be/O36mhnZLAsw?t=237)

[Manuel Resolve 21, p. 253 à 256](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf)

Une seconde caméra ? Dans le Media Pool, clic droit sur ses plans, et donne-leur leur propre transformation d'entrée. [Manuel Resolve 21, p. 254](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf)

ACES fonctionne en version gratuite. Une sortie HDR, elle, demande Studio. [Manuel Resolve 21, p. 261](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf)

### ACEScct ou ACEScc ?

Les deux sont des courbes logarithmiques pour étalonner, identiques sauf dans les noirs les plus profonds. **ACEScct** y ajoute un pied : quand tu remontes le *Lift*, les ombres se voilent comme sur un scan de pellicule, ce que des étalonneurs avaient demandé. [Académie, ACEScct](https://docs.acescentral.com/encodings/acescct/) Chloé présente le choix comme une affaire de goût. [Chloé 1:33](https://youtu.be/O36mhnZLAsw?t=93) Le manuel juge ACEScct plus intuitif pour la plupart des étalonneurs. [Manuel Resolve 21, p. 153](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf) Prends **ACEScct**, sauf si l'on t'impose l'autre.

### Pourquoi la compression de gamut

Un néon ou un feu arrière peut sortir des couleurs affichables et devenir un aplat sans détail. La case *reference gamut compress* les ramène en douceur. Chloé montre l'écrêtage sur un éclairage magenta en ACES 1.3, et recommande de cocher la case. [Chloé 5:07](https://youtu.be/O36mhnZLAsw?t=307)

Sur notre scène aux néons, vérifie avec la [forme d'onde](/etalonnage/lire-les-scopes) : un palier parfaitement plat tout en haut signale une couleur écrêtée.

## La variante par nœuds

Tu veux ACES sans changer tout le projet ? Laisse *Color science* sur *DaVinci YRGB*, avec l'espace de travail sur *ACEScct*. Encadre ton travail de deux nœuds **ACES Transform** :

- `IN` : entrée de la caméra, sortie *ACEScct*
- `OUT` : entrée *ACEScct*, sortie de ton écran

[Manuel Resolve 21, p. 3611](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf) [Chloé 9:10](https://youtu.be/O36mhnZLAsw?t=550)

N'utilise pas *Color Space Transform* pour cela : il sait convertir vers ACES, mais sans les transformations de l'Académie. Le manuel le signale comme incorrect pour une chaîne ACES. [Manuel Resolve 21, p. 3614](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf)

## Le piège des LUT

Une LUT ordinaire, comme les *Film Looks* fournies, attend un autre espace. Posée telle quelle en ACES, elle donne une image fausse. Les LUT prévues pour ACES sont au format **CLF**. Le manuel propose d'encadrer une LUT ordinaire de deux conversions, en prévenant que le résultat n'est pas toujours bon. [Manuel Resolve 21, p. 256](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf)

## Envoyer le plan à l'hologramme

1. Sur la page Deliver, format **OpenEXR**, codec *RGB Half*.
2. *ACES Output Device Transform* dans les réglages du projet : **No Output Device Transform**. L'image part sans habillage d'écran.
3. Rends seulement le plan concerné, avec quelques images de marge.
4. Au retour, donne au fichier la transformation d'entrée qui correspond à ce qu'il contient.
5. Remets ta transformation de sortie avant de continuer.

[Manuel Resolve 21, p. 258](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf)

Une chaîne plus cadrée s'appuie sur un fichier **AMF**, une fiche qui décrit les transformations de chaque plan. Clic droit sur la timeline dans le Media Pool, **Timelines**, **Export**, **AMF**, puis *VFX Request*. [Manuel Resolve 21, p. 258](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf)

Fais toujours un aller-retour d'essai sur un seul plan avant le lot.

## Erreurs fréquentes

| Ce que tu vois | Cause | Remède |
|---|---|---|
| Image plate et grise | Sortie réglée sur *No Output Device Transform* | Remets la sortie de ton écran |
| Plan revenu des effets trop contrasté | Mauvaise transformation d'entrée au retour | Choisis celle du fichier reçu |
| Néon en aplat sans détail | Compression de gamut décochée | Coche la case |
| Image sombre entre `IN` et `OUT` | Un nœud en ACEScc, l'autre en ACEScct [Chloé 10:52](https://youtu.be/O36mhnZLAsw?t=652) | Mets la même courbe partout |
| Couleurs fausses avec une LUT | LUT non prévue pour ACES | Prends une LUT CLF, ou retire-la |

## Contrôle

- [ ] La version d'ACES est convenue avec tout le monde
- [ ] Chaque caméra a sa transformation d'entrée
- [ ] La sortie correspond à l'écran sur lequel je regarde
- [ ] La compression de gamut est cochée
- [ ] Un aller-retour d'essai a été contrôlé
