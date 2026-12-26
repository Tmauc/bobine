---
title: "La peau"
seoTitle: "Étalonner la peau : un teint naturel dans Resolve"
description: "Lis la ligne de peau, évite le piège orange, respecte la diversité des carnations et corrige un visage sans le découper."
slug: "la-peau"
guide: "grading"
track: "Sculpter"
order: 9
level: 2
updated: "2026-12-26"
---

L'œil humain pardonne un ciel un peu trop bleu ou un mur verdâtre. Il ne pardonne pas un visage malade. Une peau juste commence toujours par une bonne balance des blancs et une [correction primaire](/etalonnage/la-correction-primaire) propre [Chloé 46:40](https://youtu.be/K96rqXEQfjs?t=2800). Tu vas apprendre à vérifier une peau sur le vecteurscope, à garder sa luminosité naturelle et à la corriger sans la découper.

## Lire la ligne de peau (*skin tone indicator*)

Dans DaVinci Resolve, ouvre la page **Color**, puis la palette **Scopes** et choisis **Vectorscope**. Clique sur l'icône d'engrenage (ou le menu d'options) et coche **Show Skin Tone Indicator**. Une diagonale apparaît entre 10 h et 11 h [Manuel Resolve 21, p. 3157](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf). Elle correspond à la teinte du sang sous la peau, commune à toutes les carnations. Chloé utilise cet indicateur pour repérer si un visage tire vers le jaune ou vers le rouge [Chloé 11:00](https://youtu.be/YyjhW5eXYa8?t=660).

![La ligne de peau sur le vecteurscope](diagram:skin-vectorscope)

Pour lire le visage sans être pollué par le décor :
1. Sur un nœud temporaire, trace une **Power Window** (fenêtre de masque) serrée sur une joue ou le front.
2. Observe le nuage de points sur le **Vectorscope** en activant **Show 2X Zoom**.
3. Supprime ou désactive la fenêtre avant de continuer.

## Teinte et saturation : éviter le piège orange

- **Teinte (*hue*)** : si le nuage glisse au-dessus de la ligne (vers `R`, rouge), le visage paraît rougeaud ou magenta. S'il passe en dessous (vers `Yl`, jaune), le teint paraît terreux ou malade.
- **Saturation (*saturation*)** : ne cherche pas à atteindre la bordure du cercle. Chloé signale la sursaturation des peaux (visages orange) comme le principal défaut stylistique des débutants [Chloé 62:00](https://youtu.be/ITwIkrQQC7c?t=3720).

## Luminance et diversité des carnations

La ligne de peau indique une **teinte**, pas une **luminosité**. Toutes les carnations humaines se regroupent autour du même axe sur le **Vectorscope**, qu'elles soient très claires, mates, brunes ou foncées. Ce qui change, c'est leur position en **luminance** (*luminance*) sur le **Waveform** (échelle **IRE**, unité de niveau vidéo en SDR) et leurs légers sous-tons naturels (rosés, dorés, olivâtres ou froids).

Voici des fourchettes qui circulent chez les étalonneurs, en Rec.709. Aucune norme ne les fixe, et les niveaux mesurés varient beaucoup d'une région du monde à l'autre [BT.2408](https://www.itu.int/dms_pub/itu-r/opb/rep/R-REP-BT.2408-9-2026-PDF-E.pdf). Sers-t'en pour comparer, pas pour viser :

| Carnation | Niveau | Sur l'échelle 0 à 1023 | Remarque |
|---|---|---|---|
| Peaux claires | 60 à 70 IRE | 615 à 716 | Évite de brûler les pommettes |
| Peaux moyennes | 45 à 60 IRE | 460 à 615 | Garde du modelé dans les joues |
| Peaux foncées | 30 à 45 IRE | 307 à 460 | Préserve les détails et les reflets |

Ne remonte jamais une peau foncée pour l'amener au niveau d'une peau claire : tu casserais sa profondeur et le contraste de la scène. Une ambiance sombre (*low-key*), un contre-jour ou une scène lumineuse (*high-key*) déplacent naturellement ces repères.

## Corriger une peau sans la découper

Chloé déconseille d'isoler systématiquement la peau au **Qualifier** (sélecteur de couleur) [Chloé 1:00](https://youtu.be/VCj_XEcEQWQ?t=60). Un masque trop serré crée un visage « collé » sur le décor et dégrade vite les fichiers 8 bits en formant des patchs de pixels [Chloé 3:00](https://youtu.be/NCubXqEd-pY?t=180).

Méthode douce recommandée (page **Color**, nœud dédié après les primaires) :
1. Ouvre la palette **Color Warper** (**Hue - Saturation**).
2. Monte la résolution de grille à **16 × 16** pour isoler plus finement le secteur chair [Chloé 12:20](https://youtu.be/YyjhW5eXYa8?t=740).
3. Utilise la pipette sur la joue uniquement pour **repérer** le point actif sur la grille, sans créer de masque [Chloé 12:40](https://youtu.be/NCubXqEd-pY?t=760).
4. Tire doucement ce point vers le rouge ou vers le jaune jusqu'à ce que le visage paraisse naturel à l'œil et cohérent sur le **Vectorscope** [Chloé 13:20](https://youtu.be/YyjhW5eXYa8?t=800).

Avec **ColorSlice**, Chloé ajuste aussi le vecteur **Skin**, par exemple `Den.` `0.14` et `Sat.` `1.33` sur son plan de démonstration [Chloé 3:20](https://youtu.be/VCj_XEcEQWQ?t=200) [Chloé 4:00](https://youtu.be/VCj_XEcEQWQ?t=240). Comme la peau comporte des sous-tons rouges ou jaunes, ajuste **Skin** en même temps que **Red** (lèvres, oreilles) ou **Yellow** pour garder un visage uni [Chloé 3:20](https://youtu.be/Me3PD5wElAs?t=200) [Chloé 5:40](https://youtu.be/Me3PD5wElAs?t=340).

Pour lisser une peau, **AI Face Refinement** demande **Studio** [Manuel Resolve 21, p. 3686](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf). Trop poussé, il efface les pores et donne un aspect plastique [Chloé 9:20](https://youtu.be/qRpT-H46eYQ?t=560). Depuis Resolve 20.1, l'option **Add Grain To Skin Areas** permet de réinjecter un micro-grain discret pour recoller le visage au reste de l'image [Chloé 9:50](https://youtu.be/qRpT-H46eYQ?t=590).

## Contrôle

- [ ] J'ai équilibré l'image entière avant de toucher à la peau
- [ ] J'ai vérifié la joue sur le Vectorscope avec **Show Skin Tone Indicator**
- [ ] La carnation ne tire ni vers l'orange néon ni vers le vert malade
- [ ] Le niveau IRE respecte la carnation réelle et la lumière de la scène
- [ ] Les lèvres, oreilles et mains restent cohérentes avec le visage
