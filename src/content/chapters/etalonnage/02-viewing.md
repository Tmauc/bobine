---
title: "L'écran et la pièce"
seoTitle: "Écran et pièce pour étalonner : calibrage et repères"
description: "Les repères SDR, une pièce simple à aménager, la sonde de calibrage, la sortie vidéo dédiée et les budgets réalistes."
slug: "l-ecran-et-la-piece"
guide: "grading"
track: "Comprendre"
order: 2
level: 1
updated: "2026-12-26"
---

Étalonner sur un écran mal réglé revient à mixer un morceau avec un casque défectueux : tes corrections compensent ton écran au lieu de corriger l'image. Avant d'acheter des panneaux de contrôle ou un Stream Deck, investis dans l'écran. [Chloé 48:40](https://youtu.be/ITwIkrQQC7c?t=2920) Un moniteur calibré reste indispensable quelle que soit la qualité de ta perception visuelle. [Chloé 33:20](https://youtu.be/1M2uPbBnBoE?t=2000)

## Les repères de référence en SDR

En vidéo standard (*Standard Dynamic Range*, SDR), la norme [ITU](https://www.itu.int/rec/R-REC-BT.2035-0-201307-I/en) BT.2035 définit l'environnement de visionnage de référence :

| Paramètre | Valeur cible SDR | Rôle |
|---|---|---|
| Luminance du blanc | **100 cd/m² (100 nits)** | Éviter des images trop sombres ou aveuglantes |
| Point blanc (*white point*) | **D65 (~6 500 K)** | Blanc neutre servant de repère colorimétrique |
| Courbe de transfert (*EOTF*) | **BT.1886 / Gamma 2.4** | Contraste de référence TV/studio [ITU](https://www.itu.int/rec/R-REC-BT.1886-0-201103-I/en) |
| Fond derrière l'écran | **Environ 10 % du blanc** (≈ 10 nits), en D65 | Stabiliser l'œil sans détruire la perception des noirs |
| Éclairage de la pièce | **10 lux** | Une pièce faiblement éclairée, pas noire |
| Lumière directe sur la dalle | **Aucune** | Empêcher les reflets et le délavage du contraste |

Un **nit** mesure la luminosité d'un écran (1 nit = 1 candela par mètre carré, cd/m²). **D65** désigne un blanc standard proche de la lumière du jour moyenne. Chloé règle bien son écran sur **100 nits**, le standard SDR Rec.709. [Chloé 76:20](https://youtu.be/qBv4stfM8gU?t=4580)

En revanche, une divergence mérite d'être notée : Chloé déclare étalonner dans le noir complet [Chloé 7:20](https://youtu.be/oANK-EZ4FaM?t=440), alors que la norme [ITU](https://www.itu.int/rec/R-REC-BT.2035-0-201307-I/en) BT.2035 prévoit une pièce faiblement éclairée (10 lux) et un fond neutre derrière l'écran (*bias lighting*) autour de 10 % du blanc, en D65.

## Aménager une pièce simple

Une pièce blanche ou aux murs peints reflète sa propre couleur dans ton champ de vision et fausse l'adaptation chromatique de ton œil.

![Le poste d’étalonnage : écran réglé, mur neutre, lumière douce](diagram:viewing-env)

- **Lumière ambiante constante** : ferme les volets pour éviter les variations du soleil au fil de la journée.
- **Murs neutres** : vise un gris neutre mat derrière l'écran si tu le peux, à défaut, élimine tout objet ou éclairage très coloré (LED RVB, lampe chaude) autour du moniteur.
- **Éclairage de fond (*bias lighting*)** : place une réglette LED calibrée à **6 500 K (D65)** à indice de rendu des couleurs (IRC/CRI) élevé derrière l'écran. Elle limite la fatigue visuelle et stabilise la perception des noirs.
- **Luminosité verrouillée** : désactive toute luminosité automatique, *Night Shift* et *True Tone*.

## Calibration : pourquoi une sonde est obligatoire

Un écran sorti d'usine dérive toujours légèrement, et vieillit au fil des mois. La calibration consiste à mesurer ce que la dalle affiche réellement, puis à corriger l'écart. Chloé conseille d'acheter une sonde de calibration (*colorimeter*) pour ramener les couleurs de l'écran vers une cible précise adaptée à l'étalonnage. [Chloé 69:40](https://youtu.be/ITwIkrQQC7c?t=4180)

1. Laisse l'écran chauffer avant la mesure.
2. Coupe toute lumière parasite dans la pièce.
3. Lance un logiciel de calibration (comme Calman ou DisplayCAL) avec ta sonde.
4. Génère une **LUT 3D** (*3D Look-Up Table*) de calibration : charge-la dans la mémoire interne de l'écran si possible, ou dans DaVinci Resolve (**Project Settings** > **Color Management** > **Lookup Tables** > **Video Monitor Lookup Table** [Manuel Resolve 21, p. 156](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf)).
5. Refais la calibration régulièrement.

Si tu travailles sur un Mac récent doté d'un mode de référence (MacBook Pro Liquid Retina XDR, Pro Display XDR), le préréglage **`HDTV Video (BT.709-BT.1886)`** verrouille nativement les primaires BT.709, le point blanc D65, la courbe BT.1886 et **100 nits**.

## Sortie vidéo dédiée

Sur un ordinateur classique, le système d'exploitation (macOS, Windows) applique ses propres profils ICC et conversions. Sur Mac, Chloé explique que *ColorSync* affiche QuickTime, Safari et Aperçu avec une courbe proche de **1,96** au lieu de 2,2 ou 2,4. [Chloé 1:40](https://youtu.be/rLr4rhBvkrw?t=100) Apple ne publie pas ce chiffre dans les sources que nous avons lues.

Pour voir le vrai signal vidéo sorti par DaVinci Resolve, les studios contournent le système graphique via une interface d'entrées/sorties (*I/O device*) dédiée de type **Blackmagic DeckLink** (PCIe) ou **UltraStudio** (Thunderbolt) reliée en SDI ou HDMI au moniteur de référence. Ce chemin matériel reste indépendant de l'interface du logiciel et des profils du système.

Le manuel réserve le contrôle fidèle des couleurs à ce type de matériel [Manuel Resolve 21, p. 4348](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf). Ne le confonds pas avec `Video Clean Feed`, réservé à Studio, qui envoie simplement le viewer sur un second écran d'ordinateur [Manuel Resolve 21, p. 62](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf). Sans boîtier, ton viewer n'est jamais une garantie d'exactitude.

## Choisir un budget réaliste

Tu n'as pas besoin d'un moniteur à 10 000 € pour apprendre. Voici des repères réalistes évoqués par Chloé :

| Budget indicatif | Exemples cités | Usage |
|---|---|---|
| ~0 € (départ) | Écran existant + contrôle sur iPad | Apprendre, vérifier (*QC*) les dérives flagrantes [Chloé 45:20](https://youtu.be/ITwIkrQQC7c?t=2720) |
| ~500 € | **Asus ProArt PA279CV** ou gammes **BenQ SW / PD** | Montage et étalonnage débutant, une fois calibré [Chloé 79:40](https://youtu.be/qBv4stfM8gU?t=4780) [Chloé 80:20](https://youtu.be/qBv4stfM8gU?t=4820) |
| ~2 000 € | **Asus ProArt PA32UCDM** (QD-OLED, sonde externe) | Étalonnage sérieux (note : Chloé a aussi assuré une démo pour Asus au NAB [Chloé 1:20](https://youtu.be/vmERtb73ECI?t=80)) [Chloé 53:20](https://youtu.be/qBv4stfM8gU?t=3200) |
| ~10 000 € et + | **Flanders Scientific** (**Eizo** également cité sans prix [Chloé 14:20](https://youtu.be/qBv4stfM8gU?t=860)) | Étalonnage de référence [Chloé 15:20](https://youtu.be/qBv4stfM8gU?t=920) |

Un écran à 500 € calibré pour ton montage et tes premiers étalonnages fait déjà un bon travail. Chloé utilise elle-même un PA279CV pour son écran d'interface à côté de son moniteur principal. [Chloé 14:20](https://youtu.be/oANK-EZ4FaM?t=860)

Pour livrer sur le web en **gamma 2.2** sans recalibrer ton moniteur principal en permanence, Chloé garde son écran calibré en **Rec.709 gamma 2.4** et vérifie son export sur un téléphone ou un iPad. [Chloé 72:40](https://youtu.be/qBv4stfM8gU?t=4360) [Chloé 73:00](https://youtu.be/qBv4stfM8gU?t=4380) Ce contrôle reste indicatif : il dépend de la luminosité, de True Tone et du modèle d'appareil.

## Contrôle

- [ ] Ma pièce n'a aucune lumière directe sur l'écran ni LED colorée dans mon champ de vision
- [ ] J'ai désactivé True Tone, Night Shift et la luminosité automatique
- [ ] La luminance de mon moniteur SDR est fixée (idéalement **100 nits**, blanc **D65**)
- [ ] J'ai prévu une calibration régulière à la sonde ou un mode de référence adapté
- [ ] Je connais la différence entre le visualiseur logiciel et une sortie vidéo dédiée (DeckLink/UltraStudio)
- [ ] Je vérifie toujours mes exports finaux sur un second appareil représentatif de mon public
