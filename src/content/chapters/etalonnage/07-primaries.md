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

La **correction primaire** (*primary correction*) agit sur l'ensemble de l'image pour équilibrer l'exposition, la balance des blancs, le contraste et la saturation. Chloé conseille d'effectuer le gros du travail ici et de garder les corrections secondaires pour les détails [Chloé 32:40](https://youtu.be/1M2uPbBnBoE?t=1960) [Chloé 15:40](https://youtu.be/oANK-EZ4FaM?t=940).

## Les quatre palettes primaires

| Outil | Rôle et portée | Disponibilité |
|---|---|---|
| **Primaries, Color Wheels** | **Lift** (ombres), **Gamma** (moyens), **Gain** (hautes lumières) se chevauchent, **Offset** décale tout | Gratuit et Studio |
| **Log Wheels** | *Shadow*, *Midtone*, *Highlight* plus isolées, réglables en plage (`L/H Rng`) | Gratuit et Studio |
| **HDR Color Wheels** | 6 zones en diaphragmes (*stops*) + **Global** et **Black Offset** (`B/Ofs`) | Gratuit et Studio |
| **Curves, Custom** | Courbe sur mesure (`Y/R/G/B`) pour modeler contraste et point noir/blanc | Gratuit et Studio |

Chloé utilise surtout les roues **Primaries** : leur plage d'action plus large lui paraît plus naturelle que les roues **Log**, qu'elle trouve trop segmentées [Chloé 51:40](https://youtu.be/ITwIkrQQC7c?t=3100). *Le manuel précise que la palette HDR est disponible dans la version gratuite [Manuel Resolve 21, p. 3215](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf). Les trois autres outils ne figurent pas dans la liste des fonctions réservées à Studio. [Fonctions Studio, Blackmagic (version 19)](https://documents.blackmagicdesign.com/SupportNotes/DaVinci_Resolve_Studio_Features.pdf) (vérifié le 26 décembre 2026).*

![Zone d’action des roues : large, resserrée, ou découpée en six](diagram:zones-primaires-log-hdr)

## Exposition et contraste

- **`HDR Global` ou `Offset` ?** En espace logarithmique, Chloé recommande la roue **`Global`** des roues **HDR** pour ouvrir ou fermer l'image sans relever les noirs comme un `Offset` classique [Chloé 6:00](https://youtu.be/YyjhW5eXYa8?t=360). En revanche, pour une exposition photométrique sur un nœud passé en `Gamma: Linear`, elle passe par l'**`Offset`** [Chloé 19:20](https://youtu.be/WmR_cruttHU?t=1160).
- **Contraste et pivot** : `Contrast` écarte ou resserre la dynamique autour du **`Pivot`**. En *DaVinci Wide Gamut / Intermediate*, Chloé place le pivot à **`0.336`** au lieu du **`0.435`** affiché par défaut dans les roues Primaries [Chloé 6:00](https://youtu.be/vvzI6IIMD0g?t=360). Ce chiffre vient de la courbe **DaVinci Intermediate**, pas du gamut : elle encode le gris à 18 % à 0,336 [Blackmagic](https://documents.blackmagicdesign.com/InformationNotes/DaVinci_Resolve_17_Wide_Gamut_Intermediate.pdf). Le manuel 21 ne publie pas la valeur 0,435, et la palette HDR a son propre `Pivot`, à 0 par défaut [Manuel Resolve 21, p. 3223](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf).
- **Noirs bouchés** : le curseur **`B/Ofs`** (*Black Offset*) dans la barre inférieure des roues **HDR** compresse doucement le pied du signal pour récupérer du détail sans affadir tout le contraste [Chloé 1:00](https://youtu.be/srq8RDbZVs8?t=60).

## Balance des blancs : trois méthodes

Ne corrige pas systématiquement une dominante si elle traduit l'intention du chef opérateur (nuit bleue, intérieur chaud) [Chloé 23:40](https://youtu.be/oANK-EZ4FaM?t=1420). En documentaire ou en reportage, vise des gris et des blancs neutres sur la forme d'onde RGB.

1. **À éviter, pipette automatique** : Chloé la déconseille car elle produit souvent un point de départ bancal [Chloé 2:20](https://youtu.be/1fTauVWpZQw?t=140). Elle parle d'« IA », mais le manuel décrit un réglage automatique guidé par un point censé être blanc, sans parler d'IA. [Manuel Resolve 21, p. 3181](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf)
2. **Méthode 1, `Temp` et `Tint`** : dans **Primaries, Color Wheels** (plus rapide selon Chloé) ou **HDR** (mathématiques plus fines), rapproche d'abord rouge et bleu avec `Temp`, puis ajuste le vert/magenta avec `Tint` [Chloé 3:00](https://youtu.be/1fTauVWpZQw?t=180).
3. **Méthode 2, `RGB Mixer` (favorite de Chloé)** : laisse `Red Output` et `Green Output` neutres, puis ajuste le canal voulu (ex. curseur *Blue* dans `Blue Output`) jusqu'à aligner les hautes lumières [Chloé 6:00](https://youtu.be/1fTauVWpZQw?t=360). Quand `Preserve Luminance` est coché, Resolve compense sur les deux autres canaux pour garder la même luminance. [Manuel Resolve 21, p. 3241](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf)
4. **Méthode 3, nœud en `Linear` + `Gain`** : clic droit sur le nœud > **Gamma > Linear**, puis ajuste la roue `Gain`. Chloé reconnaît que cela fonctionne, mais préfère utiliser le linéaire pour les looks (ou ponctuellement l'exposition/vignettage) plutôt que la balance des blancs [Chloé 7:20](https://youtu.be/1fTauVWpZQw?t=440).

## Saturation et courbes

- **Saturation additive** (`Saturation` dans *Primaries*) : plus tu pousses un pixel RVB, plus il devient lumineux, ce qui peut aplatir l'image [Chloé 0:40](https://youtu.be/IwDWgUJqHCU?t=40).
- **`Color Boost`** : remonte d'abord les couleurs peu saturées avant de toucher aux plus vives [Chloé 37:20](https://youtu.be/K96rqXEQfjs?t=2240).
- **Saturation soustractive et densité** : inspirées de la pellicule où les colorants absorbent la lumière, les couleurs s'assombrissent en se saturant [Chloé 2:20](https://youtu.be/IwDWgUJqHCU?t=140). La **densité** assombrit une couleur sans la saturer [Chloé 2:40](https://youtu.be/IwDWgUJqHCU?t=160). Dans **ColorSlice** (introduit en Resolve 19), Chloé règle souvent `Sat.Balance` à **`-1.00`** avec `Sat` et `Den` [Chloé 29:00](https://youtu.be/oANK-EZ4FaM?t=1740) [Chloé 2:00](https://youtu.be/srq8RDbZVs8?t=120).
- **Courbes *Custom*** : efficaces pour une courbe en S douce sur un rush 10 bits ou RAW. Sur un fichier **8 bits**, Chloé les évite pour limiter les cassures de pixels et préfère une roue **HDR** passée en `Gamma: Linear` [Chloé 14:40](https://youtu.be/NCubXqEd-pY?t=880).

## Corriger un plan en six gestes (exemple)

Les valeurs ci-dessous illustrent des essais de Chloé sur *ses* propres plans (DWG ou S-Log3 avant CST selon la démo), pas des réglages universels.

1. Page **Color**, entre tes nœuds `IN` et `OUT`, crée un nœud `BALANCE` (`Opt+S` / `Alt+S`).
2. Ouvre **HDR Color Wheels** et règle `Global Exp` en surveillant `0 à 1023` sur la forme d'onde [Chloé 6:40](https://youtu.be/YyjhW5eXYa8?t=400) (ex. `+0.62` sur son plan studio S-Log3).
3. Passe sur **Primaries, Color Wheels** : règle `Lift` et `Gain` pour poser les noirs et les blancs (ex. `Lift -0.04`, `Gain 1.07` sur son plan studio).
4. Ajoute un nœud `WB` : aligne les trois canaux dans les hautes lumières avec **RGB Mixer** [Chloé 5:40](https://youtu.be/1fTauVWpZQw?t=340) (ex. `Blue Output > Blue: 1.05` sur son plan de démo).
5. Place `Pivot` à **`0.336`** en DWG et ajuste `Contrast` selon le sujet [Chloé 6:20](https://youtu.be/vvzI6IIMD0g?t=380) (ex. `1.138` sur son plan monochromatique).
6. Ajoute un nœud saturation/densité (**ColorSlice** avec `Sat.Balance: -1.00`, ou `Color Boost` léger), puis compare avant/après [Chloé 5:20](https://youtu.be/_NHOm_4Zgtc?t=320) : `Cmd+D` / `Ctrl+D` coupe le nœud sélectionné [Manuel Resolve 21, p. 3454](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf), `Shift+D` tout l'étalonnage [Manuel Resolve 21, p. 621](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf).

## Contrôle

- [ ] Les conversions `IN` et `OUT` fonctionnent correctement avant de toucher aux primaires
- [ ] L'exposition est réglée avant le contraste et la balance des blancs
- [ ] Les neutres (gris, blancs) s'alignent sur la forme d'onde RGB ou la parade, sauf intention artistique
- [ ] Le `Pivot` est choisi pour mon image et mon espace (`0.336` = gris à 18 % en DaVinci Intermediate, `0.435` = valeur affichée par défaut)
- [ ] La saturation respecte la peau sans effet « néon » ni aplats brûlés
- [ ] J'ai vérifié que les primaires suffisent avant d'ouvrir un outil secondaire
