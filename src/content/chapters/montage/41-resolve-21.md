---
title: "Resolve 21 : ce qui change pour toi"
seoTitle: "DaVinci Resolve 21 : nouveautés utiles et mise à jour"
description: "Les nouveautés de Resolve 21 classées par geste, gratuites ou Studio, avec un avis sur chacune et la sauvegarde à faire avant de mettre à jour."
slug: "resolve-21-ce-qui-change"
guide: "editing"
track: "Resolve pas à pas"
order: 41
level: 2
updated: "2026-12-26"
---

Tu vas décider si tu passes à Resolve 21, puis le faire sans perdre un projet.

La version 21.0 est sortie le 3 juin 2026. La dernière publiée à notre vérification est la 21.2.2, du 15 décembre. [Notes 21.0](https://www.blackmagicdesign.com/support/content/readme/6aefbffe870f4ba686e61ecb83b19ec0) [Notes 21.2.2](https://www.blackmagicdesign.com/support/content/readme/11690d9607014e7584a3818a6d69d955) (Vérifié le 26 décembre 2026.)

Dans les tableaux, « Studio » veut dire que Blackmagic réserve la fonction à la version payante. « Gratuit » veut dire que ni son guide des nouveautés ni son manuel ne la réservent. Les avis sont les nôtres.

## Avant tout : ton ordinateur suit-il ?

- **Mac** : macOS 15 ou plus récent, et une puce Apple. Un Mac à processeur Intel reste sur l'ancienne version.
- **Windows** : avec une carte NVIDIA, pilote Studio 581.57 ou plus récent.
- **Outils d'IA avancés** : depuis la 21.1, les notes demandent au moins 16 Go de mémoire sur Mac, et 16 Go de mémoire vidéo sous Windows et Linux.

[Notes 21.2, configuration](https://www.blackmagicdesign.com/support/content/readme/630fd2cb208a46df9493de661a76628a)

## Monter

| Nouveauté | Pour quoi, et où | Version | Ça vaut le passage ? |
|---|---|---|---|
| Images clés revues | Courbes à quatre poignées, rebond, boucle, sur plusieurs plans à la fois, dans l'éditeur d'images clés de la page Edit | Gratuit | Oui si tu animes des titres ou des zooms |
| Comparer deux états | Clic droit sur la timeline, *Compare with Timeline Backup* : ce qui a changé depuis une sauvegarde | Gratuit | Oui si tu fais des retours client |
| Texte | Correction orthographique, fenêtre de choix des polices, rechercher et remplacer dans les sous-titres | Gratuit | Oui si tu sous-titres |
| Image dans l'image | Effet *Picture in Picture*, une fenêtre sur le plan | Gratuit | Confort |
| *Trim Editor* (21.1) | Ajustements à la souris, couper et coller un trou | Gratuit | Confort |

[Guide des nouveautés 21, p. 62 à 81](https://documents.blackmagicdesign.com/SupportNotes/DaVinci_Resolve_21_New_Features_Guide.pdf) [Manuel Resolve 21, p. 3773](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf) [Notes 21.1](https://www.blackmagicdesign.com/support/content/readme/baf7c071c0524fbf8ccc961925c9f443)

## Étalonner

| Nouveauté | Pour quoi, et où | Version | Ça vaut le passage ? |
|---|---|---|---|
| Nœuds en liste de calques | Icône en haut à gauche de l'éditeur de nœuds | Gratuit | Oui si les graphes te perdent, lis-les en pile |
| Versions de groupe | Clic droit sur un plan groupé, menu *Groups* : plusieurs looks pour tout un groupe | Gratuit | Oui si tu proposes des variantes |
| *CineFocus* | Flou d'arrière-plan et point déplacé après coup, dans les effets | Studio | À essayer sur des plans de téléphone tout nets |
| LUT manquantes (21.1) | Relier une LUT perdue depuis le *LUT Manager* | Gratuit | Oui si tu reçois des projets d'autres |

::map{page="color" zones="nodes"}

[Guide des nouveautés 21, p. 45 et 91](https://documents.blackmagicdesign.com/SupportNotes/DaVinci_Resolve_21_New_Features_Guide.pdf) [Manuel Resolve 21, p. 3599](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf) [Notes 21.1](https://www.blackmagicdesign.com/support/content/readme/baf7c071c0524fbf8ccc961925c9f443)

## Son

| Nouveauté | Pour quoi, et où | Version | Ça vaut le passage ? |
|---|---|---|---|
| Pistes dossiers | Page Fairlight, sélectionne des pistes, clic droit, *Add Tracks to New Folder* : replie les bruitages en une ligne | Gratuit | Oui au-delà d'une dizaine de pistes |
| Mono sur piste stéréo | Un son mono s'entend à gauche et à droite | Gratuit | Petit gain, un piège de moins |
| Voix de synthèse | *Timeline > AI Tools > Speech Generator*, après téléchargement du modèle dans *Extras Download Manager* | Studio | Pour une voix témoin avant d'enregistrer la tienne |

[Guide des nouveautés 21, p. 42, 74 et 105](https://documents.blackmagicdesign.com/SupportNotes/DaVinci_Resolve_21_New_Features_Guide.pdf) [Manuel Resolve 21, p. 3944 et 3976](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf)

## IA

| Nouveauté | Pour quoi | Version | Ça vaut le passage ? |
|---|---|---|---|
| *IntelliSearch* | Chercher des personnes et des objets dans tes rushs, après analyse (*AI Clip Analysis*) | Studio | Oui sur des heures de rushs |
| *Slate ID* | Lire les claps et remplir scène et prise | Studio | Seulement si tu tournes avec un clap |
| *UltraSharpen*, *Motion DeBlur* | Rattraper un plan mou ou filé | Studio | Dépannage, pas un réflexe de tournage |
| Retouches de visage | Âge, forme, imperfections | Studio | Selon ton métier, avec l'accord de la personne filmée |
| Assistants IA (21.1) | Un [assistant piloté par MCP](/montage/monter-avec-un-assistant-ia) agit dans Resolve | Studio | Pour les tâches longues, sur une copie |

**Tu utilises des scripts en version gratuite ?** Depuis la 21.1, le scripting en Python est passé dans Studio. Vérifie tes outils avant de mettre à jour. [Notes 21.1, version gratuite](https://www.blackmagicdesign.com/support/content/readme/59dd4eef1f4941c29fb8dc48b33f5c87)

[Notes 21.1, Studio](https://www.blackmagicdesign.com/support/content/readme/baf7c071c0524fbf8ccc961925c9f443) [Manuel Resolve 21, p. 409, 426, 471, 3677, 3684, 3694 et 3727](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf)

## Organiser

| Nouveauté | Pour quoi, et où | Version | Ça vaut le passage ? |
|---|---|---|---|
| Onglets de chutiers | Clic droit sur un chutier, *Open as New Tab* | Gratuit | Oui sur un projet chargé |
| Étoiles sur les plans | Noter de 1 à 5 dans les métadonnées *Shot & Scene* | Gratuit | Oui pour trier les prises |
| Recherche dans les réglages | Préférences et réglages du projet | Gratuit | Confort quotidien |
| [Page Photo](/etalonnage/la-page-photo) | Trier et étalonner des photos | Gratuit, sauf la prise de vue reliée | Oui si tu livres aussi des images fixes |

[Guide des nouveautés 21, p. 82, 83 et 149](https://documents.blackmagicdesign.com/SupportNotes/DaVinci_Resolve_21_New_Features_Guide.pdf) [Manuel Resolve 21, p. 645](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf)

## En plein projet ?

**Termine d'abord.** Un projet créé ou ouvert en 21 ne s'ouvre plus en 20.3.2. La bibliothèque de projets reste compatible avec la 20.3.2, mais pas ce projet-là. Blackmagic recommande de sauvegarder la bibliothèque et chaque projet avant de l'ouvrir en 21. [Notes 21.2](https://www.blackmagicdesign.com/support/content/readme/630fd2cb208a46df9493de661a76628a)

Entre deux versions 21, les notes ne promettent pas de retour arrière non plus. Sur un film à livrer, garde la version qui marche.

## Sauvegarder, puis mettre à jour

1. Note le numéro de ta version actuelle et garde son installateur.
2. Dans le *Project Manager*, ouvre la barre des *Project Libraries*, clique sur le **i** de ta bibliothèque, puis *Back Up*. [Manuel Resolve 21, p. 86](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf)
3. Pour chaque projet en cours : clic droit, *Export Project With Stills and LUTs*. [Manuel Resolve 21, p. 79](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf)
4. Copie ces fichiers et tes médias sur un autre disque : [sauvegarder](/montage/sauvegarder-et-travailler-a-plusieurs).
5. Installe la 21. Si Resolve le demande, *Upgrade Project Library*. [Manuel Resolve 21, p. 4313](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf)
6. Ouvre d'abord un projet terminé : images, son, titres, LUT, puis un export d'essai.

## Revenir en arrière

Réinstalle ton ancienne version, puis restaure la sauvegarde : bouton *Restore* des *Project Libraries*, ou import de tes fichiers `.drp` d'avant. [Manuel Resolve 21, p. 87](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf)

Tu retrouves l'état de la sauvegarde. Le travail fait ensuite dans la 21 ne suit pas. Nous n'avons pas essayé ce retour : fais-le d'abord à blanc si un projet compte.

## Erreurs fréquentes

| Ce que tu vois | Cause | Remède |
|---|---|---|
| Ton ancienne version n'ouvre pas le projet | Il a été ouvert en 21 | Reprends la sauvegarde d'avant |
| Un outil d'IA manque ou reste gris | Version gratuite, modèle non téléchargé ou machine trop juste | Vérifie dans cet ordre |
| L'installation refuse ton Mac | Processeur Intel ou macOS trop ancien | Reste sur ta version |
| Des collaborateurs ne suivent pas | Versions différentes dans l'équipe | Changez le même jour, entre deux projets |

## Contrôle

- [ ] Aucun projet urgent n'est en cours
- [ ] Ma machine et mon système conviennent
- [ ] La bibliothèque est sauvegardée
- [ ] Les projets en cours sont exportés
- [ ] J'ai gardé l'installateur de l'ancienne version
- [ ] Un projet test s'ouvre et s'exporte
