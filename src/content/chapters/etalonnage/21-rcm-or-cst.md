---
title: "RCM ou CST : choisir ta gestion de couleur"
seoTitle: "RCM ou CST : choisir sa gestion de couleur"
description: "Choisis en quatre questions entre la gestion de couleur du projet (RCM) et le nœud Color Space Transform (CST), règle la méthode retenue et vérifie qu'aucun plan n'est converti deux fois."
slug: "rcm-ou-cst"
guide: "grading"
track: "Gérer la couleur jusqu'au bout"
order: 21
level: 2
updated: "2026-12-26"
---

Deux méthodes convertissent les images de tes caméras. Tu vas choisir la bonne pour ton projet, la régler, et repérer un plan converti deux fois ou pas du tout. Si les mots *Log*, *Rec.709* ou *DaVinci Wide Gamut* ne te disent rien, lis d'abord [gérer les couleurs](/etalonnage/gerer-les-couleurs).

Trois appareils pour une seule vidéo, dans un atelier de poterie. Une Sony filme le plan large en S-Log3, une Panasonic les gros plans en V-Log, un téléphone ajoute des détails en image normale. Destination : le web.

## La différence

**RCM** (*Resolve Color Management*) convertit depuis les réglages du projet. **CST** (*Color Space Transform*) convertit dans l'arbre de nœuds, là où tu le poses.

![Avec RCM la conversion est dans le projet, avec CST elle est dans les nœuds](diagram:rcm-vs-cst)

La qualité est la même : les deux font les mêmes calculs, et gardent les valeurs hors limites qu'une LUT écrêterait. [Manuel Resolve 21, p. 232](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf) Les deux sont dans la version gratuite. [Manuel Resolve 21, p. 3610](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf)

## Quatre questions pour choisir

| Ta situation | Prends | Pourquoi |
|---|---|---|
| Une destination, des rushs RAW ou bien étiquetés, pas le temps | **RCM** | Resolve reconnaît les fichiers et tu n'ajoutes aucun nœud |
| Tu montes, quelqu'un d'autre ou personne n'étalonne | **RCM** | Les rushs Log sont normalisés dès la page Edit |
| Une LUT film qui attend du Cineon, ou des allers-retours entre espaces | **CST** | Chaque nœud choisit sa sortie |
| Tu veux voir la conversion, la copier, l'expliquer à un collègue | **CST** | Elle est dans l'arbre de nœuds |

Chloé résume pareil : la méthode projet fait gagner beaucoup de temps [Chloé 6:20](https://youtu.be/fmkjoH-M64A?t=380), les nœuds donnent plus de liberté, par exemple pour passer en Cineon avant une LUT film. [Chloé 10:00](https://youtu.be/fmkjoH-M64A?t=600)

Décide **avant le premier réglage**. Le manuel prévient : changer l'espace de travail (*Timeline color space*) après coup modifie tous les étalonnages construits dessus. Changer l'espace de sortie, lui, reste possible. [Manuel Resolve 21, p. 242](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf)

Pour la poterie : une destination, aucune LUT film, trois sources à reconnaître. Ce sera RCM.

**Tu débutes ?** Prends RCM et garde-le jusqu'au bout du projet. Les autres chapitres montrent souvent des nœuds `IN` et `OUT` : ils servent à la voie CST. En RCM, saute-les et fais tout le reste.

## Voie 1 : RCM

1. Ouvre les réglages du projet (engrenage en bas à droite), onglet **Color Management**.
2. *Color science* : **DaVinci YRGB Color Managed**.
3. Au plus simple, garde **Automatic color management**, choisis *Color processing mode* **SDR** et une sortie dans *Output color space*.
4. Pour choisir toi-même, décoche la case et prends le préréglage **DaVinci Wide Gamut**, ou **Custom** si tu veux tous les réglages. Dans ce cas, Chloé met *Timeline working luminance* sur **HDR 1000**, suffisant tant que tu n'exportes pas en HDR. [Chloé 6:40](https://youtu.be/MiMwtmvNKOc?t=400)
5. Enregistre.

[Manuel Resolve 21, p. 237 et 238](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf)

### Vérifier ce que Resolve a deviné

C'est l'étape qu'on saute. Pour chaque fichier, Resolve cherche l'espace d'entrée (*Input Color Space*) dans cet ordre [Manuel Resolve 21, p. 235](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf) :

1. fichier RAW : les données du fabricant, que tu ne peux pas remplacer
2. sinon, les métadonnées de couleur du fichier
3. sinon, une valeur par défaut du projet, *Rec.709 Gamma 2.4* avec les préréglages
4. et ton choix manuel, qui passe devant les points 2 et 3

Le piège est au point 3. Un plan Log sans étiquette est traité comme une image normale : il reste gris et plat. Chloé le montre avec une Sony FX3, que Resolve avait classée dans l'espace par défaut du projet. [Chloé 9:00](https://youtu.be/MiMwtmvNKOc?t=540)

Le remède : dans le Media Pool, sélectionne les plans de la même caméra, clic droit, **Input Color Space**, puis le bon couple. Sur la page Color, le même menu est au clic droit sur la vignette. [Manuel Resolve 21, p. 236](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf)

Pour la poterie : S-Gamut3.Cine et S-Log3 sur les plans Sony, V-Gamut et V-Log sur les plans Panasonic. Le téléphone en image normale reste en Rec.709.

### Un plan qui doit échapper à la règle

Sur la page Color, clic droit sur sa vignette puis **Bypass Color Management**. Ce plan sort de RCM, et tu le convertis à la main avec un CST. [Manuel Resolve 21, p. 251](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf) C'est la seule façon propre de mélanger les deux méthodes.

## Voie 2 : CST

1. Dans **Color Management**, *Color science* : **DaVinci YRGB**. Espace de travail : **DaVinci WG / Intermediate**. Sortie : celle de ta destination.
2. Page Color, dépose **Color Space Transform** (effets *Resolve FX Color*) sur un premier nœud, que tu nommes `IN`.
3. Règle les quatre menus : *Input Color Space* et *Input Gamma* de la caméra, *Output Color Space* et *Output Gamma* en DaVinci Wide Gamut et Intermediate. *Tone Mapping* sur **None**, comme Chloé dans sa démonstration. [Chloé 9:40](https://youtu.be/NBIe2u5bczc?t=580)
4. Termine par un nœud `OUT`, de DaVinci vers ta sortie, avec *Tone Mapping* sur **DaVinci**. Des couleurs de néon se bouchent ? Passe *Gamut Mapping* sur **Saturation Mapping**. [Manuel Resolve 21, p. 3614](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf)
5. Travaille toujours entre les deux.

[Manuel Resolve 21, p. 2192 et 2193](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf)

### Ne pas répéter `IN` sur cent plans

Fais un groupe par caméra, avec `IN` en **Group Pre-Clip** et `OUT` en **Group Post-Clip**. [Chloé 5:40](https://youtu.be/WNyK-KSjyDQ?t=340) [Chloé 7:20](https://youtu.be/WNyK-KSjyDQ?t=440) Le réglage plan par plan reste en **Clip**, entre les deux. La création d'un groupe est décrite dans [l'arbre de nœuds](/etalonnage/construire-un-arbre-de-noeuds).

## Le contrôle qui évite le désastre

Pose la tête de lecture sur un plan de chaque caméra, scopes ouverts.

- **Gris, noirs hauts, couleurs éteintes** : le plan n'est pas converti.
- **Contraste dur, noirs collés, couleurs criardes** : il est converti deux fois, ou une image normale est déclarée en Log.

En CST, clique sur le numéro du nœud `IN` pour le couper (**Cmd + D** sur Mac, **Ctrl + D** sous Windows) : l'image doit devenir plate. Si elle reste normale, RCM est resté actif ou le fichier n'était pas en Log. [Manuel Resolve 21, p. 3454](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf)

## Erreurs fréquentes

| Ce que tu vois | Cause | Remède |
|---|---|---|
| Un seul plan reste gris en RCM | Fichier sans métadonnées | Choisis son *Input Color Space* |
| Tous les plans sont trop durs | RCM actif et nœud `IN` en même temps | Repasse en *DaVinci YRGB*, ou retire les CST |
| Le plan du téléphone est délavé | Image normale étiquetée Log | Remets-le en Rec.709 |
| Tous les réglages ont bougé | Espace de travail changé en route | Reviens à l'ancien réglage |
| Une LUT film écrase l'image | Elle attend un autre espace | Passe par un CST vers l'espace demandé |

## Contrôle

- [ ] J'ai choisi la méthode avant de toucher une roue
- [ ] Chaque caméra a son espace d'entrée, vérifié à l'écran
- [ ] Il n'y a pas RCM et CST d'entrée sur le même plan
- [ ] En CST, `IN` et `OUT` sont rangés dans les groupes
- [ ] J'ai contrôlé un plan de chaque caméra avec les scopes

Ces trois caméras n'ont pas encore le même rendu : la suite est dans [raccorder plusieurs caméras](/etalonnage/raccorder-plusieurs-cameras).
