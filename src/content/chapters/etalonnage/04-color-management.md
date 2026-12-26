---
title: "Gérer les couleurs"
seoTitle: "Color management Resolve : RCM, CST ou ACES"
description: "Trois méthodes pour convertir un rush Log vers ton écran de livraison, avec les pièges fréquents et le cas de macOS."
slug: "gerer-les-couleurs"
guide: "grading"
track: "Comprendre"
order: 4
level: 1
updated: "2026-12-26"
---

Une image filmée en Log est grise et plate : il faut la traduire pour ton écran. C'est le rôle de la gestion des couleurs (*color management*). Tu vas choisir une méthode, faire ton premier réglage et repérer les deux erreurs qui gâchent tout le reste.

N'étalonne jamais un rush Log directement dans les roues en poussant la saturation : sans conversion, ta base reste instable. [Chloé 1:50](https://youtu.be/fmkjoH-M64A?t=110)

## Trois méthodes

Aucune ne gagne à tous les coups : le choix dépend de ton projet et de tes livraisons. [Chloé 7:43](https://youtu.be/qBv4stfM8gU?t=463)

| Méthode | Où elle se règle | Avantage principal | Limite |
|---|---|---|---|
| **RCM** (*DaVinci YRGB Color Managed*) | Réglages du projet | Rapide, automatique sur les RAW | Moins souple pour changer d'espace en route |
| **CST** (*Color Space Transform*) | Page Color, dans les nœuds | Contrôle par plan ou par groupe | Un peu plus long à mettre en place |
| **ACES** (*Academy Color Encoding System*) | Réglages du projet ou nœuds | Partagé avec les studios d'effets visuels | Rendu à apprivoiser |

![Trois façons d’aller de la caméra à l’écran](diagram:cm-pipelines)

Pour débuter, prends RCM et tiens-le jusqu'au bout. Quand un pas à pas parle de nœuds `IN` et `OUT`, saute-les : ils remplacent RCM, ils ne s'y ajoutent pas. Pour Chloé, il est idéal quand on veut aller vite, tandis que les nœuds laissent plus de liberté, par exemple pour une LUT film. [Chloé 10:59](https://youtu.be/fmkjoH-M64A?t=659) Le choix détaillé et les réglages du CST sont dans [RCM ou CST](/etalonnage/rcm-ou-cst). Pour travailler avec une équipe d'effets visuels, lis [ACES](/etalonnage/aces-explique-simplement).

## Pourquoi travailler en DaVinci Wide Gamut ?

**DaVinci Wide Gamut (DWG)** est l'espace de travail de [Blackmagic](https://documents.blackmagicdesign.com/InformationNotes/DaVinci_Resolve_17_Wide_Gamut_Intermediate.pdf). Il contient plus de couleurs que Rec.709, P3, Rec.2020, ARRI Wide Gamut et ACES AP1. Il va avec **DaVinci Intermediate (DI)**, une courbe logarithmique qui préserve ombres et hautes lumières pendant l'étalonnage.

Travailler dans un grand espace puis sortir en Rec.709 te laisse plus de marge avant de perdre du détail dans les zones claires (*clipping*). [Chloé 2:29](https://youtu.be/MiMwtmvNKOc?t=149) Certains outils, comme les roues **HDR** et le **Color Warper**, s'adaptent à cet espace.

## Ton premier réglage, en RCM

1. Ouvre les réglages du projet (engrenage en bas à droite), puis **Color Management**.
2. Passe **Color science** sur **DaVinci YRGB Color Managed**.
3. Laisse **Automatic color management** coché, **Color processing mode** sur *SDR* et **Output color space** sur *SDR Rec.709*. Clique sur **Save**. [Chloé 4:29](https://youtu.be/fmkjoH-M64A?t=269)
4. Regarde tes plans : les RAW prennent des couleurs normales.
5. Un plan reste gris ? Sur la page Color, clic droit sur sa vignette, **Input Color Space**, puis choisis ta caméra, par exemple *Sony S-Gamut3.Cine/S-Log3* ou *Panasonic V-Gamut/V-Log*. [Chloé 5:38](https://youtu.be/fmkjoH-M64A?t=338)

L'option **Input Color Space** n'apparaît pas ? Resolve a reconnu un fichier RAW, tu n'as rien à faire. [Chloé 8:35](https://youtu.be/MiMwtmvNKOc?t=515)

La sortie *Rec.709* suppose un écran de contrôle réglé selon la norme [UIT-R BT.1886](https://www.itu.int/rec/R-REC-BT.1886-0-201103-I/en), à gamma 2,4. Le bon gamma pour chaque destination est dans [exporter sans mauvaise surprise](/etalonnage/exporter-sans-mauvaise-surprise).

## Les deux pièges

- **Aucune conversion** : le plan reste gris et plat, et tu cherches à le réparer avec le contraste et la saturation. Vérifie son espace d'entrée.
- **Double conversion** : l'image devient dure, les noirs se bouchent. N'utilise jamais RCM et un CST d'entrée sur le même plan. N'active pas non plus le *tone mapping* (l'adaptation des hautes lumières) à la fois dans le projet et sur un CST.

Sur Mac, une image qui change entre Resolve et QuickTime n'est pas forcément mal convertie : lis d'abord [exporter sans mauvaise surprise](/etalonnage/exporter-sans-mauvaise-surprise).

## Contrôle

- [ ] J'ai choisi une méthode avant de toucher une roue
- [ ] Aucun plan Log n'est resté gris
- [ ] J'ai vérifié l'**Input Color Space** de chaque plan qui n'est pas en RAW
- [ ] Aucun plan n'est converti deux fois
- [ ] La sortie correspond à ma destination
