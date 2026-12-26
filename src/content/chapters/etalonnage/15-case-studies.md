---
title: "Looks décortiqués"
seoTitle: "Looks de films analysés : nuit, horreur, pellicule"
description: "Cinq images de films et de séries décortiquées, de la nuit bleutée de Nosferatu à Challengers, traduites en gestes dans Resolve."
slug: "looks-decortiques"
guide: "grading"
track: "Créer un look"
order: 15
level: 3
updated: "2026-12-26"
---

Regarder un film en se demandant comment il est fait est un excellent exercice. Tu trouveras ici cinq exemples analysés par Chloé et, pour quatre d'entre eux, une recette à refaire sur tes images. Les valeurs entre parenthèses viennent de **ses** plans : pars d'elles, puis ajuste.

## 1. Nosferatu : la nuit américaine bleutée

Objectif : transformer un plan de jour en nuit bleutée, morose et texturée. Chloé part d'une image du film pour caler la luminosité : son plan monte à `640` sur la forme d'onde, contre environ `512` sur la référence. [Chloé 1:54](https://youtu.be/oF9vfGS9uMY?t=114)

**Recette** :
1. Pose en `Group Pre-Clip` le `CST` d'entrée, et en `Group Post-Clip` le `CST` de sortie, comme dans [RCM ou CST](/etalonnage/rcm-ou-cst).
2. Crée en début d'arbre un nœud `ROLL OFF` (`HDR` > `Light Exp` légèrement négatif, ex. `-0.28`).
3. Ajoute trois nœuds en série :
   - `BLANCS` : une `Power Window` sur les blancs trop vifs, avec `HDR Highlight Exp` négatif.
   - `BALANCE` (`HDR Global Exp`, ex. `-1.13`).
   - `NUIT`, passé en `Gamma > Linear` (`Light` tiré vers le cyan-bleu + baisse de `Global Exp`, ex. `-0.27`). Pour Chloé, le linéaire reproduit le poids réel de la lumière, et le curseur `Global` y agit comme du « linéaire sous stéroïde ». [Chloé 4:26](https://youtu.be/oF9vfGS9uMY?t=266) [Chloé 5:48](https://youtu.be/oF9vfGS9uMY?t=348)
   - Chloé range ces réglages dans un `Parallel Mixer` [Chloé 4:04](https://youtu.be/oF9vfGS9uMY?t=244). En série, tu vois plus facilement ce que fait chacun.
4. Ajoute ensuite `B&W` (`RGB Mixer` > `Monochrome` coché, opacité `Key Output` autour de `0.474`) pour creuser le contraste façon bichromie froide. [Chloé 6:32](https://youtu.be/oF9vfGS9uMY?t=392) [Chloé 7:06](https://youtu.be/oF9vfGS9uMY?t=426)
5. Ajoute `BLEU` (`RGB Mixer` non monochrome) pour doser la teinte froide et corriger si besoin l'excès de cyan en remontant légèrement la chaîne rouge. [Chloé 11:28](https://youtu.be/oF9vfGS9uMY?t=688)
6. Termine avec un `Film Look Creator` (réservé à Studio, [Manuel Resolve 21, p. 3630](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf)) en mode `Clean Slate` (`Bleach Bypass` modéré + `Grain`). [Chloé 8:29](https://youtu.be/oF9vfGS9uMY?t=509)

Chloé pose aussi une LUT discrète, sa LUT gratuite `Bangkok`, dès le début de l'étalonnage et pas à la fin. [Chloé 2:49](https://youtu.be/oF9vfGS9uMY?t=169)

## 2. Horreur : blockbuster vs *elevated horror*

Un film d'horreur n'est pas forcément sombre et vert. Chloé distingue deux approches modernes, qui partagent la même base : un **split tone** froid dans les ombres. [Chloé 24:25](https://youtu.be/qj9dA6-gP6k?t=1465)

| Critère | Horreur *blockbuster* | *Elevated horror* (style A24) |
|---|---|---|
| Contraste et noirs | Profonds, couleurs *pop* | Doux, ombres relevées/gris-cyan |
| Hautes lumières | Chaudes, dorées | Matées, moins saturées |
| Halation / Bloom | Modérés ou absents | **Désactivés** (sinon trop lumineux) [Chloé 19:09](https://youtu.be/qj9dA6-gP6k?t=1149) |
| Texture | Grain discret | Grain positif type pellicule |

**Recette, sans plugin payant** :
1. `Group Pre-Clip` : `CST` caméra → DWG/DI, `Group Post-Clip` : `CST` vers `Rec.709` (`Gamma 2.2` si destination web). [Chloé 6:47](https://youtu.be/qj9dA6-gP6k?t=407)
2. En série : `LUM` (`HDR Light Exp` négatif), `BALANCE` (`HDR Global Exp`), `COMPEN` en `Gamma > Linear` (`Primaries Gain` légèrement refroidi).
3. Toujours en série, sur l'image déjà équilibrée : `SPLIT` (courbe `R` abaissée dans les ombres pour injecter du cyan), `PEAU` (`Color Warper`), `DENSITY` (`ColorSlice` > `Yellow Den` poussé pour assombrir les feuillages). Chloé monte ces nœuds en parallèle des précédents [Chloé 8:44](https://youtu.be/qj9dA6-gP6k?t=524), ce qui demande de surveiller le mélange des deux branches.
4. Ensuite : `VIGN` (`Power Window` circulaire sur le sujet) + `Outside Node` qui assombrit le décor sans toucher au personnage.
5. **Variante *elevated horror*** : retire les LUT très contrastées, relève `HDR Dark Exp` (ex. `0.18`) avec une pointe de cyan, désactive halation/bloom et ajoute un grain fin.

## 3. Harry Potter HBO : diagnostiquer une image « fade »

Chloé ne propose pas de recette ici, mais une **grille d'audit en cinq points** pour comprendre pourquoi un clip de 90 secondes de la série *Harry Potter* (HBO) paraît plus terne que le film de 2001 : [Chloé 1:56](https://youtu.be/gEBD2tv5JbE?t=116)

1. **Support** : la pellicule négative `Kodak Vision 500T` pré-imprime contraste et couleur, alors que le Log numérique laisse une « presque page blanche » exigeant une direction forte. [Chloé 3:21](https://youtu.be/gEBD2tv5JbE?t=201)
2. **Lumière** : les LED diffusées produisent un rendu plus mou que les projecteurs tungstène historiques. [Chloé 4:44](https://youtu.be/gEBD2tv5JbE?t=284)
3. **Profondeur de champ** : un fond très flou accentue l'aspect numérique et cache les décors. [Chloé 5:06](https://youtu.be/gEBD2tv5JbE?t=306) Ce flou dépend de l'ouverture, de la focale, de la distance et de la taille du capteur.
4. **Harmonie** : la palette complémentaire cyan/chaud appliquée par défaut exprime la dualité et contredit la chaleur analogue attendue dans une scène d'émerveillement. [Chloé 6:08](https://youtu.be/gEBD2tv5JbE?t=368) [Chloé 7:14](https://youtu.be/gEBD2tv5JbE?t=434)
5. **Passage du HDR au SDR** : une conversion mal contrôlée sur YouTube rend l'image grisâtre. C'est son hypothèse, pas un fait vérifié. [Chloé 8:35](https://youtu.be/gEBD2tv5JbE?t=515)

**Si ton plan manque de vie** : vérifie d'abord ton export SDR (`Rec.709`, *tone mapping* `DaVinci`), densifie les tons moyens avec un `Overlay` à 15 %, réchauffe globalement vers l'analogue et laisse du détail lisible dans le décor.

## 4. « L'étalonnage qui terrifie Hollywood » (*Projet Dernière Chance*)

Dans son analyse de *Projet Dernière Chance* (*Project Hail Mary*), Chloé reproche à Hollywood un rendu trop souvent plat et « clinique ». [Chloé 0:15](https://youtu.be/B8tHYfPqk48?t=15) [Chloé 2:45](https://youtu.be/B8tHYfPqk48?t=165) Elle relève trois choix au service du récit :

- **Deux mondes, deux températures** : la Terre est froide et clinique, l'espace chaud et saturé.
- **Un passage par la pellicule** : l'image numérique est copiée sur film puis scannée à nouveau, pour lui donner une « âme ». [Chloé 7:31](https://youtu.be/B8tHYfPqk48?t=451)
- **Des moments forts en une seule teinte**, inspirés de l'infrarouge : un vert qui garde le rouge du casque comme alerte, puis un rouge-magenta plus doux à l'œil. [Chloé 8:14](https://youtu.be/B8tHYfPqk48?t=494) [Chloé 10:38](https://youtu.be/B8tHYfPqk48?t=638)

**Recette** :
1. Pose l'effet `Color Palette` (*Resolve FX Generate*, réservé à Studio, `8` couleurs par défaut, [Manuel Resolve 21, p. 3640](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf)) pour voir les couleurs dominantes de tes scènes.
2. Crée deux looks de groupe : `TERRE` (saturation baissée, `Temp` froide, contraste propre) et `ESPACE` (saturation soustractive + chaleur ambrée).
3. Pour une scène monochrome à signal d'alerte : réduis la palette vers un vert-jaune ou un rouge-magenta au `RGB Mixer`, puis isole l'élément critique au `Color Warper` ou via `Magic Mask` (réservé à Studio) pour préserver sa teinte d'origine.

## 5. Challengers : la retenue sur pellicule

Claudio del Bravo, que Chloé a interviewé, défend l'inverse des effets lourds : les choix décisifs (comme la robe bleue de Tashi) se font **sur le plateau**, en amont de la post-production. [Chloé](https://youtu.be/Jo9OMXoUbn4) Le film tourné en pellicule a été scanné puis accompagné d'une Show LUT / LMT préparée dès les essais caméra. [Chloé](https://youtu.be/Jo9OMXoUbn4) En séance, son travail est resté minimal : « Je devais juste le faire ressortir un tout petit peu ». [Chloé](https://youtu.be/Jo9OMXoUbn4) Il invite aussi à traiter le numérique comme du numérique, sans salissure 16 mm artificielle. [Chloé](https://youtu.be/Jo9OMXoUbn4)

**Recette d'un étalonnage invisible** :
1. Pose un seul nœud de contraste doux (`Pivot` adapté à ton espace) et une légère densité dans `ColorSlice` (`Yellow` ou `Blue`) pour soutenir la couleur déjà présente dans les costumes.
2. Évite les effets de poussière, rayures et gros *split tones*. Compare avec/sans (`Maj + D`) : l'image doit paraître « juste mieux », pas « étalonnée ».

## Contrôle

- [ ] Je pars d'une intention narrative avant de choisir chaud/froid ou saturé/terne
- [ ] Pour une nuit américaine, j'ai testé `Gamma > Linear` et dosé le cyan dans les ombres
- [ ] J'ai désactivé halation/bloom si la scène recherche un climat sombre et tendu
- [ ] J'ai vérifié la cohérence de mon export SDR pour éviter un rendu grisâtre en ligne
- [ ] Je sais m'arrêter tôt quand la lumière et les costumes portent déjà le plan
