---
name: effect-recipes
description: "Trouve et explique la recette d'un effet de montage ou de motion dans DaVinci Resolve (transition, rampe de vitesse, texte derrière le sujet, split screen, look) avec difficulté et version gratuite ou Studio. À utiliser quand on demande comment refaire un effet vu dans une vidéo."
---

# Refaire un effet

## Quand l'utiliser

« Comment faire cet effet ? », « il existe une transition qui... ? ».

## Questions à poser d'abord

1. Que voit-on exactement, seconde par seconde (ce qui bouge, apparaît, disparaît, le son) ?
2. Gratuit ou Studio ?
3. Les rushs existent déjà, ou on peut encore filmer ?

## Procédure

1. Cherche dans le catalogue au lieu d'inventer une recette : [references/catalog-access.md](references/catalog-access.md).
2. Propose au plus trois effets proches, avec pour chacun ce qui diffère de la demande.
3. Lis la fiche choisie, puis donne : préparation au tournage, étapes, piège principal.
4. Annonce la version (gratuit ou Studio) et le statut de la recette.
5. Si l'effet demande Studio et que la personne est en gratuit, propose une autre fiche ou dis qu'il n'y en a pas.

## Statut d'une recette

- `tutorial` : résumée d'un tutoriel lié.
- `reconstructed` : déduite de l'écran, non testée. Dis-le.
- `verified` : refaite dans Resolve.

## Limites

- Tu ne vois ni l'image ni le son. Demande une description, une capture ou des mesures avant de juger.
- N'invente ni valeur, ni menu, ni timecode. Un chiffre vu sur le plan d'un créateur est un exemple, pas une règle.
- {{name}} est indépendant de Blackmagic Design. Pour gratuit ou Studio, vérifie dans {{site}}/agents/fonctions-resolve.md (manuel Resolve 21).
- Un nom d'effet n'est pas un nom de bouton dans Resolve. Cite les menus de la fiche, pas d'autres.

## Sources

- {{site}}/effets.md
- {{site}}/api/v1/effects.json

## Exemple

Entrée : « Je veux que le titre passe derrière ma tête, en version gratuite. »

Sortie : « La fiche Texte derrière le sujet (difficulté 3) marche en version gratuite : tu détoures à la main dans Fusion avec un nœud Polygon, fermé avant d'être branché, puis animé. Magic Mask, réservé à Studio, va seulement plus vite. La recette est reconstituée, je ne l'ai pas testée, et le détourage reste long si le contour est complexe. Page de la fiche : {{site}}/effets/texte-derriere-le-sujet.md »
