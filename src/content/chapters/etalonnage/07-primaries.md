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

La **correction primaire** (*primary correction*) agit sur toute l'image. Tu vas régler l'exposition, la balance des blancs, le contraste et la saturation, dans cet ordre, sur un plan. Chloé conseille d'effectuer le gros du travail ici et de garder les corrections secondaires pour les détails [Chloé 32:40](https://youtu.be/1M2uPbBnBoE?t=1960) [Chloé 15:40](https://youtu.be/oANK-EZ4FaM?t=940).

## Les quatre palettes primaires

| Outil | Rôle et portée |
|---|---|
| **Primaries, Color Wheels** | **Lift** (ombres), **Gamma** (moyens), **Gain** (hautes lumières) se chevauchent, **Offset** décale tout |
| **Log Wheels** | *Shadow*, *Midtone*, *Highlight* plus isolées, réglables en plage (`L/H Rng`) |
| **HDR Color Wheels** | 6 zones en diaphragmes (*stops*) + **Global** et **Black Offset** (`B/Ofs`) |
| **Curves, Custom** | Courbe sur mesure (`Y/R/G/B`) pour le contraste, les noirs et les blancs |

Les quatre sont dans la version gratuite, palette HDR comprise [Manuel Resolve 21, p. 3215](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf) : son nom ne veut pas dire que tu livres en HDR. Chloé utilise surtout les roues **Primaries** : leur plage d'action plus large lui paraît plus naturelle que les roues **Log**, qu'elle trouve trop segmentées [Chloé 51:40](https://youtu.be/ITwIkrQQC7c?t=3100).

![Zone d’action des roues : large, resserrée, ou découpée en six](diagram:zones-primaires-log-hdr)

## Exposition et contraste

- **`HDR Global` ou `Offset` ?** En espace logarithmique, Chloé recommande la roue **`Global`** des roues **HDR** pour ouvrir ou fermer l'image sans relever les noirs comme un `Offset` classique [Chloé 6:00](https://youtu.be/YyjhW5eXYa8?t=360). Sur un nœud passé en `Gamma: Linear`, elle règle l'exposition avec l'**`Offset`** [Chloé 19:20](https://youtu.be/WmR_cruttHU?t=1160). Cullen Kelly pose lui aussi l'exposition avec la roue **`Global`** avant le contraste [Cullen Kelly 1:21](https://youtu.be/a3Z0KLbmTaM?t=81).
- **Contraste et pivot** : `Contrast` écarte ou resserre la dynamique autour du **`Pivot`**. En *DaVinci Wide Gamut / Intermediate*, Chloé place le pivot à **`0.336`** au lieu du **`0.435`** affiché par défaut dans les roues Primaries [Chloé 6:00](https://youtu.be/vvzI6IIMD0g?t=360). C'est là que la courbe **DaVinci Intermediate** place le gris à 18 % [Blackmagic](https://documents.blackmagicdesign.com/InformationNotes/DaVinci_Resolve_17_Wide_Gamut_Intermediate.pdf). La palette HDR a son propre `Pivot`, à 0 par défaut [Manuel Resolve 21, p. 3223](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf). Cullen Kelly fixe aussi `0.336` avant de toucher à `Contrast` [Cullen Kelly 3:30](https://youtu.be/a3Z0KLbmTaM?t=210), Loris met `0.335` [Loris 7:20](https://youtu.be/yzudpPNKZd4?t=440). Cette valeur n'a de sens qu'en *DaVinci Intermediate*.
- **Noirs bouchés** : le curseur **`B/Ofs`** (*Black Offset*) dans la barre inférieure des roues **HDR** compresse doucement le pied du signal pour récupérer du détail sans affadir tout le contraste [Chloé 1:00](https://youtu.be/srq8RDbZVs8?t=60).

::lab{id="grade"}

## Balance des blancs : trois méthodes

Ne corrige pas systématiquement une dominante si elle traduit l'intention du chef opérateur (nuit bleue, intérieur chaud) [Chloé 23:40](https://youtu.be/oANK-EZ4FaM?t=1420). En documentaire ou en reportage, vise des gris et des blancs neutres sur la forme d'onde RGB.

Pour débusquer une dominante que tu sens sans la nommer, la fiche [saturer à fond](/effets/trouver-la-dominante-en-saturant) donne une astuce de diagnostic.

La pipette automatique se règle sur un point que tu dis blanc [Manuel Resolve 21, p. 3181](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf). Chloé la déconseille : elle donne souvent un départ bancal [Chloé 2:20](https://youtu.be/1fTauVWpZQw?t=140). D'autres calent les deux extrêmes avec les pipettes de **Lift** (un noir neutre) et de **Gain** (un blanc neutre) [TikTok @creatorsergeant](https://www.tiktok.com/@creatorsergeant/video/7417080358270815494). Cela ne marche que si ces points sont vraiment neutres. Trois méthodes à la main :

1. **`Temp` et `Tint`** : dans **Primaries, Color Wheels** (plus rapide selon Chloé) ou **HDR** (mathématiques plus fines), rapproche d'abord rouge et bleu avec `Temp`, puis ajuste le vert/magenta avec `Tint` [Chloé 3:00](https://youtu.be/1fTauVWpZQw?t=180).
2. **`RGB Mixer`, la favorite de Chloé** : laisse `Red Output` et `Green Output` neutres, puis ajuste le canal voulu (ex. curseur *Blue* dans `Blue Output`) jusqu'à aligner les hautes lumières [Chloé 6:00](https://youtu.be/1fTauVWpZQw?t=360). Quand `Preserve Luminance` est coché, Resolve compense sur les deux autres canaux pour garder la même luminance. [Manuel Resolve 21, p. 3241](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf)
3. **Nœud en `Linear` et `Gain`** : clic droit sur le nœud > **Gamma > Linear**, puis ajuste la roue `Gain`. Chloé reconnaît que cela fonctionne, mais préfère utiliser le linéaire pour les looks (ou ponctuellement l'exposition/vignettage) plutôt que la balance des blancs [Chloé 7:20](https://youtu.be/1fTauVWpZQw?t=440).

## Saturation et courbes

- **Saturation additive** (`Saturation` dans *Primaries*) : plus tu pousses un pixel RVB, plus il devient lumineux, ce qui peut aplatir l'image [Chloé 0:40](https://youtu.be/IwDWgUJqHCU?t=40).
- **`Color Boost`** : remonte d'abord les couleurs peu saturées avant de toucher aux plus vives [Chloé 37:20](https://youtu.be/K96rqXEQfjs?t=2240).
- **Saturation soustractive** : comme sur pellicule, la couleur s'assombrit en se saturant [Chloé 2:20](https://youtu.be/IwDWgUJqHCU?t=140). La méthode complète est dans [densité et saturation soustractive](/etalonnage/densite-et-saturation-soustractive). Dans **ColorSlice**, Chloé règle souvent `Sat.Balance` à **`-1.00`** avec `Sat` et `Den` [Chloé 29:00](https://youtu.be/oANK-EZ4FaM?t=1740) [Chloé 2:00](https://youtu.be/srq8RDbZVs8?t=120).
- **Courbes *Custom*** : efficaces pour une courbe en S douce sur un rush 10 bits ou RAW. Sur un fichier **8 bits**, Chloé les évite pour limiter les cassures de pixels et préfère une roue **HDR** passée en `Gamma: Linear` [Chloé 14:40](https://youtu.be/NCubXqEd-pY?t=880).

## Corriger un plan en six gestes (exemple)

Les valeurs entre parenthèses viennent des plans de Chloé. Elles donnent un ordre de grandeur, pas une cible.

1. Page **Color**, entre tes nœuds `IN` et `OUT`, crée un nœud `BALANCE` (`Option + S` / `Alt + S`). **En RCM**, ces deux nœuds n'existent pas : pars du premier nœud vide et n'ajoute aucune conversion.
2. Ouvre **HDR Color Wheels** et règle `Global Exp` en surveillant `0 à 1023` sur la forme d'onde [Chloé 6:40](https://youtu.be/YyjhW5eXYa8?t=400) (ex. `+0.62` sur son plan studio S-Log3).
3. Passe sur **Primaries, Color Wheels** : règle `Lift` et `Gain` pour poser les noirs et les blancs (ex. `Lift -0.04`, `Gain 1.07` sur son plan studio).
4. Ajoute un nœud `WB` : aligne les trois canaux dans les hautes lumières avec **RGB Mixer** [Chloé 5:40](https://youtu.be/1fTauVWpZQw?t=340) (ex. `Blue Output > Blue: 1.05` sur son plan de démo).
5. Place `Pivot` à **`0.336`** en DWG et ajuste `Contrast` selon le sujet [Chloé 6:20](https://youtu.be/vvzI6IIMD0g?t=380) (ex. `1.138` sur son plan monochromatique).
6. Ajoute un nœud saturation/densité (**ColorSlice** avec `Sat.Balance: -1.00`, ou `Color Boost` léger), puis compare avant/après [Chloé 5:20](https://youtu.be/_NHOm_4Zgtc?t=320) : `Cmd + D` / `Ctrl + D` coupe le nœud sélectionné [Manuel Resolve 21, p. 3454](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf), `Maj + D` tout l'étalonnage [Manuel Resolve 21, p. 621](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf).

## Contrôle

- [ ] Les conversions sont justes avant de toucher aux primaires : espaces d'entrée en RCM, nœuds `IN` et `OUT` en CST
- [ ] L'exposition est réglée avant le contraste et la balance des blancs
- [ ] Les neutres (gris, blancs) s'alignent sur la forme d'onde RGB ou la parade, sauf intention artistique
- [ ] Le `Pivot` est choisi pour mon espace de travail
- [ ] La saturation respecte la peau sans effet « néon » ni aplats brûlés
- [ ] J'ai vérifié que les primaires suffisent avant d'ouvrir un outil secondaire
