---
title: "Densité et saturation soustractive"
seoTitle: "Saturation soustractive et densité dans Resolve"
description: "Saturation additive ou soustractive : cinq méthodes dans Resolve pour des couleurs denses, avec leurs limites."
slug: "densite-et-saturation-soustractive"
guide: "grading"
track: "Sculpter"
order: 11
level: 2
updated: "2026-12-26"
---

Si tu pousses le curseur **Saturation** classique et que l'image devient criarde et plate, c'est normal [Chloé 0:00](https://youtu.be/IwDWgUJqHCU?t=0). Tu utilises une saturation **additive**. Pour obtenir des couleurs profondes, façon cinéma, il existe la **saturation soustractive** (*subtractive saturation*) et la **densité** (*density*). Voici ce qui les distingue et cinq façons de les régler.

## Additif ou soustractif

Sur un écran, le modèle **RVB** (rouge, vert, bleu) additionne de la lumière : plus tu satures une couleur avec le réglage **Saturation** des primaires, plus sa luminosité perçue augmente [Chloé 0:40](https://youtu.be/IwDWgUJqHCU?t=40). Sur une pellicule, des couches de colorants cyan, magenta et jaune absorbent la lumière : plus une couleur est concentrée, **moins** elle laisse passer de lumière. Chloé compare cela aux encres d'imprimerie **CMYK** [Chloé 1:40](https://youtu.be/IwDWgUJqHCU?t=100) [Chloé 2:00](https://youtu.be/IwDWgUJqHCU?t=120).

La **densité** est une notion voisine mais distincte : elle assombrit les couleurs **sans** augmenter leur saturation [Chloé 2:40](https://youtu.be/IwDWgUJqHCU?t=160). Elle crée du relief entre le sujet et un fond trop vif.

![Deux saturations : lumineuse ou dense](diagram:additive-vs-subtractive)

## Cinq méthodes dans DaVinci Resolve

Tout se passe sur la page **Color**. Les valeurs données en exemple sont celles de Chloé sur son plan.

### 1. ColorSlice (globale et par vecteur), la plus rapide
Dans la version gratuite, depuis Resolve 19.
- **Globale** : ouvre la palette **ColorSlice**. Monte **Sat** (exemple : `1.26`) et baisse **Sat.Balance** à **`-1.00`** pour reproduire une réponse soustractive proche du HSV [Chloé 6:20](https://youtu.be/IwDWgUJqHCU?t=380) [Chloé 6:40](https://youtu.be/IwDWgUJqHCU?t=400). Monte **Den** (exemple : `0.18`) pour ajouter de la densité pure [Chloé 7:00](https://youtu.be/IwDWgUJqHCU?t=420). Etienne Millet compare le curseur classique et ColorSlice sur le même plan : rouges et verts restent plus denses avec le second [TikTok @etienne.millet](https://www.tiktok.com/@etienne.millet/video/7621244384272583958).
- **Par couleur** : choisis un vecteur (ex. `Cyan`). Active son icône **Highlight** pour vérifier la zone. Ajuste ensuite **Sat.** (icône goutte, exemple : `1.23`) et **Den.** (icône grille, exemple : `0.41`) [Chloé 10:20](https://youtu.be/IwDWgUJqHCU?t=620) [Chloé 11:40](https://youtu.be/IwDWgUJqHCU?t=700).

Chloé préfère **ColorSlice** au HSV au quotidien par rapidité, et réserve la saturation classique aux styles qui demandent volontairement de la saturation lumineuse [Chloé 19:40](https://youtu.be/oANK-EZ4FaM?t=1180) [Chloé 20:40](https://youtu.be/oANK-EZ4FaM?t=1240).

### 2. Nœud en espace HSV (globale)
1. Crée un nœud série (`Alt + S` / `Option + S`).
2. Clic droit > **Color Space** > **HSV** (pour *Hue, Saturation, Value*) [Chloé 4:40](https://youtu.be/IwDWgUJqHCU?t=280).
3. Clic droit > **Channels** > décoche **Channel 1** (teinte) et **Channel 3** (valeur) pour isoler **Channel 2** (saturation) [Chloé 5:00](https://youtu.be/IwDWgUJqHCU?t=300).
4. Palette **Primaries - Color Wheels**, monte la roue maître **Gain** (exemple : `1.43`) [Chloé 5:20](https://youtu.be/IwDWgUJqHCU?t=320).

Le rendu change avec l'espace de travail de ta timeline : juge à l'œil. Loris fait le même montage de canaux et dose avec `Gamma` et `Gain` [Loris 5:35](https://youtu.be/yzudpPNKZd4?t=335). Autre exemple avant conversion et LUT, avec `Gain` à `1.26` sur son plan [TikTok @_mightymad](https://www.tiktok.com/@_mightymad/video/7448413375924604206).

### 3. Courbes Hue vs Sat et Hue vs Lum (par teinte)
Méthode que Chloé juge la moins pratique, à garder en secours si les autres techniques ne marchent pas. [Chloé 7:40](https://youtu.be/IwDWgUJqHCU?t=460) Palette **Curves** : sélectionne une teinte dans **Hue Vs Sat** pour augmenter sa saturation, puis la même teinte dans **Hue Vs Lum** pour abaisser sa luminosité [Chloé 8:40](https://youtu.be/IwDWgUJqHCU?t=520).

### 4. Chroma Warp (par teinte, Resolve 20+)
Dans **Color Warper** > **Chroma Warp**, tire un point vers l'extérieur pour saturer une teinte et baisse **Exposure** pour la densifier simultanément [Chloé 9:40](https://youtu.be/IwDWgUJqHCU?t=580) [Chloé 10:00](https://youtu.be/IwDWgUJqHCU?t=600).

### 5. Bonus : nœud Overlay en fin d'arbre
1. Crée un nœud série à la fin de l'arbre.
2. Clic droit > **Composite Mode** > **Overlay**.
3. Palette **Key** > **Node Key** > **Key Output** > baisse **Gain** selon le plan (Chloé reste souvent entre **0.150** et **0.200**, soit 15 à 20 %) [Chloé 12:40](https://youtu.be/IwDWgUJqHCU?t=760) [Chloé 13:00](https://youtu.be/IwDWgUJqHCU?t=780).

Ce mode superpose l'image à elle-même : les zones sombres foncent, les claires s'éclaircissent. C'est le contraste de toute l'image qui monte, pas le détail fin.

## Dangers et limites

| Piège | Conséquence | Parade |
|---|---|---|
| Pousser **ColorSlice** trop fort | Bruit coloré sur les bords de la sélection, surtout entre peau et rouges [Chloé 2:20](https://youtu.be/Me3PD5wElAs?t=140) [Chloé 6:40](https://youtu.be/Me3PD5wElAs?t=400) | Rester modéré [Chloé 8:00](https://youtu.be/vvzI6IIMD0g?t=480) |
| Masquer ce bruit au **Spatial NR** (Studio) | Lisse l'image sans corriger la cause (« cacher la misère sous le tapis ») [Chloé 7:00](https://youtu.be/Me3PD5wElAs?t=420) [Chloé 7:20](https://youtu.be/Me3PD5wElAs?t=440) | Baisser la densité ou élargir la sélection |
| Laisser **Overlay** à 100 % | Ombres bouchées, contraste dur (« on est pas en 2010 ») [Chloé 18:40](https://youtu.be/YyjhW5eXYa8?t=1120) | Limiter **Key Output Gain** vers 0.150, 0.200 |
| Ignorer les sous-tons voisins | Cassure entre peau et lèvres ou oreilles | Ajuster **Skin** et **Red** ensemble [Chloé 5:40](https://youtu.be/Me3PD5wElAs?t=340) |

Si tu disposes de la version **Studio**, certains **DCTL** (scripts de transformation couleur) comme **KH Hue vs SubSat** de Kaur Hendrikson permettent une sélection plus large et plus propre par teinte, mais exigent un nœud par couleur [Chloé 8:20](https://youtu.be/Me3PD5wElAs?t=500) [Chloé 9:40](https://youtu.be/Me3PD5wElAs?t=580).

## Contrôle

- [ ] Mes couleurs saturées gagnent en profondeur sans devenir fluo
- [ ] J'ai comparé avant et après à l'œil et sur le **Waveform**
- [ ] Aucun bruit moucheté n'apparaît sur les joues ou le ciel après **ColorSlice**
- [ ] Les ombres ne sont pas bouchées après un nœud **Overlay**
- [ ] La peau conserve son modelé et ne vire pas au marron dense
