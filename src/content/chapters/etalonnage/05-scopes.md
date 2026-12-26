---
title: "Lire les scopes"
seoTitle: "Lire les scopes : waveform, parade, vecteurscope"
description: "Les quatre scopes essentiels, leurs réglages dans Resolve, des repères utiles et ce qu'ils ne peuvent pas juger."
slug: "lire-les-scopes"
guide: "grading"
track: "Corriger"
order: 5
level: 1
updated: "2026-12-26"
---

Les **outils de mesure** (*scopes*) affichent objectivement les niveaux de luminosité et de couleur d'une image. Ils ne remplacent pas un écran calibré, que Chloé juge toujours indispensable [Chloé 33:20](https://youtu.be/1M2uPbBnBoE?t=2000), mais ils t'évitent d'étalonner à l'aveugle dans une pièce trop éclairée ou avec des yeux fatigués.

![Trois scopes, trois questions : lumière, équilibre, couleur](diagram:scopes-reperes)

## Les quatre scopes essentiels

| Scope | Ce qu'il mesure | Quand l'ouvrir |
|---|---|---|
| **Forme d'onde** (*waveform*) | Luminosité de gauche à droite, graduée de `0 à 1023` (10 bits) par défaut, en nits possible en HDR | Contrôler l'exposition, les noirs, les blancs et les canaux superposés |
| **Parade RVB** (*RGB parade*) | Trois formes d'onde séparées : rouge, vert, bleu [Chloé 10:00](https://youtu.be/K96rqXEQfjs?t=600) | Repérer une dominante colorée dans les ombres ou hautes lumières |
| **Vecteurscope** (*vectorscope*) | Teinte (angle) et saturation (distance du centre) | Vérifier la carnation [Chloé 11:00](https://youtu.be/YyjhW5eXYa8?t=660), l'harmonie [Chloé 1:40](https://youtu.be/vvzI6IIMD0g?t=100) et la saturation [Chloé 12:00](https://youtu.be/K96rqXEQfjs?t=720) |
| **Histogramme** (*histogram*) | Répartition globale des pixels du noir au blanc | Repérer vite un signal comprimé ou écrêté |

Chloé préfère la forme d'onde, surtout pour débuter, parce qu'elle conserve la géographie horizontale de l'image : un élément à gauche du cadre apparaît à gauche du graphe [Chloé 10:20](https://youtu.be/K96rqXEQfjs?t=620). Elle utilise aussi la forme d'onde sur une rampe de gris (*grayscale*) pour comprendre ce qu'un effet modifie dans les canaux RVB [Chloé 1:00](https://youtu.be/qRpT-H46eYQ?t=60).

## Régler tes scopes dans Resolve

1. Ouvre la page **Color**, puis clique sur l'onglet **Scopes** en bas à droite.
2. Choisis **Waveform** dans le menu déroulant en haut à droite de la palette. Active le mode **RGB** pour voir les trois canaux superposés.
3. Bascule vers **Vectorscope** pour contrôler les couleurs. Ouvre le menu d'options (trois points ou icône de réglages) et coche **Show Skin Tone Indicator** (ligne de teinte de peau) et **Show 2X Zoom** [Manuel Resolve 21, p. 3157](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf) [Chloé 11:20](https://youtu.be/YyjhW5eXYa8?t=680).
4. Pour une balance précise sur une zone neutre, passe en **Parade** afin de séparer nettement le rouge, le vert et le bleu.

## Repères utiles (et ce qui n'est pas une règle)

En vidéo SDR 10 bits, l'échelle va de **`0`** (noir pur) à **`1023`** (blanc maximal), soit **`0` à `100 IRE`** en unité analogique normalisée. C'est l'échelle des scopes de Resolve. Un fichier en plage vidéo, lui, range son noir au code 64 et son blanc au code 940 [ITU BT.709](https://www.itu.int/rec/R-REC-BT.709-6-201506-I/en). Chloé rappelle de garder les noirs juste au-dessus de `0` et les blancs sous `1023` pour ne pas perdre de détail [Chloé 11:20](https://youtu.be/K96rqXEQfjs?t=680) [Chloé 11:40](https://youtu.be/K96rqXEQfjs?t=700). Cette limite concerne un signal SDR affiché, en Log ou en HDR, le signal occupe d'autres plages de valeurs.

Sur le vecteurscope, deux lectures complètent les niveaux :
- **La ligne de peau** (*skin tone indicator*, vers 10 h, 11 h / 123°) repère le couloir chromatique du sang sous la peau, quelle que soit la carnation. L'amas du visage s'aligne le long de cette ligne.
- **La forme du nuage** révèle l'harmonie de couleur : un cône resserré indique des teintes analogues (voisines) [Chloé 1:40](https://youtu.be/vvzI6IIMD0g?t=100), tandis qu'une barre qui traverse le centre révèle des couleurs complémentaires (opposées) [Chloé 2:20](https://youtu.be/vvzI6IIMD0g?t=140). Plus la trace s'éloigne du centre, plus la saturation est forte [Chloé 12:20](https://youtu.be/K96rqXEQfjs?t=740).

Les **fourchettes IRE pour la peau** en SDR Rec.709 qui suivent circulent chez les étalonneurs. Nous ne les avons retrouvées dans aucune norme : prends-les comme un point de comparaison. L'UIT relève d'ailleurs des niveaux de peau très différents d'une région à l'autre en SDR. [BT.2408](https://www.itu.int/dms_pub/itu-r/opb/rep/R-REP-BT.2408-9-2026-PDF-E.pdf)
- Peaux claires : environ **60 à 70 IRE** (615 à 716 en 10 bits).
- Peaux moyennes : environ **45 à 60 IRE** (460 à 615).
- Peaux foncées : environ **30 à 45 IRE** (307 à 460).

En tournage **Log**, les constructeurs fixent le gris moyen (18 %) à des hauteurs précises : vers **39 %** en LogC3 à EI 800 [ARRI](https://www.arri.com/resource/blob/31918/66f56e6abb6e5b6553929edf9aa7483e/2017-03-alexa-logc-curve-in-vfx-data.pdf), vers **28 %** en LogC4 [ARRI](https://www.arri.com/resource/blob/278790/bea879ac0d041a925bed27a096ab3ec2/2022-05-arri-logc4-specification-data.pdf), et à **41 % IRE** (code `420`) en S-Log3, avec un noir à 3,5 % (`95`) et un blanc à 90 % à **61 % IRE** (`598`) [Sony](https://pro.sony/s3/cms-static-content/uploadfile/06/1237494271406.pdf).

## Les limites des scopes

- **Fausses couleurs** (*false color*) : les scopes peuvent se coloriser, mais pour peindre l'image elle-même selon l'exposition, l'effet `False Color` de Resolve est réservé à Studio. [Manuel Resolve 21, p. 3151 et 3619](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf)
- **Les scopes ignorent la perception.** C'est la **relativité des couleurs** (*color relativity*) : Chloé montre sa main devant un fond blanc (elle paraît sombre) puis devant un fond noir (elle paraît très claire et contrastée), alors que le niveau réel n'a pas changé [Chloé 62:00](https://youtu.be/1M2uPbBnBoE?t=3720).
- **Un scope plat n'est pas forcément faux** : un plan de nuit, de brouillard ou un contre-jour assumé ne remplit pas `0 à 1023`. Ne force jamais un plan sombre à toucher le haut du graphe.
- **Environnement de lecture** : pour un étalonnage fiable, la norme SDR fixe le blanc de référence à `100 cd/m²` (nits), le point blanc à **D65** et le fond derrière l'écran autour de `10 %` de ce blanc [ITU BT.2035](https://www.itu.int/rec/R-REC-BT.2035-0-201307-I/en).

## Contrôle

- [ ] La forme d'onde RGB est ouverte pendant les réglages d'exposition et de contraste
- [ ] Aucun détail utile n'est écrêté sous `0` ni au-dessus de `1023` (en SDR)
- [ ] La ligne de peau (*skin tone indicator*) et le zoom `2x` sont activés sur le vecteurscope
- [ ] Je vérifie les dominantes dans les gris ou les hautes lumières avec la parade RVB
- [ ] Je juge le résultat final à l'œil sur un écran fiable, sans chercher des chiffres identiques d'un plan à l'autre
