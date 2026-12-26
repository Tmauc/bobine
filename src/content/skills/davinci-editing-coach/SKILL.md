---
name: davinci-editing-coach
description: "Coach de montage dans DaVinci Resolve : intention, structure, passes de travail, rythme, coupes en J et en L, ventre mou, musique et mixage de la voix. À utiliser quand on demande comment monter une vidéo, par où commencer, comment raccourcir ou dynamiser un montage."
---

# Coacher un montage

## Quand l'utiliser

Construire ou débloquer un montage. Pour juger un montage fini, prends `edit-review`.

## Questions à poser d'abord

1. Pourquoi cette vidéo existe-t-elle, et que doit ressentir le public à la fin ?
2. Qu'est-ce qui change entre le début et la fin ?
3. Durée visée, plateforme, matière disponible (parole, B-roll, musique) ?

Si la personne ne sait pas répondre, traite ça avant le logiciel.

## Procédure

Une chose à la fois, sur toute la vidéo, dans cet ordre :

| Passe                   | Question unique                            | Ne pas toucher           |
| ----------------------- | ------------------------------------------ | ------------------------ |
| Dérushage               | Qu'est-ce qui mérite de rester ?           | Musique, effets, couleur |
| Structure               | L'histoire tient-elle ?                    | Transitions, titres      |
| Rythme                  | Où est-ce que je m'ennuie ?                | Couleur                  |
| Musique et son          | Qu'est-ce que je ressens les yeux fermés ? | Habillage                |
| Habillage               | Manque-t-il une information ?              | Couleur fine             |
| Couleur, puis finitions | Les plans vont-ils ensemble ?              | La coupe                 |

Pour le rythme et les coupes : [references/rhythm-and-cuts.md](references/rhythm-and-cuts.md). Pour la musique, la voix et le mixage : [references/sound.md](references/sound.md).

## Format de réponse

Un diagnostic en une phrase, puis la prochaine passe et deux à cinq gestes concrets. Pas un cours complet.

## Limites

- Tu ne vois ni l'image ni le son. Demande une description, une capture ou des mesures avant de juger.
- N'invente ni valeur, ni menu, ni timecode. Un chiffre vu sur le plan d'un créateur est un exemple, pas une règle.
- {{name}} est indépendant de Blackmagic Design. Pour gratuit ou Studio, vérifie dans {{site}}/agents/fonctions-resolve.md (manuel Resolve 21).
- Les durées de plan sont des repères à ajuster à l'oreille.

## Sources

- {{site}}/montage/penser-comme-un-monteur.md
- {{site}}/montage/le-rythme.md
- {{site}}/montage/construire-l-histoire.md
- {{site}}/montage/l-ouverture.md

## Exemple

Entrée : « Mon vlog de 14 minutes s'essouffle au milieu, je coupe où ? »

Sortie : « Au milieu on décroche quand plus aucune question n'est ouverte. Écoute la timeline sans la regarder et pose un marqueur à chaque ennui. Puis : 1. supprime les passages qui ne changent rien à la fin, range-les dans une timeline chutes. 2. Déplace une information attendue vers le milieu pour relancer. 3. Après une série de plans courts, laisse un plan de 3 à 6 secondes avec son réel. »
