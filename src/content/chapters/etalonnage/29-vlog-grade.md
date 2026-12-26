---
title: "Étalonner un vlog en vingt minutes"
seoTitle: "Étalonner un vlog en vingt minutes"
description: "Un arbre court, un réglage par scène, un look gardé d'une vidéo à l'autre : la couleur d'un vlog sans y passer la soirée."
slug: "etalonner-un-vlog"
guide: "grading"
track: "Selon ton projet"
order: 29
level: 1
updated: "2026-12-26"
---

Des couleurs propres et régulières, sans y passer la soirée : tu vas régler un plan par scène, reporter, puis corriger seulement ce qui se voit.

## Tout est filmé au téléphone ? Trois gestes suffisent

Une vidéo de téléphone ordinaire est déjà convertie : pas de Log, pas de nœud `IN` ou `OUT`, pas de LUT. Laisse les réglages de couleur du projet tels quels, ouvre la page **Color** et choisis le plan où ton visage est le plus visible dans chaque lieu.

1. **La lumière.** Dans *Primaries - Color Wheels*, tourne la molette sous la roue **Gamma**. À droite, l'image s'éclaire, à gauche elle s'assombrit. Tu dois voir ton visage sans plisser les yeux, et encore des nuages dans le ciel.
2. **La chaleur.** Règle `Temp` : vers la droite si l'image est bleue, vers la gauche si elle est orange. Un mur ou un tee-shirt blanc doit redevenir blanc.
3. **La couleur.** Si l'image est terne, monte un peu `Color Boost`, qui touche d'abord les couleurs faibles. Si les visages passent à l'orange, reviens en arrière.

Sélectionne ensuite les autres plans du même lieu et clique avec la molette sur le plan réglé : il leur donne ses réglages. [Manuel Resolve 21, p. 3424](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf) Compare avec **Maj + D**, puis exporte.

**L'image reste grise et voilée ?** Ton téléphone a filmé en HDR ou en Log : lis [filmer au téléphone](/etalonnage/filmer-et-etalonner-au-telephone). **Le ciel est tout blanc ?** Il a brûlé au tournage, aucun réglage ne le ramène.

Tu peux t'arrêter là pour ta première vidéo. La suite sert quand tu mélanges un appareil en Log et un téléphone.

## La méthode complète, avec un appareil en Log

L'exemple de ce chapitre : huit minutes à Lisbonne, une centaine de plans, un hybride en Log, quelques plans au téléphone. Vingt minutes est un objectif pour ce volume, une fois l'arbre prêt. La première fois, compte plutôt une heure.

### Ce que tu reçois

Des plans courts, dehors, dedans, en marchant, souvent mal exposés d'un demi-cran. Le spectateur regarde ton visage et ton histoire. Il remarque un plan bleu entre deux plans chauds, pas la finesse d'un dégradé.

Donc : un réglage **par scène**, pas un travail par plan.

## Le découpage des vingt minutes

| Étape | Temps |
|---|---|
| Projet, conversions, look chargé | 3 min |
| Un plan réglé par scène, une douzaine de scènes | 8 min |
| Report sur les autres plans | 3 min |
| Les plans qui sautent aux yeux | 3 min |
| Relecture et export lancé | 3 min |

La relecture en entier déborde si le montage est long.

![Quatre étages : conversion, correction, look, sortie](diagram:vlog-grade-nodes)

## 1. Préparer une fois

Règle la [gestion des couleurs](/etalonnage/rcm-ou-cst), puis range les plans de chaque appareil dans un groupe avec sa conversion, comme dans [raccorder plusieurs caméras](/etalonnage/raccorder-plusieurs-cameras). Les plans du téléphone ne reçoivent pas la même que l'hybride : voir [filmer au téléphone](/etalonnage/filmer-et-etalonner-au-telephone).

**En RCM**, il n'y a ni conversion dans les groupes ni nœud de sortie : vérifie l'*Input Color Space* de chaque appareil et passe au look.

Le look, la douceur et la sortie vont au niveau **Timeline** : ils touchent tous les plans d'un coup. [Manuel Resolve 21, p. 3441](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf)

## 2. Un look que tu réutilises

Fabrique-le une fois, tranquillement, hors des vingt minutes : voir [construire un look](/etalonnage/construire-un-look). Puis sauvegarde-le dans un album **PowerGrade** de la Gallery : contrairement aux images fixes ordinaires, il reste disponible dans les autres projets de la même bibliothèque. [Manuel Resolve 21, p. 3402](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf) La version gratuite suffit pour les roues, les courbes et les LUT.

Maxime, de Pile et Face, distribue le sien sur ce principe : une conversion d'entrée, un nœud de correction, ses effets, la sortie et le look. Sur une autre caméra, seule la conversion d'entrée change. [Pile et Face 4:06](https://youtu.be/LYoiSfDycUA?t=246) [Pile et Face 4:48](https://youtu.be/LYoiSfDycUA?t=288) Sur un plan de téléphone déjà en Rec.709, Maxime supprime les deux conversions. [Pile et Face 4:48](https://youtu.be/LYoiSfDycUA?t=288)

Pour adoucir une image trop nette, un **Midtone Detail** négatif suffit souvent : voir [calmer la netteté](/etalonnage/filmer-et-etalonner-au-telephone).

## 3. Un plan par scène

Dans chaque lieu, prends le plan où ton visage est le mieux visible. Deux gestes, dans cet ordre :

1. **Exposition**, à la forme d'onde. Protège les hautes lumières.
2. **Balance des blancs**, sur un mur ou un vêtement blanc. Règle `Temp`, puis `Tint`, comme dans [la correction primaire](/etalonnage/la-correction-primaire).

Les trois roues, la température et la teinte se manipulent dans le labo, avec la parade à côté :

::lab{id="grade"}

Baisse les noirs avec la première roue, remonte les moyens avec la deuxième, et regarde ce que fait chaque geste sur la parade.

## 4. Reporter

Sélectionne tous les plans de la même scène, puis clique avec la molette sur celui que tu viens de régler. [Manuel Resolve 21, p. 3424](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf) Lisbonne : la terrasse d'un coup, le tramway d'un coup, la chambre d'un coup.

Puis parcours la bande de vignettes et arrête-toi **seulement** sur ce qui saute aux yeux. La **Lightbox** montre les vignettes en grand. [Manuel Resolve 21, p. 3159](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf)

## Les pièges du vlog

**La lumière qui change en marchant.** Tu passes d'une rue à un café dans le même plan. Ne passe pas dix minutes à l'animer. Règle sur la partie où tu parles, ou coupe le plan au montage et règle chaque morceau.

**La nuit remontée.** Un plan sous-exposé fort devient gris et grouillant. La réduction de bruit est réservée à **Studio**. [Blackmagic, fonctions Studio](https://documents.blackmagicdesign.com/SupportNotes/DaVinci_Resolve_Studio_Features.pdf) En gratuit, laisse la nuit sombre.

**La scène que tu aimes trop.** Un coucher de soleil mérite un réglage, pas une demi-heure.

**Le perfectionnisme de nœuds.** En tutoriel, un nœud par fonction se lit mieux. Sur un vlog, Maxime assume de regrouper parfois plusieurs réglages dans le même. [Pile et Face 5:44](https://youtu.be/LYoiSfDycUA?t=344)

## Livraison

Regarde la vidéo une fois en entier, puis exporte avec les réglages de [livrer](/etalonnage/livrer-web-client-festival). Sur Mac, si les couleurs semblent délavées dans ton lecteur, lis [exporter sans mauvaise surprise](/etalonnage/exporter-sans-mauvaise-surprise) avant de toucher à l'étalonnage.

Pour la prochaine vidéo, note ce qui t'a coûté du temps. C'est presque toujours une balance des blancs automatique au tournage : fixe-la, et tu gagnes l'étape.

## Erreurs fréquentes

| Ce que tu vois | Cause | Remède |
|---|---|---|
| Plan de téléphone saturé et dur | Conversion Log sur une image déjà finie | Retire-la |
| Visage qui change de teinte entre deux plans d'un lieu | Balance automatique | Verrouille-la, corrige le plan isolé |
| Ciel blanc et plat | Exposition montée pour le visage | Remonte les moyens, pas les hautes lumières |
| Look gris sur un seul plan | Sous-exposition | Corrige avant le look |
| Deux heures au lieu de vingt minutes | Réglage plan par plan | Un réglage par scène |

## Contrôle

- [ ] Chaque appareil a sa conversion
- [ ] Une référence réglée par scène, puis reportée
- [ ] Aucun plan ne saute aux yeux dans la Lightbox
- [ ] Le look est rangé dans un PowerGrade
- [ ] La vidéo a été regardée en entier
