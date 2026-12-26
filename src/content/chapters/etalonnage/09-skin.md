---
title: "La peau"
seoTitle: "Étalonner la peau : un teint naturel dans Resolve"
description: "Visages orange : trouve la cause au vecteurscope, choisis le bon geste et corrige la peau sans la découper."
slug: "la-peau"
guide: "grading"
track: "Sculpter"
order: 9
level: 2
updated: "2026-12-26"
---

Tes visages sont orange, et tirer la teinte vers le jaune ou le rouge n'y change rien. C'est normal : le plus souvent, la teinte est bonne et c'est la **saturation** qui déborde. Commence par trouver la cause, puis fais un seul geste.

## Trouve la cause avant de toucher à la peau

Ouvre le vecteurscope, le graphique rond qui montre la teinte et la saturation. Compare-le avec ce que tu vois :

| Ce que tu vois | Cause probable | Geste |
|---|---|---|
| Visage orange, points sur la ligne de peau mais loin du centre | Trop de saturation | Baisse `Sat.` du vecteur **Skin** dans **ColorSlice**, ou la saturation générale si tout déborde |
| Toute l'image est chaude, les murs blancs aussi | Balance des blancs | Reprends `Temp`, puis `Tint`, dans [la correction primaire](/etalonnage/la-correction-primaire) |
| Tout est dur : noirs bouchés, couleurs criardes partout | Image convertie deux fois | Cherche la [double conversion](/etalonnage/rcm-ou-cst) et retire-en une |
| L'orange arrive avec la LUT ou le look | LUT trop forte, ou qui attend un autre espace de couleur | Coupe son nœud pour vérifier, puis dose-la comme dans [construire un look](/etalonnage/construire-un-look) |
| Une joue orange, l'autre normale | Lumière mixte, par exemple une lampe et une fenêtre | Corrige le côté orange seul, avec une [fenêtre adoucie](/etalonnage/les-corrections-locales) |

Regarde d'abord autour du visage : si le mur derrière est orange lui aussi, la peau n'est pas le problème. Une peau juste commence par une image équilibrée [Chloé 46:44](https://youtu.be/K96rqXEQfjs?t=2804).

## Lire la ligne de peau (*skin tone indicator*)

Dans DaVinci Resolve, ouvre la page **Color**, puis la palette **Scopes** et choisis **Vectorscope**. Clique sur l'icône d'engrenage (ou le menu d'options) et coche **Show Skin Tone Indicator**. Une diagonale apparaît entre 10 h et 11 h [Manuel Resolve 21, p. 3157](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf). Le manuel en fait un repère général pour une teinte de peau moyenne, pas une règle au degré près. Chloé utilise cet indicateur pour repérer si un visage tire vers le jaune ou vers le rouge [Chloé 11:38](https://youtu.be/YyjhW5eXYa8?t=698).

![La ligne de peau sur le vecteurscope](diagram:skin-vectorscope)

Pour lire le visage sans être pollué par le décor :
1. Sur un nœud temporaire, trace une **Power Window** (fenêtre de masque) serrée sur une joue ou le front.
2. Active **Highlight** (`Maj + H`) pour que le scope ne montre que cette zone, puis coche **Show 2X Zoom** pour grossir le centre.
3. Coupe **Highlight** et supprime la fenêtre avant de continuer.

## Teinte ou saturation ?

Sur le vecteurscope, l'angle donne la teinte et la distance au centre donne la saturation. Deux défauts, deux gestes :

- **Teinte (*hue*)** : si le nuage glisse au-dessus de la ligne (vers `R`, rouge), le visage paraît rougeaud ou magenta. S'il passe en dessous (vers `Yl`, jaune), le teint paraît terreux ou malade.
- **Saturation** : si le nuage reste sur la ligne mais s'étire loin du centre, le visage devient orange. Ramène-le vers le centre, sans toucher à la teinte. Ne cherche jamais à atteindre la bordure du cercle. Chloé signale la sursaturation des peaux (visages orange) comme le principal défaut stylistique des débutants [Chloé 61:58](https://youtu.be/ITwIkrQQC7c?t=3718).

## Luminance et diversité des carnations

La ligne de peau indique une **teinte**, pas une **luminosité**. Toutes les carnations humaines se regroupent autour du même axe sur le **Vectorscope**, qu'elles soient très claires, mates, brunes ou foncées. Ce qui change, c'est leur position en **luminance** (la quantité de lumière) sur le **Waveform** (échelle **IRE**, unité de niveau vidéo en SDR) et leurs légers sous-tons naturels (rosés, dorés, olivâtres ou froids).

Voici des fourchettes qui circulent chez les étalonneurs, en Rec.709. Aucune norme ne les fixe, et les niveaux mesurés varient beaucoup d'une région du monde à l'autre [BT.2408](https://www.itu.int/dms_pub/itu-r/opb/rep/R-REP-BT.2408-9-2026-PDF-E.pdf). Sers-t'en pour comparer, pas pour viser :

| Carnation | Niveau | Sur l'échelle 0 à 1023 | Remarque |
|---|---|---|---|
| Peaux claires | 60 à 70 IRE | 615 à 716 | Évite de brûler les pommettes |
| Peaux moyennes | 45 à 60 IRE | 460 à 615 | Garde du modelé dans les joues |
| Peaux foncées | 30 à 45 IRE | 307 à 460 | Préserve les détails et les reflets |

Ne remonte jamais une peau foncée pour l'amener au niveau d'une peau claire : tu casserais sa profondeur et le contraste de la scène. Une ambiance sombre (*low-key*), un contre-jour ou une scène lumineuse (*high-key*) déplacent naturellement ces repères.

## Corriger une peau sans la découper

Chloé déconseille d'isoler systématiquement la peau au **Qualifier** (sélecteur de couleur) [Chloé 0:59](https://youtu.be/VCj_XEcEQWQ?t=59). Un masque trop serré crée un visage « collé » sur le décor et dégrade vite les fichiers 8 bits en formant des patchs de pixels [Chloé 3:09](https://youtu.be/NCubXqEd-pY?t=189).

Méthode douce recommandée (page **Color**, nœud dédié après les primaires) :
1. Ouvre la palette **Color Warper** (**Hue - Saturation**).
2. Monte la résolution de grille à **16 × 16** pour isoler plus finement le secteur chair [Chloé 12:17](https://youtu.be/YyjhW5eXYa8?t=737).
3. Utilise la pipette sur la joue uniquement pour **repérer** le point actif sur la grille, sans créer de masque [Chloé 12:49](https://youtu.be/NCubXqEd-pY?t=769).
4. Si le visage est trop orange, tire doucement ce point vers le centre de la grille. Si c'est la teinte qui est fausse, tire-le vers le rouge ou vers le jaune, jusqu'à ce que le visage paraisse naturel à l'œil et cohérent sur le **Vectorscope** [Chloé 13:33](https://youtu.be/YyjhW5eXYa8?t=813).

Avec **ColorSlice**, Chloé ajuste aussi le vecteur **Skin**, par exemple `Den.` `0.14` et `Sat.` `1.33` sur son plan de démonstration [Chloé 3:31](https://youtu.be/VCj_XEcEQWQ?t=211) [Chloé 4:05](https://youtu.be/VCj_XEcEQWQ?t=245). Comme la peau comporte des sous-tons rouges ou jaunes, ajuste **Skin** en même temps que **Red** (lèvres, oreilles) ou **Yellow** pour garder un visage uni [Chloé 3:17](https://youtu.be/Me3PD5wElAs?t=197) [Chloé 5:37](https://youtu.be/Me3PD5wElAs?t=337).

Pour lisser une peau, **AI Face Refinement** demande **Studio** [Manuel Resolve 21, p. 3686](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf). Trop poussé, il efface les pores et donne un aspect plastique [Chloé 9:03](https://youtu.be/qRpT-H46eYQ?t=543). Depuis Resolve 20.1, l'option **Add Grain To Skin Areas** permet de réinjecter un micro-grain discret pour recoller le visage au reste de l'image [Chloé 9:44](https://youtu.be/qRpT-H46eYQ?t=584).

## Contrôle

- [ ] Je sais dire la cause : saturation, balance, double conversion, LUT ou lumière mixte
- [ ] J'ai équilibré l'image entière avant de toucher à la peau
- [ ] J'ai vérifié la joue sur le Vectorscope avec **Show Skin Tone Indicator**
- [ ] La carnation ne tire ni vers l'orange néon ni vers le vert malade
- [ ] Le niveau IRE respecte la carnation réelle et la lumière de la scène
- [ ] Les lèvres, oreilles et mains restent cohérentes avec le visage
