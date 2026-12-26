---
title: "Monter un vlog"
seoTitle: "Comment monter un vlog en trois séances"
description: "Passe d'un week-end de rushes à une vidéo publiée en trois séances : trier sur la page Cut, construire sur la parole, habiller, exporter."
slug: "monter-un-vlog"
guide: "editing"
track: "Selon ton projet"
order: 29
level: 1
updated: "2026-12-26"
---

À la fin, tu auras un vlog de six à huit minutes, fini et publié, qui raconte quelque chose au lieu d'empiler ta journée.

L'exemple est inventé : un week-end de bivouac. Tu voulais dormir sous les étoiles, il a plu toute la nuit. Tu as deux heures de rushes d'un téléphone et d'une petite caméra.

![Trois séances : trier, raconter, finir](diagram:vlog-sessions)

## Une tâche par séance

Jack conseille de monter par passes séparées : les rushes, puis la musique, puis les bruitages, l'habillage, la couleur et enfin la finition. [Jack 0:00](https://youtu.be/S9OYXrZ69rU?t=0) Trois séances suffisent comme repère. Fixe la date de publication avant la première.

## Avant d'importer : trois phrases

Écris-les sur un papier.

- **Je voulais** dormir dehors sans tente.
- **Ce qui m'en a empêché** : la pluie, et un réchaud en panne.
- **Ce qui a changé** : la prochaine fois, je regarde le ciel avant de partir.

Voilà ton problème, ton obstacle et ta fin. Le détail de cette mécanique est dans [construire l'histoire](/montage/construire-l-histoire).

## Séance 1 : trier sur la page Cut

Crée le projet, choisis la cadence de la timeline, puis importe tout dans un chutier.

1. Ouvre la page **Cut**.
2. Clique sur **Source Tape** : tous les clips du chutier se suivent dans le viseur, comme une seule bande. [Manuel Resolve 21, p. 716](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf)
3. Parcours avec **J**, **K**, **L**. Pose **I** au début d'un bon moment, **O** à la fin.
4. Clique sur le bouton **Append**, sous le Media Pool : le morceau s'ajoute à la fin de la timeline.

Ces outils de la page Cut ne sont pas réservés à Studio dans le manuel. Le même Source Tape existe sur la page Edit, avec **Shift+Q**. [Manuel Resolve 21, p. 898](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf)

Garde peu. La question pour chaque moment : sert-il une de tes trois phrases ? La pluie sur le visage, oui. Le sixième plan du sentier, non. Le code couleur et la méthode complète sont dans [organiser et dérusher](/montage/organiser-et-derusher).

## Séance 2 : raconter

Construis d'abord sur la parole, c'est elle qui porte le sens.

1. **Les face caméra et les phrases dites sur place**, dans l'ordre qui sert tes trois phrases.
2. **Le terrain** entre ces phrases : montre l'action au lieu de la résumer.
3. **La voix off** pour les trous, enregistrée après coup. Tu n'as rien filmé quand le réchaud a lâché ? Raconte-le sur un plan calme : la tasse vide, la buée.

Jack procède ainsi dans un vlog à Bali : une conversation que l'image n'a pas captée passe en voix off sur des plans de repas et d'un chat. [Jack 5:40](https://youtu.be/fiRqxrIKtw0?t=340) La technique d'écriture est dans [la voix off](/montage/la-voix-off-et-la-parole).

Pour les coupes dans un même face caméra, laisse un peu d'air autour de chaque phrase, puis alterne deux cadrages avec le Zoom de l'Inspecteur, ou couvre avec un plan de terrain.

Termine par **l'ouverture** : la tente qui goutte, puis « Je devais voir les étoiles. » Les modèles sont dans [l'ouverture](/montage/l-ouverture).

### Repérer les longueurs

Sur la page Cut, ouvre les options de timeline et active **Boring Detector**. Tu choisis une durée au-delà de laquelle un plan est signalé, et une durée en images sous laquelle il est jugé trop court. [Manuel Resolve 21, p. 709 et 710](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf) Il mesure des durées, pas l'ennui : un plan long signalé peut être ton meilleur. Il sert surtout à trouver les bouts de plan oubliés.

## Séance 3 : finir

### La musique, et le silence

Deux ou trois morceaux dont tu as les droits, chacun pour un moment précis. Coupe la musique quand tu reviens au réel : la pluie s'entend mieux.

Pour que la musique baisse seule sous ta voix, Resolve a un effet de piste, le **Ducker** :

1. Page Fairlight, mets les voix sur une piste et la musique sur une autre.
2. Sur la piste **musique**, ouvre le Ducker.
3. Dans **Source**, choisis la piste des voix.
4. Règle **Duck Amount** à l'oreille. Le réglage d'origine est de 2,7 dB, et le manuel situe la plage courante entre 2 et 5 dB. [Manuel Resolve 21, p. 799 et 800](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf)

Le manuel ne le réserve pas à Studio. Les niveaux de départ sont dans [musique et sound design](/montage/musique-et-sound-design).

### Le strict habillage

Un titre, le lieu, et c'est presque tout. Voir [textes et habillage](/montage/textes-et-habillage). Pour la couleur, une [correction simple](/montage/la-couleur) et les mêmes réglages sur tous les plans d'une même lumière.

### Exporter

1. **File > Quick Export**.
2. Choisis le préréglage YouTube ou H.264.
3. Clique sur **Export**, puis choisis le dossier.

Quick Export fonctionne depuis toutes les pages. [Manuel Resolve 21, p. 811](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf) La version gratuite exporte jusqu'en Ultra HD à 60 images par seconde. [Blackmagic, Resolve](https://www.blackmagicdesign.com/products/davinciresolve) Les débits à viser sont dans [finitions et export](/montage/finitions-export-et-erreurs).

Regarde le fichier exporté en entier, sur ton téléphone, avant de l'envoyer.

## Erreurs fréquentes

| Ce que tu vois | Cause | Remède |
|---|---|---|
| « Puis, et puis, et puis » | Ordre de la journée sans enjeu | Reviens aux trois phrases |
| Une minute avant le sujet | Trajet et préparatifs gardés | Commence dans la difficulté |
| Ta voix décrit l'image | Voix off écrite en regardant | Dis ce qu'on ne voit pas |
| La musique couvre la parole | Ducker absent ou mal relié | Vérifie la piste Source |
| Le montage n'est jamais fini | Toutes les tâches à la fois | Une passe par séance, date fixe |

## Pour t'entraîner sur ton prochain vlog

Jack donne à voir ses propres vlogs, avec leurs qualités et leurs longueurs : l'[étude de son montage](/montage/etude-comment-jack-monte-vraiment) les sépare de ses conseils.

## Avant de publier

- [ ] Les trois phrases se retrouvent dans la vidéo
- [ ] L'ouverture montre le problème
- [ ] Aucun plan n'est là seulement parce qu'il est joli
- [ ] La voix reste claire sur un téléphone
- [ ] La musique est utilisable sur la plateforme
- [ ] J'ai regardé l'export d'une traite
