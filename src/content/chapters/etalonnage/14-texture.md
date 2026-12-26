---
title: "Texture"
seoTitle: "Grain, halation et diffusion dans DaVinci Resolve"
description: "Réduction de bruit, grain pellicule, halation, Bloom, diffusion et netteté, pour retirer l'aspect plastique d'une image."
slug: "texture"
guide: "grading"
track: "Créer un look"
order: 14
level: 3
updated: "2026-12-26"
---

La **texture** regroupe tout ce qui retire l'aspect plat, sec ou « plastique » d'une image numérique : grain, halation, diffusion, netteté et réduction de bruit. Elle vient en bout de chaîne pour les effets optiques et argentiques, et tout au début pour la réduction de bruit.

![Nettoyer d’abord, ajouter la texture en dernier](diagram:texture-pipeline)

## Réduction de bruit (Noise Reduction)

La **réduction de bruit** (*noise reduction*, NR) doit être traitée **avant** d'étirer le contraste ou de saturer. Chloé dit placer toujours son nœud `DENOISE` au début de l'arbre à nœuds (`Shift+S`). [Chloé 58:40](https://youtu.be/K96rqXEQfjs?t=3520) [Chloé 59:00](https://youtu.be/K96rqXEQfjs?t=3540) *(À l'écran, il est placé juste après `01: IN`, avant `PRIMARIES`.)*

Dans la page `Color`, palette **`Motion Effects`** (**Studio uniquement**, [Manuel Resolve 21, p. 3583](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf)), deux modules coexistent :

1. **`Temporal NR`**, compare plusieurs images consécutives (`Number of Frames` : de `0` à `5`, `0` ne fait aucune moyenne). Chloé cite `Frames: 3` comme compromis raisonnable pour le GPU. [Chloé 61:00](https://youtu.be/K96rqXEQfjs?t=3660) *(Divergence : Chloé décrit le `Temporal NR` comme une IA qui analyse les images « juste après ». Le manuel parle d'une analyse sur plusieurs images avec estimation du mouvement, sans parler d'IA.)*
2. **`Spatial NR`**, lisse à l'intérieur d'une même image. Sur Resolve 19+, Chloé recommande le mode **`UltraNR`** (IA) suivi d'un clic sur `Analyze` sur une zone bruitée, puis d'un dosage manuel `Luma` / `Chroma` sans créer de flou cireux. [Chloé 14:20](https://youtu.be/VCj_XEcEQWQ?t=860) [Chloé 15:00](https://youtu.be/VCj_XEcEQWQ?t=900) [Chloé 59:20](https://youtu.be/K96rqXEQfjs?t=3560)

| Situation | Ordre conseillé |
|---|---|
| Plan sous-exposé récupéré | Remonter l'exposition, puis débruiter avec Resolve, `Neat Video` (tiers payant) seulement en dernier recours. [Chloé 26:40](https://youtu.be/1M2uPbBnBoE?t=1600) |
| Bruit créé par `ColorSlice` | Réduire `ColorSlice` plutôt que poser un `Spatial NR` « pansement » qui cache la misère. [Chloé 7:20](https://youtu.be/Me3PD5wElAs?t=440) |

## Grain pellicule

Le **grain** (*film grain*) ajoute une micro-texture aléatoire qui unifie les aplats numériques et casse l'effet synthétique d'un visage lissé. Sur `AI Face Refinement`, Chloé active depuis Resolve 20.1 `Grain` > `Add Grain To Skin Areas` pour remplacer les hautes fréquences effacées par le lissage beauté et éviter le rendu « plastique ». [Chloé 9:20](https://youtu.be/qRpT-H46eYQ?t=560) [Chloé 9:40](https://youtu.be/qRpT-H46eYQ?t=580)

Les curseurs clés (dans `Film Grain`, `Film Look Creator` ou Dehancer *(code affilié `FRENCHIE10`)*) :

- **Preset / taille** : les préréglages s'inspirent de formats de pellicule. Plus le format est petit, plus le grain se voit.
- **Quantité (*Amount*) et saturation (*Saturation*)** : commence bas (dans les démos de Chloé, `Amount` entre `0.125` et `0.300` et `Saturation` à `0.300`, à doser à taille réelle, pas en vignette). [Chloé 10:14](https://youtu.be/VCj_XEcEQWQ?t=614) [Chloé 12:05](https://youtu.be/NaqraebIQFU?t=725)
- **Version gratuite** : `Film Grain` et `Film Look Creator` étant liés à Studio, importe un scan de grain réel sur une piste vidéo au-dessus du montage en mode de fusion `Overlay` ou `Soft Light` avec une opacité réduite.

## Halation et Bloom

La **halation** est un liseré rouge-orangé autour des contours très contrastés. *(Divergence : dans son test du `Film Look Creator`, Chloé parle de lumière qui rebondit sur le « capteur de la caméra » [Chloé 9:40](https://youtu.be/NaqraebIQFU?t=580), alors que son propre schéma affiché à l'écran montre correctement la **pellicule argentique**, où la lumière traverse l'émulsion et rebondit sur la base sans couche anti-halation.)*

Le **bloom** est un halo lumineux plus doux et neutre qui diffuse les hautes lumières autour des lampes ou des fenêtres.

- **Choix esthétique** : Chloé préfère la halation et le bloom du `Film Look Creator`, jugés plus naturels que ceux de Dehancer qu'elle trouve souvent « bourrins » à forte dose. [Chloé 18:00](https://youtu.be/NaqraebIQFU?t=1080) [Chloé 19:00](https://youtu.be/NaqraebIQFU?t=1140)
- **Quand les retirer** : sur un film d'horreur sombre, Chloé désactive halation et bloom, car ils simulent une forte réflexion lumineuse qui donne l'impression d'une image trop lumineuse. [Chloé 19:20](https://youtu.be/qj9dA6-gP6k?t=1160)

## Diffusion et effet Pro-Mist (ColorTone Diffuser)

Un filtre optique comme le **Black Pro-Mist** ou le **Glimmerglass** adoucit le piqué, réduit le contraste et fait rayonner les hautes lumières. Depuis DaVinci Resolve 20.1, l'effet **`ColorTone Diffuser`** (*Resolve FX Film Emulation*, sans mention Studio dans le manuel [Manuel Resolve 21, p. 3625](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf)) simule ce verre entouré de LED colorées. [Chloé 0:00](https://youtu.be/E1usJ7mMOTQ?t=0)

1. **Pose**, page `Color`, glisse `ColorTone Diffuser` sur un nœud série (`Clip` ou `Group Post-Clip`).
2. **Espace explicite**, ouvre `Color Space Overrides` et renseigne `DaVinci Wide Gamut` / `DaVinci Intermediate` au lieu de laisser `Use timeline`. [Chloé 2:00](https://youtu.be/E1usJ7mMOTQ?t=120)
3. **Diffusion**, choisis un preset de départ (ex. `Strong Start` sur le plan de Chloé), active `Diffusion` et ajuste `Amount` / `Radius` (exemples sur son plan : `0.605` et `10.00`). [Chloé 4:20](https://youtu.be/E1usJ7mMOTQ?t=260)
4. **Soft Clips**, adoucis les extrêmes via `Shadow Soft Clip` et `Highlight Soft Clip` pour éviter des noirs cassants. [Chloé 2:20](https://youtu.be/E1usJ7mMOTQ?t=140) [Chloé 4:20](https://youtu.be/E1usJ7mMOTQ?t=260)
5. **Teinte et chute**, dans `Tone Lights`, règle `Intensity` et les curseurs `Bias Red/Green/Blue` (pour réchauffer, baisse le bleu et compense au vert afin de préserver la peau). [Chloé 4:40](https://youtu.be/E1usJ7mMOTQ?t=280) `Tone Light Falloff` ne fonctionne que si `Tone Lights` est activé. [Chloé 3:00](https://youtu.be/E1usJ7mMOTQ?t=180)
6. **Attention à l'export LUT**, la case `3D LUT Compatible` désactive `Diffusion` et `Tone Light Falloff`. [Chloé 4:00](https://youtu.be/E1usJ7mMOTQ?t=240)

**Alternative gratuite ou légère** : sur un nœud série, duplique l'image via un mode de fusion `Screen` combiné aux courbes pour isoler les hautes lumières, ou utilise `Glow` (enrichi en 20.1 d'un curseur `Atmosphere` et d'un `Secondary Glow` colorable, tout comme `Light Rays`). [Chloé 4:20](https://youtu.be/qRpT-H46eYQ?t=260) [Chloé 7:40](https://youtu.be/qRpT-H46eYQ?t=460) [Chloé 8:00](https://youtu.be/qRpT-H46eYQ?t=480)

## Netteté et micro-contraste

Sur Resolve, trois outils gèrent la netteté sans créer d'artefacts blancs autour des contours :

- **`Midtone Detail`** (`Primaries - Color Wheels`, gratuit et Studio) : renforce ou adoucit le micro-contraste des tons moyens. Positif pour donner du croquant à un décor, légèrement négatif pour adoucir une peau.
- **`Blur / Sharpen`** (palette `Blur`, gratuit et Studio, [Manuel Resolve 21, p. 3591](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf)) : abaisse légèrement le `Radius` sous sa valeur neutre (`0.50`) par petites touches sur les hautes fréquences, en surveillant l'apparition de bruit.
- **`Texture Pop`** (`Resolve FX Texture`, Studio) : conseillé par Chloé pour contrôler les fréquences et rendre lisible un motif chargé (ex. une toiture complexe). [Chloé 24:40](https://youtu.be/ITwIkrQQC7c?t=1480) Resolve 21 ajoute aussi `AI UltraSharpen` et `AI Motion Deblur`, réservés à Studio [Blackmagic](https://documents.blackmagicdesign.com/SupportNotes/DaVinci_Resolve_21_New_Features_Guide.pdf).

N'oublie jamais de juger la texture en **plein écran** et en **lecture temps réel** : à 100 % arrêté, le grain et le flou trompent l'œil.

## Contrôle

- [ ] Mon nœud de réduction de bruit est placé en amont du contraste et du look
- [ ] Je n'utilise pas `Spatial NR` pour masquer un artefact créé par `ColorSlice`
- [ ] J'ai ajouté du grain léger sur tout visage traité par `AI Face Refinement`
- [ ] J'ai vérifié si halation et bloom servent réellement l'ambiance du plan
- [ ] Je n'ai pas coché `3D LUT Compatible` si j'utilise la diffusion de `ColorTone Diffuser`
- [ ] J'ai contrôlé le grain et la netteté en plein écran et en mouvement
