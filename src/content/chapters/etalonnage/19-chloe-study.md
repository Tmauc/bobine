---
title: "Étude : comment Chloé travaille"
description: "Cette synthèse regroupe ce que les vidéos analysées, les transcriptions et les sources publiques confirment sur la méthode de Chloé Tavel (Frenchie Color). Aucune donnée privée…"
slug: "etude-comment-chloe-travaille"
guide: "grading"
track: "Progresser"
order: 19
level: 3
updated: "2026-12-26"
---

Cette synthèse regroupe ce que les vidéos analysées, les transcriptions et les sources publiques confirment sur la méthode de **Chloé Tavel** (*Frenchie Color*). Aucune donnée privée n'est reprise.

## Parcours professionnel public

Chloé se présente comme étalonneuse française **autodidacte**, avec **plus de 7 ans d'expérience** professionnelle internationale (Europe, Asie, Moyen-Orient, États-Unis). [Chloé 0:35](https://youtu.be/s7wIBymWEGY?t=35) [Chloé 5:20](https://youtu.be/GpNEj3hqCDA?t=320) Elle travaille comme *Senior Colorist* au sein de son studio **Frenchie Color**, présenté sur son site comme basé à Kuala Lumpur (Malaisie), avec étalonnage sur place et à distance (*remote grading*).

Elle porte le badge **Blackmagic Design Certified Trainer, DaVinci Resolve 20**. [Chloé 34:40](https://youtu.be/1M2uPbBnBoE?t=2080) [Chloé 0:40](https://youtu.be/K96rqXEQfjs?t=40) Hors YouTube, son parcours public documente la *Session 30* des Ateliers Live Resolve du Repaire (2025), une masterclass certifiante Capsus (décembre 2025, Bagnères-de-Bigorre) et une présentation annoncée avec **Asus** au **NAB Show 2026** (Las Vegas). [Chloé 2:55](https://youtu.be/qBv4stfM8gU?t=175)

## Méthode récurrente et arbre type

Dans ses tutoriels 2024 à 2026, Chloé revient presque toujours au même **sandwich nodal** en gestion manuelle `DaVinci YRGB` :

![L’arbre type de Chloé, simplifié](diagram:chloe-node-tree)

- **`Group Pre-Clip`** : CST d'entrée caméra vers `DaVinci Wide Gamut / Intermediate`. [Chloé 5:20](https://youtu.be/WNyK-KSjyDQ?t=320) [Chloé 3:00](https://youtu.be/sgxZY7C7Q6o?t=180)
- **`Clip` (en parallèle)** : en haut, `BALANCE` et `WB` (souvent au **`RGB Mixer`**, sa méthode favorite [Chloé 6:00](https://youtu.be/1fTauVWpZQw?t=360)), en bas, `DEN/SUB` (**`ColorSlice`** avec `Sat.Balance: -1.00`, dosé avec parcimonie [Chloé 6:40](https://youtu.be/IwDWgUJqHCU?t=400) [Chloé 8:00](https://youtu.be/Me3PD5wElAs?t=480)).
- **`Clip` (en série / parallèle)** : `RELIGHT` / vignettes (`Power Windows` douces, parfois en `Gamma > Linear`), puis `LOOK` et `EFFETS` (dont `Overlay` autour de **15 % à 20 %** sur ses exemples [Chloé 1:20](https://youtu.be/_bCYuwk5gfM?t=80)).
- **`Group Post-Clip`** : look commun éventuel (LUT créative en DWG placée **avant** la sortie) puis CST `OUT` vers Rec.709. [Chloé 53:20](https://youtu.be/oANK-EZ4FaM?t=3200) [Chloé 4:42](https://youtu.be/sgxZY7C7Q6o?t=282)

À noter : en tutoriel elle nomme chaque nœud pour la pédagogie, mais en production client elle ne les nomme pas par manque de temps. [Chloé 71:20](https://youtu.be/qBv4stfM8gU?t=4280) Elle privilégie la vitesse : en publicité, elle n'a souvent qu'**une journée** pour étalonner et décliner les formats via **ColorTrace**. [Chloé 0:10](https://youtu.be/sgxZY7C7Q6o?t=10) [Chloé 8:40](https://youtu.be/sgxZY7C7Q6o?t=520)

## Principes constants

- **Primaires d'abord** : les roues primaires font l'essentiel, les secondaires ne sont que du détail. [Chloé 15:40](https://youtu.be/oANK-EZ4FaM?t=940) [Chloé 32:35](https://youtu.be/1M2uPbBnBoE?t=1955)
- **Less is more** : limiter le nombre de couleurs dominantes et éviter de sursaturer les peaux. [Chloé 23:20](https://youtu.be/ITwIkrQQC7c?t=1400) [Chloé 62:00](https://youtu.be/ITwIkrQQC7c?t=3720)
- **Protéger la peau** : ne jamais isoler systématiquement la peau au `Qualifier` pour éviter un rendu artificiel. [Chloé 12:28](https://youtu.be/YyjhW5eXYa8?t=748)
- **Relativité des couleurs** : un même visage paraît différent devant un fond blanc ou noir, les scopes ne remplacent pas l'œil. [Chloé 62:20](https://youtu.be/1M2uPbBnBoE?t=3740)
- **LUTs assumées** : elle utilise une LUT sur presque tous ses étalonnages, tant qu'elle est bien construite et placée dans le bon espace. [Chloé 29:45](https://youtu.be/1M2uPbBnBoE?t=1785)
- **IA utilitaire seulement** : oui à `Magic Mask` et `Depth Map`, non aux IA qui remplacent les choix artistiques. [Chloé 16:20](https://youtu.be/GpNEj3hqCDA?t=980)
- **Stabilité logicielle** : ne jamais mettre à jour Resolve en cours de projet client. [Chloé 3:32](https://youtu.be/PZG0hWRdso8?t=212)

## Évolutions et désaccords entre ses vidéos

| Sujet | Position antérieure | Position récente / nuance |
|---|---|---|
| **`Rec.709-A`** | Déconseillé en juillet 2024. [Chloé 7:40](https://youtu.be/MiMwtmvNKOc?t=460) | Abandonné pour `Rec.709 (Scene)` en oct. 2025, puis re-recommandé en tag pour `Gamma 2.4` dans la même vidéo [Chloé 8:40](https://youtu.be/rLr4rhBvkrw?t=520), enfin ignoré en sept. 2026. [Chloé 4:35](https://youtu.be/LnICPQ9vZII?t=275) |
| **RCM vs CST** | Se dit « pro du RCM » et « feignante » en juillet 2024. [Chloé 42:20](https://youtu.be/WmR_cruttHU?t=2540) | Enseigne surtout `DaVinci YRGB` + CST manuels en 2025 à 2026. [Chloé 17:20](https://youtu.be/K96rqXEQfjs?t=1040) |
| **Dehancer** | Code affilié actif dès 2024 (`FRENCHIE10`). | Dit en mars 2026 l'avoir arrêté en DWG car jugé instable, préférant Filmbox (payé de sa poche). [Chloé 46:20](https://youtu.be/qBv4stfM8gU?t=2780) [Chloé 46:40](https://youtu.be/qBv4stfM8gU?t=2800) |
| **Resolve 21** | Présente les nouveautés au NAB (avril 2026). | Déconseille la bêta (mai 2026) puis juge la version 21 trop boguée (août 2026). [Chloé 6:42](https://youtu.be/PZG0hWRdso8?t=402) [Chloé 74:40](https://youtu.be/oANK-EZ4FaM?t=4480) |

*Transparence commerciale* : Chloé vend ses propres formations (VOD et live) et packs de LUTs (`Frenchie's Signature LUTs`). Plusieurs descriptions incluent des liens affiliés (Pixel Tools DCTL, Dehancer, Audiio Pro, MotionVFX, Diachromie/Diaphanie).

## Trois vidéos à voir d'abord

1. **`K96rqXEQfjs`** (*Masterclass d'Étalonnage*, 68 min) : socle complet gratuit, de l'interface au sandwich DWG.
2. **`G581AnXvIYY`** (*Guide Complet des Nœuds*, 22 min) : flux en cascade, parallèles, calques et nœuds inversés.
3. **`LnICPQ9vZII`** (*Adieu Gamma Shift*, 8 min) : synthèse directe des exports propres sur Mac.

## Annexe métier : clients, prix, portfolio

- **Crédits et clients publics** : son portfolio officiel et des fiches tierces confirment des projets pour **Shark**, **CNN × Samsung**, **Nestlé Vietnam (Milo)**, **Victoria's Secret**, **Swatch**, **Oakley** (*spec work*) et le film *Le Miel qu'on lèche sur l'épine* (2023). Ses biographies et annonces citent aussi **Honda**, **Audi** et **Riot Games**. [Chloé 0:35](https://youtu.be/s7wIBymWEGY?t=35)
- **Tarifs journaliers indicatifs (France, publicité)** : elle conseille de démarrer autour de **500 à 600 €/jour** puis de monter vers **800 à 1 000 €/jour** une fois installé. [Chloé 64:00](https://youtu.be/oANK-EZ4FaM?t=3840) [Chloé 64:40](https://youtu.be/oANK-EZ4FaM?t=3880) *(Ordres de grandeur déclarés à l'oral, non contractuels.)*
- **Portfolio / *showreel*** : elle recommande une bande démo Vimeo **non répertoriée d'environ 1 minute**, centrée sur un type de client précis (ex. pub), et sans plans Log d'Artgrid. [Chloé 17:40](https://youtu.be/1M2uPbBnBoE?t=1060) [Chloé 18:00](https://youtu.be/1M2uPbBnBoE?t=1080) [Chloé 37:20](https://youtu.be/ITwIkrQQC7c?t=2240)

## Contrôle

- [ ] Je distingue bien les faits techniques officiels des habitudes personnelles de Chloé
- [ ] Je repère quand une vidéo contient de l'autopromotion ou de l'affiliation
- [ ] J'adapte le choix `RCM` vs `CST` à mon projet plutôt que par dogme
- [ ] Je construis un portfolio ciblé, court et sans plans de banque d'images surexploités
- [ ] J'attends la version stable avant de migrer Resolve en cours de production
