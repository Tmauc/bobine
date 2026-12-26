---
title: "Ce qui fait vraiment un look de film"
seoTitle: "Look de film : du tournage à l'étalonnage"
description: "La lumière, le décor et les costumes d'abord, l'étalonnage ensuite : comment préparer une scène qui a du caractère et la finir sans la maquiller."
slug: "ce-qui-fait-un-look-de-film"
guide: "grading"
track: "Selon ton projet"
order: 32
level: 2
updated: "2026-12-26"
---

Un look de film se prépare avant de filmer : la lumière, le décor, les couleurs. Tu vas voir quoi décider au tournage, puis dans quel ordre finir l'image dans Resolve.

Prenons une scène de deux minutes : une personne qui attend un appel dans sa cuisine, la nuit.

## La part que Resolve ne fera pas

Un visage éclairé de face sur le plateau reste plat ensuite. Maxime, de Pile et Face, sépare nettement les deux métiers : la lumière se fait au tournage. [Pile et Face 15:22](https://youtu.be/xOAUB4YlgPQ?t=922)

![Du plateau à la timeline : ce qui construit le look, dans l'ordre](diagram:film-look-chain)

### La lumière

L'œil va d'abord vers la zone la plus claire. [Pile et Face 2:42](https://youtu.be/xOAUB4YlgPQ?t=162) Décide donc ce qui doit l'être, et laisse le reste tomber.

- **De face**, tout se voit et le volume disparaît. [Pile et Face 5:23](https://youtu.be/xOAUB4YlgPQ?t=323)
- **De côté**, le visage prend du relief. [Pile et Face 5:56](https://youtu.be/xOAUB4YlgPQ?t=356)
- **De derrière**, un contour se détache du fond. [Pile et Face 6:46](https://youtu.be/xOAUB4YlgPQ?t=406)
- **Dure ou douce**, c'est un choix de récit, pas de qualité. [Pile et Face 8:50](https://youtu.be/xOAUB4YlgPQ?t=530)
- **Retirer** compte autant qu'ajouter : un tissu noir près du visage, côté ombre, creuse le modelé. [Pile et Face 5:15](https://youtu.be/a1wrk4YsmTU?t=315)

Dans la cuisine : une seule lampe, basse, sur le côté, et un tissu noir de l'autre.

### Le décor, les costumes, les accessoires

La couleur se choisit avant l'étalonnage : sur les murs, les vêtements, les objets et la lumière. [Pile et Face 17:40](https://youtu.be/JA1Jm4Mi_J4?t=1060) Limite-toi à deux ou trois teintes : une dominante, une seconde, un accent rare. [Pile et Face 16:32](https://youtu.be/JA1Jm4Mi_J4?t=992)

Une couleur n'a pas de sens fixe. Elle en prend avec les autres, la lumière et l'histoire. [Pile et Face 15:33](https://youtu.be/JA1Jm4Mi_J4?t=933)

Dans la cuisine : des murs verdâtres passés, un pull brun, un seul objet rouge, le téléphone. Enlève la boîte jaune posée sur l'étagère : elle coûte deux secondes au tournage et une fenêtre suivie en postproduction.

### Le cadre

De l'air ou de l'étouffement, une focale, une profondeur de champ : ces choix pèsent autant que la couleur. Voir [cadre et composition](/montage/cadre-et-composition).

## L'ordre et le temps

| Étape | Temps, à peu près |
|---|---|
| Intention, couleurs et lumière, avant le tournage | une demi-journée |
| Base et raccords | 45 min |
| Palette et tirage | 30 min |
| Visages, fenêtres, grain | 30 min |
| Relecture à froid, le lendemain | 15 min |

## Finir dans Resolve

### 1. Une base honnête

Convertis, expose, équilibre et raccorde : [correction primaire](/etalonnage/la-correction-primaire), puis [raccords](/etalonnage/raccorder-les-plans). Ne neutralise pas la chaleur de la lampe : elle fait partie de la scène.

### 2. Resserrer la palette

Regarde le vecteurscope. Une teinte isolée qui n'a pas de rôle se calme avec les courbes, le *Color Warper* ou *ColorSlice*. La bonne question de Maxime : quelle couleur retirer. [Pile et Face 20:22](https://youtu.be/JA1Jm4Mi_J4?t=1222) Voir [harmonies](/etalonnage/harmonies-de-couleurs).

### 3. Le tirage

Resolve fournit des LUT *Film Looks*, qui imitent un tirage sur pellicule. Elles attendent un signal **Rec.709 / Cineon Film Log** : dans un projet en CST, règle la conversion juste avant sur *Output Color Space* `Rec.709` et *Output Gamma* `Cineon Film Log`. **En RCM**, le projet convertirait une seconde fois après la LUT : saute ce tirage et garde ta palette. [Chloé 4:51](https://youtu.be/NBIe2u5bczc?t=291)

Pour doser, réunis la conversion et la LUT dans un **nœud composé** (*Create Compound Node*), puis baisse son **Key Output > Gain**. Si tu baisses la LUT seule, l'image tend vers le Cineon, gris et plat. [Manuel Resolve 21, p. 3465](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf) [Pile et Face 17:31](https://youtu.be/e1zZT1IX1EA?t=1051) Maxime descend autour de 50 % sur son plan. [Pile et Face 17:56](https://youtu.be/e1zZT1IX1EA?t=1076) La LUT sort déjà en Rec.709 : aucune autre conversion après elle.

*Film Look Creator* fait un travail voisin avec ses propres réglages. Il est réservé à **Studio**. [Manuel Resolve 21, p. 3630](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf) Le reste de cette page tient dans la version gratuite.

Pour sentir ce que font le contraste et une teinte dans les ombres, essaie avant de construire ton arbre :

::lab{id="grade"}

### 4. La matière, en dernier

Un grain léger, parfois un halo : les deux chemins sont dans [halation et grain](/etalonnage/halation-et-grain).

## Les pièges

**Le filtre avant le fond.** Grain, bandes noires et teinte orangée ne rachètent pas un mur blanc éclairé au plafonnier.

**Trop sombre.** L'image sera vue sur un téléphone, parfois en plein jour. Garde le visage lisible. Maxime compte les petits écrans lumineux parmi les causes d'images fades. [Pile et Face 17:25](https://youtu.be/xOAUB4YlgPQ?t=1045)

**La référence recopiée.** Une référence sert à nommer une intention : direction de la lumière, profondeur des noirs, nombre de couleurs. Ton décor n'est pas le sien.

**Tout décider plus tard.** Une caméra à grande dynamique n'éclaire rien. Choisis au tournage.

## Livraison

Exporte en suivant [livrer](/etalonnage/livrer-web-client-festival). Regarde la scène le lendemain, sur deux écrans, avec le son. Si tu remarques l'étalonnage avant le personnage, baisse le nœud composé.

## Erreurs fréquentes

| Ce que tu vois | Cause | Remède |
|---|---|---|
| Image « filtrée » mais plate | Lumière de face | Relief au tournage, sinon une fenêtre douce et modeste |
| Œil perdu dans le cadre | Zone claire sans intérêt | Baisse-la, ou retire l'objet la prochaine fois |
| Peau couleur du mur | Teinte globale trop forte | Allège, protège la peau |
| Image grise et molle | LUT baissée sans sa conversion | Nœud composé |
| Couleurs qui crient | Trop de teintes dans le décor | Calme les accents inutiles |

## Contrôle

- [ ] La zone la plus claire est celle qu'on doit regarder
- [ ] La scène tient en deux ou trois couleurs
- [ ] La base est propre sans le tirage
- [ ] La LUT reçoit du Rec.709 en Cineon Film Log
- [ ] Le visage se lit sur un téléphone
