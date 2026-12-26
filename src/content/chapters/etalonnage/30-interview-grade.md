---
title: "Étalonner une interview"
seoTitle: "Étalonner une interview, visage et raccords"
description: "Règle un visage une fois, reporte-le sur tous les morceaux de la prise, raccorde la seconde caméra et gère la lumière qui bouge."
slug: "etalonner-une-interview"
guide: "grading"
track: "Selon ton projet"
order: 30
level: 2
updated: "2026-12-26"
---

Dans une interview, on regarde un visage pendant des minutes. Tu vas le garder identique de la première à la dernière phrase, sur les deux caméras, sans que personne remarque la couleur.

Tu reçois l'entretien d'une luthière dans son atelier : douze minutes montées, soixante morceaux, une caméra de face et une de trois quarts, une fenêtre à gauche.

## Ce que tu reçois

- Une ou deux prises très longues, découpées en dizaines de morceaux.
- Une lumière presque fixe, sauf quand un nuage passe.
- Un décor derrière la personne, parfois plus clair que son visage.
- Des plans d'illustration tournés ailleurs, à une autre heure.

C'est le projet où l'organisation rapporte le plus : un bon réglage sert soixante fois.

## L'ordre de travail

| Étape | Temps, à peu près |
|---|---|
| Groupes et versions liées | 15 min |
| La caméra de face | 30 min |
| La seconde caméra, raccordée | 30 min |
| Lumière qui varie, fond | 30 min |
| Plans d'illustration | 45 min |
| Relecture et export | 30 min |

Environ trois heures, dont une bonne part sur l'illustration.

![Conversion, correction partagée, peau et fond, sortie](diagram:interview-grade-nodes)

## 1. Lier les morceaux d'une même prise

Les **versions distantes** (*remote versions*) relient tous les plans issus d'un même fichier : tu règles un morceau, les autres suivent. Clic droit sur une vignette, *Use Remote Grades* : **toute la timeline** passe en versions distantes, plans d'illustration compris. Tes réglages locaux ne sont pas effacés, ils sont mis de côté. [Manuel Resolve 21, p. 3412 et 3417](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf)

Pour garder les plans d'illustration en local, juste après :

1. Sélectionne leurs vignettes.
2. Clic droit, sous *Local Versions*, ta version (*Version 1* par défaut), puis *Load*. Leur réglage local revient tel quel. [Manuel Resolve 21, p. 3411 et 3418](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf)
3. N'utilise ni *Copy Remote Grades To Local* ni *Copy to Local* pour ça : ils recopient la version distante en local et peuvent écraser un réglage déjà fait. [Manuel Resolve 21, p. 3417](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf)

Vérifie avant de commencer : le menu de filtrage à droite du bouton *Clips* propose *Common Media Pool Source*, qui montre les plans du même fichier. [Manuel Resolve 21, p. 3169](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf) Si un morceau doit différer, clic droit, *Remote Versions > Create New Version*. [Manuel Resolve 21, p. 3415](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf)

Ajoute **un groupe par caméra** pour les conversions, comme dans [raccorder plusieurs caméras](/etalonnage/raccorder-plusieurs-cameras). **En RCM**, les groupes ne portent aucune conversion.

## 2. Régler le visage

Prends un morceau où la personne regarde droit, bouche fermée de préférence.

1. **Exposition** à la forme d'onde, en lisant le visage et pas la fenêtre. Les repères par carnation sont dans [la peau](/etalonnage/la-peau) : ce sont des points de départ, pas des cibles.
2. **Balance des blancs** sur un blanc ou un gris du décor. En documentaire et en entreprise, on corrige. En publicité à gros budget, Chloé respecte l'intention du chef opérateur. [Chloé 23:17](https://youtu.be/oANK-EZ4FaM?t=1397)
3. **Peau** au vecteurscope, avec la ligne de peau. Si elle dérive, déplace sa teinte au *Color Warper* (une grille de familles de couleurs) plutôt que de la découper au *Qualifier*. [Chloé 0:59](https://youtu.be/VCj_XEcEQWQ?t=59)

Dans le labo, monte la température puis la teinte et observe le nuage du vecteurscope tourner :

::lab{id="grade"}

**Le fond.** S'il attire plus que le visage, baisse-le un peu : fenêtre adoucie sur la personne, puis nœud *Outside*. Arrête-toi avant que le spectateur voie un halo.

**La retouche de peau.** *Face Refinement* isole et lisse un visage. Il est réservé à **Studio**. [Manuel Resolve 21, p. 3686](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf) Dose faiblement : des pores effacés donnent un visage en plastique.

## 3. Raccorder la seconde caméra

Affiche les deux angles côte à côte (*Split Screen > Selected Clips*), sur la même phrase si possible. Raccorde dans cet ordre : exposition, noirs et blancs à la parade, saturation, puis la joue. La méthode complète, avec ou sans charte, est dans [raccorder plusieurs caméras](/etalonnage/raccorder-plusieurs-cameras).

Le plan de trois quarts voit le côté ombré du visage : il peut rester un peu plus sombre. Ne les force pas à être identiques.

## Le piège de la lumière qui change

Un nuage passe au milieu d'une réponse. Tous les morceaux sont liés : une correction globale en abîme la moitié.

- **Entre deux morceaux** : crée une seconde version distante pour la période sombre. Les plans passés sur cette version restent liés entre eux. [Manuel Resolve 21, p. 3416](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf)
- **Au milieu d'un plan** : anime un nœud avec deux **images clés**, avant et après le nuage. Dans l'éditeur d'images clés, *Mark > Add Keyframe* (**Cmd + [** sur Mac) en pose une. [Manuel Resolve 21, p. 3524 et 3525](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf)

Souvent, un plan d'illustration posé sur le passage règle tout. Demande au montage avant d'animer.

## Les plans d'illustration

Ils restent en versions locales (voir l'étape 1) et se règlent à part, scène par scène. Leur repère est l'interview : même température générale, noirs au même niveau. Un atelier filmé à midi et un entretien à 17 h n'ont pas à être jumeaux, mais la coupe ne doit pas claquer.

## Livraison

Regarde l'entretien **en lecture**, en fixant le visage à chaque coupe entre les deux angles. Exporte avec les réglages de [livrer](/etalonnage/livrer-web-client-festival). Si un client attend une version courte, reporte l'étalonnage avec *ColorTrace* au lieu de recommencer : voir [raccorder les plans](/etalonnage/raccorder-les-plans).

Si l'image a été éclairée à plat ou de façon incohérente, dis-le : l'étalonnage rattrape une balance, pas une lumière. La préparation est dans [monter une interview](/montage/monter-une-interview) et [lumière et prise de son](/montage/lumiere-et-prise-de-son).

## Erreurs fréquentes

| Ce que tu vois | Cause | Remède |
|---|---|---|
| Un morceau sur trois n'a pas le réglage | Il est resté en version locale | Clic droit, sous *Remote Versions*, *Load* |
| Toute l'interview a changé après une retouche isolée | Versions liées | Nouvelle version pour ce passage |
| La couleur saute à chaque changement d'angle | Raccord sur le décor | Termine par la joue |
| Visage gris devant la fenêtre | Exposition faite sur l'image entière | Règle sur le visage |
| Halo autour de la tête | Fenêtre trop serrée, fond trop baissé | Adoucis et remonte le fond |

## Contrôle

- [ ] Les morceaux d'une même prise sont liés
- [ ] La peau a été vérifiée au vecteurscope sur chaque caméra
- [ ] Les deux angles se suivent sans saut
- [ ] Les variations de lumière sont traitées ou couvertes
- [ ] Aucun masque ne se voit en lecture
