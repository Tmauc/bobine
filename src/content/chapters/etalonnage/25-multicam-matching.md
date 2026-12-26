---
title: "Raccorder plusieurs caméras"
seoTitle: "Raccorder plusieurs caméras à l'étalonnage"
description: "Prépare le tournage, ramène trois caméras dans un même espace de couleur, puis fais-les se ressembler avec une charte, Shot Match ou à la main."
slug: "raccorder-plusieurs-cameras"
guide: "grading"
track: "Gérer la couleur jusqu'au bout"
order: 25
level: 3
updated: "2026-12-26"
---

À la fin, trois caméras différentes passeront de l'une à l'autre sans que le spectateur le remarque.

Ce chapitre suppose connus le plan de référence, le volet de comparaison et les gestes de [raccorder les plans](/etalonnage/raccorder-les-plans).

L'exemple est inventé : la répétition d'un spectacle de danse. Une caméra cinéma en plan large, un hybride sur les visages, une petite caméra d'action au sol.

![Trois caméras, un espace commun, un raccord plan par plan, un look partagé](diagram:multicam-funnel)

## Au tournage, la moitié du travail

- **Balance des blancs fixée en kelvins**, la même partout. Jamais en automatique.
- Même cadence et, si possible, même vitesse d'obturation.
- Le profil le plus large de chaque appareil, correctement exposé.
- Une **charte de couleurs** filmée par chaque caméra, à chaque changement de lumière.

La charte ne sert que si elle est bien filmée : éclairée uniformément, aucune case écrêtée, la case blanche entre **70 et 95 %** sur la forme d'onde. [Manuel Resolve 21, p. 3177 et 3178](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf)

## 1. Un espace commun

Convertis d'abord, raccorde ensuite. Chloé amène toutes les caméras dans DaVinci Wide Gamut, ou bien dans le Log de la caméra principale. [Chloé 55:20](https://youtu.be/1M2uPbBnBoE?t=3320)

Fais **un groupe par caméra**, avec sa conversion en *Group Pre-Clip* : deux caméras n'ont ni la même courbe ni le même gamut. [Chloé 1:40](https://youtu.be/sgxZY7C7Q6o?t=100) La mise en place est dans [RCM ou CST](/etalonnage/rcm-ou-cst).

## 2. Avec une charte : Color Match

1. Sélectionne le plan où la charte est visible.
2. Ouvre la palette **Color Match** et choisis le modèle de charte.
3. *Source Gamma* : la courbe de l'image reçue par le nœud. Puis le gamma et l'espace visés.
4. Dans le menu des outils du viseur, choisis **Color Chart** et aligne la grille sur les cases avec les coins.
5. Clique **Match**.

[Manuel Resolve 21, p. 3179 et 3180](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf)

Fais une analyse par caméra et par lumière, puis copie la correction sur les autres plans. Contrôle qu'elle n'ajoute pas une seconde conversion à celle du groupe : une image soudain très contrastée le signale.

Color Match donne un point de départ neutre, pas un raccord fini. Une lumière à spectre pauvre, certains néons ou LED bon marché, peut le tromper. [Manuel Resolve 21, p. 3178](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf)

## 3. Sans charte : à la main

Choisis un objet présent chez les trois : un tee-shirt blanc, un mur, une joue. Travaille au niveau **Clip**, toujours dans cet ordre.

1. **Exposition**, à la forme d'onde.
2. **Noirs puis blancs**, à la parade : les trois couleurs d'un gris doivent se retrouver au même niveau. Voir [lire les scopes](/etalonnage/lire-les-scopes).
3. **Contraste**.
4. **Saturation**, au vectorscope.
5. Seulement ensuite, la teinte qui dépasse encore, avec les courbes ou le *Color Warper*.

Puis regarde la coupe en lecture. Sur notre répétition, le plan large sert de référence : les visages sont rapprochés d'abord, le sol ensuite.

## Et Shot Match ?

Sélectionne les plans à corriger, clic droit sur le plan à imiter, **Shot Match to This Clip**. [Manuel Resolve 21, p. 3186](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf) Il figure dans les fonctions de la version gratuite. [Tableau Resolve 19](https://documents.blackmagicdesign.com/SupportNotes/DaVinci_Resolve_Studio_Features.pdf)

Le manuel pose ses conditions [p. 3184 et 3185](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf) :

- images déjà normalisées, de préférence en Rec.709 gamma 2.4
- bouton **A** (*Auto Color*) passé sur chaque plan, modèle compris
- plans à corriger encore vierges de tout nœud réglé
- jamais entre deux Log différents non convertis

Sa correction ne se voit dans aucune roue, ce qui complique les retouches. Chloé l'a abandonné, jugeant que raccorder à l'œil demandait moins de travail derrière. [Chloé 62:00](https://youtu.be/qBv4stfM8gU?t=3720) Essaie-le sur un plan avant de l'appliquer à tous.

## Ce que la couleur ne corrige pas

| Différence | Que faire |
|---|---|
| Image plus piquée | Baisser *Midtone Detail* sur la caméra trop nette |
| Mouvements plus saccadés (action cam) | Ajouter un léger flou de mouvement, **Studio** |
| Bruit dans les ombres | Réduction de bruit, **Studio** |
| Flou d'arrière-plan différent | Se règle au tournage |

Chloé conseille un peu de flou de mouvement sur un plan de GoPro qui n'est pas pris au drone. [Chloé 16:40](https://youtu.be/WmR_cruttHU?t=1000) [Chloé 20:40](https://youtu.be/WmR_cruttHU?t=1240) Le flou de mouvement et la réduction de bruit sont réservés à Studio. [Tableau Resolve 19](https://documents.blackmagicdesign.com/SupportNotes/DaVinci_Resolve_Studio_Features.pdf)

## Le look, en dernier

Quand les plans se suivent sans accroc, pose le look en **Group Post-Clip** ou sur la timeline. Si une caméra ressort avec le look, reviens à son niveau *Clip* : ne fabrique pas un look par appareil.

## Erreurs fréquentes

| Ce que tu vois | Cause | Remède |
|---|---|---|
| Une caméra reste à part | Mauvaise conversion d'entrée | Vérifie son groupe |
| Les visages changent à chaque coupe | Raccord sur le décor seul | Termine par la peau |
| Color Match donne des couleurs fausses | Charte écrêtée ou *Source Gamma* faux | Refais avec le bon réglage |
| Shot Match empire le plan | Nœuds déjà réglés ou Log non converti | Réinitialise et normalise |
| Raccord parfait à l'arrêt, pas en lecture | Jugement sur une image fixe | Regarde la séquence qui roule |

## Avant de passer au look

- [ ] Chaque caméra a son groupe et sa conversion
- [ ] Un plan de référence par lumière
- [ ] Exposition et blancs raccordés aux scopes
- [ ] La peau vérifiée d'un plan à l'autre
- [ ] La séquence regardée en lecture continue
