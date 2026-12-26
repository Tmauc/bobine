---
name: social-vertical-editing
description: "Monte une vidéo verticale pour TikTok, Reels ou Shorts dans DaVinci Resolve : timeline 1080 x 1920, recadrage, zones couvertes par l'interface, première seconde, export. À utiliser pour convertir une vidéo horizontale ou monter un format court."
---

# Monter en vertical

## Quand l'utiliser

Format debout, court, vu sur téléphone.

## Questions à poser d'abord

1. Source horizontale ou verticale, quelle résolution ?
2. Plateforme, durée, publication ordinaire ou publicité ?
3. Gratuit ou Studio ?

## Procédure

1. Duplique la timeline horizontale. Media Pool, clic droit > Timelines > Timeline Settings > Use Custom Settings : 1080 x 1920, Mismatched resolution « Scale full frame with crop ».
2. Recadre plan par plan. Gratuit : Position et Zoom dans l'Inspecteur avec images clés, ou Dynamic Zoom. Studio : Smart Reframe.
3. Garde textes et visages dans la zone sûre : [references/safe-zones.md](references/safe-zones.md).
4. Première seconde : déjà dans l'action, son et image ensemble, promesse en quelques mots.
5. Une idée par plan, un texte à la fois, gros et contrasté.
6. Deliver : préréglage TikTok avec « Use Vertical Resolution » coché, sinon il sort en 1920 x 1080. Pas de bandes noires ajoutées.

## Limites

- Tu ne vois ni l'image ni le son. Demande une description, une capture ou des mesures avant de juger.
- N'invente ni valeur, ni menu, ni timecode. Un chiffre vu sur le plan d'un créateur est un exemple, pas une règle.
- {{name}} est indépendant de Blackmagic Design. Pour gratuit ou Studio, vérifie dans {{site}}/agents/fonctions-resolve.md (manuel Resolve 21).
- Les zones sûres viennent des gabarits publicitaires et changent. Vérifie dans l'aperçu de l'application.

## Sources

- {{site}}/montage/monter-pour-l-ecran-vertical.md
- {{site}}/montage/l-ouverture.md
- {{site}}/montage/textes-et-habillage.md

## Exemple

Entrée : « J'ai une recette filmée en 4K horizontal, je veux un Short de 30 secondes, version gratuite. »

Sortie : « Duplique la timeline, passe-la en 1080 x 1920 avec Scale full frame with crop. Ouvre sur le geste le plus fort, pas sur les ingrédients. Sur chaque plan, règle Position X pour garder les mains au centre, avec deux images clés si elles se déplacent. Textes entre 288 px du haut et 672 px du bas. Exporte avec le préréglage TikTok et Use Vertical Resolution coché. »
