---
title: "Étude : comment Chloé travaille"
seoTitle: "Chloé Tavel : sa méthode d'étalonnage analysée"
description: "Le parcours public de Chloé Tavel (Frenchie Color), son arbre type, ses principes et trois vidéos à voir en premier."
slug: "etude-comment-chloe-travaille"
guide: "grading"
track: "Progresser"
order: 19
level: 3
updated: "2026-12-26"
---

**Chloé Tavel** (*Frenchie Color*) est citée dans presque tout ce guide. Voici sa façon de travailler, ce qui a changé d'une vidéo à l'autre, et par où commencer si tu veux la regarder.

## Parcours professionnel public

Chloé se présente comme étalonneuse **autodidacte**, freelance depuis **7 ans**, et dit avoir travaillé pour des marques « aux quatre coins du monde ». [Chloé 0:32](https://youtu.be/s7wIBymWEGY?t=32) [Chloé 5:17](https://youtu.be/GpNEj3hqCDA?t=317) Elle travaille comme *Senior Colorist* au sein de son studio **Frenchie Color**, présenté sur son site comme basé à Kuala Lumpur (Malaisie), avec étalonnage sur place et à distance (*remote grading*).

Elle se présente comme formatrice certifiée DaVinci Resolve. [Chloé 0:58](https://youtu.be/K96rqXEQfjs?t=58) Hors YouTube, elle a annoncé une présentation avec **Asus** au **NAB Show 2026** (Las Vegas). [Chloé 2:59](https://youtu.be/qBv4stfM8gU?t=179)

## Méthode récurrente et arbre type

Dans ses tutoriels 2024 à 2026, Chloé revient presque toujours au même arbre, encadré par deux conversions. Chaque nœud est expliqué dans [construire un arbre de nœuds](/etalonnage/construire-un-arbre-de-noeuds) :

![L’arbre type de Chloé, simplifié](diagram:chloe-node-tree)

- **`Group Pre-Clip`** : CST d'entrée caméra vers `DaVinci Wide Gamut / Intermediate`. [Chloé 5:07](https://youtu.be/WNyK-KSjyDQ?t=307) [Chloé 2:47](https://youtu.be/sgxZY7C7Q6o?t=167)
- **`Clip` (en parallèle)** : en haut, `BALANCE` et `WB` (souvent au **`RGB Mixer`**, sa méthode favorite [Chloé 6:03](https://youtu.be/1fTauVWpZQw?t=363)), en bas, `DEN/SUB` (**`ColorSlice`** avec `Sat.Balance: -1.00`, dosé avec parcimonie [Chloé 6:35](https://youtu.be/IwDWgUJqHCU?t=395) [Chloé 7:59](https://youtu.be/Me3PD5wElAs?t=479)).
- **`Clip` (en série / parallèle)** : `RELIGHT` / vignettes (`Power Windows` douces, parfois en `Gamma > Linear`), puis `LOOK` et `EFFETS` (dont `Overlay` autour de **15 % à 20 %** sur ses exemples [Chloé 1:29](https://youtu.be/_bCYuwk5gfM?t=89)).
- **`Group Post-Clip`** : look commun éventuel (LUT créative en DWG placée **avant** la sortie) puis CST `OUT` vers Rec.709. [Chloé 53:31](https://youtu.be/oANK-EZ4FaM?t=3211) [Chloé 4:24](https://youtu.be/sgxZY7C7Q6o?t=264)

À noter : en tutoriel elle nomme chaque nœud pour la pédagogie, mais en production client elle ne les nomme pas par manque de temps. [Chloé 71:37](https://youtu.be/qBv4stfM8gU?t=4297) Elle privilégie la vitesse : en publicité, elle n'a souvent qu'**une journée** pour étalonner et décliner les formats via **ColorTrace**. [Chloé 0:09](https://youtu.be/sgxZY7C7Q6o?t=9) [Chloé 8:35](https://youtu.be/sgxZY7C7Q6o?t=515)

## Principes constants

- **Primaires d'abord** : les roues primaires font l'essentiel, les secondaires ne sont que du détail. [Chloé 15:50](https://youtu.be/oANK-EZ4FaM?t=950) [Chloé 32:37](https://youtu.be/1M2uPbBnBoE?t=1957)
- **Less is more** : limiter le nombre de couleurs dominantes et éviter de sursaturer les peaux. [Chloé 23:31](https://youtu.be/ITwIkrQQC7c?t=1411) [Chloé 61:58](https://youtu.be/ITwIkrQQC7c?t=3718)
- **Protéger la peau** : ne jamais isoler systématiquement la peau au `Qualifier` pour éviter un rendu artificiel. [Chloé 12:28](https://youtu.be/YyjhW5eXYa8?t=748)
- **Relativité des couleurs** : sa main paraît plus sombre devant une feuille blanche et plus lumineuse devant une surface noire, alors que le niveau mesuré ne change pas. Les scopes ne remplacent pas l'œil. [Chloé 62:29](https://youtu.be/1M2uPbBnBoE?t=3749)
- **LUT assumées** : elle utilise une LUT sur presque tous ses étalonnages, tant qu'elle est bien construite et placée dans le bon espace. [Chloé 29:44](https://youtu.be/1M2uPbBnBoE?t=1784)
- **IA utilitaire seulement** : oui à `Magic Mask` et `Depth Map`, non aux IA qui remplacent les choix artistiques. [Chloé 16:17](https://youtu.be/GpNEj3hqCDA?t=977)
- **Stabilité logicielle** : ne jamais mettre à jour Resolve en cours de projet client. [Chloé 3:35](https://youtu.be/PZG0hWRdso8?t=215)

## Évolutions et désaccords entre ses vidéos

| Sujet | Position antérieure | Position récente / nuance |
|---|---|---|
| **`Rec.709-A`** | Déconseillé en juillet 2024. [Chloé 7:37](https://youtu.be/MiMwtmvNKOc?t=457) | Abandonné pour `Rec.709 (Scene)` en oct. 2025, puis re-recommandé en tag pour `Gamma 2.4` dans la même vidéo [Chloé 8:34](https://youtu.be/rLr4rhBvkrw?t=514). En sept. 2026, elle exporte en `Rec.709 (Scene)` avec les tags `Rec.709 Scene` pour éviter le décalage de gamma sur Mac. [Chloé 5:25](https://youtu.be/LnICPQ9vZII?t=325) |
| **RCM vs CST** | Se dit « pro du RCM » et « feignante » en juillet 2024. [Chloé 42:25](https://youtu.be/WmR_cruttHU?t=2545) | Enseigne surtout `DaVinci YRGB` + CST manuels en 2025 à 2026. [Chloé 17:25](https://youtu.be/K96rqXEQfjs?t=1045) |
| **Dehancer** | Recommandé avec un lien affilié dès 2024. | Dit en mars 2026 l'avoir arrêté en DWG car jugé instable, préférant Filmbox. [Chloé 46:27](https://youtu.be/qBv4stfM8gU?t=2787) [Chloé 46:44](https://youtu.be/qBv4stfM8gU?t=2804) |
| **Resolve 21** | Présente les nouveautés au NAB (avril 2026). | Déconseille la bêta (mai 2026) puis juge la version 21 trop boguée (août 2026). [Chloé 6:39](https://youtu.be/PZG0hWRdso8?t=399) [Chloé 74:39](https://youtu.be/oANK-EZ4FaM?t=4479) |

Chloé vend des formations et des packs de LUT. Plusieurs de ses vidéos sont sponsorisées ou contiennent des liens affiliés, par exemple pour Pixel Tools, Dehancer, Audiio Pro, MotionVFX ou Diachromie et Diaphanie. Garde-le en tête quand elle recommande un outil payant.

## Trois vidéos à voir d'abord

1. [Masterclass d'Étalonnage](https://youtu.be/K96rqXEQfjs), 68 min : les bases complètes, de l'interface aux conversions.
2. [Guide Complet des Nœuds](https://youtu.be/G581AnXvIYY), 22 min : nœuds en série, parallèles, calques et nœuds inversés.
3. [Adieu Gamma Shift](https://youtu.be/LnICPQ9vZII), 8 min : l'export sur Mac.

## Annexe métier : prix et portfolio

- **Tarif à la journée pour débuter** : elle conseille de démarrer autour de **500 à 600 €**, puis de monter vers **800 à 1 000 €** une fois installé. Ce sont ses repères à elle, pour la publicité en France. [Chloé 63:52](https://youtu.be/oANK-EZ4FaM?t=3832) [Chloé 64:43](https://youtu.be/oANK-EZ4FaM?t=3883)
- **Portfolio / *showreel*** : elle recommande une bande démo Vimeo **non répertoriée d'environ 1 minute**, centrée sur un type de client précis (ex. pub), et sans plans Log d'Artgrid. [Chloé 17:46](https://youtu.be/1M2uPbBnBoE?t=1066) [Chloé 18:46](https://youtu.be/1M2uPbBnBoE?t=1126) [Chloé 37:19](https://youtu.be/ITwIkrQQC7c?t=2239)

## Contrôle

- [ ] Je sais ce qui relève d'une règle technique et ce qui est une habitude de Chloé
- [ ] Je choisis RCM ou CST selon mon projet, pas par imitation
- [ ] Mon portfolio est court, ciblé et sans plans de banque d'images
