---
title: "Linéaire et Log : ce que fait vraiment chaque roue"
seoTitle: "Linéaire ou Log dans DaVinci Resolve : Gain et Offset"
description: "Pourquoi Gain ouvre comme un diaphragme en linéaire et Offset en Log, avec un calcul sur quatre tons, un schéma et les cas où s'en servir."
slug: "lineaire-et-log"
guide: "grading"
track: "Comprendre"
order: 20
level: 2
updated: "2026-12-26"
---

La même roue ne fait pas la même chose selon la façon dont l'image est écrite. Au bout de cette page, tu sauras pourquoi, et quelle roue tourner pour ouvrir d'un diaphragme.

Un **diaphragme** (*stop*) double la lumière, ou la divise par deux. Ouvrir d'un diaphragme au tournage double **toute** la lumière, des ombres au ciel. C'est ce qu'on cherche à imiter.

## Deux façons d'écrire la même lumière

- **Linéaire** : le nombre suit la lumière. Deux fois plus de lumière, nombre doublé.
- **Log** : le nombre suit les diaphragmes. Chaque doublement ajoute la même marche.

Prenons quatre tons espacés d'un diaphragme, avec une échelle Log simplifiée qui avance d'un à chaque marche.

| Ton | Noir pur | A | B | C | D |
|---|---|---|---|---|---|
| Lumière (linéaire) | 0 | 1 | 2 | 4 | 8 |
| Log simplifié | | 0 | 1 | 2 | 3 |

Deux calculs suffisent. **`Gain` multiplie** : le noir reste à sa place, les valeurs hautes bougent le plus. **`Offset` ajoute** la même quantité partout. [Manuel Resolve 21, p. 3203 et 3204](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf)

## Le calcul

![Quatre tons après Gain ou Offset, en linéaire puis en Log](diagram:linear-log-wheels)

**En linéaire, `Gain` de 2.** Les tons passent à 2, 4, 8, 16. Tout a doublé, le noir vaut toujours 0 : c'est exactement un diaphragme.

**En linéaire, `Offset` de 1.** Les tons passent à 2, 3, 5, 9. Le ton A a doublé, le ton D n'a presque pas bougé. Le noir vaut 1 : il a pris la place du ton A. L'image se voile.

**En Log, `Offset` de 1.** Les nombres passent à 1, 2, 3, 4. Relis-les en lumière : 2, 4, 8, 16. Le même résultat qu'un `Gain` en linéaire. **Ajouter en Log, c'est multiplier la lumière.**

**En Log, `Gain` de 2.** Les nombres passent à 0, 2, 4, 6, donc la lumière à 1, 4, 16, 64. Les écarts entre les tons ont doublé : tu as durci le contraste, pas ouvert le diaphragme.

## La vraie courbe

La courbe *DaVinci Intermediate* place le gris à 18 % vers 0,336, et chaque diaphragme au-dessus ajoute environ 0,07. [Blackmagic, Wide Gamut Intermediate](https://documents.blackmagicdesign.com/InformationNotes/DaVinci_Resolve_17_Wide_Gamut_Intermediate.pdf) Près du noir, les marches se resserrent. `Offset` y ouvre donc plus qu'un diaphragme : il se comporte **presque** comme un diaphragme, mais décolle un peu les noirs profonds.

C'est pourquoi la palette *HDR* a sa commande *Global*, qui ouvre en retenant le noir au niveau *Black Offset*. [Manuel Resolve 21, p. 3220](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf)

## Ce que fait chaque roue

| Roue | Dans un nœud en Log | Dans un nœud en linéaire |
|---|---|---|
| `Offset` | Presque un diaphragme, ou une balance des blancs | Ajoute ou retire un voile de lumière |
| `Gain` | Change le contraste, surtout en haut | Diaphragme exact, balance des blancs |
| `Lift` | Pose le niveau des noirs | Difficile à doser |
| `Gamma` | Éclaircit ou assombrit les tons moyens | N'agit plus sur les mêmes tons |
| *HDR* `Global` | Ouvre en retenant les noirs | Pas utile ici : `Gain` suffit |

En linéaire, le gris moyen se trouve à 18 % de l'échelle. Presque toutes tes ombres sont tassées en dessous : les zones de `Lift` et de `Gamma` ne tombent plus où ton œil les attend. Règle-les dans un nœud normal.

## Passer un nœud en linéaire

1. Page **Color**, ajoute un nœud série (`Option + S`, `Alt + S` sous Windows).
2. Clic droit sur le nœud, *Gamma > Linear*. [Chloé 12:00](https://youtu.be/qj9dA6-gP6k?t=720)
3. Tourne la molette maîtresse sous `Gain`.
4. Surveille la [forme d'onde](/etalonnage/lire-les-scopes) : le noir reste posé, le reste s'ouvre.

Le nœud ne convertit juste que si Resolve sait ce qu'il reçoit : règle d'abord ta [gestion de couleur, RCM ou CST](/etalonnage/rcm-ou-cst). Ces réglages sont dans la version gratuite, palette HDR comprise. [Manuel Resolve 21, p. 3215](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf)

## Quand t'en servir

- **Un plan sous-exposé ou surexposé**, à corriger comme au tournage : linéaire et `Gain`, ou *Global* en Log.
- **Une dominante due à l'éclairage** : multiplier chaque couche en linéaire se comporte comme un filtre sur la lumière.
- **Un voile uniforme** (reflet dans l'objectif, vitre) : c'est de la lumière ajoutée. Retire-la avec un `Offset` négatif en linéaire, par petites touches.
- **Un contraste, un look** : reste dans un nœud normal. La méthode est dans [la correction primaire](/etalonnage/la-correction-primaire).

## Erreurs fréquentes

| Ce que tu vois | Cause probable | Remède |
|---|---|---|
| Noirs gris et image délavée | `Offset` sur un nœud linéaire pour ouvrir | Remets-le à zéro, prends `Gain` |
| Contraste qui explose en ouvrant | `Gain` sur un nœud en Log | `Offset` ou *HDR* `Global` |
| `Lift` devenu très brutal | Nœud resté en linéaire | Fais ce réglage dans un autre nœud |
| Résultat étrange dès le passage en linéaire | Signal mal décrit ou converti deux fois | Vérifie la gestion de couleur |

## Contrôle

- [ ] Je peux dire si mon nœud travaille en Log ou en linéaire
- [ ] J'ouvre avec `Gain` en linéaire, avec `Offset` ou `Global` en Log
- [ ] Mes noirs n'ont pas bougé quand je voulais seulement ouvrir
- [ ] Le nœud linéaire ne sert qu'à ce réglage, et je l'ai nommé
