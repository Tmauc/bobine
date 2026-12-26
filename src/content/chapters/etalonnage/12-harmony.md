---
title: "Harmonies de couleurs"
description: "L'harmonie des couleurs (color harmony) consiste à organiser les teintes selon la roue chromatique (color wheel) pour obtenir un ensemble lisible et plaisant  . Quand le…"
slug: "harmonies-de-couleurs"
guide: "grading"
track: "Sculpter"
order: 12
level: 2
updated: "2026-12-26"
---

L'**harmonie des couleurs** (*color harmony*) consiste à organiser les teintes selon la **roue chromatique** (*color wheel*) pour obtenir un ensemble lisible et plaisant [Chloé 1:00](https://youtu.be/vvzI6IIMD0g?t=60) [Chloé 0:00](https://youtu.be/S9xcX00qeyM?t=0). Quand le tournage ou la lumière ne créent pas déjà cette séparation, l'étalonnage prend le relais.

## Le cercle chromatique et les 4 schémas

La roue chromatique place les trois couleurs primaires (rouge, vert, bleu en lumière) et leurs mélanges secondaires (jaune, cyan, magenta). Chaque schéma se lit directement sur le **Vectorscope** de DaVinci Resolve :

| Harmonie | Position sur la roue | Signature sur le Vectorscope | Comment séparer sujet et fond |
|---|---|---|---|
| **Monochromatique** | Une seule teinte clé | Une ligne unique vers une couleur [Chloé 1:20](https://youtu.be/vvzI6IIMD0g?t=80) [Chloé 1:40](https://youtu.be/vvzI6IIMD0g?t=100) | Luminosité, contraste, densité, vignettes [Chloé 4:40](https://youtu.be/vvzI6IIMD0g?t=280) [Chloé 9:00](https://youtu.be/vvzI6IIMD0g?t=540) |
| **Analogue** | Teintes voisines | Un cône resserré [Chloé 1:40](https://youtu.be/vvzI6IIMD0g?t=100) [Chloé 2:00](https://youtu.be/vvzI6IIMD0g?t=120) | Densité, contraste, légères vignettes [Chloé 14:20](https://youtu.be/vvzI6IIMD0g?t=860) |
| **Complémentaire** | Deux teintes opposées | Une ligne traversant le centre [Chloé 2:20](https://youtu.be/vvzI6IIMD0g?t=140) [Chloé 2:40](https://youtu.be/vvzI6IIMD0g?t=160) | Contraste chaud/froid ou teinte contre teinte |
| **Triadique** | Trois teintes à 120° | Trois pointes formant un triangle | Une teinte dominante, deux plus mesurées |

![Quatre harmonies, et un dosage 60 / 30 / 10 pour commencer](diagram:color-harmonies)

L'harmonie **triadique** crée de la vivacité et de l'énergie, mais elle devient vite chargée si les trois couleurs crient au même volume. Pour éviter le chaos, applique la règle du **60-30-10** que Chloé enseigne : **60 %** de couleur dominante (souvent le décor), **30 %** de secondaire (ex. la peau), **10 %** d'accent (vêtement, accessoire) [Chloé 2:40](https://youtu.be/_bCYuwk5gfM?t=160) [Chloé 3:00](https://youtu.be/_bCYuwk5gfM?t=180) [Chloé 3:20](https://youtu.be/_bCYuwk5gfM?t=200).

Respecte l'intention de départ : ne force pas une peau orange sur un plan monochromatique cyan [Chloé 4:20](https://youtu.be/vvzI6IIMD0g?t=260). Inversement, sur un petit tournage où une lumière rouge et une lumière jaune se mélangent en schéma analogue peu lisible, Chloé refroidit le jaune vers le cyan pour basculer vers un contraste complémentaire rouge/cyan [Chloé 2:20](https://youtu.be/S9xcX00qeyM?t=140) [Chloé 4:00](https://youtu.be/S9xcX00qeyM?t=240).

## Le split tone (bichromie ombres / hautes lumières)

Le **split tone** sépare la couleur des ombres et celle des hautes lumières en dissociant les canaux rouge, vert et bleu [Chloé 0:00](https://youtu.be/hVQW2hMaBr0?t=0). Il sert autant aux ambiances dramatiques qu'aux rendus subtils.

Méthode fiable aux courbes (page **Color**, nœud série entre tes primaires et tes retouches locales) :
1. Désactive tes autres nœuds de look, mais garde les conversions d'entrée/sortie.
2. Sur le nœud de split tone (dans un espace géré type DWG/DI), palette **HDR** > roue **Global**, mets **Sat** à **`0.00`** et **Cont** à **`0.000`** pour obtenir le gris moyen à 18 % (*middle gray*) [Chloé 4:40](https://youtu.be/hVQW2hMaBr0?t=280) [Chloé 5:20](https://youtu.be/hVQW2hMaBr0?t=320).
3. Palette **Curves - Custom**, clique l'image grise avec le sélecteur pour poser le point pivot, puis réinitialise la roue **HDR**.
4. Délie les canaux **Y / R / G / B**. Sélectionne **R**, crée un point dans les ombres (sous le pivot) et abaisse-le légèrement pour injecter du **cyan** dans les noirs [Chloé 7:20](https://youtu.be/hVQW2hMaBr0?t=440).

Chloé préfère éviter le split tone dans les hautes lumières afin de garder une image plus propre [Chloé 8:20](https://youtu.be/hVQW2hMaBr0?t=500). Reste discret : un excès de cyan dans les ombres donne vite un look artificiel (« pas une scène de Batman ») [Chloé 2:20](https://youtu.be/_bCYuwk5gfM?t=140).

Deux autres options existent dans Resolve :
- **Split Tone (Resolve FX)** autonome depuis DaVinci Resolve 20.1 (modes **Natural**, **Strong**, **Custom** et option **Protect Neutrals** [Manuel Resolve 21, p. 3638](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf)) [Chloé 0:40](https://youtu.be/qRpT-H46eYQ?t=40) [Chloé 1:00](https://youtu.be/qRpT-H46eYQ?t=60) [Chloé 2:00](https://youtu.be/qRpT-H46eYQ?t=120). Avant la 20.1, il n'existait que dans **Film Look Creator** (**Studio**, Resolve 19+), où Chloé regrette l'absence de visualisation des courbes [Chloé 10:20](https://youtu.be/hVQW2hMaBr0?t=620) [Chloé 10:40](https://youtu.be/hVQW2hMaBr0?t=640).
- **DCTL PixelTools** (*Split Tone Hue* / *RGB Advanced*, les DCTL demandent Studio, produit payant tiers avec lien affilié en description de Chloé) : ajoute **Clean Blacks**, **Clean Whites** et un masque de saturation [Chloé 15:00](https://youtu.be/hVQW2hMaBr0?t=900) [Chloé 16:20](https://youtu.be/hVQW2hMaBr0?t=980). *(Divergence : Chloé annonce six fourchettes, mais l'interface n'en affiche que cinq.)*

## Un teal and orange réussi

Le **teal and orange** (bleu-vert et orange) fonctionne parce qu'il aligne la teinte naturelle de la peau face à sa complémentaire dans les ombres ou le décor. Mais il rate souvent lorsqu'on pousse **Lift** vers le bleu et **Gamma** vers l'orange, ou qu'on tire brutalement les **Curves** : Chloé juge ces deux approches trop « digitales » [Chloé 0:20](https://youtu.be/BPPIUPfeK6U?t=20) [Chloé 7:40](https://youtu.be/BPPIUPfeK6U?t=460) [Chloé 12:20](https://youtu.be/BPPIUPfeK6U?t=740). De plus, l'appliquer par défaut sur une scène chaleureuse détruit son sens narratif [Chloé 6:40](https://youtu.be/gEBD2tv5JbE?t=400) [Chloé 7:20](https://youtu.be/gEBD2tv5JbE?t=440).

Pour un rendu plus organique, inspiré d'une technique de Stefan Ringelschwandtner [Chloé 0:40](https://youtu.be/BPPIUPfeK6U?t=40) (Chloé parle de *printer lights*, mais il s'agit techniquement d'une **substitution bicanale** dans le **RGB Mixer**, distincte des *printer lights* additifs/log) :
1. Entre tes CST d'entrée et de sortie, crée un nœud série. Palette **RGB Mixer**, laisse **Preserve Luminance** coché.
2. Dans **Blue Output**, règle **G** à **`1.00`** et **B** à **`0.00`** [Chloé 8:40](https://youtu.be/BPPIUPfeK6U?t=520) [Chloé 9:00](https://youtu.be/BPPIUPfeK6U?t=540). L'image se verrouille sur un axe strict rouge, cyan sur le **Vectorscope**.
3. Palette **Key** > **Node Key** > **Key Output** > baisse **Gain** (exemple sur son plan : **`0.599`**, soit ~60 %) [Chloé 9:40](https://youtu.be/BPPIUPfeK6U?t=580).
4. Palette **Primaries**, tourne **Hue** vers le jaune/orange (exemple : **`48.60`**) pour aligner la peau [Chloé 10:00](https://youtu.be/BPPIUPfeK6U?t=600).
5. Sur un nœud suivant, dose la saturation puis ajuste l'équilibre global via la roue **Global** de la palette **HDR** [Chloé 11:00](https://youtu.be/BPPIUPfeK6U?t=660).

## Contrôle

- [ ] Je peux identifier l'harmonie de mon plan sur le **Vectorscope**
- [ ] Mon choix chromatique sert l'émotion de la scène (pas de teal and orange réflexe)
- [ ] La répartition **60-30-10** évite la compétition entre trois couleurs vives
- [ ] Mon split tone respecte le gris moyen et garde des noirs propres
- [ ] La peau reste naturelle malgré la séparation chaud/froid
