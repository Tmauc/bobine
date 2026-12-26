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

Objectif : transformer un plan de jour en nuit bleutée, morose et texturée. Chloé part d'une image du film pour caler la luminosité : son plan monte à `640` sur la forme d'onde, contre environ `512` sur la référence. [Chloé 2:00](https://youtu.be/oF9vfGS9uMY?t=120)

**Recette** :
1. Pose en `Group Pre-Clip` le `CST` d'entrée, et en `Group Post-Clip` le `CST` de sortie, comme dans [RCM ou CST](/etalonnage/rcm-ou-cst).
2. Crée en début d'arbre un nœud `ROLL OFF` (`HDR` > `Light Exp` légèrement négatif, ex. `-0.28`).
3. Ouvre un `Parallel Mixer` :
   - Branche haute : `BALANCE` (`HDR Global Exp`, ex. `-1.13`), puis `NUIT` passé en `Gamma > Linear` (`Light` tiré vers le cyan-bleu + baisse de `Global Exp`, ex. `-0.27`). Pour Chloé, le linéaire reproduit le poids réel de la lumière, et le curseur `Global` y agit comme du « linéaire sous stéroïde ». [Chloé 4:20](https://youtu.be/oF9vfGS9uMY?t=260) [Chloé 5:40](https://youtu.be/oF9vfGS9uMY?t=340)
   - Branche basse : `BLANCS` (`Power Window` sur les blancs trop vifs, `HDR Highlight Exp` négatif).
4. En série après le mixer, ajoute `B&W` (`RGB Mixer` > `Monochrome` coché, opacité `Key Output` autour de `0.474`) pour creuser le contraste façon bichromie froide. [Chloé 6:40](https://youtu.be/oF9vfGS9uMY?t=400) [Chloé 7:00](https://youtu.be/oF9vfGS9uMY?t=420)
5. Ajoute `BLEU` (`RGB Mixer` non monochrome) pour doser la teinte froide et corriger si besoin l'excès de cyan en remontant légèrement la chaîne rouge. [Chloé 11:20](https://youtu.be/oF9vfGS9uMY?t=680)
6. Termine avec un `Film Look Creator` (réservé à Studio, [Manuel Resolve 21, p. 3630](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf)) en mode `Clean Slate` (`Bleach Bypass` modéré + `Grain`). [Chloé 9:00](https://youtu.be/oF9vfGS9uMY?t=540)

Chloé pose aussi une LUT discrète, sa LUT gratuite `Bangkok`, dès le début de l'étalonnage et pas à la fin. [Chloé 2:40](https://youtu.be/oF9vfGS9uMY?t=160)

## 2. Horreur : blockbuster vs *elevated horror*

Un film d'horreur n'est pas forcément sombre et vert. Chloé distingue deux approches modernes, qui partagent la même base : un **split tone** froid dans les ombres. [Chloé 24:40](https://youtu.be/qj9dA6-gP6k?t=1480)

| Critère | Horreur *blockbuster* | *Elevated horror* (style A24) |
|---|---|---|
| Contraste et noirs | Profonds, couleurs *pop* | Doux, ombres relevées/gris-cyan |
| Hautes lumières | Chaudes, dorées | Matées, moins saturées |
| Halation / Bloom | Modérés ou absents | **Désactivés** (sinon trop lumineux) [Chloé 19:20](https://youtu.be/qj9dA6-gP6k?t=1160) |
| Texture | Grain discret | Grain positif type pellicule |

**Recette, sans plugin payant** :
1. `Group Pre-Clip` : `CST` caméra → DWG/DI, `Group Post-Clip` : `CST` vers `Rec.709` (`Gamma 2.2` si destination web). [Chloé 7:02](https://youtu.be/qj9dA6-gP6k?t=422)
2. Branche parallèle haute : `LUM` (`HDR Light Exp` négatif), `BALANCE` (`HDR Global Exp`), `COMPEN` en `Gamma > Linear` (`Primaries Gain` légèrement refroidi).
3. Branche parallèle basse : `SPLIT` (courbe `R` abaissée dans les ombres pour injecter du cyan), `PEAU` (`Color Warper`), `DENSITY` (`ColorSlice` > `Yellow Den` poussé pour assombrir les feuillages).
4. Après le mixer : `VIGN` (`Power Window` circulaire sur le sujet) + `Outside Node` qui assombrit le décor sans toucher au personnage.
5. **Variante *elevated horror*** : retire les LUT très contrastées, relève `HDR Dark Exp` (ex. `0.18`) avec une pointe de cyan, désactive halation/bloom et ajoute un grain fin.

## 3. Harry Potter HBO : diagnostiquer une image « fade »

Chloé ne propose pas de recette ici, mais une **grille d'audit en cinq points** pour comprendre pourquoi un clip de 90 secondes de la série *Harry Potter* (HBO) paraît plus terne que le film de 2001 : [Chloé 2:00](https://youtu.be/gEBD2tv5JbE?t=120)

1. **Support** : la pellicule négative `Kodak Vision 500T` pré-imprime contraste et couleur, alors que le Log numérique laisse une « presque page blanche » exigeant une direction forte. [Chloé 3:40](https://youtu.be/gEBD2tv5JbE?t=220)
2. **Lumière** : les LED diffusées produisent un rendu plus mou que les projecteurs tungstène historiques. [Chloé 5:00](https://youtu.be/gEBD2tv5JbE?t=300)
3. **Profondeur de champ** : un fond très flou accentue l'aspect numérique et cache les décors. [Chloé 5:40](https://youtu.be/gEBD2tv5JbE?t=340) Ce flou dépend de l'ouverture, de la focale, de la distance et de la taille du capteur.
4. **Harmonie** : la palette complémentaire cyan/chaud appliquée par défaut exprime la dualité et contredit la chaleur analogue attendue dans une scène d'émerveillement. [Chloé 6:20](https://youtu.be/gEBD2tv5JbE?t=380) [Chloé 7:20](https://youtu.be/gEBD2tv5JbE?t=440)
5. **Passage du HDR au SDR** : une conversion mal contrôlée sur YouTube rend l'image grisâtre. C'est son hypothèse, pas un fait vérifié. [Chloé 8:20](https://youtu.be/gEBD2tv5JbE?t=500)

**Si ton plan manque de vie** : vérifie d'abord ton export SDR (`Rec.709`, *tone mapping* `DaVinci`), densifie les tons moyens avec un `Overlay` à 15 %, réchauffe globalement vers l'analogue et laisse du détail lisible dans le décor.

## 4. « L'étalonnage qui terrifie Hollywood » (*Projet Dernière Chance*)

Dans son analyse de *Projet Dernière Chance* (*Project Hail Mary*), Chloé reproche à Hollywood un rendu trop souvent plat et « clinique ». [Chloé 0:40](https://youtu.be/B8tHYfPqk48?t=40) [Chloé 2:40](https://youtu.be/B8tHYfPqk48?t=160) Elle relève trois choix au service du récit :

- **Deux mondes, deux températures** : la Terre est froide et clinique, l'espace chaud et saturé.
- **Un passage par la pellicule** : l'image numérique est copiée sur film puis scannée à nouveau, pour lui donner une « âme ». [Chloé 8:00](https://youtu.be/B8tHYfPqk48?t=480)
- **Des moments forts en une seule teinte**, inspirés de l'infrarouge : un vert qui garde le rouge du casque comme alerte, puis un rouge-magenta plus doux à l'œil. [Chloé 8:20](https://youtu.be/B8tHYfPqk48?t=500) [Chloé 10:40](https://youtu.be/B8tHYfPqk48?t=640)

**Recette** :
1. Pose l'effet `Color Palette` (*Resolve FX Generate*, réservé à Studio, `8` couleurs par défaut, [Manuel Resolve 21, p. 3640](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf)) pour voir les couleurs dominantes de tes scènes.
2. Crée deux looks de groupe : `TERRE` (saturation baissée, `Temp` froide, contraste propre) et `ESPACE` (saturation soustractive + chaleur ambrée).
3. Pour une scène monochrome à signal d'alerte : réduis la palette vers un vert-jaune ou un rouge-magenta au `RGB Mixer`, puis isole l'élément critique au `Color Warper` ou via `Magic Mask` (réservé à Studio) pour préserver sa teinte d'origine.

## 5. Challengers : la retenue sur pellicule

Claudio del Bravo, que Chloé a interviewé, défend l'inverse des effets lourds : les choix décisifs (comme la robe bleue de Tashi) se font **sur le plateau**, en amont de la post-production. [Chloé 23:24](https://youtu.be/Jo9OMXoUbn4?t=1404) Le film tourné en pellicule a été scanné puis accompagné d'une Show LUT / LMT préparée dès les essais caméra. [Chloé 17:00](https://youtu.be/Jo9OMXoUbn4?t=1020) En séance, son travail est resté minimal : « Je devais juste le faire ressortir un tout petit peu ». [Chloé 18:53](https://youtu.be/Jo9OMXoUbn4?t=1133) Il invite aussi à traiter le numérique comme du numérique, sans salissure 16 mm artificielle. [Chloé 8:13](https://youtu.be/Jo9OMXoUbn4?t=493)

**Recette d'un étalonnage invisible** :
1. Pose un seul nœud de contraste doux (`Pivot` adapté à ton espace) et une légère densité dans `ColorSlice` (`Yellow` ou `Blue`) pour soutenir la couleur déjà présente dans les costumes.
2. Évite les effets de poussière, rayures et gros *split tones*. Compare avec/sans (`Maj + D`) : l'image doit paraître « juste mieux », pas « étalonnée ».

## Contrôle

- [ ] Je pars d'une intention narrative avant de choisir chaud/froid ou saturé/terne
- [ ] Pour une nuit américaine, j'ai testé `Gamma > Linear` et dosé le cyan dans les ombres
- [ ] J'ai désactivé halation/bloom si la scène recherche un climat sombre et tendu
- [ ] J'ai vérifié la cohérence de mon export SDR pour éviter un rendu grisâtre en ligne
- [ ] Je sais m'arrêter tôt quand la lumière et les costumes portent déjà le plan
