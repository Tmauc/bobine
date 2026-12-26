---
title: "Fusion sans peur"
seoTitle: "Fusion pour débuter : un premier titre animé"
description: "Comprends les nœuds, crée un premier titre animé, fais-le passer derrière un objet avec un masque, et sache quand rester sur la page Edit."
slug: "fusion-sans-peur"
guide: "editing"
track: "Resolve pas à pas"
order: 25
level: 3
updated: "2026-12-26"
---

À la fin, tu auras fabriqué un titre qui grandit à l'écran, puis qui se cache derrière un objet de l'image.

L'exemple est inventé : un plan fixe de l'atelier de poterie, caméra sur trépied, un pot au premier plan et le mot « TOURNER » au mur. Rien de ce chapitre n'est marqué « Studio Version Only » dans le manuel.

## Quand rester sur Edit

Pour un fondu, une transition, une incrustation, une image dans l'image, un ralenti ou un bandeau de nom, la page Edit va plus vite. Fusion devient utile au-delà de deux ou trois couches, sur fond vert, pour remplacer un ciel ou retirer un objet. [Manuel Resolve 21, p. 1320](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf) Un titre simple se fait aussi sur Edit avec le générateur *Text+*, réglable dans l'Inspecteur. [Manuel Resolve 21, p. 1223](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf) Voir [textes et habillage](/montage/textes-et-habillage).

## Lire les nœuds

Un **nœud** (node) est une boîte qui fait une seule chose : lire une image, écrire du texte, superposer. Les traits disent dans quel sens l'image circule. Ici, la position des boîtes à l'écran ne compte pas, seul le branchement compte. [Manuel Resolve 21, p. 1446](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf)

![Deux montages de nœuds : titre, puis titre derrière un objet](diagram:fusion-title-nodes)

- **MediaIn1** : ton plan. **MediaOut1** : ce qui retourne dans la timeline.
- **Merge** : superpose deux images. L'entrée orange est le fond, la verte ce qui passe devant. [Manuel Resolve 21, p. 1449](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf)
- Les flèches d'un nœud sont ses entrées, le carré sa sortie. [Manuel Resolve 21, p. 1348](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf)

## 1. Ouvrir le plan

1. Sur la page Edit, place la tête de lecture sur le plan.
2. Clique sur la page **Fusion**. [Manuel Resolve 21, p. 1320](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf) Tu vois *MediaIn1* relié à *MediaOut1*, les viewers en haut, l'Inspecteur à droite.
3. Clique sur *MediaOut1*, puis appuie sur **2** : il s'affiche dans le viewer de droite. [Manuel Resolve 21, p. 1500](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf)

**L'image paraît plate et grise ?** Ton plan est en log. Fusion passe avant l'étalonnage, c'est normal. [Manuel Resolve 21, p. 1373](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf) Maxime applique une LUT dans le viewer pour s'y repérer, sans toucher au rendu. [Pile et Face 55:40](https://youtu.be/4EkjNoUMG6k?t=3340)

## 2. Poser un titre

1. Ouvre l'*Effects Library* et cherche *Text+*.
2. Tire-le sur le trait entre *MediaIn1* et *MediaOut1*. Un *Merge1* se crée tout seul, ton plan en fond, le texte devant. [Manuel Resolve 21, p. 1450](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf)
3. Clique sur le nœud *Text+*. Dans l'Inspecteur, écris « TOURNER » dans le champ *Styled Text*. [Manuel Resolve 21, p. 2433](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf)
4. Règle police, couleur et taille.

**Le texte ne s'affiche pas ?** Vérifie que le viewer montre *MediaOut1* et que *Text+* arrive sur l'entrée **verte** du Merge. Pour ajouter un nœud au clavier : Maj + Espace, tape son nom, Entrée. [Manuel Resolve 21, p. 1348](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf)

## 3. L'animer

Une **image clé** (keyframe) fixe la valeur d'un réglage à un instant. Resolve calcule ce qu'il y a entre deux.

1. Sélectionne *Text+*.
2. Place la tête de lecture de la barre de temps au début.
3. Baisse *Size* à une valeur petite.
4. Clique sur le losange gris à droite de *Size*. Il devient orange. [Manuel Resolve 21, p. 1558](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf)
5. Avance d'une vingtaine d'images.
6. Monte *Size* à la taille voulue. Une deuxième image clé se pose seule. [Manuel Resolve 21, p. 1558](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf)
7. Appuie sur Espace. La première lecture peut saccader, le temps que les images se calculent. [Manuel Resolve 21, p. 1345](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf)

**Rien ne bouge ?** Le losange n'était pas orange avant le changement : recommence à la première image.

Pour adoucir le départ et l'arrivée, ouvre l'éditeur de courbes par le bouton *Spline*, coche le paramètre, sélectionne tous les points et fais **Maj + S** (*Smooth*). [Manuel Resolve 21, p. 1599](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf) Maxime montre ce lissage sur un bandeau de nom. [Pile et Face 61:20](https://youtu.be/4EkjNoUMG6k?t=3680)

## 4. Cacher le texte derrière le pot

L'astuce : remettre le plan par-dessus le texte, mais seulement là où se trouve le pot.

1. Sélectionne *Merge1*, puis clique sur le bouton *Merge* de la barre d'outils. *Merge2* se place à la suite. [Manuel Resolve 21, p. 1345 et 1347](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf)
2. Tire un trait depuis le carré de *MediaIn1* jusqu'à l'entrée **verte** de *Merge2*. Une sortie peut servir plusieurs fois. [Manuel Resolve 21, p. 1448](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf) Le texte disparaît : le plan le recouvre entièrement.
3. Clique dans le vide de l'éditeur de nœuds, puis sur le bouton *Polygon*. Un nœud libre apparaît.
4. Tire sa sortie sur le corps de *Merge2* : il se branche sur l'entrée de masque. [Manuel Resolve 21, p. 1443](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf)
5. Avec *Polygon* sélectionné, clique dans le viewer pour faire le tour du pot, point par point.
6. Reclique sur le premier point pour fermer la forme. Le texte réapparaît, sauf derrière le pot. [Manuel Resolve 21, p. 1784](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf)
7. Ajoute un peu de *Soft Edge* dans l'Inspecteur, pour un bord moins découpé. [Manuel Resolve 21, p. 2541](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf)

**Le bord dépasse ?** Déplace les points. Le masque *Polygon* s'anime tout seul : une image clé est créée à l'instant où tu l'ajoutes, et toute retouche faite à un autre instant en crée une nouvelle. [Manuel Resolve 21, p. 2529](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf) Sur un plan fixe, retouche à la première image.

**Le pot bouge ?** Ce montage ne suffit plus : il faut suivre l'objet image par image ou avec un traqueur. Choisis un plan fixe pour commencer.

## Revenir au montage

Clique sur la page **Edit**. Le plan porte un badge Fusion et montre le titre. [Manuel Resolve 21, p. 1320](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf) S'il saccade, vois [un montage fluide](/montage/un-montage-fluide-sur-une-machine-modeste).

## Erreurs fréquentes

| Ce que tu vois | Cause | Remède |
|---|---|---|
| Écran noir | Un nœud n'est plus relié à *MediaOut1* | Rebranche la chaîne |
| Texte disparu après *Merge2* | Masque pas encore branché ou fermé | Branche *Polygon* sur l'entrée de masque, ferme la forme |
| Le masque se déforme pendant le plan | Retouché à un autre instant | Supprime ces images clés |
| Titre présent dans Fusion, absent sur Edit | La chaîne ne finit pas sur *MediaOut1* | Relie le dernier Merge à *MediaOut1* |
| Animation brusque | Courbe droite | Lisse les points dans *Spline* |

## À cocher

- [ ] Je sais dire ce que fait chaque nœud de mon montage
- [ ] Le texte est devant le fond et derrière le pot
- [ ] L'animation commence à la première image
- [ ] Le bord du masque ne saute pas aux yeux à vitesse normale
- [ ] La timeline montre le résultat sur la page Edit
