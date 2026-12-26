---
title: "Étalonner un clip"
seoTitle: "Étalonner un clip musical dans DaVinci Resolve"
description: "Construis une base propre, donne une ambiance à chaque partie de la chanson, ose sans abîmer les visages ni les fichiers 8 bits."
slug: "etalonner-un-clip"
guide: "grading"
track: "Selon ton projet"
order: 28
level: 3
updated: "2026-12-26"
---

À la fin, ton clip aura des ambiances franches, une par partie de la chanson, et l'artiste restera reconnaissable dans chacune.

L'exemple est inventé : un morceau de trois minutes, environ cent vingt plans, deux décors, une chanteuse. Un couloir de nuit pour les couplets, un toit au soir pour les refrains.

## Ce que tu reçois

- Un montage **verrouillé** sur la musique. Si les coupes bougent encore, attends : voir [monter un clip musical](/montage/monter-un-clip-musical).
- Des images souvent difficiles : néons, LED colorées, nuit, parfois un petit fichier 8 bits.
- Des références envoyées par l'artiste, qui ne vont pas toujours ensemble.

Le clip autorise ce que les autres projets refusent : noirs fermés, dominante assumée, rupture entre deux parties. La contrainte est que le choix se voie.

## L'ordre de travail

Ordre de grandeur pour notre exemple, pas une promesse.

| Étape | Temps |
|---|---|
| Références et intention, avec l'artiste | 30 min |
| Base neutre sur tous les plans | 2 h |
| Une ambiance par section | 1 h 30 |
| Visages, fenêtres, plans à problème | 1 h 30 |
| Relecture avec le son, variantes, export | 1 h |

![Une base par plan, une ambiance par section, une sortie commune](diagram:music-video-nodes)

## 1. Décider avant de toucher

Demande deux ou trois images de référence et mets des mots dessus : couleur des ombres, niveau de contraste, ce qu'on doit voir du visage. Découpe ensuite la chanson : couplets, refrains, pont. Chaque partie reçoit **une** idée, pas trois. Pour choisir les couleurs, voir [harmonies](/etalonnage/harmonies-de-couleurs) et [looks décortiqués](/etalonnage/looks-decortiques).

## 2. La base d'abord

Convertis et équilibre chaque plan sans aucun style, avec [la correction primaire](/etalonnage/la-correction-primaire). Un look posé sur des plans inégaux les rend encore plus inégaux.

**Sur un fichier 8 bits**, la marge est faible. Sur un plan de clip nocturne, Chloé évite le *Qualifier*, dont le masque se morcelle, et déplace la peau avec le *Color Warper* sans rien découper. [Chloé 2:40](https://youtu.be/NCubXqEd-pY?t=160) [Chloé 12:40](https://youtu.be/NCubXqEd-pY?t=760) Travailler en DaVinci Wide Gamut lui donne aussi moins de plaques qu'en Rec.709. [Chloé 4:00](https://youtu.be/NCubXqEd-pY?t=240) Cela ne recrée aucune information absente du fichier.

**Pour faire sortir la chanteuse**, pose une fenêtre très adoucie, ajoute un nœud *Outside* (**Option+O** / **Alt+O**) et assombris le décor. [Chloé 15:40](https://youtu.be/NCubXqEd-pY?t=940) Suis le mouvement avec le tracker : voir [suivre, isoler, incruster](/etalonnage/suivre-isoler-incruster).

## 3. Une ambiance par section

Fais **un groupe par section** : les plans des couplets dans l'un, ceux des refrains dans l'autre, avec *Add Into New Group*. [Manuel Resolve 21, p. 3439](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf)

- La conversion d'entrée va en *Group Pre-Clip*, la même dans chaque groupe.
- La base reste au niveau *Clip*.
- Le style va en *Group Post-Clip* : une retouche change toute la section.
- La conversion de sortie va au niveau *Timeline*, qui passe en dernier. [Manuel Resolve 21, p. 3441](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf)

Tes groupes servent déjà à séparer deux caméras ? Pose alors un **Adjustment clip** au-dessus de chaque section et étalonne-le comme un plan : son réglage s'applique à tout ce qui est dessous. Cale ses bords sur les coupes. [Manuel Resolve 21, p. 3437 et 3438](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf) Le manuel ne précise pas son ordre face au niveau *Timeline* : juge toujours sur l'image finale.

Pour séparer ombres et lumières, les trois méthodes du *split tone* sont dans [construire un look](/etalonnage/construire-un-look). Essaie d'abord les extrêmes sur une image, pour savoir jusqu'où tu veux aller :

::lab{id="grade"}

Dans le labo, pousse la roue des ombres vers le bleu et celle des lumières vers l'orange, puis regarde le vecteurscope.

### Proposer des variantes sans perdre la tienne

Une **version** garde un second étalonnage du même plan : *Color > Grade Version > Add* (**Cmd+Y** / **Ctrl+Y**). [Manuel Resolve 21, p. 3418](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf) Nomme-les « bleu froid » et « rouge », montre les deux, garde l'ancienne.

## Les pièges du clip

**Les LED saturées.** Une lumière très colorée écrête un canal avant les autres : le visage devient un aplat. Regarde la parade et le vectorscope, puis réduis la saturation de cette teinte seule avec les courbes ou le *Color Warper*. Ce qui est écrêté au tournage ne revient pas.

**Les aplats en escalier.** Un ciel ou un mur dégradé poussé fort fait des bandes. L'effet *Deband* les atténue, sur un nœud à part, avec une fenêtre pour épargner le sujet. Il est réservé à **Studio**. [Manuel Resolve 21, p. 3710](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf) [Chloé 17:20](https://youtu.be/NCubXqEd-pY?t=1040) En version gratuite, pousse moins.

**La surenchère de texture.** Halation, gros grain, bloom : Chloé voit en publicité des clients les demander puis reculer en séance. [Chloé 28:20](https://youtu.be/qBv4stfM8gU?t=1700) Fais une version dosée avant la version sale. Les deux chemins, avec et sans Studio, sont dans [halation et grain](/etalonnage/halation-et-grain).

**Le jugement en pause.** Un clip va vite. Un plan très stylisé qui dure peu peut passer en lecture et choquer à l'arrêt, ou l'inverse. Juge avec le son.

## Livraison

Exporte selon la destination avec [livrer](/etalonnage/livrer-web-client-festival). Regarde ensuite le fichier sur un téléphone : des noirs très fermés peuvent y devenir illisibles, surtout en plein jour. Si l'artiste veut un extrait vertical, recadre depuis le montage final et revérifie les visages : voir [monter pour l'écran vertical](/montage/monter-pour-l-ecran-vertical). Garde un export sans grain si un autre montage doit suivre.

## Erreurs fréquentes

| Ce que tu vois | Cause | Remède |
|---|---|---|
| Visage en aplat rouge ou bleu | Canal écrêté par la LED et le look | Calme cette teinte avant le look |
| Saut de couleur en plein refrain | Plan rangé dans le mauvais groupe | Change-le de groupe |
| Ambiance qui disparaît à l'export | Variante non sélectionnée | Vérifie la version active de chaque plan |
| Plaques sur la peau | *Qualifier* serré sur du 8 bits | Passe au *Color Warper* |
| Chaque plan a son look | Style posé plan par plan | Un réglage par section |

## Avant d'envoyer

- [ ] Le montage est verrouillé
- [ ] La base tient sans aucun look
- [ ] Chaque partie de la chanson a une seule idée
- [ ] La chanteuse reste lisible dans les noirs les plus fermés
- [ ] La version choisie est active sur tous les plans
- [ ] Le fichier a été vu en entier avec le son, sur téléphone aussi
