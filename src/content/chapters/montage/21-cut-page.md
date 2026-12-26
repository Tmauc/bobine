---
title: "La page Cut, pour aller vite"
seoTitle: "Page Cut de DaVinci Resolve : monter vite"
description: "Importe, feuillette tous tes rushs d'un coup, pose les plans avec quatre boutons, puis passe à la page Edit sans rien perdre."
slug: "la-page-cut-pour-aller-vite"
guide: "editing"
track: "Resolve pas à pas"
order: 21
level: 1
updated: "2026-12-26"
---

À la fin, tu auras un premier montage complet, posé sur la page Cut et prêt à être fignolé sur la page Edit.

L'exemple est inventé : une minute sur un atelier de poterie, à partir d'une vingtaine de plans. Tout ce qui suit est dans la version gratuite : le manuel ne marque aucune de ces fonctions « Studio Version Only ».

Les noms de menus sont ceux du manuel, en anglais. Pour les retrouver à l'identique : *DaVinci Resolve > Preferences > User > UI Settings > Language*. [Manuel Resolve 21, p. 113](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf) Les raccourcis sont donnés pour Mac, puis Windows. Le manuel n'imprime que la version Mac et la règle de passage : Cmd devient Ctrl, Option devient Alt. [Manuel Resolve 21, p. 56](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf)

![Quatre boutons, quatre endroits où le plan D arrive](diagram:cut-buttons)

## Cut ou Edit ?

La page *Cut* sert à assembler vite : un sujet court, une vidéo web, un premier ours (la première version complète, encore brute). Le manuel la recommande aussi pour débuter. [Manuel Resolve 21, p. 654](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf) La page *Edit* donne plus de contrôle : pistes son et image séparées, raccord précis, plusieurs façons de poser un plan. Voir [la page Edit](/montage/la-page-edit-en-profondeur).

Tu n'as pas à choisir pour de bon. Les deux pages ouvrent la même timeline, avec le même contenu. [Manuel Resolve 21, p. 662](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf)

## 1. Importer

1. Clique sur la page **Cut** dans la barre du bas, ou fais Maj + 3. Le manuel donne la plage Maj + 2 à 8 pour les pages, et 3 se déduit de leur ordre. [Manuel Resolve 21, p. 21](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf) Tu vois le Media Pool à gauche, un seul viewer (l'écran de visionnage) et la timeline en bas.
2. En haut du Media Pool, clique sur *Import Media Folder* et choisis ton dossier de rushs. Le dossier devient un chutier (bin), un classeur de clips.
3. Si Resolve propose de changer la cadence d'images du projet, clique sur *Change*, à condition que tes rushs soient bien à la cadence voulue. [Manuel Resolve 21, p. 673](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf)

**Rien n'apparaît ?** Double-clique sur le chutier. Le format peut aussi ne pas être lu : essaie un autre fichier du même dossier. Pour ranger et nommer avant d'importer, vois [organiser et dérusher](/montage/organiser-et-derusher).

## 2. Feuilleter avec la bande source

La *Source Tape* (bande source) colle bout à bout tous les clips du chutier ouvert, et de ses sous-chutiers, dans l'ordre de tri choisi. [Manuel Resolve 21, p. 700](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf) Tu ne les ouvres plus un par un.

1. Ouvre ton chutier.
2. Clique sur l'icône *Source Tape*, en haut à gauche du viewer. Une longue bande apparaît sous l'image, un trait fin entre deux clips.
3. Fais glisser la tête de lecture dans cette bande, ou utilise **J** (arrière), **K** (stop) et **L** (avant). Le clip traversé se sélectionne dans le Media Pool.
4. Au début du passage voulu, appuie sur **I** (point d'entrée).
5. À la fin, appuie sur **O** (point de sortie). La plage choisie se dessine sur la bande.

**La bande montre un seul clip ?** Tu es en mode *Source Clip* : reclique sur l'icône de la bande. **Des plans inutiles l'encombrent ?** Déplace-les dans un autre chutier. [Manuel Resolve 21, p. 674](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf)

Maxime, de la chaîne Pile et Face, garde une main sur la lecture et l'autre sur I et O, avec des touches qu'il a lui-même reprogrammées (AZER et IOP). [Pile et Face 19:40](https://youtu.be/4EkjNoUMG6k?t=1180) Ce ne sont pas les réglages d'usine : avec eux, J, K, L, I et O font le travail.

## 3. Poser les plans

Sous le Media Pool, une rangée de boutons pose la plage marquée. [Manuel Resolve 21, p. 716](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf)

| Bouton | Où arrive le plan | Pour quoi |
|---|---|---|
| *Smart Insert* | À la coupe la plus proche de la tête de lecture, la suite est poussée | Ajouter un plan entre deux autres |
| *Append* | Après le dernier clip, où que soit la tête de lecture | Empiler l'ours |
| *Ripple Overwrite* | À la place du clip sous la tête de lecture, la longueur s'ajuste | Remplacer une prise |
| *Close Up* | Une copie grossie à environ 150 %, recadrée sur le visage s'il en trouve un | Simuler un plan serré |
| *Place On Top* | Sur une piste au-dessus | Poser un plan de coupe |
| *Source Overwrite* | Au-dessus, calé sur le timecode | Tournage à plusieurs caméras synchronisées |

[Manuel Resolve 21, p. 717 à 721](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf)

Avec *Smart Insert*, un petit repère animé sur la règle de la timeline, le *Smart Indicator*, te montre d'avance la coupe visée. [Manuel Resolve 21, p. 716](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf) *Close Up* reste net quand le rush a plus de pixels que la timeline, par exemple du 4K dans un projet 1080. Sinon, l'image s'adoucit.

Pour la poterie :

1. Marque le plan des mains qui centrent la terre. Clique sur *Append*. Il ouvre la timeline, et Resolve crée celle-ci dans le Media Pool. [Manuel Resolve 21, p. 697](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf)
2. Marque les étapes suivantes dans l'ordre du geste, avec *Append* à chaque fois.
3. Oublié : la boule de terre qu'on tape sur la table. Marque-la, place la tête de lecture près du début du premier plan, clique sur *Smart Insert*.
4. Une meilleure prise du bol fini existe ? Place la tête de lecture sur l'ancienne, marque la nouvelle, clique sur *Ripple Overwrite*.
5. Pour montrer le visage pendant le geste, marque-le et clique sur *Place On Top*.

**Le plan n'est pas allé où tu voulais ?** Cmd + Z (Ctrl + Z sous Windows), replace la tête de lecture, recommence. Un doute sur la piste visée ? Clique sur son numéro, à gauche de la timeline du haut. [Manuel Resolve 21, p. 662](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf)

La touche **Q** fait passer le viewer de la timeline à la source, et retour. [Manuel Resolve 21, p. 717](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf)

## 4. Resserrer

La page Cut montre deux timelines : en haut tout le montage, en bas un gros plan autour de la tête de lecture, au zoom fixe. [Manuel Resolve 21, p. 662 et 663](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf) Travaille en bas, navigue en haut.

- **Raccourcir** : tire le bord d'un clip. Sur la piste 1, la suite se resserre toute seule (ripple). Sur les pistes du dessus, rien d'autre ne bouge. [Manuel Resolve 21, p. 747](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf)
- **Déplacer une coupe** sans changer la durée totale (roll) : tire la frontière entre deux clips. [Manuel Resolve 21, p. 748](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf)
- **Changer le contenu** sans changer place ni durée (slip) : tire la poignée au centre du clip. [Manuel Resolve 21, p. 748](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf)
- **Couper en deux** : place la tête de lecture, puis Cmd + \ (Ctrl + \). [Manuel Resolve 21, p. 744](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf)
- **Supprimer** : sélectionne, puis touche Suppr. Sur la piste 1, le trou se referme. [Manuel Resolve 21, p. 746](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf)

Pour repérer les plans qui traînent, ouvre les options de la timeline et active *Boring Detector*. Tu choisis la durée au-delà de laquelle un plan est signalé, et celle en dessous de laquelle il est jugé trop court. [Manuel Resolve 21, p. 709 et 710](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf) C'est un compteur, pas un avis : un long geste du potier peut être ton meilleur moment.

## 5. Passer à la page Edit

1. Clique sur **Edit** dans la barre du bas, ou Maj + 4.
2. Vérifie que la même timeline est ouverte : mêmes plans, même ordre.
3. Si tu ne la vois pas, double-clique sur elle dans le Media Pool.

Deux différences surprennent. Sur Edit, l'image et le son d'un clip apparaissent sur des pistes séparées. [Manuel Resolve 21, p. 665](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf) Et la piste 1 ne se comporte plus comme sur Cut : c'est toi qui décides, geste par geste, si la suite se décale. Avant une grosse retouche, duplique la timeline : clic droit sur elle dans le Media Pool, *Duplicate Timeline*.

## Erreurs fréquentes

| Ce que tu vois | Cause | Remède |
|---|---|---|
| Le plan s'ajoute au début d'un autre, pas sous la tête de lecture | *Smart Insert* vise la coupe la plus proche | Coupe d'abord, puis insère |
| Toute la suite a bougé | Piste 1 en ripple | Désactive *Ripple On*, à gauche de la règle [Manuel Resolve 21, p. 736](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf) |
| *Source Overwrite* ne fait rien | Pas de timecode commun entre les clips | Utilise *Place On Top* |
| La bande source mélange tout | Chutier maître ouvert | Ouvre le bon chutier |
| Gros plan flou | *Close Up* sur un rush à la résolution de la timeline | Réduis le zoom ou retire le plan |

## Avant de passer à la suite

- [ ] Tous les rushs sont dans des chutiers nommés
- [ ] L'ours raconte le geste dans l'ordre
- [ ] Chaque plan a un début et une fin choisis
- [ ] Les plans de coupe sont sur la piste du dessus
- [ ] La timeline est ouverte et dupliquée sur la page Edit
