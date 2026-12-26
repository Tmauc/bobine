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

Les **outils de mesure** (*scopes*) affichent la luminosité et la couleur réelles de ton image. Tu vas en ouvrir quatre, savoir lequel regarder pour chaque question, et connaître leurs limites. Ils ne remplacent pas un écran calibré, que Chloé juge toujours indispensable [Chloé 33:20](https://youtu.be/1M2uPbBnBoE?t=2000), mais ils te rattrapent quand tes yeux fatiguent.

![Trois scopes, trois questions : lumière, équilibre, couleur](diagram:scopes-reperes)

## Les quatre scopes essentiels

| Scope | Ce qu'il mesure | Quand l'ouvrir |
|---|---|---|
| **Forme d'onde** (*waveform*) | Luminosité de gauche à droite, graduée de `0 à 1023` (10 bits) par défaut | Contrôler l'exposition, les noirs, les blancs et les canaux superposés |
| **Parade RVB** (*RGB parade*) | Trois formes d'onde séparées : rouge, vert, bleu [Chloé 10:13](https://youtu.be/K96rqXEQfjs?t=613) | Repérer une dominante colorée dans les ombres ou hautes lumières |
| **Vecteurscope** (*vectorscope*) | Teinte (angle) et saturation (distance du centre) | Vérifier la carnation [Chloé 10:59](https://youtu.be/YyjhW5eXYa8?t=659), l'harmonie [Chloé 1:41](https://youtu.be/vvzI6IIMD0g?t=101) et la saturation [Chloé 12:02](https://youtu.be/K96rqXEQfjs?t=722) |
| **Histogramme** | Répartition globale des pixels du noir au blanc | Repérer vite un signal comprimé ou écrêté |

Chloé préfère la forme d'onde, surtout pour débuter, parce qu'elle conserve la géographie horizontale de l'image : un élément à gauche du cadre apparaît à gauche du graphe [Chloé 10:56](https://youtu.be/K96rqXEQfjs?t=656). Elle utilise aussi la forme d'onde sur une rampe de gris (*grayscale*) pour comprendre ce qu'un effet modifie dans les canaux RVB [Chloé 1:07](https://youtu.be/qRpT-H46eYQ?t=67).

## Régler tes scopes dans Resolve

1. Ouvre la page **Color**, puis clique sur l'onglet **Scopes** en bas à droite.
2. Choisis **Waveform** dans le menu déroulant en haut à droite de la palette. Active le mode **RGB** pour voir les trois canaux superposés.
3. Bascule vers **Vectorscope** pour contrôler les couleurs. Ouvre le menu d'options (trois points ou icône de réglages) et coche **Show Skin Tone Indicator** (ligne de teinte de peau) et **Show 2X Zoom** [Manuel Resolve 21, p. 3157](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf) [Chloé 11:08](https://youtu.be/YyjhW5eXYa8?t=668).
4. Pour une balance précise sur une zone neutre, passe en **Parade** afin de séparer nettement le rouge, le vert et le bleu.

::map{page="color" zones="scopes"}

## Quatre réglages qui changent la lecture

Darren Mostyn les montre à la suite [Darren Mostyn 0:19](https://youtu.be/e4sCVGFoHlM?t=19). Ils sont tous en version gratuite.

- **Viser un point** : coche **Display Qualifier Focus** dans le menu d'options, mets le viewer en mode **Qualifier** et survole le visage. Un cercle montre où tombe ce pixel dans le scope [Manuel Resolve 21, p. 3150](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf). En forme d'onde, garde **Y** seul et décoche **Colorize** pour le voir nettement.
- **Zoomer dans les noirs** : `Option` / `Alt` + molette grossit le graphe, cliquer-glisser avec la molette le déplace [Manuel Resolve 21, p. 3154](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf) [Darren Mostyn 1:36](https://youtu.be/e4sCVGFoHlM?t=96).
- **Lumière et couleurs ensemble** : passe la parade en **YRGB**.
- **Trois vectorscopes** : affiche quatre scopes et règle trois vectorscopes sur **Low**, **Mid** et **High** (ombres, tons moyens, hautes lumières), le quatrième sur l'image entière [Darren Mostyn 3:31](https://youtu.be/e4sCVGFoHlM?t=211) [Manuel Resolve 21, p. 3155](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf).

## Repères utiles (et ce qui n'est pas une règle)

En vidéo SDR 10 bits, l'échelle va de **`0`** (noir pur) à **`1023`** (blanc maximal), soit **`0` à `100 IRE`** en unité analogique normalisée. C'est l'échelle des scopes de Resolve. Un fichier en plage vidéo, lui, range son noir au code 64 et son blanc au code 940 [ITU BT.709](https://www.itu.int/rec/R-REC-BT.709-6-201506-I/en). Chloé rappelle de garder les noirs juste au-dessus de `0` et les blancs sous `1023` pour ne pas perdre de détail [Chloé 11:31](https://youtu.be/K96rqXEQfjs?t=691) [Chloé 11:48](https://youtu.be/K96rqXEQfjs?t=708). Cette limite vaut pour une image SDR déjà convertie. Un Log non converti occupe d'autres niveaux, donnés dans [comprendre l'image enregistrée](/etalonnage/comprendre-l-image-enregistree), et le [HDR](/etalonnage/hdr-comprendre-avant-de-livrer) se lit en nits.

Sur le vecteurscope, deux lectures complètent les niveaux :
- **La ligne de peau** (*skin tone indicator*, entre 10 h et 11 h) sert de repère pour la teinte d'un visage. La lecture détaillée et les niveaux par carnation sont dans [la peau](/etalonnage/la-peau).
- **La forme du nuage** révèle l'harmonie de couleur : un cône resserré indique des teintes analogues (voisines) [Chloé 1:41](https://youtu.be/vvzI6IIMD0g?t=101), tandis qu'une barre qui traverse le centre révèle des couleurs complémentaires (opposées) [Chloé 2:21](https://youtu.be/vvzI6IIMD0g?t=141). Plus la trace s'éloigne du centre, plus la saturation est forte [Chloé 12:32](https://youtu.be/K96rqXEQfjs?t=752).

::lab{id="scopes"}

## Les limites des scopes

- **Fausses couleurs** (*false color*) : les scopes peuvent se coloriser, mais pour peindre l'image elle-même selon l'exposition, l'effet `False Color` de Resolve est réservé à Studio. [Manuel Resolve 21, p. 3151 et 3619](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf)
- **Les scopes ignorent la perception.** Une même main paraît sombre sur fond blanc et claire sur fond noir, alors que son niveau n'a pas changé [Chloé 62:29](https://youtu.be/1M2uPbBnBoE?t=3749). Cet effet est expliqué dans [voir comme un étalonneur](/etalonnage/voir-comme-un-etalonneur).
- **Un scope plat n'est pas forcément faux** : un plan de nuit, de brouillard ou un contre-jour assumé ne remplit pas `0 à 1023`. Ne force jamais un plan sombre à toucher le haut du graphe.

## Contrôle

- [ ] La forme d'onde RGB est ouverte pendant les réglages d'exposition et de contraste
- [ ] Aucun détail utile n'est écrêté sous `0` ni au-dessus de `1023` (en SDR)
- [ ] La ligne de peau (*skin tone indicator*) et le zoom `2x` sont activés sur le vecteurscope
- [ ] Je vérifie les dominantes dans les gris ou les hautes lumières avec la parade RVB
- [ ] Je juge le résultat final à l'œil sur un écran fiable, sans chercher des chiffres identiques d'un plan à l'autre
