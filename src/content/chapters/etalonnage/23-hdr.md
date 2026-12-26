---
title: "HDR : comprendre avant de livrer"
seoTitle: "HDR dans DaVinci Resolve : PQ, HLG et YouTube"
description: "Comprends PQ, HLG et les métadonnées, vérifie que ton matériel permet de livrer en HDR, puis exporte pour YouTube sans image grise ni couleurs fausses."
slug: "hdr-comprendre-avant-de-livrer"
guide: "grading"
track: "Gérer la couleur jusqu'au bout"
order: 23
level: 3
updated: "2026-12-26"
---

Le **HDR** (*High Dynamic Range*) donne plus de marge aux hautes lumières et aux couleurs vives. Les ombres et les tons moyens restent proches de ceux d'une image classique, dite **SDR**. [Manuel Resolve 21, p. 261](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf) Tu vas voir si tu peux livrer en HDR, choisir entre PQ et HLG, et contrôler ton fichier avant la mise en ligne.

Un concert est un bon candidat : les projecteurs de scène dépassent de loin ce qu'un écran SDR sait montrer. Le film ira sur YouTube.

## D'abord, peux-tu le faire ?

Réponds oui aux trois, sinon livre en SDR.

1. **DaVinci Resolve Studio.** Livrer en HDR et afficher les scopes en nits demande la version payante. [Manuel Resolve 21, p. 261](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf) Les roues *HDR*, elles, sont gratuites et servent aussi en SDR.
2. **Un écran de contrôle HDR.** On n'étalonne pas ce qu'on ne voit pas. Le manuel décrit un moniteur relié par une carte *DeckLink* ou un boîtier *UltraStudio*. [Manuel Resolve 21, p. 283](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf)
3. **Du temps pour la version SDR**, que beaucoup de spectateurs verront.

Les viewers de Resolve savent aussi afficher le HDR sur un écran d'ordinateur compatible, HDR activé dans le système, avec l'option *Use 10-bit precision in viewers if available*. [Manuel Resolve 21, p. 264](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf) Utile pour te faire une idée, pas pour valider un rendu.

## Les nits

La luminosité d'un écran se mesure en **nits**. Un écran SDR de référence monte à 100. Les écrans HDR vont beaucoup plus haut.

![Où tombent les nits sur l'échelle du signal PQ](diagram:hdr-nits)

[Table des niveaux, manuel Resolve 21, p. 263](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf)

Plus haut ne veut pas dire tout plus clair. Le blanc d'une feuille, le **blanc de référence** HDR, se place à **203 nits**. [UIT, rapport BT.2408](https://www.itu.int/dms_pub/itu-r/opb/rep/R-REP-BT.2408-9-2026-PDF-E.pdf) La marge au-dessus sert aux éclats : projecteurs, flammes, reflets.

Sur notre concert : les visages et la scène restent dans la zone habituelle, seuls les projecteurs montent. Décider jusqu'où est un choix de mise en scène, pas une règle. [Manuel Resolve 21, p. 263](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf)

## PQ, HLG et les métadonnées

| Nom | Ce que c'est | À retenir |
|---|---|---|
| **PQ** (ST.2084) | Chaque valeur désigne une luminosité précise | Un écran plus faible coupe ce qui dépasse |
| **HLG** | Courbe relative, adaptée à l'écran | Sans métadonnées, reste lisible en partie sur un écran SDR |
| **HDR10** | PQ avec une fiche fixe pour tout le film | La fiche décrit l'écran et les pics du film |
| **HDR10+, Dolby Vision** | PQ avec une fiche qui change selon les plans | Guide la conversion vers d'autres écrans |

[Manuel Resolve 21, p. 281 à 290](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf)

Deux valeurs reviennent : **MaxCLL**, le pixel le plus lumineux du film, et **MaxFALL**, l'image la plus lumineuse en moyenne.

Pour Dolby Vision, l'analyse automatique est ouverte à tous les utilisateurs de Studio, mais les retouches manuelles demandent une licence Dolby. [Manuel Resolve 21, p. 267](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf)

## Régler le projet

1. Réglages du projet, **Color Management**.
2. *Color science* : **DaVinci YRGB Color Managed**.
3. Travaille dans un grand espace, par exemple **DaVinci Wide Gamut**. Voir [RCM ou CST](/etalonnage/rcm-ou-cst).
4. *Output color space* : **PQ** (ST.2084) au niveau de pic de ton moniteur, ou **HLG** (Rec.2100 HLG). Les libellés exacts varient selon le préréglage choisi.
5. Dans les scopes, menu à trois points, style d'échelle **HDR (ST.2084/HLG)** : la forme d'onde se lit alors en nits.

[Manuel Resolve 21, p. 278 et 263](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf)

Sur un écran SDR ordinaire, une sortie PQ paraît plate et délavée. C'est normal : le signal attend un écran HDR. [Manuel Resolve 21, p. 279](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf)

## Exporter pour YouTube

YouTube demande [ces caractéristiques](https://support.google.com/youtube/answer/7126552?hl=fr) :

- primaires **Rec.2020**, matrice Rec.2020 non constante
- **PQ ou HLG**
- **10 ou 12 bits**
- 720p, 1080p, 1440p ou 2160p
- HEVC, AV1 ou VP9 conseillés, ProRes 422 ou DNxHR HQX acceptés avec des fichiers plus lourds

En PQ, le fichier doit aussi porter la description de l'écran de mastering (ST 2086), le MaxCLL et le MaxFALL. Sinon YouTube suppose un écran de référence à lui.

N'étalonne pas en P3 pour étiqueter ensuite le fichier en Rec.2020 : les couleurs ressortent sursaturées et décalées, YouTube cite cette erreur.

Après le rendu, importe le fichier dans le Media Pool, clic droit, **Generate HDR Report** : un PDF donne MaxCLL, MaxFALL et l'image du pic. [Manuel Resolve 21, p. 291](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf) Contrôle les étiquettes du fichier avec un outil comme MediaInfo.

## La version SDR

YouTube convertit lui-même le HDR en SDR pour les écrans qui en ont besoin. Regarde le résultat : mets la vidéo en non répertorié et ouvre-la sur un appareil sans HDR avant de publier. Chloé attribue l'aspect grisâtre d'un extrait promotionnel à une conversion automatique mal maîtrisée. C'est son hypothèse. [Chloé 8:20](https://youtu.be/gEBD2tv5JbE?t=500)

Si le client attend un fichier SDR, refais une passe SDR sur une copie de la timeline et contrôle-la sur un écran SDR.

## Erreurs fréquentes

| Ce que tu vois | Cause | Remède |
|---|---|---|
| Image grise dans Resolve | Signal PQ regardé sur un écran SDR | Contrôle sur un moniteur HDR |
| Couleurs criardes après mise en ligne | P3 étiqueté Rec.2020 | Sors réellement en Rec.2020 |
| Pas de badge HDR sur YouTube | Étiquettes absentes ou 8 bits | Ré-exporte en 10 bits, vérifie les étiquettes |
| Hautes lumières plates chez un spectateur | Écran plus faible que ton mastering | Garde les détails importants plus bas |
| Image fatigante, tout brille | Toute l'image poussée vers le haut | Réserve la marge aux éclats |

## Contrôle

- [ ] Studio et un écran HDR, sinon je livre en SDR
- [ ] Sortie en PQ ou HLG, gamut Rec.2020
- [ ] Fichier en 10 bits, étiquettes vérifiées
- [ ] En PQ, MaxCLL et MaxFALL présents
- [ ] Rendu SDR regardé sur un appareil sans HDR
