---
title: "Étalonner un mariage"
seoTitle: "Étalonner une vidéo de mariage, plan par plan"
description: "Trie par scène, étalonne un plan de référence, propage, puis finis à la main : un ordre de travail pour des centaines de plans, une robe blanche et des lumières qui changent."
slug: "etalonner-un-mariage"
guide: "grading"
track: "Selon ton projet"
order: 27
level: 2
updated: "2026-12-26"
---

À la fin, la journée se suivra d'un bout à l'autre : la robe garde sa matière, les visages restent justes, et tu n'auras pas réglé trois cents fois la même chose.

L'exemple est inventé : un film de vingt minutes, environ trois cents plans, deux hybrides en Log et un drone.

## Ce que tu reçois

Un mariage empile les difficultés que les autres projets ont une par une.

- Plusieurs caméras, parfois de marques différentes.
- Des lumières sans rapport entre elles : fenêtre aux préparatifs, église où le jour se mêle aux ampoules, soleil couchant, piste de danse en LED colorées.
- Une robe blanche à côté d'un costume sombre : peu de marge en haut comme en bas.
- Aucune seconde prise. Le plan mal exposé des alliances reste dans le film.

## L'ordre de travail

Les durées sont notre estimation pour cet exemple. Prends-les comme un ordre de grandeur.

| Étape | Temps |
|---|---|
| Gestion des couleurs et groupes | 30 min |
| Un plan de référence par scène | 1 h 30 |
| Propagation puis passage plan par plan | 3 à 4 h |
| Visages, robe, plans difficiles | 1 h |
| Look, relecture en entier, export | 1 h 30 |

Compte une bonne journée, davantage si l'exposition a été manquée.

![L'arbre d'un mariage : conversion par caméra, réglages par plan, look commun](diagram:wedding-nodes)

## 1. Ranger avant de toucher une roue

Fixe d'abord ta [gestion des couleurs](/etalonnage/rcm-ou-cst). Puis fais **un groupe par caméra** : dans la page Color, sélectionne ses plans, clic droit sur une vignette, *Add Into New Group*. [Manuel Resolve 21, p. 3439](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf) La conversion va en *Group Pre-Clip*. Une seule fois pour tous les plans de l'appareil.

Ensuite, repère tes scènes. Pose un drapeau d'une couleur par lieu et filtre la bande de vignettes avec le menu à droite du bouton *Clips* : *Flagged Clips* n'affiche que la couleur voulue. [Manuel Resolve 21, p. 3169](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf)

## 2. Un plan de référence par scène

Dans chaque scène, choisis un plan moyen où l'on voit un visage et, si possible, la robe. Règle l'exposition, puis la balance des blancs, puis le contraste, comme dans [la correction primaire](/etalonnage/la-correction-primaire). Prends une image fixe (*Grab Still*) de chacun : ces images te serviront à comparer les scènes entre elles.

**La robe.** Surveille le haut de la forme d'onde. Le tissu doit garder des écarts : un trait plat collé au sommet veut dire que la dentelle a disparu. Si le fichier a encore le détail, baisse les hautes lumières avec la zone *Highlight* des roues HDR plutôt que toute l'image. S'il est écrêté au tournage, rien ne le rendra.

**La balance.** Une église mêle souvent deux couleurs de lumière, et un seul réglage ne les neutralise pas toutes les deux. Choisis celle qui éclaire les visages. Corrige franchement un intérieur qui jaunit, mais ne refroidis pas un coucher de soleil : sur une intention de lumière, Chloé se retient de corriger. [Chloé 23:40](https://youtu.be/oANK-EZ4FaM?t=1420)

Pour voir l'effet de la température et de la teinte sur des gris et une peau, essaie ces deux curseurs dans le labo :

::lab{id="grade"}

## 3. Propager sans recopier à la main

- **Clic molette** : sélectionne les plans cibles, puis clique avec la molette sur le plan ou l'image fixe à copier. Sans molette, clic droit sur la source, *Apply Grade*. [Manuel Resolve 21, p. 3424 et 3425](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf)
- **Champ et contrechamp** : la touche **=** reprend l'étalonnage du plan précédent, la touche **-** celui d'encore avant. [Manuel Resolve 21, p. 3425](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf)
- **Retouche tardive** : modifie un nœud, sélectionne les plans, puis *Color > Ripple Node Changes to Selected Clips*. Les plans doivent avoir le même nombre de nœuds. [Manuel Resolve 21, p. 3433](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf)

Garde donc le même arbre partout, même avec des nœuds vides.

Pour les discours, découpés dans une longue prise, les **versions distantes** (*remote versions*) lient tous les morceaux d'un même fichier : un réglage les change ensemble. Active-les avant de monter les plans en coupant *Use local version for new clips in timeline* dans les réglages du projet, ou bascule les plans concernés. [Manuel Resolve 21, p. 3412 et 3413](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf)

*Shot Match* peut dégrossir des caméras entre elles, en version gratuite aussi. Le manuel le prévoit sur des images déjà normalisées et passées au bouton **A**. [Manuel Resolve 21, p. 3184](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf) [Tableau Studio, Resolve 19](https://documents.blackmagicdesign.com/SupportNotes/DaVinci_Resolve_Studio_Features.pdf) Vérifie chaque résultat : la méthode complète est dans [raccorder plusieurs caméras](/etalonnage/raccorder-plusieurs-cameras).

## 4. Les pièges du mariage

**La piste de danse.** Ne neutralise pas un visage violet éclairé en violet. Garde l'ambiance, remonte peu, et calme seulement la saturation si les traits se perdent.

**Le scintillement.** Certaines lampes et LED battent à l'image. L'effet *Deflicker* le corrige, avec un préréglage *Fluoro Light*. Il est réservé à **Studio**. [Manuel Resolve 21, p. 3711](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf)

**Le bruit du soir.** La réduction de bruit est réservée à **Studio**. [Tableau Studio, Resolve 19](https://documents.blackmagicdesign.com/SupportNotes/DaVinci_Resolve_Studio_Features.pdf) En version gratuite, accepte des ombres sombres plutôt que de les remonter et de révéler le grain numérique.

**Le look trop marqué.** Ce film sera regardé dans vingt ans. Pose un look discret en *Group Post-Clip* ou sur la timeline, et compare avec et sans avec **Shift+D**. [Manuel Resolve 21, p. 621](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf)

**La mise à jour en cours de route.** Un retour des mariés peut arriver des semaines plus tard. Chloé déconseille de changer de version de Resolve avant la validation finale. [Chloé 4:02](https://youtu.be/PZG0hWRdso8?t=242)

## 5. Relire et livrer

Ouvre la **Lightbox** pour voir les vignettes en grand, côte à côte : un plan plus vert ou plus clair que sa scène saute aux yeux. [Manuel Resolve 21, p. 3159](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf) Puis regarde le film en entier, sans t'arrêter, sur un écran ordinaire et sur un téléphone.

On livre souvent le film long et une version courte. Étalonne le long, puis reporte avec *ColorTrace*, décrit dans [raccorder les plans](/etalonnage/raccorder-les-plans). Pour les réglages d'export, suis [livrer](/etalonnage/livrer-web-client-festival).

## Erreurs fréquentes

| Ce que tu vois | Cause | Remède |
|---|---|---|
| Robe en aplat blanc | Hautes lumières écrêtées par le contraste ou le look | Baisse-les avant le look |
| Visages orange à l'église | Balance faite sur le décor | Balance sur la peau et le blanc de la robe |
| La cérémonie change de teinte à chaque coupe | Un réglage différent par plan | Pars du plan de référence |
| Plan du drone trop dur | Même conversion que les hybrides | Un groupe à part |
| La fête ressemble à un bureau | LED neutralisées | Rends la couleur d'ambiance |

## Avant de livrer

- [ ] Chaque caméra a son groupe et sa conversion
- [ ] La robe garde du détail sur tous les plans où le fichier en avait
- [ ] Chaque scène part d'un plan de référence
- [ ] La Lightbox ne montre aucun intrus
- [ ] Le film a été regardé en entier, en lecture
