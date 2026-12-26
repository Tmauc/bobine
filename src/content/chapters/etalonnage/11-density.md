---
title: "Densité et saturation soustractive"
description: "Si tu pousses le curseur Saturation classique et que l'image devient criarde et plate, c'est normal . Tu utilises une saturation additive. Pour retrouver des couleurs profondes…"
slug: "densite-et-saturation-soustractive"
guide: "grading"
track: "Sculpter"
order: 11
level: 2
updated: "2026-12-26"
---

Si tu pousses le curseur **Saturation** classique et que l'image devient criarde et plate, c'est normal [Chloé 0:00](https://youtu.be/IwDWgUJqHCU?t=0). Tu utilises une saturation **additive**. Pour retrouver des couleurs profondes et riches façon cinéma, tu dois comprendre la **saturation soustractive** (*subtractive saturation*) et la **densité** (*density*).

## Définition : additif contre soustractif

Sur un écran, le modèle **RVB** (rouge, vert, bleu) additionne de la lumière : plus tu satures une couleur avec le réglage **Saturation** des primaires, plus sa luminosité perçue augmente [Chloé 0:40](https://youtu.be/IwDWgUJqHCU?t=40). Sur une pellicule argentique, des couches de colorants cyan, magenta et jaune (**CMJ**) absorbent la lumière selon la loi physique de Beer-Lambert : plus une couleur est concentrée (saturée), **moins** elle laisse passer de lumière. Chloé résume cette idée par analogie avec l'imprimerie **CMYK** [Chloé 1:40](https://youtu.be/IwDWgUJqHCU?t=100) [Chloé 2:00](https://youtu.be/IwDWgUJqHCU?t=120) : cette comparaison est pédagogique, même si la chimie des émulsions film diffère techniquement de la quadrichromie papier.

La **densité** est une notion voisine mais distincte : elle assombrit les couleurs **sans** augmenter leur saturation [Chloé 2:40](https://youtu.be/IwDWgUJqHCU?t=160). Elle crée du relief entre le sujet et un fond trop vif.

![Deux saturations : lumineuse ou dense](diagram:additive-vs-subtractive)

## Cinq méthodes dans DaVinci Resolve

Toutes ces manipulations se font sur la page **Color**. Les valeurs chiffrées ci-dessous sont les exemples réglés par Chloé sur son plan, jamais des recettes fixes.

### 1. ColorSlice (globale et par vecteur), la plus rapide
Outil gratuit et Studio introduit dans DaVinci Resolve 19.
- **Globale** : ouvre la palette **ColorSlice**. Monte **Sat** (exemple : `1.26`) et baisse **Sat.Balance** à **`-1.00`** pour reproduire une réponse soustractive proche du HSV [Chloé 6:20](https://youtu.be/IwDWgUJqHCU?t=380) [Chloé 6:40](https://youtu.be/IwDWgUJqHCU?t=400). Monte **Den** (exemple : `0.18`) pour ajouter de la densité pure [Chloé 7:00](https://youtu.be/IwDWgUJqHCU?t=420).
- **Par couleur** : choisis un vecteur (ex. `Cyan`). Active son icône **Highlight** pour vérifier la zone. Ajuste ensuite **Sat.** (icône goutte, exemple : `1.23`) et **Den.** (icône grille, exemple : `0.41`) [Chloé 10:20](https://youtu.be/IwDWgUJqHCU?t=620) [Chloé 11:40](https://youtu.be/IwDWgUJqHCU?t=700).

Chloé préfère **ColorSlice** au HSV au quotidien par rapidité, et réserve la saturation classique aux styles qui demandent volontairement de la saturation lumineuse [Chloé 19:40](https://youtu.be/oANK-EZ4FaM?t=1180) [Chloé 20:40](https://youtu.be/oANK-EZ4FaM?t=1240).

### 2. Nœud en espace HSV (globale)
1. Crée un nœud série (`Alt+S` / `Option+S`).
2. Clic droit > **Color Space** > **HSV** (pour *Hue, Saturation, Value*) [Chloé 4:40](https://youtu.be/IwDWgUJqHCU?t=280).
3. Clic droit > **Channels** > décoche **Channel 1** (teinte) et **Channel 3** (valeur) pour isoler **Channel 2** (saturation) [Chloé 5:00](https://youtu.be/IwDWgUJqHCU?t=300).
4. Palette **Primaries - Color Wheels**, monte la roue maître **Gain** (exemple : `1.43`) [Chloé 5:20](https://youtu.be/IwDWgUJqHCU?t=320).

Le rendu exact du canal 2 en **HSV** dépend de l'espace de travail actif de la timeline (et de la version de Resolve).

### 3. Courbes Hue vs Sat et Hue vs Lum (par teinte)
Méthode que Chloé juge la moins pratique, à garder en secours si les autres techniques ne marchent pas. [Chloé 7:40](https://youtu.be/IwDWgUJqHCU?t=460) Palette **Curves** : sélectionne une teinte dans **Hue Vs Sat** pour augmenter sa saturation, puis la même teinte dans **Hue Vs Lum** pour abaisser sa luminosité [Chloé 8:40](https://youtu.be/IwDWgUJqHCU?t=520).

### 4. Chroma Warp (par teinte, Resolve 20+)
Dans **Color Warper** > **Chroma Warp**, tire un point vers l'extérieur pour saturer une teinte et baisse **Exposure** pour la densifier simultanément [Chloé 9:40](https://youtu.be/IwDWgUJqHCU?t=580) [Chloé 10:00](https://youtu.be/IwDWgUJqHCU?t=600).

### 5. Bonus : nœud Overlay en fin d'arbre
1. Crée un nœud série à la fin de l'arbre.
2. Clic droit > **Composite Mode** > **Overlay**.
3. Palette **Key** > **Node Key** > **Key Output** > baisse **Gain** selon le plan (Chloé reste souvent entre **0.150** et **0.200**, soit 15 à 20 %) [Chloé 12:40](https://youtu.be/IwDWgUJqHCU?t=760) [Chloé 13:00](https://youtu.be/IwDWgUJqHCU?t=780).

Ce mode superpose l'image à elle-même pour densifier les noirs et renforcer le micro-contraste.

## Dangers et limites

| Piège | Conséquence | Parade |
|---|---|---|
| Pousser **ColorSlice** trop fort | Bruit chromatique décuplé sur les bords de sélection [Chloé 6:40](https://youtu.be/Me3PD5wElAs?t=400) | Rester modéré [Chloé 8:00](https://youtu.be/vvzI6IIMD0g?t=480) |
| Masquer ce bruit au **Spatial NR** (Studio) | Lisse l'image sans corriger la cause (« cacher la misère sous le tapis ») [Chloé 7:00](https://youtu.be/Me3PD5wElAs?t=420) [Chloé 7:20](https://youtu.be/Me3PD5wElAs?t=440) | Baisser la densité ou élargir la sélection |
| Laisser **Overlay** à 100 % | Ombres bouchées, contraste dur (« on est pas en 2010 ») [Chloé 18:40](https://youtu.be/YyjhW5eXYa8?t=1120) | Limiter **Key Output Gain** vers 0.150, 0.200 |
| Ignorer les sous-tons voisins | Cassure entre peau et lèvres ou oreilles | Ajuster **Skin** et **Red** ensemble [Chloé 5:40](https://youtu.be/Me3PD5wElAs?t=340) |

Si tu disposes de la version **Studio**, certains **DCTL** (scripts de transformation couleur) comme **KH Hue vs SubSat** de Kaur Hendrikson permettent une sélection plus large et plus propre par teinte, mais exigent un nœud par couleur [Chloé 8:20](https://youtu.be/Me3PD5wElAs?t=500) [Chloé 9:40](https://youtu.be/Me3PD5wElAs?t=580). Note que ce DCTL est proposé en lien dans la description de cette vidéo comme ressource tierce (elle vend aussi ses propres packs de LUTs et inclut des liens affiliés sur sa chaîne).

## Contrôle

- [ ] Mes couleurs saturées gagnent en profondeur sans devenir fluo
- [ ] J'ai comparé avant et après à l'œil et sur le **Waveform**
- [ ] Aucun bruit moucheté n'apparaît sur les joues ou le ciel après **ColorSlice**
- [ ] Les ombres ne sont pas bouchées après un nœud **Overlay**
- [ ] La peau conserve son modelé et ne vire pas au marron dense
