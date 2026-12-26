---
title: "Choisir son matériel sans se ruiner"
seoTitle: "Quel ordinateur pour DaVinci Resolve 21 ?"
description: "Pars de la configuration minimale officielle et de tes propres fichiers pour savoir quoi garder, quoi ajouter et quoi tester avant d'acheter."
slug: "choisir-son-materiel"
guide: "editing"
track: "Travailler longtemps"
order: 39
level: 1
updated: "2026-12-26"
---

À la fin, tu sauras si ta machine suffit, quelle pièce te freine, et quoi vérifier sur la suivante avant de payer.

L'exemple est inventé : Sami filme au téléphone en H.265 et à l'hybride en H.264, monte sur un portable sous Windows, et songe à tout remplacer. Aucune marque ni aucun modèle ici : ils vieillissent en quelques mois, tes critères non. Ce site ne touche rien sur un achat.

![Le trajet d'une image dans la machine, et la pièce qui peut la freiner à chaque étape](diagram:hardware-path)

## 1. Le minimum officiel

Relevé le 26 décembre 2026 dans le read me de Resolve 21.2.2, daté du 14 décembre. [Blackmagic, read me](https://www.blackmagicdesign.com/support/content/readme/11690d9607014e7584a3818a6d69d955)

| Système | Version et processeur | Mémoire vive | Carte graphique |
|---|---|---|---|
| Mac | macOS 15 ou plus récent, puce Apple Silicon | 8 Go, 16 Go avec Fusion | Intégrée à la puce |
| Windows | Windows 10 Creators Update au moins | 16 Go, 32 Go avec Fusion | Intégrée ou dédiée, 4 Go de mémoire vidéo au moins, OpenCL 1.2 ou CUDA 12.8 |
| Windows sur ARM | Windows 11, Snapdragon X Elite ou NVIDIA RTX Spark | 16 Go, 32 Go en 4K ou avec Fusion | Celle de la puce |
| Linux | Rocky Linux 8.6 | 32 Go | Dédiée, 4 Go au moins |

Avec une carte NVIDIA sous Windows, il faut aussi le pilote *Studio* 581.57 ou plus récent. Les Mac à processeur Intel ne sont plus dans la liste.

**Minimum ne veut pas dire confortable.** Le tableau dit que le logiciel est prévu pour tourner, pas que tes rushs se liront sans à-coups. Resolve s'autorise par défaut 75 % de la mémoire vive, au maximum. [Manuel Resolve 21, p. 100](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf) Sur 16 Go, cela fait 12.

## 2. Tes fichiers décident

### Le H.264 et le H.265

Téléphones, hybrides et drones enregistrent surtout ces formats compressés. Ils prennent peu de place et demandent beaucoup à la lecture. Ce que Resolve sait lire et accélérer dépend du système **et** de la version. [Blackmagic, formats et codecs](https://documents.blackmagicdesign.com/SupportNotes/DaVinci_Resolve_21_Supported_Codec_List.pdf)

| Système | Version gratuite | Studio |
|---|---|---|
| Mac | Lecture accélérée par la puce graphique | Pareil |
| Windows | Seulement les formats que Windows lit lui-même : 8 bits en H.264, 8 ou 10 bits en H.265 | Plus de profils et accélération |
| Linux | Pas de lecture | Lecture, accélérée sur carte NVIDIA |

Chez Sami, c'est peut-être là que ça bloque. Avant de changer d'ordinateur : ses fichiers sont-ils en 10 bits en H.264 ? Un plan ne s'importe-t-il pas, ou reste-t-il sans image ? Alors la machine n'est pas en cause. Deux sorties : convertir les rushs, ou passer à Studio.

Pour connaître le codec d'un rush, sélectionne-le sur la page Media : l'en-tête de l'éditeur de métadonnées l'affiche avec la résolution et la cadence. [Manuel Resolve 21, p. 365](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf) Pour savoir s'il est en 8 ou en 10 bits, regarde le réglage d'enregistrement de ton appareil.

### ProRes et DNxHR

Plus faciles à lire, beaucoup plus lourds. La pièce qui travaille est le **disque**.

### Blackmagic RAW et autres RAW

La carte graphique les développe. Vérifie qu'elle est activée dans *Preferences > System > Decode Options*. [Manuel Resolve 21, p. 102](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf)

### Les effets

La réduction de bruit, les compositions Fusion et les outils d'IA chargent la carte graphique et la mémoire, quel que soit le format. Le minimum double d'ailleurs la mémoire avec Fusion sur Mac et Windows. Plusieurs de ces outils sont réservés à Studio.

## 3. La place, à calculer

Prends un de tes rushs, note sa taille et sa durée. Puis :

**débit en Mb/s = taille en Go × 8 000 ÷ durée en secondes**

**Go par heure = débit en Mb/s × 0,45**

Un plan de 60 secondes qui pèse 750 Mo, soit 0,75 Go, a un débit de 100 Mb/s. Une heure prend alors 45 Go. Pour douze heures de rushs : 540 Go. Avec les trois copies des [sauvegardes](/montage/sauvegarder-et-travailler-a-plusieurs), 1,6 To, avant les proxys et les exports.

Trois rôles à prévoir : le système et les logiciels, les médias et le cache sur le disque **le plus rapide**, les sauvegardes sur un disque à part. Le cache se range dans le premier volume de la liste *Media Storage*. [Manuel Resolve 21, p. 101](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf)

## 4. Diagnostiquer avant d'acheter

1. Suis [un montage fluide](/montage/un-montage-fluide-sur-une-machine-modeste) : résolution de travail, proxys, cache.
2. Regarde en haut du viseur le compteur d'images par seconde et le voyant de la carte graphique. Vert, il reste de la marge. Rouge, elle ne suit pas. [Manuel Resolve 21, p. 199](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf)
3. Note ce qui bloque : la lecture simple, les effets, l'export ou la place.

| Ce qui bloque | Première piste |
|---|---|
| Lecture d'un plan sans effet, H.264 ou H.265 | Proxys, puis le tableau des codecs |
| Lecture d'un gros fichier ProRes ou RAW | Disque plus rapide |
| Plans étalonnés ou débruités | Carte graphique |
| Fusion, gros projets, logiciel qui se ferme | Mémoire vive |
| Disque plein | Stockage, pas ordinateur |

Les proxys règlent ton problème ? Tu n'as rien à acheter.

## 5. Si tu achètes, dans cet ordre

1. **Le système et la puce** respectent le minimum, et lisent ton codec dans la version que tu utiliseras.
2. **La mémoire vive** dépasse le minimum, surtout avec Fusion. Sur un Mac Apple Silicon, elle ne s'ajoute pas après : choisis-la à l'achat. Ailleurs, demande si elle est soudée.
3. **La mémoire de la carte graphique** au-delà des 4 Go si tu débruites ou travailles en 4K.
4. **Le stockage** : assez grand pour le projet en cours, plus un disque de sauvegarde au budget.
5. **L'écran**, surtout si tu étalonnes : voir [l'écran et la pièce](/etalonnage/l-ecran-et-la-piece).

Sur un portable, une machine rapide deux minutes peut ralentir une fois chaude. Seul un essai long le montre.

### L'essai qui vaut tous les comparatifs

Mets sur une clé tes trois rushs les plus lourds. En magasin ou chez quelqu'un qui a la machine visée :

1. Importe-les dans une timeline à ta résolution habituelle.
2. Lis-les sans effet, puis avec ta couleur habituelle, en regardant le compteur.
3. Exporte une minute et chronomètre.
4. Refais exactement la même chose sur ta machine actuelle.

Tu compares deux chiffres sur **tes** fichiers. Un test fait sur d'autres formats ne te dit rien de sûr.

## Erreurs fréquentes

| Ce que tu observes | Cause probable | Remède |
|---|---|---|
| Nouvel ordinateur, même saccade | Codec non accéléré dans ta version | Tableau des codecs, proxys |
| Disque plein au milieu du projet | Place non calculée | Calcule avant de tourner |
| Lecture hachée depuis une clé | Disque trop lent | Copie sur le disque rapide |
| Resolve ne démarre pas | Sous le minimum, ou pilote ancien | Compare avec le tableau, mets le pilote à jour |

## Avant de dépenser

- [ ] Ma machine a été comparée au minimum officiel du jour
- [ ] Je connais le format et le débit de mes rushs
- [ ] J'ai essayé les proxys
- [ ] Je sais quelle pièce bloque
- [ ] La machine visée a été essayée avec mes fichiers
