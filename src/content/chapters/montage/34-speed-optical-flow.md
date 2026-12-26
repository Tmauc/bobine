---
title: "Ralentis et rampes propres"
seoTitle: "Ralenti dans DaVinci Resolve : Optical Flow et rampes"
description: "Calcule jusqu'où ralentir sans inventer d'images, construis une rampe de vitesse et choisis le bon traitement quand l'image se déforme."
slug: "ralentis-et-rampes-propres"
guide: "editing"
track: "Travailler longtemps"
order: 34
level: 2
updated: "2026-12-26"
---

Un calcul de dix secondes te dit si ton ralenti sera propre. Ensuite, tu construiras une rampe qui freine sur le bon geste, et tu sauras quoi changer quand l'image se déforme.

Un vélo traverse une flaque. Le plan dure 4 secondes, filmé à 50 images par seconde, dans une timeline à 25 images par seconde. On veut arriver vite, ralentir sur la gerbe d'eau, repartir.

![Les images de la timeline à 100, 50 et 25 %, à partir d'un fichier filmé à 50 images par seconde](diagram:slowmo-frames)

## 1. Calculer ta limite

Un ralenti reste net tant que chaque image de la timeline est une image réellement filmée. La vitesse la plus basse sans invention vaut **cadence de la timeline divisée par cadence du fichier**.

| Fichier | Timeline | Vitesse la plus basse sans image inventée |
|---|---|---|
| 30 i/s | 25 i/s | 83,3 % |
| 50 i/s | 25 i/s | 50 % |
| 100 i/s | 25 i/s | 25 % |
| 120 i/s | 24 i/s | 20 % |
| 25 i/s | 25 i/s | 100 %, aucun ralenti propre |

Sous cette limite, Resolve doit répéter, mélanger ou calculer des images. Si tu n'as pas encore tourné, c'est le moment de monter la cadence, et l'obturation avec : voir [exposition et réglages caméra](/montage/exposition-et-reglages-camera).

Tout se fait en version gratuite, sauf *Speed Warp*, signalé plus bas.

## 2. Une vitesse constante

Commence par là : beaucoup de ralentis n'ont pas besoin de rampe.

1. Page **Edit**, clic droit sur le clip, *Change Clip Speed*.
2. Tape **50** dans la vitesse.
3. Coche *Ripple Sequence* si la suite doit reculer pour faire de la place. Sinon le plan garde sa longueur dans la timeline et ne montre plus qu'une partie du geste.
4. Si tu gardes le son du plan, coche *Pitch Correction* pour éviter la voix de monstre.

Les mêmes réglages sont dans l'Inspecteur, section *Speed Change*, sur les pages Cut et Edit. [Manuel Resolve 21, p. 1255 et 1256](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf)

**Tout le rush est à ralentir ?** Fais-le à la source : dans le Media Pool, clic droit, *Clip Attributes*, onglet *Video*, *Video Frame Rate* sur la cadence de la timeline. Le fichier de 50 i/s lu à 25 joue deux fois plus lentement, partout où tu le poses. **Attention au son** : il garde sa vitesse d'origine. [Manuel Resolve 21, p. 463](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf) À 25 au lieu de 50, il finit donc deux fois plus tôt que l'image et n'est plus synchrone. Coupe-le, et refais une ambiance à part.

**À l'envers.** Dans la même fenêtre, coche *Reverse Speed*. [Manuel Resolve 21, p. 1255](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf) Pour finir un mouvement net, pars du détail au point, recule, puis inverse. [Pile et Face 9:17](https://youtu.be/WfXuea8tLmM?t=557) Au drone, avancer puis inverser évite de reculer vers les arbres. Pas avec des passants : ils marcheraient à reculons. [Pile et Face 9:14](https://youtu.be/yriRCkxzTgo?t=554)

## 3. Une rampe de vitesse

Une **rampe** (speed ramp) change de vitesse à l'intérieur d'un même plan. Ici : 100 %, puis 50 % sur la gerbe, puis 100 %.

1. Sélectionne le clip et appuie sur **Cmd + R** (Ctrl + R sous Windows). Une barre de vitesse apparaît au-dessus du clip.
2. Place la tête de lecture juste avant que la roue touche l'eau. En bas du clip, ouvre le menu où s'affiche la vitesse, *Add Speed Point*.
3. Avance jusqu'à la fin de la gerbe, ajoute un second point.
4. Sur le segment du milieu, ouvre le même menu, *Change Speed*, **50 %**.
5. Lance la lecture deux secondes avant. La transition entre deux segments est déjà adoucie par Resolve. [Manuel Resolve 21, p. 1257 à 1259](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf)

Pour déplacer un changement de vitesse sans retoucher les valeurs, tire la poignée **basse** d'un point. La poignée **haute**, elle, change la vitesse du segment. Avec l'outil de sélection, la suite de la timeline ne bouge pas. Avec l'outil *Trim* (T), elle se décale. [Manuel Resolve 21, p. 1258 et 1259](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf)

**La cassure reste brutale ?** Sélectionne le clip, ouvre *Keyframes* en haut de l'écran, puis l'éditeur de courbes, et choisis *Retime Speed*. Les poignées règlent la pente entre deux vitesses. [Manuel Resolve 21, p. 1264](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf)

Le son se tait pendant une vitesse variable. Prévois un bruitage sur la gerbe et ta musique dessous. [Manuel Resolve 21, p. 1254](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf) La recette avec une forte accélération entre deux cadrages est dans [rampe de vitesse](/effets/rampe-de-vitesse).

## 4. Choisir le traitement

Le traitement ne sert que sous ta limite. À 50 % avec un fichier de 50 i/s, les trois donnent les mêmes images, puisqu'il n'y a rien à fabriquer. Descends la gerbe à **25 %** : une image sur deux manque.

Sélectionne le clip, ouvre l'Inspecteur, section *Retime and Scaling*, *Retime Process*.

| Choix | Ce qu'il fait | Coût | Quand |
|---|---|---|---|
| *Nearest* | Répète l'image voisine | Très faible | Tu veux un effet saccadé, ou un brouillon |
| *Frame Blend* | Fond deux images voisines | Faible | *Optical Flow* déforme l'image |
| *Optical Flow* | Calcule une image d'après le mouvement | Élevé | Mouvement régulier, fond simple |

Avec *Optical Flow*, un second menu apparaît : *Motion Estimation*. Essaie *Standard Better*, puis *Enhanced Better* si des défauts restent. *Speed Warp* utilise l'IA et va plus loin : il est réservé à [Studio](https://www.blackmagicdesign.com/products/davinciresolve/studio). Aucun mode ne gagne sur tous les plans, le manuel le dit lui-même. [Manuel Resolve 21, p. 1265 et 1266](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf)

Pour tout le projet d'un coup : *Project Settings*, *Master Settings*, groupe *Frame Interpolation*. Préfère le réglage clip par clip : tu ne paies le calcul que là où il sert.

**La lecture se met à ramer ?** C'est le calcul. Laisse Resolve préparer les images avec le cache de rendu, voir [un montage fluide](/montage/un-montage-fluide-sur-une-machine-modeste).

## 5. Relire l'eau, les rayons, les jambes

*Optical Flow* réussit un mouvement qui va dans une seule direction. Deux éléments qui se croisent, ou une caméra au mouvement imprévisible, produisent des défauts. [Manuel Resolve 21, p. 1265](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf) Notre vélo cumule les pièges : rayons, gouttes, jambes qui passent devant le cadre.

Lis le segment lent en plein écran, deux fois. Puis avance image par image avec les flèches et regarde les bords des objets rapides. Si la gerbe se tord, reviens à 50 % : un ralenti moins fort et propre vaut mieux qu'un ralenti spectaculaire et mou.

## Erreurs fréquentes

| Ce que tu vois | Cause | Remède |
|---|---|---|
| Le ralenti saccade | Sous la limite, en *Nearest* | Remonte la vitesse, ou *Optical Flow* |
| Les rayons ou les mains se déforment | *Optical Flow* sur des mouvements croisés | *Frame Blend*, ou moins lent |
| Images fantômes, dédoublées | *Frame Blend* sur un mouvement rapide | *Optical Flow* |
| Le plan est plus court, le geste coupé | *Ripple Sequence* décoché | Refais avec la case cochée |
| La musique ne tombe plus juste après | La timeline s'est décalée | Annule, verrouille la piste son |
| Silence sur la rampe | Vitesse variable | Ajoute le son sur une autre piste |

Un accéléré qui saute n'est pas une affaire d'*Optical Flow* : au-dessus de 100 %, Resolve jette des images, il n'en fabrique pas.

## Contrôle

- [ ] La vitesse respecte la limite, ou le défaut a été cherché image par image
- [ ] Une seule rampe, sur le moment qui le mérite
- [ ] *Retime Process* réglé sur le clip, pas au hasard sur le projet
- [ ] Le son du passage lent est prévu
- [ ] La suite de la timeline et la musique tombent toujours juste
