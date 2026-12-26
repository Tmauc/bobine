---
title: "Monter à plusieurs caméras"
seoTitle: "Multicam DaVinci Resolve : synchroniser et couper en direct"
description: "Prépare la synchronisation au tournage, fabrique un clip multicaméra, coupe au clavier pendant la lecture et rattrape une prise qui dérive."
slug: "monter-a-plusieurs-cameras"
guide: "editing"
track: "Travailler longtemps"
order: 36
level: 2
updated: "2026-12-26"
---

Une fois les caméras et le micro calés à l'image près, tu montes en regardant : un clic, et l'angle change. C'est ce que tu vas mettre en place ici.

L'exemple : une émission de cuisine à deux, trois caméras (large, visage, mains au-dessus du plan de travail) et un enregistreur audio posé sur la table.

![Quatre fichiers lancés à des moments différents, alignés sur le même claquement de mains, puis une piste de montage qui passe d'un angle à l'autre](diagram:multicam-sync)

## 1. Au tournage : donner un repère

Resolve aligne les fichiers d'après un repère commun. Offre-lui le plus net possible.

- **Chaque caméra enregistre du son**, même mauvais. Sans lui, la synchronisation par le son est impossible.
- **Un claquement de mains** devant toutes les caméras au début, un autre à la fin.
- **On n'arrête pas les caméras** entre deux phrases : un fichier par caméra se range mieux que vingt.
- **Même cadence partout**, et la même carte nommée pareil : LARGE, VISAGE, MAINS.

Le placement des caméras est dans [couverture d'une scène](/montage/couverture-d-une-scene).

## 2. Fabriquer le clip multicaméra

1. Renomme les fichiers ou remplis le champ *Angle* dans les métadonnées, sur la page Media.
2. Sélectionne les trois vidéos et le son, clic droit, *Create Multicam Clip Using Selected Clips*.
3. Règle la fenêtre qui s'ouvre, puis *Create*.

| Réglage | Pour l'émission | Autres choix |
|---|---|---|
| *Angle Sync* | **Sound** | *Timecode*, points *In* ou *Out*, *Marker* |
| *Multicam Audio* | **Reference Audio** : le fichier de l'enregistreur sert à tous les angles | *Source Audio Channels*, *Adaptive Tracks*, *All Angles* |
| *Angle Name* | Métadonnée *Angle* | Numéros, nom du fichier |
| *Detect clips from same camera* | Coché si une caméra a produit plusieurs fichiers | Décoché |

Tout cela se fait en version gratuite. [Manuel Resolve 21, p. 1061 à 1063](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf)

**Une caméra n'a pas de son ?** Pose un point d'entrée sur l'image du claquement dans chaque fichier, et choisis *In* dans *Angle Sync*.

## 3. Vérifier la synchro, au début et à la fin

Clic droit sur le clip multicaméra dans le Media Pool, *Open in Timeline*. Les angles sont empilés, un par piste.

1. Va au premier claquement et avance image par image : les mains se touchent sur le même instant partout.
2. Va au dernier claquement et recommence.
3. Décalage constant ? Sélectionne l'angle fautif et déplace-le avec **,** et **.** [Manuel Resolve 21, p. 1066](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf)
4. Juste au début, faux à la fin ? La prise **dérive**. Coupe la piste en retard pendant un silence et recale la seconde moitié.

Profites-en pour supprimer une piste inutile, ou pour changer l'ordre des angles (clic droit sur l'en-tête de piste, *Move Track Up* ou *Down*). Referme avec le chemin de navigation, en bas à gauche de la timeline.

## 4. Couper pendant la lecture

1. Crée une timeline et poses-y le clip multicaméra.
2. Dans le menu de mode du viewer de gauche, choisis *Multicam*. Les angles s'affichent en mosaïque. Depuis la 21.1, Blackmagic range ce mode dans les réglages du viewer de timeline : s'il manque à gauche, cherche sur le viewer de droite. [Notes 21.1](https://www.blackmagicdesign.com/support/content/readme/59dd4eef1f4941c29fb8dc48b33f5c87)
3. Active **Video Only** : les coupes changent l'image et le son de l'enregistreur reste entier.
4. Lance la lecture. Clique sur un angle, ou tape son numéro : Resolve coupe et bascule.

| Geste | Mac | Windows |
|---|---|---|
| Couper et passer à l'angle 1 à 9 | 1 à 9 | 1 à 9 |
| Changer l'angle du morceau en cours, sans couper | Option + 1 à 9 | Alt + 1 à 9 |
| Angle précédent ou suivant | Cmd + Maj + flèches | Ctrl + Maj + flèches |

[Manuel Resolve 21, p. 1066 à 1069](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf) Sur un clavier français, teste les chiffres avant de lancer une longue prise.

Ne corrige rien pendant la passe. Une erreur ? Continue. Ensuite, place la tête de lecture sur le morceau fautif et fais **Option + clic** sur le bon angle. Pour ajuster le moment d'une coupe, repasse le viewer en *Source* et travaille comme sur n'importe quel raccord.

**La mosaïque saccade ?** Affiche quatre cases au lieu de neuf, et crée des [proxys](/montage/un-montage-fluide-sur-une-machine-modeste) (des copies légères des rushs) avant de commencer.

### Qui montrer

Pour la cuisine : le visage quand la personne raconte, les mains quand le geste apprend quelque chose, le large quand elles parlent ensemble ou quand l'une se déplace. Coupe juste avant le besoin : quand on dit « regarde », les mains sont déjà là.

## 5. La version automatique, avec Studio

*Multicam SmartSwitch* analyse les angles et le son, et coupe vers la personne qui parle. Clic droit sur le clip dans la timeline, *Multicam SmartSwitch*, *Analyze*. Tu règles la durée minimale d'un plan et la fréquence du retour au large. La fonction est réservée à Studio. [Manuel Resolve 21, p. 1070 à 1072](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf)

Prends-le comme un premier jet. Il suit la parole : le gros plan sur les mains qui pétrissent en silence, c'est à toi de le poser.

## 6. La couleur et la sortie

Dans un clip multicaméra, chaque angle a son propre étalonnage. Pour les voir tous, utilise *Open in Timeline* avant d'aller sur la page Color. La méthode est dans [raccorder plusieurs caméras](/etalonnage/raccorder-plusieurs-cameras).

Une fois le montage figé, clic droit, *Flatten Multicam Clip* transforme chaque morceau en clip ordinaire. Duplique la timeline avant : après, on ne change plus d'angle.

## Erreurs fréquentes

| Ce que tu vois | Cause | Remède |
|---|---|---|
| Les lèvres traînent partout | Angle mal aligné | *Open in Timeline*, déplace la piste |
| Décalage qui grandit | La prise dérive | Coupe dans un silence, recale |
| Le son change à chaque coupe | Coupe image et son | Active *Video Only* |
| Un angle noir | Caméra arrêtée à ce moment | Passe sur le large |
| Une coupe à chaque phrase | Passe faite au réflexe | Supprime les coupes, garde les plans tenus |

## Contrôle

- [ ] La synchro est juste au début et à la fin
- [ ] Le son vient d'une seule source
- [ ] Chaque coupe montre quelque chose de neuf
- [ ] Le large sert aux moments à deux
- [ ] La timeline est dupliquée avant d'aplatir
