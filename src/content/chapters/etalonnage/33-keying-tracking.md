---
title: "Suivre, isoler, incruster"
seoTitle: "Tracking et fond vert dans la page Color"
description: "Fais suivre une fenêtre à un visage, isole une couleur ou une personne, et remplace un fond vert dans la page Color."
slug: "suivre-isoler-incruster"
guide: "grading"
track: "Selon ton projet"
order: 33
level: 3
updated: "2026-12-26"
---

Une correction doit suivre le sujet, et un fond vert disparaître sans bords qui grésillent. Tu vas apprendre les deux, avec les remèdes quand le suivi décroche.

Deux plans pour ce chapitre : une courte présentation sur fond vert, puis un plan de rue où le visage passe à l'ombre et où la veste doit changer de couleur.

## Ce que tu reçois, et l'ordre

Regarde chaque plan en lecture avant de choisir l'outil.

| Besoin | Outil | Temps, à peu près, pour un plan simple |
|---|---|---|
| Éclaircir un visage qui bouge | Fenêtre et tracker | 5 min |
| Changer une couleur nette | *Qualifier* | 10 min |
| Détacher une personne sans fond uni | *Magic Mask* (**Studio**) | 15 min |
| Remplacer un fond vert | *Qualifier 3D* et sortie alpha | 30 min |

Des cheveux fins, un fond plissé ou un sujet caché à moitié multiplient ces temps.

Corrige d'abord exposition et balance : un masque se tire sur une image saine. Ne touche plus ensuite aux nœuds placés avant lui, sinon sa sélection change.

## Suivre avec une fenêtre

1. Place la tête de lecture là où le sujet se voit le mieux.
2. Palette **Window**, pose un cercle sur le visage, adoucis le bord.
3. Lance le suivi vers l'avant avec **Cmd + T** / **Ctrl + T**, puis vers l'arrière avec **Option + T** / **Alt + T**. Les mêmes commandes sont dans *Color > Tracker*.
4. Relis le plan en entier.

La fenêtre suit la position, la taille et la rotation de ce qu'elle entoure. [Manuel Resolve 21, p. 3367 et 3368](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf)

**Quand ça décroche** :

- Suis une plus petite partie, puis agrandis la fenêtre : le suivi déjà fait ne change pas. [Manuel Resolve 21, p. 3369](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf)
- Passe en mode **Frame** et replace la fenêtre image par image sur le passage difficile. [Manuel Resolve 21, p. 3370](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf)
- Le sujet disparaît derrière un poteau : anime **Key Output > Gain** de 1 à 0. La correction s'efface avec la fenêtre. [Manuel Resolve 21, p. 3369](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf)

*IntelliTrack*, un suiveur de points assisté par IA, est réservé à **Studio**. [Manuel Resolve 21, p. 3375](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf)

## Isoler

**Une couleur.** Palette **Qualifier**, prélève la veste, puis affiche la sélection avec **Maj + H**. [Manuel Resolve 21, p. 3308](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf) Nettoie avec *Denoise* et un très léger *Blur Radius*. Trop de flou dessine un halo autour du sujet. [Manuel Resolve 21, p. 3317 et 3318](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf) Limite la sélection avec une fenêtre suivie si la même couleur existe ailleurs dans le décor.

**Une personne.** *Magic Mask* est réservé à **Studio**. Dans sa palette, clique sur le sujet (point bleu), puis sur ce qu'il faut exclure (point rouge), et lance le suivi. Les pinceaux corrigent quelques images. [Manuel Resolve 21, p. 3339 à 3341](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf) Chloé obtient avec cette version des sélections qui incluent les reflets dans un miroir. [Chloé 3:12](https://youtu.be/Z2tyZq12pAY?t=192)

En version gratuite, reste sur une fenêtre suivie, plus large et très douce. Pour la peau, lis d'abord [la peau](/etalonnage/la-peau).

## Incruster un fond vert

Monte le décor sur la piste **V1** et le plan sur fond vert au-dessus, en **V2**.

![Préparer, tirer la clé, la brancher sur la sortie alpha](diagram:green-screen-nodes)

1. Page Color, sélectionne le plan du dessus. Clic droit dans le fond de l'éditeur de nœuds, **Add Alpha Output**.
2. Le nœud 1 prépare l'image, par exemple la conversion d'un Log. **En RCM**, elle est déjà faite.
3. Ajoute un nœud série et relie sa **sortie de clé** à l'*Alpha Output*.
4. Sur ce nœud, ouvre le *Qualifier* en mode **3D** et trace un trait sur le vert.
5. Coche **Invert** : le vert devient transparent.
6. Coche **Despill** pour retirer le reflet vert sur les bords et la peau.
7. Projecteurs ou bords du studio dans le champ ? Entoure le sujet d'une fenêtre qui les exclut, et fais-la suivre s'il se déplace.

[Manuel Resolve 21, p. 3513 et 3514](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf)

Le mode 3D par défaut, *Flat*, est celui que le manuel recommande pour un fond vert ou bleu. [Manuel Resolve 21, p. 3313](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf) Tout cela se fait en version gratuite. [Blackmagic, fonctions Studio](https://documents.blackmagicdesign.com/SupportNotes/DaVinci_Resolve_Studio_Features.pdf) Si le résultat ne suffit pas, la page Fusion a un incrusteur dédié, *Delta Keyer*. [Manuel Resolve 21, p. 2561](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf) Voir [Fusion sans peur](/montage/fusion-sans-peur).

### Faire croire au décor

La clé n'est que la moitié. Corrige le personnage sur un nœud ajouté après le nœud 2 : même direction de chaleur que le décor, noirs à la même hauteur. Une lumière venant de gauche sur la personne et de droite dans le décor se verra toujours : choisis le décor selon le tournage.

## Les pièges

**Le masque vu à l'arrêt.** Un bord parfait sur une image peut grésiller en lecture. Juge en mouvement.

**Le vert mal éclairé.** Des plis et des zones sombres obligent à élargir la sélection, qui finit par mordre le sujet. Cinq minutes d'éclairage en évitent trente de retouche.

**Le fichier compressé.** En 8 bits, les bords se découpent en plaques. Filme le fond vert dans la meilleure qualité que ta caméra propose.

## Livraison

Le composite se voit sur la page Edit comme sur la page Color. Exporte normalement, puis relis le fichier image par image sur les passages à cheveux ou à mouvement rapide. Garde le projet et les deux fichiers d'origine : changer de décor plus tard ne demandera que de remplacer la piste V1. Les réglages d'export sont dans [livrer](/etalonnage/livrer-web-client-festival).

## Erreurs fréquentes

| Ce que tu vois | Cause | Remède |
|---|---|---|
| Sujet transparent, fond vert visible | Clé non inversée | Coche *Invert* |
| Liseré vert autour des cheveux | Reflet du fond | *Despill*, puis adoucis |
| Rien ne devient transparent | Alpha Output non relié | Relie la sortie de clé |
| Fenêtre qui reste en arrière | Suivi lancé dans un seul sens | Suis aussi vers l'arrière |
| Visage qui change quand tu corriges en amont | Sélection tirée après ce nœud | Corrige après le masque |

## Contrôle

- [ ] Chaque masque a été vu en lecture sur tout le plan
- [ ] Les bords ne portent ni halo ni liseré vert
- [ ] Aucune fenêtre ne reste après la sortie du sujet
- [ ] Personnage et décor ont les mêmes noirs
- [ ] L'export a été contrôlé sur les passages rapides
