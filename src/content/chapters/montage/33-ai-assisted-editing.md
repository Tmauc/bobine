---
title: "Monter avec un assistant IA"
seoTitle: "Montage vidéo avec un assistant IA dans Resolve"
description: "Ce qu'un assistant IA peut faire dans Resolve Studio, comment le lui demander, comment vérifier son travail et ce que tu gardes pour toi."
slug: "monter-avec-un-assistant-ia"
guide: "editing"
track: "Selon ton projet"
order: 33
level: 3
updated: "2026-12-26"
---

Un assistant IA peut prendre les tâches longues et mécaniques d'un montage. À toi de relire ce qu'il a fait et de garder les choix qui font le film. Ce chapitre te dit quoi lui confier, comment le demander et où il se trompe.

Un reportage chez un maraîcher : six heures d'images, trois heures de micro, un client qui veut quatre minutes.

![Tu demandes, l'assistant exécute, tu vérifies](diagram:assistant-loop)

## Ce qu'il faut

**DaVinci Resolve Studio**, version 21.1 ou plus récente. Blackmagic annonce l'intégration avec les assistants IA dans la note de mise à jour 21.1, et l'a étendue en 21.2.1 à la transcription, la suppression des silences, le rangement des clips et le rendu de timeline. Les notes de la version gratuite n'en parlent pas. Vérifié le 26 décembre 2026. [Blackmagic, mises à jour](https://www.blackmagicdesign.com/support/family/davinci-resolve-and-fusion)

Il faut aussi un assistant compatible, en dehors de Resolve. Maxime, de Pile et Face, utilise Claude ou ChatGPT et précise qu'il lui a fallu une formule payante. [Pile et Face 2:17](https://youtu.be/Qkd-ptRpqhc?t=137) Les offres changent : vérifie avant de payer.

La liaison passe par un protocole nommé **MCP**, qui permet à l'assistant d'agir dans le logiciel. Le manuel ne décrit pas encore les menus de branchement : suis l'aide fournie avec ta version. Pour donner à ton assistant les recettes et les repères de ce site, passe par la page [Agents](/agents).

## Ce que tu peux déléguer

Ces constats viennent des essais de Maxime sur ses propres projets. Les tiens peuvent être différents.

| Tâche | Son constat | Ta vérification |
|---|---|---|
| Ranger et renommer les médias | Ça marche, gain faible | Ouvre chaque chutier |
| Synchroniser son continu et caméras sans timecode | Très bon, avec une liste de doutes | Contrôle les passages bruyants |
| Classer les propos par thème | Utile sur de longues durées | Relis les extraits à la source |
| Couper silences et reprises | Des bafouilles passent | Écoute toute la voix |
| Poser des plans d'illustration | Une base, pas un montage fini | Regarde chaque plan bouger |
| Marquer les plans manquants | Bien vu sur son essai | Décide de ce que tu retournes |

[Pile et Face 2:42](https://youtu.be/Qkd-ptRpqhc?t=162) pour le rangement, [3:40 3:55](https://youtu.be/Qkd-ptRpqhc?t=235) pour la synchronisation, [5:00 5:06](https://youtu.be/Qkd-ptRpqhc?t=306) pour les thèmes, [7:40 7:34](https://youtu.be/Qkd-ptRpqhc?t=454) pour les reprises, [10:20 10:35](https://youtu.be/Qkd-ptRpqhc?t=635) pour les marqueurs.

Côté durée, sur son projet : vingt à trente minutes pour la synchronisation. La transcription interne de Resolve lui a pris près de deux heures, contre quelques minutes avec un outil externe appliqué aux fichiers audio bruts. [Pile et Face 5:57](https://youtu.be/Qkd-ptRpqhc?t=357) et [6:00 6:13](https://youtu.be/Qkd-ptRpqhc?t=373)

## La méthode, en six pas

1. **Protège le projet.** Duplique la timeline et garde une sauvegarde. Les rushs restent copiés ailleurs.
2. **Donne le contexte** : à quoi sert la vidéo, pour qui, quelle durée. Maxime l'explique avant de demander un classement. [Pile et Face 5:45](https://youtu.be/Qkd-ptRpqhc?t=345)
3. **Commence sans rien modifier** : demande un inventaire et une proposition.
4. **Une tâche à la fois**, avec un résultat que tu peux contrôler.
5. **Exige les doutes** : ce qu'il n'a pas pu vérifier, fichier et timecode.
6. **Corrige à voix claire.** Maxime explique ses erreurs à l'assistant et constate un meilleur essai sur la vidéo suivante. [Pile et Face 8:01](https://youtu.be/Qkd-ptRpqhc?t=481)

Exemple de demande :

```
Projet : reportage de 4 minutes sur un maraîcher, pour le site d'une coopérative.
Ne modifie rien pour l'instant.
Liste les rushs, propose un classement par thème et signale
les sons que tu n'as pas pu synchroniser, avec leur nom de fichier.
```

## Ses limites

- **Il ne voit pas le mouvement.** Il regarde des captures d'écran. Sur un essai, deux images par plan ne suffisaient pas : Maxime conseille d'exiger une capture par seconde pour les plans longs. [Pile et Face 14:13](https://youtu.be/Qkd-ptRpqhc?t=853) Même ainsi, une secousse entre deux captures peut lui échapper.
- **Certains réglages résistent.** Pour le style des sous-titres, l'assistant a dû prendre la souris, plus lentement. [Pile et Face 12:59](https://youtu.be/Qkd-ptRpqhc?t=779)
- **Un seul projet ouvert** : pendant qu'il travaille, tu ne montes pas un autre film dans Resolve. [Pile et Face 13:57](https://youtu.be/Qkd-ptRpqhc?t=837)
- **La créativité** reste son point faible selon Maxime. [Pile et Face 15:18](https://youtu.be/Qkd-ptRpqhc?t=918) Choisir ce que dit le film, c'est ton travail. Jack cite le plan d'illustration placé au bon moment, l'ironie et la micro-expression qui contredit les mots. [Jack 0:53](https://youtu.be/M3oH5gITmsI?t=53)

## Ce qui sort de ta machine

L'assistant agit sur ton ordinateur, mais ce que tu lui donnes part sur les serveurs de son éditeur. [Pile et Face 14:39](https://youtu.be/Qkd-ptRpqhc?t=879) Transcriptions, noms, images d'un client ou d'une personne interviewée : demande l'accord avant, lis les conditions du service, et n'envoie pas ce qui doit rester confidentiel. Ne lui ouvre pas plus de dossiers ou de comptes que la tâche n'en demande.

## Sans Studio

L'intégration n'existe pas en version gratuite. Tu peux quand même faire transcrire tes entretiens ailleurs, coller le texte dans un assistant et lui demander un plan par thèmes, avec la même prudence sur la confidentialité. Tu fais ensuite les coupes toi-même, comme dans [monter une interview](/montage/monter-une-interview).

Avec Studio mais sans assistant externe, **IntelliSearch** cherche des personnes et des objets dans le Media Pool, après analyse par un modèle à télécharger. [Manuel Resolve 21, p. 409](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf)

## Erreurs fréquentes

| Ce que tu vois | Cause | Remède |
|---|---|---|
| Une citation qui n'existe pas | Résumé pris pour du verbatim | Retrouve chaque phrase au timecode |
| Un plan tremblé dans le montage | Jugé sur des images fixes | Regarde en lecture réelle |
| Un son décalé sur un passage | Audio saturé, doute non relu | Vérifie les clips signalés |
| Impossible de savoir ce qui a changé | Demande trop large, sans copie | Une tâche, une timeline dupliquée |
| Un film plat | Structure laissée à l'assistant | Réécris l'[histoire](/montage/construire-l-histoire) toi-même |

## Contrôle

- [ ] La timeline d'origine est intacte
- [ ] Les doutes signalés sont levés un par un
- [ ] Chaque propos cité a été réécouté
- [ ] J'ai regardé le film entier, image et son
- [ ] Les personnes concernées savent ce qui a été envoyé
