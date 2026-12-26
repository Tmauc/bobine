---
title: "Construire un look"
seoTitle: "Créer un look cinéma dans DaVinci Resolve"
description: "Pars d'une référence, règle contraste et densité, puis dose split tone, LUT créatives et Film Look Creator."
slug: "construire-un-look"
guide: "grading"
track: "Créer un look"
order: 13
level: 3
updated: "2026-12-26"
---

Un **look** donne la même direction à toute une scène : une palette, un contraste, une matière. Tu vas le construire dans l'ordre, d'une image de référence jusqu'au dosage final. Il vient toujours après la correction primaire.

![Un look se construit du bas vers le haut](diagram:look-stack)

## Partir d'une référence et d'une harmonie

Avant de toucher une roue, Chloé importe une image de film depuis ShotDeck dans la `Gallery`. Elle la compare à son plan avec `Image Wipe` et la forme d'onde, pour lire les écarts d'exposition avant la couleur. [Chloé 1:00](https://youtu.be/oF9vfGS9uMY?t=60)

Choisis ensuite une harmonie : une seule teinte, des teintes voisines ou deux teintes opposées. Limite-toi à une dominante, une seconde et un accent. Les quatre schémas, la règle 60-30-10 et la façon de les lire sont dans [harmonies de couleurs](/etalonnage/harmonies-de-couleurs).

Ne force pas une peau orange sur fond cyan dans une image pensée autour d'une seule teinte : tu irais contre le travail du chef opérateur. [Chloé 4:20](https://youtu.be/vvzI6IIMD0g?t=260)

## Contraste et densité avant les teintes

1. **Règle le contraste.** Dans `Primaries - Color Wheels`, place le **Pivot** sur le gris moyen de ton espace, comme dans [la correction primaire](/etalonnage/la-correction-primaire).
2. **Ajoute un `Overlay` léger**, si l'image reste molle. Chloé pose un nœud vide en bout d'arbre, en `Composite Mode` > `Overlay`, et baisse sa `Key Output` entre **15 % et 20 %**. [Chloé 13:00](https://youtu.be/IwDWgUJqHCU?t=780) [Chloé 1:20](https://youtu.be/_bCYuwk5gfM?t=80)
3. **Densifie les couleurs** avec `ColorSlice` ou un nœud `HSV`. Ces méthodes et leurs pièges sont dans [densité et saturation soustractive](/etalonnage/densite-et-saturation-soustractive).

## Séparer les ombres des lumières

Une teinte dans les ombres, une autre dans les hautes lumières : c'est le **split tone**. Aux courbes, avec l'effet `Split Tone` ou dans le `RGB Mixer` pour un **teal and orange**, les gestes sont détaillés dans [harmonies de couleurs](/etalonnage/harmonies-de-couleurs). Commence par une touche de cyan dans les ombres, et laisse les hautes lumières propres.

## LUT créatives et émulation pellicule

Une **LUT** est un tableau qui remplace des couleurs par d'autres. Chloé dit en utiliser dans presque tous ses projets, tant qu'elles sont bien construites et placées dans le bon espace de couleur. [Chloé 29:40](https://youtu.be/1M2uPbBnBoE?t=1780)

Deux voies gratuites :

- **Les LUT *Film Looks* de Resolve** : `LUTs > Film Looks` contient six LUT `Rec709` (`Kodak 2383` et `Fujifilm 3513DI`, déclinées en `D55`, `D60`, `D65` : `D55` plus chaud, `D65` plus froid). [Chloé 5:40](https://youtu.be/NBIe2u5bczc?t=340) Elles attendent un signal **`Cineon Film Log`** en entrée, donc un projet en CST. **En RCM**, commence plutôt par les réglages de ce chapitre sans LUT film. En CST : règle donc l'`Output Gamma` du `CST` précédent sur `Cineon Film Log`, jamais sur `Gamma 2.4`. [Chloé 5:00](https://youtu.be/NBIe2u5bczc?t=300) Selon Chloé, ces émulations de tirage (*Film Print Emulation*) font déjà « 70 % du travail ». [Chloé 13:20](https://youtu.be/NBIe2u5bczc?t=800)
- **ARRI Look Library** : sur le site d'ARRI, télécharge les **LUT 3D `.cube` *log-to-log*** (ignore les fichiers `ALF2`/`ALF4`, illisibles dans Resolve). [Chloé 2:20](https://youtu.be/aGkHzXs1RSk?t=140) Place le dossier via `Project Settings > Color Management > Open LUT Folder`, puis clic droit > `Refresh` dans la palette `LUTs`. [Chloé 3:40](https://youtu.be/aGkHzXs1RSk?t=220) Encapsule la LUT entre deux `CST` (`caméra → ARRI LogC3`, puis `ARRI LogC3 → DWG/DI`, ou `LogC4` selon le pack). [Chloé 4:20](https://youtu.be/aGkHzXs1RSk?t=260) [Chloé 6:20](https://youtu.be/aGkHzXs1RSk?t=380)

## Film Look Creator et dosage

**Film Look Creator** (introduit en Resolve 19, réservé à **Studio** [Manuel Resolve 21, p. 3630](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf)) regroupe contraste, `Fade`, `White Balance`, `Subtractive Sat`, `Bleach Bypass`, `Split Tone`, halation, bloom et grain. [Chloé 7:00](https://youtu.be/VCj_XEcEQWQ?t=420) Chloé le choisit en partant du preset `Clean Slate` et précise qu'il s'inspire du film sans copier une pellicule précise, contrairement à un plugin payant comme Dehancer, qui associe toujours un négatif à un papier de tirage (*Print* : `Kodak 2383`, `Fujifilm 3513`, `Kodak Endura`). [Chloé 2:20](https://youtu.be/NaqraebIQFU?t=140) [Chloé 14:40](https://youtu.be/NaqraebIQFU?t=880)

Pour doser n'importe quel look sans casser le gamma :

- **Baisse `Key Output > Gain`** (ex. `0.500` à `0.700` selon le plan) sur une LUT *log-to-log* ou `DWG`, car elle ne fait pas de conversion d'espace. [Chloé 8:00](https://youtu.be/aGkHzXs1RSk?t=480) [Chloé 66:20](https://youtu.be/K96rqXEQfjs?t=3980) [Chloé 5:00](https://youtu.be/sgxZY7C7Q6o?t=300)
- **Ne baisse pas seule** une LUT qui convertit en même temps vers Rec.709 : tu fausserais le contraste. [Chloé 8:00](https://youtu.be/aGkHzXs1RSk?t=480) Réunis-la avec sa conversion dans un nœud composé, comme dans [un look de film](/etalonnage/ce-qui-fait-un-look-de-film).
- **Reste léger sur les effets globaux** : dans `Film Look Creator`, règle `White Balance` et `Fade` sur ton propre plan, sans recopier les valeurs d'une démonstration.

## Contrôle

- [ ] J'ai importé une référence et comparé son niveau d'exposition au `Waveform`
- [ ] J'ai choisi une harmonie (monochromatique, analogue ou complémentaire) cohérente avec le plan
- [ ] Ma LUT créative reçoit exactement l'espace d'entrée qu'elle attend (`DWG`, `ARRI LogC` ou `Cineon Film Log`)
- [ ] Mon `Split Tone` respecte le gris moyen et ne salit ni les noirs ni les blancs
- [ ] J'ai dosé l'intensité du look via `Key Output > Gain` sur une LUT non convertissante
- [ ] J'ai vérifié le rendu peau et transitions après `ColorSlice` ou `Overlay`
