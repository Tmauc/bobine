---
title: "Sauvegarder et travailler à plusieurs"
seoTitle: "Sauvegarder un projet DaVinci Resolve et le restaurer"
description: "Sache ce que Resolve sauvegarde seul et ce qu'il oublie, restaure un projet pas à pas, teste ta sauvegarde et partage le travail sans rien écraser."
slug: "sauvegarder-et-travailler-a-plusieurs"
guide: "editing"
track: "Travailler longtemps"
order: 37
level: 2
updated: "2026-12-26"
---

Un disque mort ou une timeline massacrée doit te coûter une heure, pas ton film. Tu vas régler les sauvegardes, puis faire une vraie restauration, au moins une fois.

Un mariage ne se refilme pas. Imagine 300 Go de rushs sur un seul disque externe, trois semaines de montage, et ce disque qui tombe.

![Ce que chaque sauvegarde emporte : presque toutes gardent le montage, seule l'archive emporte les rushs](diagram:backup-scope)

Les sauvegardes, l'archive et la copie des cartes sont dans la version gratuite.

## 1. Savoir où vit ton travail

Un projet Resolve n'est pas un fichier posé à côté de tes rushs. Il est rangé dans une **bibliothèque de projets** (project library), une base de données. Par défaut elle est locale, sur le disque de ta machine. [Manuel Resolve 21, p. 82](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf)

Tes rushs, eux, restent où ils sont. Le projet n'en garde que l'adresse. Copier ton dossier de rushs ne sauvegarde donc pas le montage, et sauvegarder le montage ne sauvegarde pas les rushs.

## 2. Ce que Resolve fait seul

Trois mécanismes, à vérifier dans *DaVinci Resolve > Preferences > User > Project Save and Load*. [Manuel Resolve 21, p. 114 à 117](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf)

| Mécanisme | Ce qu'il garde | Te protège de | Ne te protège pas de |
|---|---|---|---|
| *Live Save* | L'état actuel, au fil des gestes | Un plantage | Une erreur, qu'il enregistre aussi |
| *Timeline Backups* | Des versions passées de chaque timeline | Un montage abîmé | La perte du disque où elles sont |
| *Project Backups* | Des versions passées du projet entier | Un projet abîmé ou effacé par erreur | La perte du disque où elles sont |

- *Live Save* est actif par défaut. Laisse-le. [Manuel Resolve 21, p. 90](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf)
- Coche *Project Backups* et *Timeline Backups*.
- Une version de projet contient tout le projet, **sauf les images fixes de la galerie et les LUT**. [Manuel Resolve 21, p. 90](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf)
- Les réglages de durée disent tous les combien de minutes, pendant combien d'heures et combien de jours garder. **Monte le nombre de jours** au-delà de la durée de ton projet : passé la limite, les plus anciennes versions sont effacées.
- **Change le dossier.** Par défaut, les versions vont dans *ProjectBackup*, sur le disque de travail. Choisis un autre disque. [Manuel Resolve 21, p. 91](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf)

Aucune version n'est créée tant que rien ne change. Laisser Resolve ouvert toute la nuit n'efface donc pas les bonnes. [Manuel Resolve 21, p. 116](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf)

## 3. Ce que Resolve ne fait pas

**Il ne copie pas tes médias.** Ni les rushs, ni la musique, ni la voix off. Le manuel ne dit rien non plus des polices et des plugins installés : note-les et garde leurs fichiers à part.

### Copier les cartes le jour du tournage

La page **Media** a un outil de copie vérifiée.

1. Bouton *Clone*, à gauche au-dessus du Media Pool, puis *Add Job*.
2. Glisse la carte dans *Drop source here*.
3. Glisse **deux** disques différents dans *Drop destination here*.
4. *Clone*. Resolve compare les copies à l'original et écrit un rapport sur chaque disque. [Manuel Resolve 21, p. 373 et 374](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf)

Ne formate la carte qu'après avoir ouvert un fichier sur chacun des deux disques.

### Combien de copies

L'ANSSI, l'agence française de cybersécurité, recommande la règle **3-2-1** : trois copies, sur deux supports différents, dont une hors ligne, c'est-à-dire débranchée. [ANSSI, sauvegarde, R11](https://messervices.cyber.gouv.fr/documents-guides/anssi_fondamentaux_sauvegarde_systemes_dinformation_v1.1.pdf) Pour le mariage : le disque de travail, un second disque branché le temps de la copie, et une copie rangée ailleurs que chez toi. Maxime préfère plusieurs petits disques à un seul gros : une panne emporte moins. [Pile et Face 4:30](https://youtu.be/E7lM2SVMtO0?t=270)

## 4. Les copies que tu fais toi-même

- **Fin de séance : le fichier projet.** Dans le *Project Manager*, clic droit sur le projet, *Export Project With Stills and LUTs*. Tu obtiens un fichier `.drp` avec la galerie et les LUT, sans aucun média. Mets la date dans le nom. [Manuel Resolve 21, p. 79](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf)
- **Avant une grosse manœuvre : la timeline.** **Cmd + Option + S** (Ctrl + Alt + S) crée un point de retour nommé. [Manuel Resolve 21, p. 92](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf)
- **Avant une mise à jour de Resolve : la bibliothèque.** Barre latérale des bibliothèques, icône *i* à droite de la tienne, *Back Up*. [Manuel Resolve 21, p. 4312 et 4313](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf)
- **Fin du film : l'archive.** Clic droit sur le projet, *Archive*. Resolve écrit un dossier `.dra` avec le projet et tous les médias qu'il utilise. Prévois la place, et vérifie la liste des erreurs à la fin : un média hors ligne manquera. [Manuel Resolve 21, p. 95](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf)

L'archive n'emporte que les médias **utilisés par le projet**. Un rush jamais importé n'y est pas : elle ne remplace pas la copie des cartes.

## 5. Restaurer, selon la panne

### J'ai abîmé ma timeline

1. Dans le Media Pool, clic droit sur la timeline, *Restore Timeline Backup*.
2. Choisis l'heure d'avant la bêtise.
3. La version revient comme une **nouvelle** timeline, avec *Backup* dans son nom. L'actuelle n'est pas touchée. [Manuel Resolve 21, p. 92](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf)

Timeline supprimée ? Menu d'options du Media Pool, *Deleted Timeline Backups*.

### Mon projet est abîmé ou effacé

1. Ouvre le *Project Manager*, clic droit sur le projet, *Project Backups*.
2. Trie par date, choisis une version, *Load*.
3. Elle s'ouvre comme un projet séparé. [Manuel Resolve 21, p. 91](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf)

### Mon disque est mort

1. Copie les rushs depuis ta sauvegarde vers un disque sain.
2. Dans le *Project Manager*, importe ton dernier `.drp` (glisse-le dans la fenêtre). Pour une archive : copie d'abord le dossier `.dra` sur le disque où tu veux travailler, car le projet restauré lit ses médias dedans, puis clic droit dans le vide, *Restore*. [Manuel Resolve 21, p. 96](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf)
3. Clips en rouge ? Sélectionne-les tous dans le Media Pool, clic droit, *Relink Selected Clips*, choisis le dossier des rushs. Accepte la recherche approfondie si Resolve la propose.
4. Même arborescence sur un nouveau disque ? *Change Source Folder* est plus rapide. [Manuel Resolve 21, p. 416](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf)

## 6. Le test de restauration, à faire une fois

Une sauvegarde jamais restaurée est un espoir. Compte une demi-heure.

1. Exporte le `.drp` et copie les rushs sur le disque de sauvegarde.
2. Quitte Resolve. Débranche le disque de travail, ou renomme provisoirement le dossier des rushs d'origine.
3. Rouvre Resolve et crée une bibliothèque vide : *Project Manager*, barre latérale des bibliothèques, *Local*, *Add Project Library*, *Create*, nomme-la TEST. [Manuel Resolve 21, p. 4310](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf)
4. Importe le `.drp` dedans et relie les clips à la **copie**.
5. Vérifie : aucun clip rouge, la musique et les titres sont là, les couleurs sont les mêmes.
6. Exporte trente secondes et regarde-les.
7. Rends son nom au dossier d'origine et reviens à ta bibliothèque habituelle.

Ce qui a manqué pendant le test (une police, une LUT, une musique restée dans *Téléchargements*) rejoint le dossier du projet.

## 7. Travailler à plusieurs

**Sans serveur**, passez-vous le travail à tour de rôle : mêmes rushs chez chacun, puis un `.drp` pour le projet, ou un `.drt` pour une seule timeline (*File > Export > Export AAF, XML, DRT*). [Manuel Resolve 21, p. 391](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf) Une règle évite le pire : une seule personne a la main à la fois.

**En même temps**, il faut une bibliothèque partagée, sur *Blackmagic Cloud* ou sur un serveur de projets du réseau, et des médias accessibles à chaque poste. Ouvre le projet puis *File > Multiple User Collaboration*. Un chutier (bin) ouvert par quelqu'un est verrouillé pour les autres, et une pastille signale ce qui a changé chez eux. [Manuel Resolve 21, p. 4329 à 4336](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf) La collaboration est possible en version gratuite, selon la liste officielle de la version 19. [Blackmagic, fonctions Studio](https://documents.blackmagicdesign.com/SupportNotes/DaVinci_Resolve_Studio_Features.pdf) Un service en ligne peut avoir son propre tarif : vérifie-le avant.

Un projet partagé n'est pas un projet sauvegardé : ce que l'un efface disparaît pour tous.

## Erreurs fréquentes

| Ce que tu vois | Cause | Remède |
|---|---|---|
| Clips rouges après restauration | Les médias ne sont pas dans le `.drp` | *Relink* vers la copie des rushs |
| Aucune version dans *Project Backups* | Case non cochée | Coche-la aujourd'hui |
| Les LUT manquent | Version automatique, sans LUT | `.drp` avec *Stills and LUTs* |
| Projet et sauvegardes perdus ensemble | Même disque | Change le dossier des versions |
| Police remplacée dans un titre | Police absente de la machine | Installe-la depuis ton dossier de projet |

## Contrôle

- [ ] *Live Save*, *Project Backups* et *Timeline Backups* actifs
- [ ] Les versions automatiques vont sur un autre disque que le projet
- [ ] Les rushs existent en deux copies, plus une hors de chez moi
- [ ] Un `.drp` daté avec images fixes et LUT
- [ ] Le test de restauration a été fait une fois
