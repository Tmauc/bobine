---
title: "Harmonies de couleurs"
seoTitle: "Teal and orange et harmonies de couleurs"
description: "La roue chromatique, quatre schémas d'harmonie, le split tone et un teal and orange qui respecte la peau."
slug: "harmonies-de-couleurs"
guide: "grading"
track: "Sculpter"
order: 12
level: 2
updated: "2026-12-26"
---

L'**harmonie des couleurs** (*color harmony*) consiste à organiser les teintes selon la **roue chromatique** (*color wheel*) pour obtenir un ensemble lisible et plaisant [Chloé 0:57](https://youtu.be/vvzI6IIMD0g?t=57) [Chloé 0:14](https://youtu.be/S9xcX00qeyM?t=14). Tu vas reconnaître quatre harmonies sur le vecteurscope, puis séparer les ombres des lumières et réussir un teal and orange sans abîmer la peau.

## Le cercle chromatique et les 4 schémas

La roue chromatique place les trois couleurs primaires (rouge, vert, bleu en lumière) et leurs mélanges secondaires (jaune, cyan, magenta). Chaque schéma se lit directement sur le [vecteurscope](/etalonnage/lire-les-scopes) :

| Harmonie | Position sur la roue | Signature sur le Vectorscope | Comment séparer sujet et fond |
|---|---|---|---|
| **Monochromatique** | Une seule teinte clé | Une ligne unique vers une couleur [Chloé 1:15](https://youtu.be/vvzI6IIMD0g?t=75) [Chloé 1:33](https://youtu.be/vvzI6IIMD0g?t=93) | Luminosité, contraste, densité, vignettes [Chloé 4:43](https://youtu.be/vvzI6IIMD0g?t=283) [Chloé 9:05](https://youtu.be/vvzI6IIMD0g?t=545) |
| **Analogue** | Teintes voisines | Un cône resserré [Chloé 1:41](https://youtu.be/vvzI6IIMD0g?t=101) [Chloé 1:55](https://youtu.be/vvzI6IIMD0g?t=115) | Densité, contraste, légères vignettes [Chloé 14:09](https://youtu.be/vvzI6IIMD0g?t=849) |
| **Complémentaire** | Deux teintes opposées | Une ligne traversant le centre [Chloé 2:21](https://youtu.be/vvzI6IIMD0g?t=141) [Chloé 2:45](https://youtu.be/vvzI6IIMD0g?t=165) | Contraste chaud/froid ou teinte contre teinte |
| **Triadique** | Trois teintes à 120° | Trois pointes formant un triangle | Une teinte dominante, deux plus mesurées |

![Quatre harmonies, et un dosage 60 / 30 / 10 pour commencer](diagram:color-harmonies)

L'harmonie **triadique** crée de la vivacité et de l'énergie, mais elle devient vite chargée si les trois couleurs crient au même volume. Pour éviter le chaos, applique la règle du **60-30-10** que Chloé enseigne : **60 %** de couleur dominante (souvent le décor), **30 %** de secondaire (ex. la peau), **10 %** d'accent (vêtement, accessoire) [Chloé 2:33](https://youtu.be/_bCYuwk5gfM?t=153) [Chloé 3:04](https://youtu.be/_bCYuwk5gfM?t=184) [Chloé 3:25](https://youtu.be/_bCYuwk5gfM?t=205).

Respecte l'intention de départ : ne force pas une peau orange sur un plan monochromatique cyan [Chloé 4:07](https://youtu.be/vvzI6IIMD0g?t=247). Inversement, sur un petit tournage où une lumière rouge et une lumière jaune se mélangent en schéma analogue peu lisible, Chloé refroidit le jaune vers le cyan pour basculer vers un contraste complémentaire rouge/cyan [Chloé 2:08](https://youtu.be/S9xcX00qeyM?t=128) [Chloé 3:43](https://youtu.be/S9xcX00qeyM?t=223).

## Le split tone (bichromie ombres / hautes lumières)

Le **split tone** sépare la couleur des ombres et celle des hautes lumières en dissociant les canaux rouge, vert et bleu [Chloé 0:04](https://youtu.be/hVQW2hMaBr0?t=4). Il sert autant aux ambiances dramatiques qu'aux rendus subtils.

Méthode fiable aux courbes (page **Color**, nœud série entre tes primaires et tes retouches locales) :
1. Désactive tes autres nœuds de look, mais garde les conversions d'entrée et de sortie. **En RCM**, il n'y a rien à garder : la conversion est dans le projet.
2. Sur le nœud de split tone, palette **HDR** > roue **Global**, mets **Sat** à **`0.00`** et **Cont** à **`0.000`**. L'image devient un aplat gris : c'est le gris moyen à 18 % (*middle gray*) [Chloé 4:39](https://youtu.be/hVQW2hMaBr0?t=279) [Chloé 5:21](https://youtu.be/hVQW2hMaBr0?t=321).
3. Passe le viewer en mode **Qualifier**, ouvre **Curves - Custom** et clique sur le gris. Un point apparaît sur la courbe : c'est ton pivot [Chloé 5:51](https://youtu.be/hVQW2hMaBr0?t=351).
4. Délie les canaux **Y / R / G / B**. Sur la courbe **R**, fais glisser ton point jusqu'à l'aplomb exact du point blanc du gris en maintenant `Option` (`Alt`) : il reste sur la diagonale, donc la couleur ne change pas. Fais pareil sur **B**. Ces points servent d'ancres au pivot [Chloé 6:07](https://youtu.be/hVQW2hMaBr0?t=367).
5. Réinitialise la roue **HDR** : l'image revient.
6. Sélectionne **R**, crée un point dans les ombres, sous le pivot, et abaisse-le légèrement. Du **cyan** entre dans les noirs [Chloé 7:26](https://youtu.be/hVQW2hMaBr0?t=446).

Chloé préfère éviter le split tone dans les hautes lumières afin de garder une image plus propre [Chloé 8:23](https://youtu.be/hVQW2hMaBr0?t=503). Reste discret : un excès de cyan dans les ombres donne vite un look artificiel, trop sombre et trop appuyé pour une scène ordinaire [Chloé 2:29](https://youtu.be/_bCYuwk5gfM?t=149).

Deux autres options :
- **L'effet Split Tone**, disponible depuis DaVinci Resolve 20.1 (modes **Natural**, **Strong**, **Custom** et option **Protect Neutrals** [Manuel Resolve 21, p. 3638](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf)) [Chloé 0:46](https://youtu.be/qRpT-H46eYQ?t=46) [Chloé 0:54](https://youtu.be/qRpT-H46eYQ?t=54) [Chloé 1:59](https://youtu.be/qRpT-H46eYQ?t=119). Avant la 20.1, il n'existait que dans **Film Look Creator** (**Studio**, Resolve 19+), où Chloé regrette de ne pas voir les courbes [Chloé 10:11](https://youtu.be/hVQW2hMaBr0?t=611) [Chloé 10:32](https://youtu.be/hVQW2hMaBr0?t=632). Pour comprendre ce que fait l'effet, pose-le sur une rampe de gris et regarde la forme d'onde.
- **Les DCTL de PixelTools**, payants et réservés à Studio : ils ajoutent **Clean Blacks**, **Clean Whites** et un masque de saturation [Chloé 14:48](https://youtu.be/hVQW2hMaBr0?t=888) [Chloé 16:22](https://youtu.be/hVQW2hMaBr0?t=982).

## Un teal and orange réussi

Le **teal and orange** (bleu-vert et orange) fonctionne parce qu'il aligne la teinte naturelle de la peau face à sa complémentaire dans les ombres ou le décor. Mais il rate souvent lorsqu'on pousse **Lift** vers le bleu et **Gamma** vers l'orange, ou qu'on tire brutalement les **Curves** : Chloé juge ces deux approches trop « digitales » [Chloé 0:26](https://youtu.be/BPPIUPfeK6U?t=26) [Chloé 7:48](https://youtu.be/BPPIUPfeK6U?t=468) [Chloé 12:11](https://youtu.be/BPPIUPfeK6U?t=731). De plus, l'appliquer par défaut sur une scène chaleureuse détruit son sens narratif [Chloé 6:40](https://youtu.be/gEBD2tv5JbE?t=400) [Chloé 7:14](https://youtu.be/gEBD2tv5JbE?t=434).

Pour un rendu plus doux, Chloé reprend une technique de Stefan Ringelschwandtner, qui remplace le canal bleu par le vert dans le **RGB Mixer** [Chloé 0:52](https://youtu.be/BPPIUPfeK6U?t=52) :
1. Entre tes CST d'entrée et de sortie, crée un nœud série. **En RCM**, crée-le simplement après ta correction, sans CST. Palette **RGB Mixer**, laisse **Preserve Luminance** coché.
2. Dans **Blue Output**, règle **G** à **`1.00`** et **B** à **`0.00`** [Chloé 8:53](https://youtu.be/BPPIUPfeK6U?t=533). Sur le **Vectorscope**, l'image se range sur une seule ligne, du rouge au cyan.
3. Palette **Key** > **Node Key** > **Key Output** > baisse **Gain** (exemple sur son plan : **`0.599`**, soit ~60 %) [Chloé 9:39](https://youtu.be/BPPIUPfeK6U?t=579).
4. Palette **Primaries**, tourne **Hue** vers le jaune/orange (exemple : **`48.60`**) pour aligner la peau [Chloé 9:54](https://youtu.be/BPPIUPfeK6U?t=594).
5. Sur un nœud suivant, dose la saturation puis ajuste l'équilibre global via la roue **Global** de la palette **HDR** [Chloé 10:54](https://youtu.be/BPPIUPfeK6U?t=654).

## Contrôle

- [ ] Je peux identifier l'harmonie de mon plan sur le **Vectorscope**
- [ ] Mon choix chromatique sert l'émotion de la scène (pas de teal and orange réflexe)
- [ ] La répartition **60-30-10** évite la compétition entre trois couleurs vives
- [ ] Mon split tone respecte le gris moyen et garde des noirs propres
- [ ] La peau reste naturelle malgré la séparation chaud/froid
