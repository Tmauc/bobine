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

Avant de toucher une roue, Chloé importe une image de film depuis ShotDeck dans la `Gallery`. Elle la compare à son plan avec `Image Wipe` et la forme d'onde, pour lire les écarts d'exposition avant la couleur. [Chloé 1:43](https://youtu.be/oF9vfGS9uMY?t=103)

Choisis ensuite une harmonie : une seule teinte, des teintes voisines ou deux teintes opposées. Limite-toi à une dominante, une seconde et un accent. Les quatre schémas, la règle 60-30-10 et la façon de les lire sont dans [harmonies de couleurs](/etalonnage/harmonies-de-couleurs).

Ne force pas une peau orange sur fond cyan dans une image pensée autour d'une seule teinte : tu irais contre le travail du chef opérateur. [Chloé 4:07](https://youtu.be/vvzI6IIMD0g?t=247)

## Contraste et densité avant les teintes

1. **Règle le contraste.** Dans `Primaries - Color Wheels`, place le **Pivot** sur le gris moyen de ton espace, comme dans [la correction primaire](/etalonnage/la-correction-primaire).
2. **Ajoute un `Overlay` léger**, si l'image reste molle. Chloé pose un nœud vide en bout d'arbre, en `Composite Mode` > `Overlay`, et baisse sa `Key Output` entre **15 % et 20 %**. [Chloé 12:40](https://youtu.be/IwDWgUJqHCU?t=760) [Chloé 1:01](https://youtu.be/_bCYuwk5gfM?t=61)
3. **Densifie les couleurs** avec `ColorSlice` ou un nœud `HSV`. Ces méthodes et leurs pièges sont dans [densité et saturation soustractive](/etalonnage/densite-et-saturation-soustractive).

## Séparer les ombres des lumières

Une teinte dans les ombres, une autre dans les hautes lumières : c'est le **split tone**. Aux courbes, avec l'effet `Split Tone` ou dans le `RGB Mixer` pour un **teal and orange**, les gestes sont détaillés dans [harmonies de couleurs](/etalonnage/harmonies-de-couleurs). Commence par une touche de cyan dans les ombres, et laisse les hautes lumières propres.

## LUT créatives et émulation pellicule

Une **LUT** est un tableau qui remplace des couleurs par d'autres. Chloé dit en utiliser dans presque tous ses projets, tant qu'elles sont bien construites et placées dans le bon espace de couleur. [Chloé 29:44](https://youtu.be/1M2uPbBnBoE?t=1784)

Deux voies gratuites :

- **Les LUT *Film Looks* de Resolve** : `LUTs > Film Looks` contient six LUT `Rec709` (`Kodak 2383` et `Fujifilm 3513DI`, déclinées en `D55`, `D60`, `D65` : `D55` plus chaud, `D65` plus froid). [Chloé 5:30](https://youtu.be/NBIe2u5bczc?t=330) Elles attendent un signal **`Cineon Film Log`** en entrée, donc un projet en CST. **En RCM**, commence plutôt par les réglages de ce chapitre sans LUT film. En CST, règle **deux** menus sur le `CST` placé juste avant la LUT : `Output Color Space` sur **`Rec.709`** [Chloé 3:20](https://youtu.be/NBIe2u5bczc?t=200) et `Output Gamma` sur **`Cineon Film Log`**, jamais sur `Gamma 2.4` [Chloé 4:59](https://youtu.be/NBIe2u5bczc?t=299). Si la sortie reste en *DaVinci Wide Gamut*, les couleurs sont fausses. La LUT sort en Rec.709 : aucune conversion après elle. Selon Chloé, ces émulations de tirage (*Film Print Emulation*) font déjà « 70 % du travail ». [Chloé 13:28](https://youtu.be/NBIe2u5bczc?t=808)
- **ARRI Look Library** : sur le site d'ARRI, télécharge les **LUT 3D `.cube` *log-to-log*** (ignore les fichiers `ALF2`/`ALF4`, illisibles dans Resolve). [Chloé 2:21](https://youtu.be/aGkHzXs1RSk?t=141) Place le dossier via `Project Settings > Color Management > Open LUT Folder`, puis clic droit > `Refresh` dans la palette `LUTs`. [Chloé 3:36](https://youtu.be/aGkHzXs1RSk?t=216) Encapsule la LUT entre deux `CST`. Leur réglage dépend de sa place :
  - **Après ta correction**, l'ordre de ce chapitre : ton image est déjà en DWG/DI. Premier `CST` `DWG/DI → ARRI Wide Gamut 3 / LogC3`, la LUT, puis `ARRI Wide Gamut 3 / LogC3 → DWG/DI`.
  - **Juste après la caméra**, comme Chloé dans sa démonstration : `caméra → ARRI Wide Gamut 3 / LogC3` remplace alors ton nœud `IN`, puis la LUT, puis le retour vers DWG/DI, et tu étalonnes ensuite. [Chloé 5:04](https://youtu.be/aGkHzXs1RSk?t=304) [Chloé 6:01](https://youtu.be/aGkHzXs1RSk?t=361)
  - Pour un pack en `LogC4`, prends `ARRI Wide Gamut 4 / LogC4`. Ne convertis jamais deux fois depuis la caméra.

## Film Look Creator et dosage

**Film Look Creator** (introduit en Resolve 19, réservé à **Studio** [Manuel Resolve 21, p. 3630](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf)) regroupe contraste, `Fade`, `White Balance`, `Subtractive Sat`, `Bleach Bypass`, `Split Tone`, halation, bloom et grain. [Chloé 7:15](https://youtu.be/VCj_XEcEQWQ?t=435) Chloé le choisit en partant du preset `Clean Slate` et précise qu'il s'inspire du film sans copier une pellicule précise, contrairement à un plugin payant comme Dehancer, qui associe toujours un négatif à un papier de tirage (*Print* : `Kodak 2383`, `Fujifilm 3513`, `Kodak Endura`). [Chloé 2:29](https://youtu.be/NaqraebIQFU?t=149) [Chloé 14:13](https://youtu.be/NaqraebIQFU?t=853)

Pour doser n'importe quel look sans casser le gamma :

- **Baisse `Key Output > Gain`** (ex. `0.500` à `0.700` selon le plan) sur une LUT *log-to-log* ou `DWG`, car elle ne fait pas de conversion d'espace. [Chloé 8:01](https://youtu.be/aGkHzXs1RSk?t=481) [Chloé 66:09](https://youtu.be/K96rqXEQfjs?t=3969) [Chloé 4:40](https://youtu.be/sgxZY7C7Q6o?t=280)
- **Ne baisse pas seule** une LUT qui convertit en même temps vers Rec.709 : tu fausserais le contraste. [Chloé 7:46](https://youtu.be/aGkHzXs1RSk?t=466) Réunis-la avec sa conversion dans un nœud composé, comme dans [un look de film](/etalonnage/ce-qui-fait-un-look-de-film).
- **Reste léger sur les effets globaux** : dans `Film Look Creator`, règle `White Balance` et `Fade` sur ton propre plan, sans recopier les valeurs d'une démonstration.

## Contrôle

- [ ] J'ai importé une référence et comparé son niveau d'exposition au `Waveform`
- [ ] J'ai choisi une harmonie (monochromatique, analogue ou complémentaire) cohérente avec le plan
- [ ] Ma LUT créative reçoit exactement l'espace d'entrée qu'elle attend (`DWG`, `ARRI LogC`, ou `Rec.709` avec `Cineon Film Log`)
- [ ] Mon `Split Tone` respecte le gris moyen et ne salit ni les noirs ni les blancs
- [ ] J'ai dosé l'intensité du look via `Key Output > Gain` sur une LUT non convertissante
- [ ] J'ai vérifié le rendu peau et transitions après `ColorSlice` ou `Overlay`
