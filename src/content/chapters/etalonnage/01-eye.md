---
title: "Voir comme un étalonneur"
seoTitle: "Étalonnage vidéo pour débutant : par où commencer"
description: "Pars d'une intention, suis toujours le même ordre, méfie-toi de ton œil qui s'adapte et travaille avec des références."
slug: "voir-comme-un-etalonneur"
guide: "grading"
track: "Comprendre"
order: 1
level: 1
updated: "2026-12-26"
---

La technique s'apprend vite. Ce qui sépare un étalonnage crédible d'une image trafiquée, c'est ton regard et ton jugement. Chloé rappelle que l'étalonnage dépasse largement la maîtrise des outils et de la *color science*. [Chloé 6:20](https://youtu.be/1M2uPbBnBoE?t=380) Avant de toucher une roue, pose une intention claire.

## Partir de l'intention

Un étalonnage réussit quand il sert la scène et la photographie d'origine, sans se faire remarquer techniquement. [Chloé 9:00](https://youtu.be/1M2uPbBnBoE?t=540) Demande-toi ce que le plan raconte : chaleur, isolement, urgence, calme.

- **Respecte la lumière voulue** : sur un tournage préparé où le chef opérateur a assumé une dominante verte ou chaude, neutraliser automatiquement la balance des blancs (*white balance*) ruine son intention. [Chloé 23:40](https://youtu.be/oANK-EZ4FaM?t=1420)
- **Ne corrige à blanc que si c'est accidentel** : en documentaire, corporate ou tournage pris sur le vif (*run and gun*), où la lumière n'a pas été contrôlée, équilibre d'abord l'image. [Chloé 24:20](https://youtu.be/oANK-EZ4FaM?t=1460)
- **Adapte la palette au récit** : Chloé cite l'exemple d'un banquet ou d'un plan monochrome. Imposer un contraste peau orange / fond cyan par défaut trahit parfois la scène. [Chloé 4:00](https://youtu.be/vvzI6IIMD0g?t=240) [Chloé 7:20](https://youtu.be/gEBD2tv5JbE?t=440)
- **Moins de couleurs, plus de lisibilité** : selon le principe *less is more*, réduis les teintes parasites pour garder deux ou trois couleurs dominantes qui guident le regard. [Chloé 23:20](https://youtu.be/ITwIkrQQC7c?t=1400)

## Suivre un ordre de travail constant

En étalonnage, la hiérarchie des outils évite de casser l'image. Travaille du plus global vers le plus local :

| Étape | Portée | Rôle |
|---|---|---|
| 1. Conversion | Tout le plan | Ramener le signal caméra dans l'espace de travail |
| 2. Primaires (*primaries*) | Tout le plan | Exposition, contraste, équilibre chromatique |
| 3. Secondaires (*secondaries*) | Zone ou teinte | Corriger une peau, un mur ou une lampe |
| 4. Look et effets | Ambiance | Finir la séparation, la texture ou une vignette |

Chloé insiste pour maîtriser d'abord les corrections primaires [Chloé 15:40](https://youtu.be/oANK-EZ4FaM?t=940) et la logique rouge-vert-bleu (RVB). [Chloé 18:40](https://youtu.be/oANK-EZ4FaM?t=1120) Les secondaires servent à corriger des détails précis, pas à fabriquer toute l'image. [Chloé 32:40](https://youtu.be/1M2uPbBnBoE?t=1960) Sur un arbre de nœuds (*node tree*), place les primaires au début, les secondaires au milieu et les effets en dernier. [Chloé 52:40](https://youtu.be/K96rqXEQfjs?t=3160) Un exemple fréquent est la peau : fais d'abord des primaires propres avant de sortir un sélecteur (*qualifier*). [Chloé 46:40](https://youtu.be/K96rqXEQfjs?t=2800)

## Ton œil s'adapte et te trompe

Ton cerveau rééquilibre en permanence ce que tu regardes. C'est l'adaptation chromatique (*chromatic adaptation*) : au bout d'un moment sur une image trop jaune, elle te paraît plus neutre. La perception dépend aussi du voisinage, un phénomène appelé relativité des couleurs (*color relativity*).

![Relativité : le voisinage change ce que ton œil croit voir](diagram:relativity)

Chloé le montre en caméra : sa main paraît sombre et peu contrastée devant une feuille blanche, puis lumineuse et contrastée devant une surface noire. [Chloé 61:40](https://youtu.be/1M2uPbBnBoE?t=3700) Le niveau de signal de sa main ne change pourtant pas sur les outils de mesure (*scopes*) : seul le fond varie. [Chloé 62:20](https://youtu.be/1M2uPbBnBoE?t=3740) C'est pour cette raison qu'il faut conjuguer l'œil et les scopes, sans jamais se fier aveuglément à l'un sans l'autre.

Pour garder un regard frais :
1. Fais une pause de 5 à 10 minutes toutes les deux heures pour reposer et « recalibrer » tes yeux. Chloé conseille cette règle même si elle reconnaît peiner à la tenir sur des sessions publicitaires de quinze jours. [Chloé 63:20](https://youtu.be/ITwIkrQQC7c?t=3800)
2. Quitte régulièrement la couleur en affichant un plan neutre ou une référence connue.
3. Pour comparer avant/après, coupe tout l'étalonnage avec `Shift+D` plutôt que d'annuler tes réglages. [Manuel Resolve 21, p. 621](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf)
4. En cas de doute sur une scène longue, reviens le lendemain avant l'export final.

## Travailler avec des références

Une référence (*reference still*) fixe un cap objectif. Tu peux importer des captures de films ou de publicités dans la **Gallery** (galerie) de la page **Color**. Choisis des références tournées dans une lumière proche de tes plans : une scène nocturne au néon ne se plaque pas sur un extérieur nuageux.

Pour garder la cohérence dans ton propre montage :
1. Page **Color**, étalonne un plan représentatif par scène et fais clic droit sur le visualiseur (*viewer*) > **Grab Still** (capturer une image fixe).
2. Compare les plans voisins avec l'**Image Wipe** (volet de comparaison).
3. Sur une longue timeline, fais clic droit sur la vignette dans la **Gallery** > **Match Reference Wipe Frame** pour sauter aussitôt à l'image exacte d'où vient ta référence. [Chloé 5:40](https://youtu.be/HH7o3DLyuRc?t=340)

Garde aussi en tête la cohérence du flux : si un plan est irrémédiablement abîmé, ne fais pas une fixette dessus. Intègre-le simplement à la timeline pour que le spectateur ne décroche pas à la coupe. [Chloé 60:00](https://youtu.be/ITwIkrQQC7c?t=3600)

## Erreurs de débutant à éviter

- **Sursaturer les peaux** : c'est le défaut le plus courant relevé par Chloé, souvent copié des images très denses des réseaux sociaux, qui rend les visages orange. [Chloé 62:00](https://youtu.be/ITwIkrQQC7c?t=3720)
- **Empiler les effets avant les bases** : Chloé raconte qu'à ses débuts elle adorait les outils « brillants » comme les DCTL, puis qu'elle fait aujourd'hui presque tout avec les couleurs primaires. [Chloé 20:20](https://youtu.be/1M2uPbBnBoE?t=1220)
- **Chercher une solution miracle** : aucune LUT ni aucun préréglage ne remplace la lecture de la scène. [Chloé 67:00](https://youtu.be/K96rqXEQfjs?t=4020)
- **Juger un plan isolé** : un réglage flatteur sur une image figée peut casser le raccord avec le plan suivant.
- **Mettre des rushes de banque vus partout dans un portfolio** : Chloé déconseille les clips Log d'Artgrid dans une bande démo (*showreel*), que les clients reconnaissent immédiatement. [Chloé 37:20](https://youtu.be/ITwIkrQQC7c?t=2240)

## Contrôle

- [ ] J'ai formulé en une phrase l'émotion et l'intention du plan avant de régler
- [ ] Je sais si la dominante de couleur est volontaire ou accidentelle
- [ ] Mes corrections suivent l'ordre : conversion, primaires, secondaires, effets
- [ ] J'ai comparé mon plan à une référence dans la Gallery
- [ ] J'ai vérifié le raccord avec le plan précédent et le plan suivant
- [ ] J'ai fait une pause visuelle avant de valider le rendu
