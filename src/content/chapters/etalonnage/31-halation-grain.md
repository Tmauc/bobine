---
title: "Halation et grain, avec et sans Studio"
seoTitle: "Halation et grain, avec ou sans Resolve Studio"
description: "Pose un liseré de pellicule et un grain discret, avec les effets de Studio ou avec les outils de la version gratuite, sans salir l'image."
slug: "halation-et-grain"
guide: "grading"
track: "Selon ton projet"
order: 31
level: 3
updated: "2026-12-26"
---

Un liseré chaud autour des lampes, une matière fine sur toute l'image : tu vas les ajouter avec Studio ou en version gratuite, assez discrètement pour qu'on ne voie pas l'effet.

La meilleure scène pour s'entraîner est une scène du soir : quelqu'un près d'une fenêtre, une ampoule nue dans le champ.

## Deux choses différentes

La **halation** est un liseré rouge orangé autour des zones très claires : sur pellicule, la lumière traverse les couches sensibles et y revient. [Manuel Resolve 21, p. 3635](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf) Le **bloom** est un voile plus large et neutre. Le **grain** est la matière qui bouge d'une image à l'autre.

![La halation, le bloom, et les deux chemins selon ta version](diagram:halation-grain)

La halation demande une vraie source claire contre du plus sombre. Sur un visage en lumière douce sous ciel gris, il n'y a rien à border.

## Avant tout : l'ordre

Termine exposition, balance et [look](/etalonnage/construire-un-look). Pose ensuite la halation, puis le grain, chacun sur son nœud. La réduction de bruit, elle, se fait tout au début. L'arbre complet est dans [texture](/etalonnage/texture).

## Avec Studio

Les effets *Halation*, *Film Grain* et *Film Look Creator* sont réservés à Studio. [Blackmagic, fonctions Studio](https://documents.blackmagicdesign.com/SupportNotes/DaVinci_Resolve_Studio_Features.pdf)

### La halation

Dans la page Color, glisse l'effet **Halation** sur un nœud.

1. Coche **View Isolated Regions** : tu vois les zones qui vont rayonner. Monte **Threshold** jusqu'à ne garder que l'ampoule et le bord de la fenêtre. Maxime, de Pile et Face, part autour de 0,2. [Pile et Face 8:40](https://youtu.be/e1zZT1IX1EA?t=520)
2. Décoche, puis coche **View Glow Alone** pour voir le halo seul.
3. Règle **Spread** (l'étendue) et **Strength** (la force). Baisse **Saturation** : Maxime la trouve trop colorée par défaut. [Pile et Face 9:00](https://youtu.be/e1zZT1IX1EA?t=540)
4. Si le centre de l'ampoule s'emballe, monte **Reduce Highlights** : l'effet reste sur les bords.

[Manuel Resolve 21, p. 3636 et 3637](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf)

### Le grain

Sur le nœud suivant, ajoute **Film Grain** et choisis un préréglage de format. **Grain Only** montre la couche seule, **Opacity** la dose. Dans les réglages avancés, trois gains séparés dosent le grain des ombres, des tons moyens et des hautes lumières. [Manuel Resolve 21, p. 3629](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf)

Sur son plan, Maxime part du préréglage 16 mm 250D, met le grain des basses lumières à 0,250 au lieu de 0,500 pour qu'il ne passe pas pour du bruit numérique, et dose l'ensemble à 0,7. [Pile et Face 12:20](https://youtu.be/e1zZT1IX1EA?t=740) [Pile et Face 12:40](https://youtu.be/e1zZT1IX1EA?t=760) Ce sont des valeurs de départ pour son image.

*Film Look Creator* réunit halation, bloom et grain en version simplifiée. Pour un réglage fin, le manuel renvoie aux effets séparés. [Manuel Resolve 21, p. 3633](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf)

## En version gratuite

### La halation, recette à la main

Maxime la montre pour qui n'a pas Studio, en prévenant que le rendu est moins précis. [Pile et Face 9:42](https://youtu.be/e1zZT1IX1EA?t=582)

1. Ajoute un nœud série.
2. Clic droit sur ce nœud, *Composite Mode > Overlay*.
3. Dans la palette **Blur**, monte *Radius* au maximum.
4. Pousse le **Gain** vers l'orangé rouge.
5. Dans les courbes personnalisées, courbes liées, casse la ligne à partir des tons moyens pour que seules les zones claires ressortent. Sa courbe se voit à l'écran. [Pile et Face 10:00](https://youtu.be/e1zZT1IX1EA?t=600)
6. Dose avec **Key Output > Gain** dans la palette *Key*.

[Manuel Resolve 21, p. 3517 et 3479](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf)

### Variante : l'effet Glow

L'effet **Glow** est dans la version gratuite. Monte **Shine Threshold** pour ne retenir que les sources, règle **Spread**, choisis un orange rouge dans **Color Filter**, puis baisse **Opacity**. Le mode de fusion par défaut est *Screen*. [Manuel Resolve 21, p. 3660 et 3661](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf) Le halo est plus large qu'une vraie halation, mais le seuil se contrôle.

### Le grain sans effet

Il te faut une vidéo de grain sur fond gris, dont la licence autorise ton usage.

1. Pose-la sur la piste au-dessus du montage, sur toute la durée.
2. Sélectionne-la, ouvre l'Inspecteur, section **Composite** : mode *Overlay* ou *Soft Light*.
3. Baisse **Opacity** jusqu'à ne la sentir qu'en lecture.

[Manuel Resolve 21, p. 945](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf)

Pour l'exemple, la fenêtre et l'ampoule reçoivent le halo, le mur reste net, et le grain passe sur tout le plan.

## Contrôler

Juge à 100 %, en lecture, puis active et désactive le nœud avec **Cmd + D** / **Ctrl + D**. [Manuel Resolve 21, p. 3454](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf) Fais un export d'essai : la compression des plateformes efface une partie du grain ou le transforme en bouillie. Maxime le signale pour sa propre vidéo. [Pile et Face 13:00](https://youtu.be/e1zZT1IX1EA?t=780)

Pour un film d'entreprise, Maxime n'ajoute pas tous ces effets. [Pile et Face 14:40](https://youtu.be/e1zZT1IX1EA?t=880) La bonne dose dépend du projet.

## Erreurs fréquentes

| Ce que tu vois | Cause | Remède |
|---|---|---|
| Contour rouge autour de tout | Seuil trop bas | Monte-le jusqu'aux seules sources |
| Image laiteuse | Recette *Overlay* ou Glow trop forte | Baisse *Key Output* ou *Opacity* |
| Fourmillement dans les noirs | Grain aussi fort dans les ombres | Baisse-le là, ou dose l'ensemble |
| Grain figé comme une saleté | Image fixe posée à la place d'une vidéo | Utilise un scan animé |
| Pâtés à l'export | Grain trop fort pour le débit | Réduis-le, refais un essai |

## Contrôle

- [ ] Le halo ne touche que les vraies sources
- [ ] Les visages n'ont pas de contour coloré
- [ ] Le grain se sent en lecture et disparaît presque à l'arrêt de loin
- [ ] Halo et grain sont chacun sur leur nœud ou leur piste
- [ ] J'ai regardé un export, pas seulement le viewer
