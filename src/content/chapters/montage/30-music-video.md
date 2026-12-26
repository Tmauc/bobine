---
title: "Monter un clip musical"
seoTitle: "Monter un clip musical : synchroniser et couper"
description: "Synchronise les prises sur le morceau, pose les temps, alterne interprétation et récit, et coupe selon la forme de la chanson."
slug: "monter-un-clip-musical"
guide: "editing"
track: "Selon ton projet"
order: 30
level: 2
updated: "2026-12-26"
---

À la fin, tu auras un clip dont les lèvres et les gestes tombent juste, qui monte en intensité avec la chanson et garde de la surprise jusqu'au dernier refrain.

L'exemple est inventé : un titre de 3 minutes. Tu as quatre prises où le groupe joue et chante en écoutant le morceau, et des plans d'une cycliste qui traverse la ville de nuit.

![La forme de la chanson décide du nombre de coupes](diagram:music-video-map)

## Au tournage : ce qui sauve le montage

- Le morceau est diffusé sur le plateau pour chaque prise, depuis le même fichier.
- Chaque caméra enregistre le son de la pièce. Ce son servira à synchroniser, puis disparaîtra.
- Chaque prise couvre la chanson entière, sous un angle différent.

**Ralenti qui reste synchrone.** Diffuse le morceau à 200 %, filme à 48 images par seconde, puis lis les images à 24. Les lèvres retombent sur la version normale, avec des gestes plus lents et flottants. Prépare la version accélérée avant le tournage. Au montage, ces prises ne se synchronisent pas par le son, puisque la pièce a entendu le morceau accéléré : réduis-les à 50 %, puis cale-les à la main sur un accent.

## 1. Synchroniser les prises

La version finale du morceau est ta référence. On ne la coupe pas et on ne change pas sa vitesse.

1. Importe les prises et le fichier du morceau.
2. Sélectionne le morceau et les prises, clic droit, *Create Multicam Clip Using Selected Clips*.
3. *Angle Sync* : **Sound**. *Multicam Audio* : **Reference Audio**, pour que le fichier studio serve de son à tous les angles.
4. Pose le clip multicaméra dans une timeline.

Le manuel précise qu'un fichier audio seul, placé comme référence, devient la piste de tous les angles. [Manuel Resolve 21, p. 1062 et 1063](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf) Les clips multicaméra ne sont pas réservés à Studio. [Blackmagic, tableau des fonctions](https://documents.blackmagicdesign.com/SupportNotes/DaVinci_Resolve_Studio_Features.pdf)

Vérifie chaque angle sur une syllabe marquée, un « p » ou un « b ». Si la bouche est en retard, ouvre le clip dans sa timeline et décale la piste avec les touches **virgule** et **point**. [Manuel Resolve 21, p. 1066](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf)

## 2. Poser les temps et la forme

Écoute le morceau seul et repère intro, couplets, refrains, pont et fin. Lance la lecture et appuie sur **M** au début de chaque partie. Change la couleur des marqueurs pour les accents forts.

- **Gratuit** : **M** à la volée, temps par temps, sur les passages denses. La recette est dans [coupes calées sur le rythme](/effets/coupes-calees-sur-le-rythme).
- **Studio** : clic droit sur le clip audio, *Detect Music Beats*. Le manuel prévient que la détection vise les musiques à pulsation marquée, en 4/4 ou 3/4. [Manuel Resolve 21, p. 801](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf)

## 3. Monter l'interprétation d'abord

Choisis *Multicam* dans le viseur source, active **Video Only**, lance la lecture et clique sur les angles comme un réalisateur en direct. [Manuel Resolve 21, p. 1066 et 1067](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf) Fais deux ou trois passes sans revenir en arrière, puis garde le meilleur de chacune. La page Cut a ses propres outils, mais le principe ne change pas.

Ensuite, déplace les coupes au besoin. **Option+clic** (Mac) ou **Alt+clic** (Windows) sur un angle remplace celui du morceau en cours.

## 4. Glisser le récit par-dessus

Pose les plans de la cycliste sur V2. L'interprétation reste dessous, synchrone. Retirer un plan de récit ramène le groupe, sans rien casser.

| Partie | Images dominantes | Densité de coupes |
|---|---|---|
| Intro | La ville, la cycliste | Faible, des plans tenus |
| Couplet 1 | Le chanteur, proche | Moyenne |
| Refrain 1 | Tout le groupe, large | Élevée |
| Couplet 2 | Le récit avance | Moyenne |
| Pont | Une rupture : noir et blanc, un seul plan | Très faible |
| Dernier refrain | La cycliste rejoint le groupe | La plus élevée |

C'est un plan de départ, à contredire si la chanson le demande. Garde au moins une image que le public n'a pas vue pour le dernier refrain.

## 5. Couper juste, pas partout

Une coupe sur chaque temps devient vite prévisible. Place les moments importants sur les temps forts et laisse vivre le reste. Les repères de durée sont dans [le rythme](/montage/le-rythme).

- Coupe sur la caisse claire pour la frappe, sur la voix pour l'émotion.
- Coupe pendant un geste : le coup de baguette, le tour de tête.
- Laisse un plan traverser toute une phrase chantée quand le visage suffit.

Si le morceau doit être raccourci, fais-le avant de monter l'image, en retirant des mesures entières. [Jack 1:20](https://youtu.be/YDOmFWMfZ4E?t=80)

## 6. La vitesse

Ralentis les plans de récit. Ne change pas la vitesse d'un plan chanté, sauf s'il a été tourné pour ça.

- **Vitesse constante** : clic droit sur le clip, *Change Clip Speed*. [Manuel Resolve 21, p. 1255](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf)
- **Rampe** : sélectionne le clip, **Cmd+R** (Mac) ou **Ctrl+R** (Windows), puis *Add Speed Point* au début et à la fin du passage à modifier. [Manuel Resolve 21, p. 1257 et 1259](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf)

Cale la reprise de vitesse normale sur un marqueur. La recette complète est dans [rampe de vitesse](/effets/rampe-de-vitesse). Les effets viennent après : un effet fort par partie se remarque, dix s'annulent. Voir [transitions et effets](/montage/transitions-mouvement-et-effets).

## Finir

Étalonne l'interprétation et le récit séparément, pour qu'on les distingue d'un coup d'œil. Commence par [construire un look](/etalonnage/construire-un-look). Puis exporte avec le son du morceau tel quel : pas de compresseur ni de normalisation ajoutés par réflexe. Vérifie enfin que tu as les droits sur la musique et sur chaque image.

## Erreurs fréquentes

| Ce que tu vois | Cause | Remède |
|---|---|---|
| La bouche traîne | Angle mal aligné | Décale sa piste, image par image |
| Un écho ou un son creux | Audio des caméras encore actif | Ne garde que la piste de référence |
| Le refrain paraît plat | Même densité que le couplet | Aère le couplet plutôt qu'accélérer le refrain |
| Tout clignote | Coupe à chaque temps | Tiens des plans sur la voix |
| Le récit se perd | Plans sans ordre ni évolution | Début, obstacle, arrivée, même courts |
| Les gestes tremblent au ralenti | Cadence de tournage trop basse | Ralentis moins, ou filme plus vite |

## Avant de publier

- [ ] Le morceau est intact du début à la fin
- [ ] Chaque plan chanté a été vérifié aux lèvres
- [ ] La densité des coupes change avec les parties
- [ ] Le dernier refrain apporte du neuf
- [ ] Regardé sans le son, le clip raconte encore quelque chose
- [ ] Les droits sont réglés
