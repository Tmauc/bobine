---
title: "Monter une scène de fiction"
seoTitle: "Monter une scène dialoguée : champ-contrechamp et silences"
description: "Choisis un point de vue, raccorde les regards, trie les prises et coupe sur l'intention, à partir d'une scène courte et de son découpage."
slug: "monter-une-scene-de-fiction"
guide: "editing"
track: "Selon ton projet"
order: 20
level: 2
updated: "2026-12-26"
---

Une scène de six répliques, où le public comprend ce que ressent un personnage sans qu'il le dise. Tu vas choisir un point de vue, raccorder les regards, trier les prises et placer chaque coupe.

Tout ce qui suit se fait dans la version gratuite : ces outils ne figurent pas dans la liste des [fonctions Studio de Blackmagic](https://documents.blackmagicdesign.com/SupportNotes/DaVinci_Resolve_Studio_Features.pdf).

## La scène et son découpage

Le **découpage** est la liste des plans prévus pour une scène. Imagine celle-ci. Sam a vendu le piano de leur mère. Inès rentre et ne le sait pas encore.

> INÈS, à la porte : Ça paraît grand, ici.
> SAM, assis à la table : Tu trouves ?
> INÈS : Il est où ?
> SAM : J'avais le loyer.
> INÈS : Il est où, Sam ?
> SAM : Chez des gens bien.

| Plan | Cadre | Ce qu'il sert |
|---|---|---|
| 1 | Large : la table, Sam, la porte | Poser les places. C'est le plan maître (*master*), joué en entier |
| 2 | Inès en plan poitrine, regard vers la droite du cadre | Le **champ** |
| 3 | Sam en plan poitrine, regard vers la gauche | Le **contrechamp** |
| 4 | Gros plan d'Inès | La compréhension |
| 5 | Gros plan de Sam | L'aveu |
| 6 | Insert : quatre creux dans le tapis | Ce qu'Inès voit |

Les plans 2 à 5 couvrent tout le texte, en deux ou trois prises. Au tournage, laisse tourner avant la première réplique et après la dernière : ces regards muets te serviront. Les plans à rapporter sont détaillés dans [couverture d'une scène](/montage/couverture-d-une-scene).

## 1. Choisir le point de vue

Le **point de vue** désigne la personne avec qui le public apprend les choses. Ici, c'est Inès. Trois conséquences au montage :

- On voit les creux du tapis quand **elle** les voit : regard d'Inès, puis insert, puis retour sur elle. Ce retour donne le sens.
- Ses réactions ont les plans les plus serrés et les plus longs.
- Sam reste un peu plus loin. Son gros plan, gardé pour la dernière réplique, pèse alors.

Monte la même scène du côté de Sam : on attend qu'il se fasse prendre. Les rushs sont identiques, le film change. Décide avant de couper et écris-le en une phrase.

## 2. Champ, contrechamp, regards et axe

Le **champ-contrechamp** alterne deux plans qui se répondent. Il tient si les regards se croisent : Inès regarde vers la droite, Sam vers la gauche. L'**axe** est la ligne imaginaire entre eux. La caméra reste d'un seul côté, comme l'explique [la règle des 180 degrés](/montage/cadre-et-composition).

- **Les deux regardent du même côté ?** L'axe a été franchi. Cherche une autre prise, ou repasse par le plan large avant de continuer.
- **Raccord regard** : la personne regarde, on montre ce qu'elle voit.
- **Raccord dans le mouvement** : Sam pose sa tasse, coupe pendant le geste.
- **Amorce** (*over the shoulder*) : l'épaule de l'autre au premier plan. Elle garde le lien entre eux. Le gros plan sans amorce isole.

## 3. Choisir une prise

Ne choisis pas « la meilleure prise » en bloc. La deuxième peut avoir le meilleur « Tu trouves ? », la première le meilleur silence.

1. Pose les prises d'un même plan à la suite dans une timeline de sélection.
2. Regarde-les sans le son : les yeux bougent-ils avant la réplique ? La personne écoute-t-elle, ou attend-elle son tour ?
3. Écoute-les sans l'image : le débit, les mots avalés.
4. Note par moment, pas par prise : « réplique 4, prise 2 ».

Quand tu hésites, garde les candidates au même endroit avec un **sélecteur de prises** (*Take Selector*) sur la page Edit. [Manuel Resolve 21, p. 1075 et 1076](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf)

1. Clic droit sur le clip de la timeline, *Take Selector*.
2. Glisse les autres prises depuis le Media Pool dans la fenêtre.
3. Glisse une prise à gauche ou à droite pour caler le même mot au même endroit.
4. Clique sur une prise, ferme la fenêtre et regarde la scène.
5. Une fois décidé, clic droit, *Finalize Take*.

**La suite se décale, ou un trou apparaît ?** Une prise n'a pas la même durée. Le bouton *Ripple Take* de la fenêtre règle si la timeline suit ou non.

Pour retrouver le rush d'un plan déjà monté, fais Option + double-clic (Alt sous Windows) sur le clip : il s'ouvre dans le viewer source, à la même image. [Manuel Resolve 21, p. 1056](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf)

## 4. Couper sur l'intention, pas sur la réplique

Le premier montage suit le texte : on voit qui parle, on change quand l'autre répond. C'est juste, et c'est plat. L'**intention** est ce que le personnage veut ou comprend à cet instant. Coupe quand elle change : un regard qui tombe, une respiration, une main qui s'arrête.

![La scène du piano : à chaque réplique, l'image montre ce qui compte pour Inès](diagram:scene-cut-on-intent)

- « J'avais le loyer » s'entend sur Inès. La nouvelle compte moins que ce qu'elle lui fait.
- Sur « Il est où, Sam ? », reste avec elle : la question lui coûte.
- Ne montre Sam que lorsqu'il fait quelque chose : poser la tasse, éviter son regard.

En pratique :

1. Monte d'abord les voix seules, dans le bon ordre, et règle les temps entre elles.
2. Puis déplace les coupes d'image : Option + clic (Alt) sur le point de coupe ne prend que l'image. Les gestes sont dans [le rythme](/montage/le-rythme).
3. Pour ajuster à l'oreille, sélectionne la coupe, tape W (*Dynamic Trim*) et déplace-la avec J et L. La barre d'espace rejoue le passage. [Manuel Resolve 21, p. 1113](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf)

## 5. Donner leur valeur aux silences

Après « Il est où, Sam ? », personne ne parle. C'est là que la scène se joue : Sam cherche une réponse qui passe, Inès sait déjà qu'elle n'en acceptera aucune.

- Essaie le silence à une, deux puis quatre secondes. Garde la durée où l'attente grandit encore.
- Raccourcis les autres temps. Un silence ne pèse que s'il est rare.
- Fabrique-le avec une écoute prise avant « action » ou après la dernière réplique, si le visage joue encore.
- Laisse le [son de la pièce](/glossaire/son-d-ambiance-seul) en dessous. Un silence numérique ressemble à une panne.

## 6. Deux fils : alterné ou parallèle

Ajoute une deuxième action. Le lien de temps entre les deux change tout. Les deux noms sont expliqués dans [le rythme](/montage/le-rythme).

- **Montage alterné** : pendant que Sam avoue, un camion démarre en bas avec le piano sanglé. Les deux actions sont simultanées et peuvent se rejoindre : Inès aura-t-elle le temps de descendre ? Tu fabriques du suspense. Resserre les plans à mesure que le camion s'apprête à partir.
- **Montage parallèle** : entre deux répliques, deux enfants jouent à quatre mains, des années plus tôt. Rien ne va se rejoindre : on compare. Tu fabriques du sens. Tiens ces plans assez longtemps pour que la comparaison se lise.

Monte chaque fil seul, en entier, puis entrelace. Si la scène marche sans le deuxième fil, demande-toi ce qu'il ajoute.

## Erreurs fréquentes

| Ce que tu vois | Cause probable | Remède |
|---|---|---|
| Un match de ping-pong | Une coupe à chaque réplique | Reste sur la personne qui écoute |
| On ne sait pas qui regarde qui | Axe franchi | Autre prise, ou retour au plan large |
| La tasse est posée deux fois | Raccord de geste entre deux prises | Coupe pendant le geste, ou passe par un autre visage |
| La scène n'est à personne | Gros plans distribués à parts égales | Choisis un point de vue |
| L'émotion retombe | Silences partout | N'en garde qu'un long |

Pour t'exercer sur une scène à tourner toi-même, suis l'atelier [dialogue avec des coupes en J et en L](/ateliers/scene-de-dialogue-coupes-j-et-l).

## Contrôle

- [ ] Je peux dire en une phrase de qui c'est le point de vue
- [ ] Les regards se croisent d'un plan à l'autre
- [ ] Chaque prise a été choisie pour un moment précis
- [ ] Au moins une réplique s'entend sur la personne qui écoute
- [ ] Le silence le plus long est au bon endroit
- [ ] Une personne qui ignore l'histoire dit ce qu'Inès a compris, et quand
