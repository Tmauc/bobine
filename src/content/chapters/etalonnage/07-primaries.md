---
title: "La correction primaire"
seoTitle: "Correction primaire et balance des blancs dans Resolve"
description: "Les palettes primaires, l'exposition, le contraste, trois méthodes de balance des blancs, la saturation et les courbes."
slug: "la-correction-primaire"
guide: "grading"
track: "Corriger"
order: 7
level: 2
updated: "2026-12-26"
---

La **correction primaire** (*primary correction*) agit sur toute l'image. Tu vas régler l'exposition, la balance des blancs, le contraste et la saturation, dans cet ordre, sur un plan. Chloé conseille d'effectuer le gros du travail ici et de garder les corrections secondaires pour les détails [Chloé 32:59](https://youtu.be/1M2uPbBnBoE?t=1979) [Chloé 15:50](https://youtu.be/oANK-EZ4FaM?t=950).

## Les quatre palettes primaires

| Outil | Rôle et portée |
|---|---|
| **Primaries, Color Wheels** | **Lift** (ombres), **Gamma** (moyens), **Gain** (hautes lumières) se chevauchent, **Offset** décale tout |
| **Log Wheels** | *Shadow*, *Midtone*, *Highlight* plus isolées, réglables en plage (`L/H Rng`) |
| **HDR Color Wheels** | 6 zones en diaphragmes (*stops*) + **Global** et **Black Offset** (`B/Ofs`) |
| **Curves, Custom** | Courbe sur mesure (`Y/R/G/B`) pour le contraste, les noirs et les blancs |

Les quatre sont dans la version gratuite, palette HDR comprise [Manuel Resolve 21, p. 3215](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf) : son nom ne veut pas dire que tu livres en HDR. Chloé utilise surtout les roues **Primaries** : leur plage d'action plus large lui paraît plus naturelle que les roues **Log**, qu'elle trouve trop segmentées [Chloé 51:42](https://youtu.be/ITwIkrQQC7c?t=3102).

::map{page="palettes" zones="primaries,hdr,curves"}

![Zone d’action des roues : large, resserrée, ou découpée en six](diagram:zones-primaires-log-hdr)

## Exposition et contraste

- **Exposition : l'outil dépend de l'espace du nœud.** Ouvrir d'un diaphragme double la lumière, fermer d'un diaphragme la divise par deux.
  - **En logarithmique** (*DaVinci Intermediate*, le cas courant) : la roue **`Global`** de la palette **HDR**. Elle éclaircit ou assombrit à partir du niveau `Black Offset`, qui retient les noirs [Manuel Resolve 21, p. 3220](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf). `Offset` ouvre aussi l'image, mais relève les noirs avec le reste [Chloé 5:49](https://youtu.be/YyjhW5eXYa8?t=349). Cullen Kelly pose lui aussi l'exposition avec **`Global`** avant le contraste [Cullen Kelly 1:19](https://youtu.be/a3Z0KLbmTaM?t=79).
  - **Sur un nœud passé en `Gamma > Linear`** : la roue maîtresse **`Gain`**. Elle multiplie la lumière, donc le noir reste noir. `Offset` ajoute la même quantité partout : pour ouvrir le gris moyen d'un diaphragme, il hisserait un noir pur à la place où se trouvait ce gris. Chloé conseille le linéaire pour une exposition fidèle à la lumière, et cite l'`offset` dans un live [Chloé 19:27](https://youtu.be/WmR_cruttHU?t=1167). Prends `Gain` : c'est aussi la roue qu'elle tourne sur un nœud linéaire en démonstration [Chloé 12:00](https://youtu.be/qj9dA6-gP6k?t=720).
- **Contraste et pivot** : `Contrast` écarte ou resserre la dynamique autour du **`Pivot`**. En *DaVinci Wide Gamut / Intermediate*, Chloé place le pivot à **`0.336`** au lieu du **`0.435`** affiché par défaut dans les roues Primaries [Chloé 5:56](https://youtu.be/vvzI6IIMD0g?t=356). C'est là que la courbe **DaVinci Intermediate** place le gris à 18 % [Blackmagic](https://documents.blackmagicdesign.com/InformationNotes/DaVinci_Resolve_17_Wide_Gamut_Intermediate.pdf). La palette HDR a son propre `Pivot`, à 0 par défaut [Manuel Resolve 21, p. 3223](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf). Cullen Kelly fixe aussi `0.336` avant de toucher à `Contrast` [Cullen Kelly 3:27](https://youtu.be/a3Z0KLbmTaM?t=207), Loris met `0.335` [Loris 7:19](https://youtu.be/yzudpPNKZd4?t=439). Cette valeur n'a de sens qu'en *DaVinci Intermediate*.
- **Noirs bouchés** : le curseur **`B/Ofs`** (*Black Offset*) dans la barre inférieure des roues **HDR** compresse doucement le pied du signal pour récupérer du détail sans affadir tout le contraste [Chloé 1:01](https://youtu.be/srq8RDbZVs8?t=61).

::lab{id="grade"}

## Balance des blancs : trois méthodes

Ne corrige pas systématiquement une dominante si elle traduit l'intention du chef opérateur (nuit bleue, intérieur chaud) [Chloé 23:38](https://youtu.be/oANK-EZ4FaM?t=1418). En documentaire ou en reportage, vise des gris et des blancs neutres sur la forme d'onde RGB.

Pour débusquer une dominante que tu sens sans la nommer, la fiche [saturer à fond](/effets/trouver-la-dominante-en-saturant) donne une astuce de diagnostic.

La pipette automatique se règle sur un point que tu dis blanc [Manuel Resolve 21, p. 3181](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf). Chloé la déconseille : elle donne souvent un départ bancal [Chloé 2:08](https://youtu.be/1fTauVWpZQw?t=128). D'autres calent les deux extrêmes avec les pipettes de **Lift** (un noir neutre) et de **Gain** (un blanc neutre) [TikTok @creatorsergeant](https://www.tiktok.com/@creatorsergeant/video/7417080358270815494). Cela ne marche que si ces points sont vraiment neutres. Trois méthodes à la main :

1. **`Temp` et `Tint`** : dans **Primaries, Color Wheels** (plus rapide selon Chloé) ou **HDR** (mathématiques plus fines), rapproche d'abord rouge et bleu avec `Temp`, puis ajuste le vert/magenta avec `Tint` [Chloé 2:45](https://youtu.be/1fTauVWpZQw?t=165).
2. **`RGB Mixer`, la favorite de Chloé** : laisse `Red Output` et `Green Output` neutres, puis ajuste le canal voulu (ex. curseur *Blue* dans `Blue Output`) jusqu'à aligner les hautes lumières [Chloé 5:46](https://youtu.be/1fTauVWpZQw?t=346). Quand `Preserve Luminance` est coché, Resolve compense sur les deux autres canaux pour garder la même luminance. [Manuel Resolve 21, p. 3241](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf)
3. **Nœud en `Linear` et `Gain`** : clic droit sur le nœud > **Gamma > Linear**, puis ajuste la roue `Gain`. Le nœud calcule alors sur la lumière réelle, et non plus sur le signal Log. Chloé reconnaît que cela fonctionne, mais préfère utiliser le linéaire pour les looks (ou ponctuellement l'exposition/vignettage) plutôt que la balance des blancs [Chloé 7:27](https://youtu.be/1fTauVWpZQw?t=447).

## Saturation et courbes

- **Saturation additive** (`Saturation` dans *Primaries*) : elle écarte les couleurs du gris. Plus tu pousses, plus les couleurs vives envoient de lumière à l'écran, ce qui peut aplatir l'image [Chloé 0:36](https://youtu.be/IwDWgUJqHCU?t=36). L'œil en rajoute : à lumière égale, une couleur très saturée paraît plus claire qu'un gris. La forme d'onde peut ne presque rien montrer : compare à l'œil.
- **`Color Boost`** : remonte d'abord les couleurs peu saturées avant de toucher aux plus vives [Chloé 37:24](https://youtu.be/K96rqXEQfjs?t=2244).
- **Saturation soustractive** : comme sur pellicule, la couleur s'assombrit en se saturant [Chloé 2:29](https://youtu.be/IwDWgUJqHCU?t=149). La méthode complète est dans [densité et saturation soustractive](/etalonnage/densite-et-saturation-soustractive). Dans **ColorSlice** (une palette qui règle les couleurs par tranches de teinte), Chloé règle souvent `Sat.Balance` à **`-1.00`** avec `Sat` et `Den` [Chloé 29:05](https://youtu.be/oANK-EZ4FaM?t=1745) [Chloé 2:03](https://youtu.be/srq8RDbZVs8?t=123).
- **Courbes *Custom*** : efficaces pour une courbe en S douce sur un rush 10 bits ou RAW. Sur un fichier **8 bits**, Chloé les évite pour limiter les cassures de pixels et préfère une roue **HDR** passée en `Gamma: Linear` [Chloé 14:40](https://youtu.be/NCubXqEd-pY?t=880).

## Corriger un plan en six gestes (exemple)

Les valeurs entre parenthèses viennent des plans de Chloé. Elles donnent un ordre de grandeur, pas une cible.

1. Page **Color**, entre tes nœuds `IN` et `OUT`, crée un nœud `BALANCE` (`Option + S` / `Alt + S`). **En RCM**, ces deux nœuds n'existent pas : pars du premier nœud vide et n'ajoute aucune conversion.
2. Ouvre **HDR Color Wheels** et règle `Global Exp` en surveillant `0 à 1023` sur la forme d'onde [Chloé 6:40](https://youtu.be/YyjhW5eXYa8?t=400) (ex. `+0.62` sur son plan studio S-Log3).
3. Passe sur **Primaries, Color Wheels** : règle `Lift` et `Gain` pour poser les noirs et les blancs (ex. `Lift -0.04`, `Gain 1.07` sur son plan studio).
4. Ajoute un nœud `WB` : aligne les trois canaux dans les hautes lumières avec **RGB Mixer** [Chloé 5:37](https://youtu.be/1fTauVWpZQw?t=337) (ex. `Blue Output > Blue: 1.05` sur son plan de démo).
5. Place `Pivot` à **`0.336`** en DWG et ajuste `Contrast` selon le sujet [Chloé 6:03](https://youtu.be/vvzI6IIMD0g?t=363) (ex. `1.138` sur son plan monochromatique).
6. Ajoute un nœud saturation/densité (**ColorSlice** avec `Sat.Balance: -1.00`, ou `Color Boost` léger), puis compare avant/après [Chloé 5:13](https://youtu.be/_NHOm_4Zgtc?t=313) : `Cmd + D` / `Ctrl + D` coupe le nœud sélectionné [Manuel Resolve 21, p. 3454](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf), `Maj + D` tout l'étalonnage [Manuel Resolve 21, p. 3124](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf).

## Contrôle

- [ ] Les conversions sont justes avant de toucher aux primaires : espaces d'entrée en RCM, nœuds `IN` et `OUT` en CST
- [ ] L'exposition est réglée d'abord, puis la balance des blancs, puis le contraste
- [ ] Les neutres (gris, blancs) s'alignent sur la forme d'onde RGB ou la parade, sauf intention artistique
- [ ] Le `Pivot` est choisi pour mon espace de travail
- [ ] La saturation respecte la peau sans effet « néon » ni aplats brûlés
- [ ] J'ai vérifié que les primaires suffisent avant d'ouvrir un outil secondaire
