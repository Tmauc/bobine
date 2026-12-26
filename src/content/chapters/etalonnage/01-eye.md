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

Étalonner, c'est régler la lumière et les couleurs d'un film pour servir ce qu'il raconte. Ce chapitre t'apprend à poser une intention, à travailler dans le bon ordre et à te méfier de tes propres yeux. Pour Chloé, ce métier dépasse largement la maîtrise des outils. [Chloé 6:20](https://youtu.be/1M2uPbBnBoE?t=380)

## Partir de l'intention

Un étalonnage réussit quand il sert la scène et la photographie d'origine, sans se faire remarquer techniquement. [Chloé 9:11](https://youtu.be/1M2uPbBnBoE?t=551) Demande-toi ce que le plan raconte : chaleur, isolement, urgence, calme. Écris-le en une phrase.

- **Respecte la lumière voulue** : sur un tournage préparé où le chef opérateur a assumé une dominante verte ou chaude, neutraliser automatiquement la [balance des blancs](/glossaire/balance-des-blancs) (*white balance*, le réglage qui rend un blanc vraiment blanc) ruine son intention. [Chloé 23:27](https://youtu.be/oANK-EZ4FaM?t=1407)
- **Neutralise ce qui est accidentel** : en documentaire, en film d'entreprise ou sur le vif, où la lumière n'a pas été contrôlée, équilibre d'abord l'image. [Chloé 23:54](https://youtu.be/oANK-EZ4FaM?t=1434)
- **Adapte la palette au récit** : Chloé cite l'exemple d'un banquet ou d'un plan monochrome. Imposer un contraste peau orange / fond cyan par défaut trahit parfois la scène. [Chloé 4:07](https://youtu.be/vvzI6IIMD0g?t=247) [Chloé 7:05](https://youtu.be/gEBD2tv5JbE?t=425)
- **Moins de couleurs, plus de lisibilité** : selon le principe *less is more*, réduis les teintes parasites pour garder deux ou trois couleurs dominantes qui guident le regard. [Chloé 23:31](https://youtu.be/ITwIkrQQC7c?t=1411)

## Suivre un ordre de travail constant

Travaille du plus global vers le plus local. Chaque étape repose sur la précédente :

| Étape | Portée | Rôle |
|---|---|---|
| 1. Conversion | Tout le plan | Ramener le signal caméra dans l'espace de travail |
| 2. Primaires (*primaries*) | Tout le plan | Exposition, contraste, équilibre chromatique |
| 3. Secondaires (*secondaries*) | Zone ou teinte | Corriger une peau, un mur ou une lampe |
| 4. Look et effets | Ambiance | Finir la séparation, la texture ou une vignette |

Chloé insiste pour maîtriser d'abord les corrections primaires [Chloé 15:38](https://youtu.be/oANK-EZ4FaM?t=938) et la logique rouge-vert-bleu (RVB). [Chloé 18:37](https://youtu.be/oANK-EZ4FaM?t=1117) Les secondaires servent à corriger des détails précis, pas à fabriquer toute l'image. [Chloé 32:59](https://youtu.be/1M2uPbBnBoE?t=1979) Sur un arbre de nœuds (*node tree*, la suite de cases où Resolve range tes réglages), place les primaires au début, les secondaires au milieu et les effets en dernier. [Chloé 52:48](https://youtu.be/K96rqXEQfjs?t=3168) Pour une peau, par exemple, règle d'abord toute l'image avant de sortir un sélecteur (*qualifier*). [Chloé 46:44](https://youtu.be/K96rqXEQfjs?t=2804)

## Ton œil s'adapte et te trompe

Ton cerveau rééquilibre en permanence ce que tu regardes. C'est l'adaptation chromatique (*chromatic adaptation*) : au bout d'un moment sur une image trop jaune, elle te paraît plus neutre. La perception dépend aussi du voisinage, un phénomène appelé relativité des couleurs (*color relativity*).

![Relativité : le voisinage change ce que ton œil croit voir](diagram:relativity)

Chloé le montre en caméra : sa main paraît sombre et peu contrastée devant une feuille blanche, puis lumineuse et contrastée devant une surface noire. [Chloé 61:40](https://youtu.be/1M2uPbBnBoE?t=3700) Le niveau de signal de sa main ne change pourtant pas sur les outils de mesure (*scopes*) : seul le fond varie. [Chloé 62:29](https://youtu.be/1M2uPbBnBoE?t=3749) Utilise donc les deux, l'œil et les [scopes](/etalonnage/lire-les-scopes).

Pour garder un regard frais :
1. Fais une pause de 5 à 10 minutes toutes les deux heures. Chloé le conseille, même si elle reconnaît peiner à tenir cette règle sur des sessions publicitaires de quinze jours. [Chloé 63:08](https://youtu.be/ITwIkrQQC7c?t=3788)
2. Quitte régulièrement la couleur en affichant un plan neutre ou une référence connue.
3. Pour comparer avant/après, coupe tout l'étalonnage avec `Maj + D` plutôt que d'annuler tes réglages. [Manuel Resolve 21, p. 3124](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf)
4. En cas de doute sur une scène longue, reviens le lendemain avant l'export final.

## Travailler avec des références

Une référence (*reference still*) te donne un cap quand ton œil fatigue. Tu peux importer des images de films ou de publicités dans la **Gallery** (galerie) de la page **Color**. Choisis des références tournées dans une lumière proche de tes plans : une scène nocturne au néon ne se plaque pas sur un extérieur nuageux.

Dans ton propre montage, étalonne un plan représentatif par scène et compare les autres à celui-là. Les gestes sont dans [raccorder les plans](/etalonnage/raccorder-les-plans).

Si un plan est irrémédiablement abîmé, ne t'acharne pas dessus. Intègre-le simplement à la timeline pour que le spectateur ne décroche pas à la coupe. [Chloé 60:10](https://youtu.be/ITwIkrQQC7c?t=3610)

## Erreurs de débutant à éviter

- **Sursaturer les peaux** : c'est le défaut le plus courant relevé par Chloé, souvent copié des images très denses des réseaux sociaux, qui rend les visages orange. [Chloé 61:58](https://youtu.be/ITwIkrQQC7c?t=3718)
- **Empiler les effets avant les bases** : Chloé raconte qu'à ses débuts elle adorait les outils « brillants » comme les DCTL (de petits effets de couleur écrits en code), puis qu'elle fait aujourd'hui presque tout avec les couleurs primaires. [Chloé 20:14](https://youtu.be/1M2uPbBnBoE?t=1214)
- **Chercher une solution miracle** : aucune [LUT](/glossaire/lut) (une table toute faite qui remplace des couleurs) ni aucun préréglage ne remplace la lecture de la scène. [Chloé 67:07](https://youtu.be/K96rqXEQfjs?t=4027)
- **Juger un plan isolé** : un réglage flatteur sur une image figée peut casser le raccord avec le plan suivant.

## Contrôle

- [ ] J'ai formulé en une phrase l'émotion et l'intention du plan avant de régler
- [ ] Je sais si la dominante de couleur est volontaire ou accidentelle
- [ ] Mes corrections suivent l'ordre : conversion, primaires, secondaires, effets
- [ ] J'ai comparé mon plan à une référence dans la Gallery
- [ ] J'ai vérifié le raccord avec le plan précédent et le plan suivant
- [ ] J'ai fait une pause visuelle avant de valider le rendu
