---
title: "Comprendre l'image enregistrée"
seoTitle: "Log, 8 ou 10 bits, codecs : comprendre son image"
description: "Profil Log, plage dynamique, profondeur de bits, gamut, gamma et codecs : sache ce que contient ton fichier avant d'étalonner."
slug: "comprendre-l-image-enregistree"
guide: "grading"
track: "Comprendre"
order: 3
level: 1
updated: "2026-12-26"
---

Un fichier RAW de cinéma, un Log 10 bits et un MP4 de téléphone ne supportent pas les mêmes corrections. Tu vas apprendre à reconnaître ce que ta caméra a enregistré, pour savoir jusqu'où tu peux pousser l'image.

## Le profil Log et la plage dynamique

La **plage dynamique** (*dynamic range*) mesure l'écart entre le noir le plus sombre et le blanc le plus lumineux qu'un capteur peut enregistrer sans perdre de détails. Un écran standard affiche beaucoup moins de dynamique que l'œil ou un capteur moderne.

Le **Log** (logarithmique) est une courbe d'encodage qui tasse cette grande dynamique dans un signal plat et grisâtre, pour garder un maximum de détails dans les ombres et les hautes lumières en post-production. [Chloé 3:21](https://youtu.be/gEBD2tv5JbE?t=201) Il n'est pas fait pour être livré tel quel : il exige une conversion.

Quelques repères officiels pour reconnaître un Log bien exposé sur le Waveform (le graphe de luminosité, détaillé dans [lire les scopes](/etalonnage/lire-les-scopes)) :
- **Sony S-Log3** : noir **0 %** à **3,5 %** (code 10 bits **95**), gris moyen **18 %** à **41 %** (code **420**), blanc **90 %** à **61 %** (code **598**) [Sony](https://pro.sony/s3/cms-static-content/uploadfile/06/1237494271406.pdf).
- **ARRI LogC3** (EI 800) : gris moyen **18 %** vers **39 %** (code 10 bits ≈ **400**) [ARRI](https://www.arri.com/resource/blob/31918/66f56e6abb6e5b6553929edf9aa7483e/2017-03-alexa-logc-curve-in-vfx-data.pdf).
- **ARRI LogC4** : gris moyen **18 %** placé plus bas vers **28 %** pour libérer de la réserve dans les hautes lumières, indépendant de l'EI [ARRI](https://www.arri.com/resource/blob/278790/bea879ac0d041a925bed27a096ab3ec2/2022-05-arri-logc4-specification-data.pdf).

Au tournage, affiche ta [LUT](/glossaire/lut) (table de conversion des couleurs) sur l'écran seulement et enregistre le vrai signal Log. Une LUT imprimée (*baked*) dans le fichier réduit la dynamique et fausse la conversion dans Resolve. [Chloé 55:09](https://youtu.be/qBv4stfM8gU?t=3309)

Méfie-toi aussi des « faux » Log : certaines caméras compactes ou drones (comme certaines Osmo) produisent une image grisâtre qui ressemble à un Rec.709 plat plutôt qu'à un vrai profil D-Log. [Chloé 59:55](https://youtu.be/qBv4stfM8gU?t=3595)

## Profondeur de bits : 8 bits contre 10 bits

La **profondeur de bits** (*bit depth*) indique le nombre de nuances disponibles pour chaque canal rouge, vert et bleu. [Chloé 0:20](https://youtu.be/NCubXqEd-pY?t=20)

| Profondeur | Niveaux par canal | Couleurs possibles | Tolérance à l'étalonnage |
|---|---|---|---|
| **8 bits** | 256 | ~16,7 millions | Faible : risque rapide de *banding* |
| **10 bits** | 1 024 | > 1,07 milliard | Confortable pour le Log et les looks poussés |
| **12 bits** | 4 096 | > 68 milliards | Très large (souvent en RAW cinéma) |

![Log et Rec.709 : comment chaque courbe range la lumière](diagram:log-vs-rec709)

En 10 bits, un LogC alloue environ **73 à 78 valeurs de code par diaphragme (*stop*)** dans sa zone linéaire [ARRI](https://www.arri.com/resource/blob/31918/66f56e6abb6e5b6553929edf9aa7483e/2017-03-alexa-logc-curve-in-vfx-data.pdf). Si tu étires un signal **8 bits** en contraste ou en saturation, les gradations se cassent en bandes visibles : c'est le **banding** (postérisation). Le Log en 8 bits, proposé par certains appareils, est donc le cas le plus fragile.

Quand tu n'as que des rushs **8 bits / Rec.709** (smartphone ou caméra grand public) :
- Évite le **Qualifier** (sélecteur de teinte), qui produit souvent des masques troués en patchs. [Chloé 2:46](https://youtu.be/NCubXqEd-pY?t=166)
- Évite de tirer fortement les **Curves** (courbes), qui cassent les dégradés (postérisation, *banding*). [Chloé 14:40](https://youtu.be/NCubXqEd-pY?t=880)
- Utilise plutôt un espace de travail large comme [DaVinci Wide Gamut](/glossaire/davinci-wide-gamut) et le **Color Warper** (une grille où tu déplaces des familles de couleurs) pour garder des transitions douces. Dans cette démonstration, Chloé pose aussi des LUT de son pack payant. [Chloé 7:34](https://youtu.be/NCubXqEd-pY?t=454)

Si tu hésites au tournage entre **10 bits SDR plat** et **Log** pour économiser des cartes mémoire, le Log offre toujours davantage de latitude à l'étalonnage. [Chloé 6:53](https://youtu.be/ITwIkrQQC7c?t=413) Et si tu tournes en **Rec.709 natif**, soigne particulièrement l'exposition des ombres et hautes lumières sur le plateau, car la marge de récupération reste étroite. [Chloé 72:47](https://youtu.be/oANK-EZ4FaM?t=4367)

## Espace de couleur, gamut et gamma

Trois notions reviennent dans chaque menu de DaVinci Resolve :

- **Gamut** (*color gamut*) : l'ensemble des teintes et saturations maximales qu'un capteur, un espace ou un écran peut décrire (ex. Rec.709, P3, Rec.2020, DaVinci Wide Gamut).
- **Gamma / fonction de transfert** (*transfer function*) : la façon dont la luminosité est répartie entre le noir et le blanc. On distingue les courbes d'encodage scène (*scene-referred*, comme les Log caméra) et les courbes d'affichage (*display-referred*, comme BT.1886).
- **Espace de couleur** (*color space*) : l'association précise d'un gamut, d'un point blanc et d'une fonction de transfert. Le gamut dit quelles couleurs sont possibles, l'espace complet dit comment lire chaque nombre du fichier. Dans l'effet *Color Space Transform*, le menu `Color Space` règle le gamut et le menu `Gamma` la fonction de transfert : remplis toujours les deux. [Manuel Resolve 21, p. 3613](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf) La conversion vers l'écran, elle, relève de la [gestion des couleurs](/etalonnage/gerer-les-couleurs).

En diffusion, les normes [ITU](https://www.itu.int/rec/R-REC-BT.709-6-201506-I/en) BT.709-6 et [ITU](https://www.itu.int/rec/R-REC-BT.1886-0-201103-I/en) BT.1886 cadrent la haute définition. Chloé rappelle les conventions de gamma selon la destination : **2.6** pour le cinéma, **2.4** pour la télévision, **2.2** pour les ordinateurs et téléphones. [Chloé 1:21](https://youtu.be/rLr4rhBvkrw?t=81)

## Codecs, sous-échantillonnage et métadonnées

Le **codec** définit comment l'image est compressée dans le fichier :

- **H.264 / H.265 (HEVC)** : codecs compressés de tournage courant. Ils demandent beaucoup de calcul en montage et réduisent souvent l'information de couleur par **sous-échantillonnage chromatique** (*chroma subsampling*) : le **4:2:0** en jette trois quarts par rapport à la luminance, le **4:2:2** en conserve la moitié (plus robuste pour les découpes et la peau).
- **ProRes / DNxHR** : codecs intermédiaires de post-production, fluides à lire et plus respectueux du signal (422, 422 HQ, 4444).
- **RAW** (ARRIRAW, RED R3D, Blackmagic RAW / BRAW) : enregistre les données brutes du capteur avant développement couleur. Tu peux ajuster l'ISO et la balance des blancs comme des métadonnées non destructives.

Un fichier **RAW** dit lui-même à Resolve comment il a été filmé. Un fichier compressé, comme le H.264, ne le fait pas toujours : tu devras vérifier à la main. [Chloé 5:23](https://youtu.be/fmkjoH-M64A?t=323) Si quelqu'un d'autre a filmé, demande la fiche technique du tournage. Chez Blackmagic, par exemple, les couleurs changent selon la génération de la caméra (Gen 1, 3, 4, 5). [Chloé 13:26](https://youtu.be/WmR_cruttHU?t=806)

## Contrôle

- [ ] J'ai vérifié le codec, la profondeur de bits (8 ou 10 bits) et le sous-échantillonnage (4:2:0 ou 4:2:2) de mes rushs
- [ ] Je connais exactement la caméra, l'espace de couleur et le profil gamma enregistrés au tournage
- [ ] Aucune LUT créative n'a été imprimée (*baked*) dans le fichier source Log
- [ ] J'ai repéré les clips RAW (métadonnées complètes) et les clips compressés à vérifier manuellement
- [ ] J'adapte mes outils si je travaille sur du 8 bits / Rec.709 (pas de Qualifier agressif ni de courbes extrêmes)
- [ ] J'ai vérifié la génération de science couleur pour les caméras qui en proposent plusieurs (ex. Blackmagic, ARRI)
