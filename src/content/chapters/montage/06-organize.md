---
title: "Organiser et dérusher"
seoTitle: "Dérushage : trier et organiser ses rushs"
description: "Range tes fichiers, dérushe avec méthode, monte en pancake, organise les pistes et synchronise le son avant de monter."
slug: "organiser-et-derusher"
guide: "editing"
track: "Raconter"
order: 6
level: 2
updated: "2026-12-26"
---

Le **dérushage** (culling, logging) consiste à regarder toute la matière, jeter l'inutile et marquer le reste. C'est la passe la moins amusante et celle qui fait gagner le plus de temps. À la sortie, tu auras un projet rangé et une réserve de plans triés, prête à monter.

## Ranger avant d'importer

```
nom-du-projet/
  01_rushes/        un dossier par jour et par caméra
  02_audio/         voix, ambiances, sons seuls
  03_music/
  04_sfx/
  05_graphics/      titres, cartes, images
  06_project/       fichiers .drp et sauvegardes
  07_exports/       v0, v1, final
```

- Ne renomme et ne déplace plus les fichiers après l'import : le logiciel perdrait le lien (**média hors ligne**).
- Importe les dossiers déjà nommés pour obtenir directement les mêmes chutiers (**bins**). [Jack 26:00](https://youtu.be/kdEo0YxzmD8?t=1560)
- Garde un **modèle de projet** avec pistes nommées, titres, bruitages favoris et réglages. [Jack 4:38](https://youtu.be/S9OYXrZ69rU?t=278)

### Proxys (proxy media)
Des copies légères des rushs, pour monter sans saccades. L'export repart des originaux. Utiles avec du H.265, de la 4K, des fichiers de téléphone ou un ordinateur qui peine. Dans le Media Pool, un clic droit sur les clips lance leur génération, et le format se choisit dans les réglages du projet. [Manuel Resolve 21, p. 213](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf) Les réglages pas à pas sont dans [un montage fluide](/montage/un-montage-fluide-sur-une-machine-modeste).

## Méthode de dérushage

1. **Tout regarder une fois**, en vitesse accélérée si besoin, sans monter.
2. **Couper le superflu**. Jack dit enlever 90 % du superflu dès ce premier passage. [Jack 3:24](https://youtu.be/S9OYXrZ69rU?t=204)
3. **Colorer** ce qui reste selon sa fonction.
4. **Mettre de côté les phrases fortes**, cinq à dix, pour écrire l'ouverture. [Jack 21:40](https://youtu.be/kdEo0YxzmD8?t=1300) Et celles qui serviront mieux ailleurs qu'à leur place d'origine. [Jack 0:36](https://youtu.be/NXCVRBdNyVk?t=36)
5. **Noter les manques** : quelle image, quelle phrase faudra-t-il trouver ?

### Code couleur
Celui de Jack, à adapter [Jack 3:30](https://youtu.be/S9OYXrZ69rU?t=210) :

| Couleur | Contenu |
|---|---|
| Violet | B-roll |
| Bleu-vert | Matière pour l'introduction |
| Orange | Drone |
| Beige | Hésitation |
| Pourpre | Point d'entrée d'un segment |
| Rouge | Important |

Choisis les couleurs que tu veux, mais garde **toujours le même code** d'un projet à l'autre.

### Notation rapide
- **3** : je le veux absolument
- **2** : utile si besoin
- **1** : seulement pour dépanner

Avec beaucoup de rushs, monte d'abord uniquement les 3.

**D'un projet à l'autre** : Loris garde ses éléments récurrents dans le dossier **Master** des **Power Bins** (des chutiers communs à tous les projets) [Loris 4:10](https://youtu.be/CdvfWQWmd_4?t=250), enregistre ses réglages de projet en préréglages [Loris 2:01](https://youtu.be/CdvfWQWmd_4?t=121) et duplique une timeline modèle [Loris 6:07](https://youtu.be/CdvfWQWmd_4?t=367).

## Monter en pancake

![Montage en pancake : la réserve au-dessus, le montage en dessous](diagram:pancake)

Deux timelines l'une au-dessus de l'autre : en haut la réserve triée, en bas le montage. Tu fais descendre les meilleurs morceaux. Jack s'en sert pour sortir de l'ordre chronologique. [Jack 2:24](https://youtu.be/YDOmFWMfZ4E?t=144)
- **Resolve** : dans les options d'affichage de la timeline, active *Stacked Timelines*, puis le bouton *Add Timeline* à droite des onglets pour placer la réserve au-dessus du montage. [Manuel Resolve 21, p. 878](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf)
- **Quand** : beaucoup de matière, récit à construire au montage.
- **Erreur fréquente** : une réserve non triée. Le pancake déplace alors le désordre.

## Organisation des pistes

![Organisation des pistes : une piste, une fonction](diagram:tracks)

Une piste, une fonction. Les pistes vidéo se nomment V1, V2 et les pistes son A1, A2. Jack réserve A1 à A4 aux voix, A5 à A8 aux bruitages, A9 et A10 à la musique. [Jack 1:36](https://youtu.be/S9OYXrZ69rU?t=96)
- **Avantage** : tu règles toute une famille de sons d'un seul geste.
- **Vidéo** : V1 récit principal, V2 B-roll, V3 incrustations, V4 titres.

## Synchroniser le son
Sélectionne la vidéo et l'enregistrement externe dans le Media Pool, puis lance la synchronisation automatique par forme d'onde. Pour deux micros légèrement décalés, affine plus finement qu'à l'image près sur la page **Fairlight**, la page son. [Jack 0:06](https://youtu.be/S9OYXrZ69rU?t=6) Avec plusieurs caméras, fabrique plutôt un [clip multicaméra](/montage/monter-a-plusieurs-cameras).

## Prêt à monter

- [ ] Rushs copiés en trois exemplaires
- [ ] Cadence de la timeline réglée avant le premier clip
- [ ] Proxys créés si la lecture saccade
- [ ] Clips colorés selon le code
- [ ] Phrases fortes isolées
- [ ] Pistes nommées
