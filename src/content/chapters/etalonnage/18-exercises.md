---
title: "S'entraîner"
seoTitle: "Exercices d'étalonnage sur six semaines"
description: "Dix exercices progressifs, un programme de six semaines et des critères de réussite pour former ton œil."
slug: "s-entrainer"
guide: "grading"
track: "Progresser"
order: 18
level: 3
updated: "2026-12-26"
---

Regarder des tutoriels ne forme pas l'œil. Voici **dix exercices**, du plus simple au plus complet, et un **programme de six semaines** pour les enchaîner. Les gestes viennent des vidéos de Chloé, le programme est le nôtre.

Travaille sur de bons fichiers : RAW, Log 10 bits ou sortie directe de ta caméra. La page [Ressources](/ressources) liste des plans libres. Les valeurs citées sont des exemples, à adapter à ton image.

## Dix exercices progressifs

### 1. Les nœuds au clavier
Page **Color**, crée trois nœuds série (`Option + S` (`Alt + S`)), un nœud avant (`Maj + S`), un parallèle (`Option + P` (`Alt + P`)), un calque (`Option + L` (`Alt + L`)) et un nœud inversé (`Option + O` (`Alt + O`)). [Chloé 3:18](https://youtu.be/_NHOm_4Zgtc?t=198) [Chloé 4:16](https://youtu.be/_NHOm_4Zgtc?t=256) Insère toujours un nœud correcteur après `IN` avant de brancher un parallèle. [Chloé 3:59](https://youtu.be/_NHOm_4Zgtc?t=239) Teste `Cmd + D` (`Ctrl + D`), `Maj + D` et le glisser avec `Cmd` (`Ctrl`) pour échanger deux nœuds. [Chloé 5:13](https://youtu.be/_NHOm_4Zgtc?t=313) [Chloé 7:47](https://youtu.be/_NHOm_4Zgtc?t=467)
- **Réussite** : tu construis un arbre de 6 nœuds sans clic droit.

**En RCM ?** Il n'y a pas de nœuds `IN` et `OUT` : saute-les dans les exercices 1 et 5. Les exercices 2 et 8 demandent un projet en CST.

### 2. Deux conversions, `IN` et `OUT`
Configure `Project Settings > Color Management` sur `DaVinci YRGB` et `Timeline color space: DaVinci WG/Intermediate` ([Blackmagic](https://documents.blackmagicdesign.com/InformationNotes/DaVinci_Resolve_17_Wide_Gamut_Intermediate.pdf)). Pose un CST `IN` (caméra vers DWG/DI) et un CST `OUT` (DWG/DI vers Rec.709). [Chloé 11:30](https://youtu.be/MiMwtmvNKOc?t=690) [Chloé 14:14](https://youtu.be/MiMwtmvNKOc?t=854) Refais l'exercice en mode `DaVinci YRGB Color Managed` et vérifie les plans H.264 à la main. [Chloé 4:14](https://youtu.be/fmkjoH-M64A?t=254) [Chloé 4:47](https://youtu.be/fmkjoH-M64A?t=287)
- **Réussite** : quand tu coupes `IN`, chaque plan redevient gris et plat, et aucun plan n'est resté gris avec `IN` actif. En RCM, aucun plan n'est resté gris ni converti une seconde fois par un nœud.

### 3. Lire la forme d'onde (waveform) sans écrêter
Sur trois plans (intérieur sombre, portrait, extérieur lumineux), règle uniquement `HDR Global` ou `Lift/Gamma/Gain`. Garde les noirs juste au-dessus de **0** et les blancs sous **1023** pour préserver le détail. [Chloé 11:31](https://youtu.be/K96rqXEQfjs?t=691) [Chloé 6:48](https://youtu.be/YyjhW5eXYa8?t=408)
- **Réussite** : sur la forme d'onde, aucune bande plate en bas, et en haut seulement pour une source (fenêtre, ciel, lampe) que tu as choisi de laisser blanche.

### 4. Trois balances des blancs
Choisis un plan avec une dominante nette. Compare : pipette automatique (à observer puis annuler), `Temp/Tint` dans `Primaries`, puis **`RGB Mixer`** (`Preserve Luminance` coché) en alignant R, V et B sur le `Waveform`. [Chloé 2:08](https://youtu.be/1fTauVWpZQw?t=128) [Chloé 3:50](https://youtu.be/1fTauVWpZQw?t=230) [Chloé 6:03](https://youtu.be/1fTauVWpZQw?t=363) Essaie enfin un nœud en `Gamma > Linear` avec la roue `Gain`. [Chloé 6:31](https://youtu.be/1fTauVWpZQw?t=391)
- **Réussite** : sur le mur gris ou la chemise blanche, les trois traces de la parade sont à la même hauteur.

### 5. Raccorder deux caméras par groupes
Monte une timeline avec 6 plans issus de deux caméras différentes. Regroupe chaque caméra (`Add Into New Group`), place le CST `IN` en `Group Pre-Clip`, équilibre chaque plan en `Clip` et pose le CST `OUT` en `Group Post-Clip`. [Chloé 5:07](https://youtu.be/WNyK-KSjyDQ?t=307) [Chloé 7:45](https://youtu.be/WNyK-KSjyDQ?t=465) [Chloé 1:29](https://youtu.be/sgxZY7C7Q6o?t=89) [Chloé 3:15](https://youtu.be/sgxZY7C7Q6o?t=195) Compare deux plans avec `Split Screen > Selected Clips`. [Chloé 47:03](https://youtu.be/oANK-EZ4FaM?t=2823)
- **Réussite** : sur un même objet filmé par les deux caméras, la parade et la forme d'onde donnent des hauteurs proches.

### 6. Sauver un rush 8 bits Rec.709
Importe un plan compressé 8 bits. Passe `Timeline color space` en `DaVinci WG/Intermediate`, évite le **Qualifier**, puis corrige la peau au **Color Warper** (grille `16×16` en exemple) et éclaire le visage avec une fenêtre très adoucie et la roue `Global` des roues `HDR`, sur un nœud à part. [Chloé 2:46](https://youtu.be/NCubXqEd-pY?t=166) [Chloé 4:51](https://youtu.be/NCubXqEd-pY?t=291) [Chloé 10:50](https://youtu.be/NCubXqEd-pY?t=650) [Chloé 15:36](https://youtu.be/NCubXqEd-pY?t=936) *(Deband est réservé à Studio.)*
- **Réussite** : à 100 % dans le viewer, avec et sans `Maj + D`, l'étalonnage n'ajoute ni marches sur les fonds unis ni taches sur la joue.

### 7. Saturation soustractive et densité
Sur un même plan équilibré, compare trois méthodes sur des nœuds distincts : saturation primaire classique, nœud **`HSV`** (canal 2 seul) avec `Gain`, et **`ColorSlice`** (`Sat.Balance: -1.00`, `Den` modéré). [Chloé 4:47](https://youtu.be/IwDWgUJqHCU?t=287) [Chloé 6:35](https://youtu.be/IwDWgUJqHCU?t=395) Active `Highlight` pour surveiller les débordements autour de `Skin` et `Red`. [Chloé 2:07](https://youtu.be/Me3PD5wElAs?t=127)
- **Réussite** : sur la forme d'onde, les couleurs saturées sont descendues, et à 100 % la joue n'a pas plus de bruit que dans le plan d'origine.

### 8. Look pellicule gratuit
Entre `IN` et `OUT`, garde ton étalonnage. Sur le CST `OUT`, garde `Output Color Space` sur **`Rec.709`** et passe `Output Gamma` sur **`Cineon Film Log`**. Place derrière la LUT gratuite `Rec709 Kodak 2383 D65` [Chloé 10:38](https://youtu.be/NBIe2u5bczc?t=638) [Chloé 11:11](https://youtu.be/NBIe2u5bczc?t=671) ou essaie `Rec709 Fujifilm 3513DI D65`, avec la même entrée. [Chloé 4:33](https://youtu.be/NBIe2u5bczc?t=273) [Chloé 6:03](https://youtu.be/NBIe2u5bczc?t=363) En variante, encapsule une LUT gratuite **ARRI LogC3 (log-to-log)** entre deux CST et dose-la via `Key Output > Gain`. [Chloé 5:04](https://youtu.be/aGkHzXs1RSk?t=304) [Chloé 8:01](https://youtu.be/aGkHzXs1RSk?t=481)
- **Réussite** : activer la LUT ne fait apparaître aucune bande plate en bas ni en haut de la forme d'onde.

### 9. Harmonie et séparation sujet/fond
Prends un plan terne et choisis un schéma : monochromatique (contraste + vignettes), analogue (densité + *relight*) ou complémentaire (chaud/froid sur le `Vectorscope`). [Chloé 1:04](https://youtu.be/vvzI6IIMD0g?t=64) [Chloé 2:04](https://youtu.be/vvzI6IIMD0g?t=124) Ajoute un `Overlay` discret (**15 % à 20 %** en exemple sur ses plans) via `Key Output > Gain`. [Chloé 1:20](https://youtu.be/_bCYuwk5gfM?t=80)
- **Réussite** : sur la forme d'onde, le visage est plus haut que le fond qui l'entoure, et sa trace au vecteurscope reste près de la ligne de peau.

### 10. Export et contrôle multi-écrans
Exporte le montage court de l'exercice 5 en `Rec.709 (Scene)` puis en `Gamma 2.4`. Vérifie les deux fichiers dans QuickTime et sur un téléphone ou iPad. [Chloé 4:51](https://youtu.be/LnICPQ9vZII?t=291) [Chloé 45:30](https://youtu.be/ITwIkrQQC7c?t=2730)
- **Réussite** : tu peux écrire en deux phrases lequel des deux fichiers paraît le plus clair dans QuickTime et quel réglage l'explique.

## Programme de six semaines

| Semaine | Focus | Exercices | Volume conseillé |
|---|---|---|---|
| **S1** | Prise en main et gestion couleur | 1 et 2 | 4 séances de 30 min |
| **S2** | Exposition et balance | 3 et 4 | 4 séances de 40 min |
| **S3** | Raccords multi-caméras | 5 (sur 3 scènes) | 3 séances de 45 min |
| **S4** | Limites du signal et densité | 6 et 7 | 3 séances de 45 min |
| **S5** | Look créatif et séparation | 8 et 9 | 3 séances de 60 min |
| **S6** | Projet complet et livraison | 5 à 10 enchaînés | 1 mini-film de 60 s |

Fais une pause de **5 à 10 minutes toutes les 2 heures** pour reposer ta vue et réinitialiser ta perception des dominantes. [Chloé 63:34](https://youtu.be/ITwIkrQQC7c?t=3814)

## Critères de réussite globaux

Tu peux passer au niveau suivant si ton mini-film de la semaine 6 tient ces quatre seuils :
1. **Tout au bon endroit** : en CST, tes réglages sont entre `IN` et `OUT`. En RCM, aucune conversion ne traîne dans tes nœuds.
2. **Continuité** : d'un plan à l'autre, la luminosité du visage varie peu et les noirs ne virent pas au vert puis au rose.
3. **Sobriété** : quand tu compares avec `Maj + D`, l'étalonnage n'ajoute aucune bande plate sur la forme d'onde et la peau reste près de la ligne de peau.
4. **Méthode** : tu sais refaire le même export le lendemain.

## Contrôle

- [ ] J'ai réalisé au moins les exercices 1 à 5 sur mes propres plans
- [ ] J'ai comparé mes exports sur deux écrans différents
- [ ] J'ai respecté des pauses visuelles régulières
- [ ] Je sais nommer le rôle de chaque nœud de mon arbre type
- [ ] J'ai produit un mini-film de 60 s cohérent du premier au dernier plan
