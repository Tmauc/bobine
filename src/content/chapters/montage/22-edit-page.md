---
title: "La page Edit en profondeur"
seoTitle: "Page Edit de Resolve : couper et ajuster les plans"
description: "Pose un plan de sept façons, puis raccourcis, prolonge et décale sans abîmer le reste, avec un schéma de ce qui bouge."
slug: "la-page-edit-en-profondeur"
guide: "editing"
track: "Resolve pas à pas"
order: 22
level: 2
updated: "2026-12-26"
---

À la fin, tu sauras dire avant de cliquer ce que chaque geste va déplacer dans ta timeline, et tu auras resserré une séquence sans décaler le son par accident.

L'exemple est inventé : la suite de l'atelier de poterie de [la page Cut](/montage/la-page-cut-pour-aller-vite). Toutes les fonctions de ce chapitre sont dans la version gratuite : le manuel ne les marque pas « Studio Version Only ». Les raccourcis Windows se déduisent de sa règle : Cmd devient Ctrl, Option devient Alt. [Manuel Resolve 21, p. 56](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf)

## Avant de toucher

1. Ouvre la page **Edit** (Maj + 4).
2. Clic droit sur ta timeline dans le Media Pool, *Duplicate Timeline*. [Manuel Resolve 21, p. 864](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf) Une copie apparaît : garde l'original intact.
3. Vérifie que tu vois deux viewers : la **source** à gauche (le rush), la **timeline** à droite (le montage). Avec un seul viewer, les sept poses marchent quand même, mais tu te perdras plus vite.

**Q** fait passer le clavier d'un viewer à l'autre. [Manuel Resolve 21, p. 880](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf)

## 1. Marquer en trois points

Le montage à trois points (three-point editing) consiste à donner trois repères, Resolve calcule le quatrième. [Manuel Resolve 21, p. 990](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf)

1. Double-clique un clip du Media Pool : il s'ouvre à gauche.
2. Appuie sur **I** au début du passage, sur **O** à la fin. Une plage s'éclaire sur la barre sous l'image.
3. Dans la timeline, place la tête de lecture là où le plan doit commencer. Sans point d'entrée dans la timeline, c'est elle qui compte. [Manuel Resolve 21, p. 998](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf)

Pour repartir de zéro, **Option + X** (Alt + X) efface entrée et sortie. [Manuel Resolve 21, p. 992](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf)

À gauche des pistes, les commandes bleues représentent le rush, les rouges la piste d'arrivée. Clique sur une commande bleue pour ne poser que l'image ou que le son. [Manuel Resolve 21, p. 991 et 992](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf) Depuis la version 20.1, Maxime montre aussi un sélecteur sous le viewer source : vidéo, audio ou les deux. [Pile et Face 1:00](https://youtu.be/MAAcDi5zOlw?t=60) C'est ce qui évite d'écraser ta musique.

## 2. Les sept poses

Chacune se lance au clavier, par le menu *Edit*, ou en tirant le clip sur le viewer de la timeline : des cases apparaissent, lâche sur la bonne. [Manuel Resolve 21, p. 920](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf)

| Pose | Touche | Ce qu'elle fait | La suite bouge ? |
|---|---|---|---|
| *Insert* | F9 | Ouvre la timeline à la tête de lecture et glisse le plan | Oui |
| *Overwrite* | F10 | Écrit par-dessus ce qui était là | Non |
| *Replace* | F11 | Remplace un clip en alignant les deux têtes de lecture | Non |
| *Place on Top* | F12 | Pose sur la première piste libre au-dessus | Non |
| *Ripple Overwrite* | Maj + F10 | Remplace un clip et ajuste la durée | Oui |
| *Fit to Fill* | Maj + F11 | Change la vitesse du rush pour remplir le trou | Non |
| *Append to End of Timeline* | Maj + F12 | Ajoute à la fin | Rien après |

[Manuel Resolve 21, p. 989 et 990](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf) [Manuel Resolve 21, p. 1004 à 1014](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf)

**Une touche F ne fait rien, ou ouvre autre chose ?** Ton système la garde pour lui : essaie avec la touche Fn, ou passe par le menu *Edit*.

Deux poses méritent un exemple.

- **Replace** : la main du potier touche la terre à un instant précis dans ta timeline. Place la tête de lecture dessus. Dans le rush d'une autre prise, place la sienne sur le même contact. F11 : les deux instants coïncident. [Manuel Resolve 21, p. 1006](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf)
- **Fit to Fill** : il reste un trou de 3 secondes et ton plan du tour n'en dure que 2. Marque le trou avec **X**, tête de lecture dedans, marque le rush, puis Maj + F11. Le plan passe au ralenti. [Manuel Resolve 21, p. 994 et 1009](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf) S'il saccade, vois [le rythme](/montage/le-rythme) et préfère un autre plan.

## 3. Les raccords : ce qui bouge

![Roll, ripple, slip et slide sur trois clips A, B et C](diagram:trim-moves)

Un raccord (trim) change la coupe après coup. Deux outils : la flèche de sélection (**A**) et l'outil *Trim* (**T**). [Manuel Resolve 21, p. 963 et 1087](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf) Avec la flèche, tirer un bord laisse un trou ou écrase le voisin. Avec *Trim*, la timeline se referme.

| Geste | Avec l'outil T | Durée totale | Ce que tu vois pendant |
|---|---|---|---|
| *Roll* | Tire la coupe, entre deux clips | Identique | Deux images |
| *Ripple* | Tire un seul bord d'une coupe | Change | Deux images |
| *Slip* | Tire le haut, au milieu du clip | Identique | Quatre images |
| *Slide* | Tire la barre du nom, en bas du clip | Identique | Quatre images |

[Manuel Resolve 21, p. 1089 à 1092](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf) Les images affichées montrent ce qui sort et ce qui entre à chaque coupe : regarde-les, pas la timeline.

::lab{id="trim"}

### Exemple : resserrer le bol

Trois plans se suivent : les mains (A), le bol qui monte (B), le visage (C).

1. **T**, puis tire la coupe entre A et B vers la droite. A garde les mains plus longtemps, B commence plus tard. La vidéo ne s'allonge pas : c'est un *roll*.
2. B montre le bol avant qu'il ne prenne forme ? Attrape le haut de B et tire. Sa place reste, son contenu change : *slip*. Ici la forme doit apparaître au milieu du plan.
3. A traîne ? Tire son seul bord de fin vers la gauche : *ripple*. B et C avancent, la séquence raccourcit.
4. B arrive trop tôt sur la musique ? Attrape sa barre de nom et déplace-le : *slide*. A s'allonge, C raccourcit.

**Rien ne glisse quand tu tires ?** Il n'y a plus d'image en réserve après le point de sortie. Le *slip* affiche un cadre en pointillés : c'est toute la matière disponible. [Manuel Resolve 21, p. 1089](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf)

## 4. Au clavier, image par image

1. **V** sélectionne la coupe la plus proche de la tête de lecture.
2. **U** change le côté sélectionné : sortant, les deux, entrant.
3. **,** et **.** déplacent d'une image vers la gauche ou la droite, avec Maj de cinq.
4. **/** relit autour de la coupe. [Manuel Resolve 21, p. 1095 et 1096](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf)

Deux autres gestes, qui raccourcissent jusqu'à la tête de lecture et referment le trou : **Cmd + Maj + [** (Ctrl + Maj + [) pour le début du clip, **Cmd + Maj + ]** pour la fin. [Manuel Resolve 21, p. 1097](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf) Sur un clavier français, ces crochets sont mal placés : réassigne-les dans *Keyboard Customization*, voir [les raccourcis](/montage/les-raccourcis-qui-changent-tout).

## 5. Le piège du ripple

*Roll*, *slip* et *slide* ne touchent que les clips concernés. *Ripple* peut décaler une grande partie de la timeline et désynchroniser la musique. [Manuel Resolve 21, p. 1097](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf)

1. Avant un *ripple*, regarde les pistes du dessous.
2. Désactive le *Sync Lock* de la piste qui ne doit pas suivre, ou verrouille-la avec le cadenas. [Manuel Resolve 21, p. 930 à 934](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf)
3. Après, écoute la fin de la vidéo, pas seulement la coupe.

## Erreurs fréquentes

| Ce que tu vois | Cause | Remède |
|---|---|---|
| Un trou noir après un raccord | Fait avec la flèche (A) | Refais le geste avec l'outil T |
| Un trou après une suppression | La touche Retour arrière retire le clip sans refermer | Utilise la touche Suppr avant (Fn + Retour arrière sur un portable Mac) [Manuel Resolve 21, p. 933](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf) |
| La musique ne tombe plus juste | *Ripple* en amont | Annule, verrouille la piste son |
| F10 a mangé le plan suivant | *Overwrite* plus long que prévu | Annule, marque une sortie dans la timeline |
| Le plan arrive sur la mauvaise piste | Commande rouge ailleurs | Clique la piste voulue avant de poser |
| Le son du rush a écrasé la voix off | Image et son posés ensemble | Désactive la commande audio bleue |

## Avant de passer à la suite

- [ ] La timeline est dupliquée
- [ ] Je choisis la pose avant de cliquer
- [ ] Je reconnais roll, ripple, slip et slide à ce qui bouge
- [ ] La musique et la voix tombent toujours juste
- [ ] La séquence a été revue en entier, sans m'arrêter
