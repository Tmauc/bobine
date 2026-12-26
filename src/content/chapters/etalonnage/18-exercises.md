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
Page **Color**, crée trois nœuds série (`Option + S` (`Alt + S`)), un nœud avant (`Maj + S`), un parallèle (`Option + P` (`Alt + P`)), un calque (`Option + L` (`Alt + L`)) et un nœud inversé (`Option + O` (`Alt + O`)). [Chloé 3:20](https://youtu.be/_NHOm_4Zgtc?t=200) [Chloé 4:20](https://youtu.be/_NHOm_4Zgtc?t=260) Insère toujours un nœud correcteur après `IN` avant de brancher un parallèle. [Chloé 4:00](https://youtu.be/_NHOm_4Zgtc?t=240) Teste `Cmd + D` (`Ctrl + D`), `Maj + D` et le glisser avec `Cmd` (`Ctrl`) pour échanger deux nœuds. [Chloé 5:40](https://youtu.be/_NHOm_4Zgtc?t=340) [Chloé 7:50](https://youtu.be/_NHOm_4Zgtc?t=470)
- **Réussite** : tu construis un arbre de 6 nœuds sans clic droit.

**En RCM ?** Il n'y a pas de nœuds `IN` et `OUT` : saute-les dans les exercices 1 et 5. Les exercices 2 et 8 demandent un projet en CST.

### 2. Deux conversions, `IN` et `OUT`
Configure `Project Settings > Color Management` sur `DaVinci YRGB` et `Timeline color space: DaVinci WG/Intermediate` ([Blackmagic](https://documents.blackmagicdesign.com/InformationNotes/DaVinci_Resolve_17_Wide_Gamut_Intermediate.pdf)). Pose un CST `IN` (caméra vers DWG/DI) et un CST `OUT` (DWG/DI vers Rec.709). [Chloé 11:40](https://youtu.be/MiMwtmvNKOc?t=700) [Chloé 14:20](https://youtu.be/MiMwtmvNKOc?t=860) Refais l'exercice en mode `DaVinci YRGB Color Managed` et vérifie les plans H.264 à la main. [Chloé 4:20](https://youtu.be/fmkjoH-M64A?t=260) [Chloé 4:40](https://youtu.be/fmkjoH-M64A?t=280)
- **Réussite** : aucun plan converti deux fois, aucun plan resté gris. La méthode est dans [RCM ou CST](/etalonnage/rcm-ou-cst).

### 3. Lire la forme d'onde (waveform) sans écrêter
Sur trois plans (intérieur sombre, portrait, extérieur lumineux), règle uniquement `HDR Global` ou `Lift/Gamma/Gain`. Garde les noirs juste au-dessus de **0** et les blancs sous **1023** pour préserver le détail. [Chloé 11:20](https://youtu.be/K96rqXEQfjs?t=680) [Chloé 6:48](https://youtu.be/YyjhW5eXYa8?t=408)
- **Réussite** : zéro barre plate collée à `0` ou `1023`.

### 4. Trois balances des blancs
Choisis un plan avec une dominante nette. Compare : pipette automatique (à observer puis annuler), `Temp/Tint` dans `Primaries`, puis **`RGB Mixer`** (`Preserve Luminance` coché) en alignant R, V et B sur le `Waveform`. [Chloé 2:20](https://youtu.be/1fTauVWpZQw?t=140) [Chloé 4:00](https://youtu.be/1fTauVWpZQw?t=240) [Chloé 6:00](https://youtu.be/1fTauVWpZQw?t=360) Essaie enfin un nœud en `Gamma > Linear` avec la roue `Gain`. [Chloé 6:40](https://youtu.be/1fTauVWpZQw?t=400)
- **Réussite** : les neutres (mur gris, chemise blanche) s'alignent sur le graphe et à l'œil.

### 5. Raccorder deux caméras par groupes
Monte une timeline avec 6 plans issus de deux caméras différentes. Regroupe chaque caméra (`Add Into New Group`), place le CST `IN` en `Group Pre-Clip`, équilibre chaque plan en `Clip` et pose le CST `OUT` en `Group Post-Clip`. [Chloé 5:20](https://youtu.be/WNyK-KSjyDQ?t=320) [Chloé 7:30](https://youtu.be/WNyK-KSjyDQ?t=450) [Chloé 1:40](https://youtu.be/sgxZY7C7Q6o?t=100) [Chloé 3:20](https://youtu.be/sgxZY7C7Q6o?t=200) Compare deux plans avec `Split Screen > Selected Clips`. [Chloé 47:06](https://youtu.be/oANK-EZ4FaM?t=2826)
- **Réussite** : les raccords entre caméras ne sautent pas à la lecture.

### 6. Sauver un rush 8 bits Rec.709
Importe un plan compressé 8 bits. Passe `Timeline color space` en `DaVinci WG/Intermediate`, évite le **Qualifier**, puis corrige la peau au **Color Warper** (grille `16×16` en exemple) et éclaire le visage en `HDR` avec `Gamma > Linear`. [Chloé 2:38](https://youtu.be/NCubXqEd-pY?t=158) [Chloé 4:20](https://youtu.be/NCubXqEd-pY?t=260) [Chloé 11:00](https://youtu.be/NCubXqEd-pY?t=660) [Chloé 15:00](https://youtu.be/NCubXqEd-pY?t=900) *(Deband est réservé à Studio.)*
- **Réussite** : aucun dégradé cassé ni plaque colorée sur la peau.

### 7. Saturation soustractive et densité
Sur un même plan équilibré, compare trois méthodes sur des nœuds distincts : saturation primaire classique, nœud **`HSV`** (canal 2 seul) avec `Gain`, et **`ColorSlice`** (`Sat.Balance: -1.00`, `Den` modéré). [Chloé 5:00](https://youtu.be/IwDWgUJqHCU?t=300) [Chloé 6:40](https://youtu.be/IwDWgUJqHCU?t=400) Active `Highlight` pour surveiller les débordements autour de `Skin` et `Red`. [Chloé 2:00](https://youtu.be/Me3PD5wElAs?t=120)
- **Réussite** : les couleurs gagnent en profondeur sans bruit sur les joues.

### 8. Look pellicule gratuit
Entre `IN` et `OUT`, garde ton étalonnage. Passe le `Output Gamma` du CST `OUT` sur **`Cineon Film Log`** et place derrière la LUT gratuite `Rec709 Kodak 2383 D65` [Chloé 10:40](https://youtu.be/NBIe2u5bczc?t=640) [Chloé 11:20](https://youtu.be/NBIe2u5bczc?t=680) ou essaie `Rec709 Fujifilm 3513DI D65`, avec la même entrée `Cineon Film Log`. [Chloé 4:36](https://youtu.be/NBIe2u5bczc?t=276) [Chloé 6:00](https://youtu.be/NBIe2u5bczc?t=360) En variante, encapsule une LUT gratuite **ARRI LogC3 (log-to-log)** entre deux CST et dose-la via `Key Output > Gain`. [Chloé 4:20](https://youtu.be/aGkHzXs1RSk?t=260) [Chloé 8:00](https://youtu.be/aGkHzXs1RSk?t=480)
- **Réussite** : noirs lisibles, pas d'écrêtage dû à une mauvaise courbe d'entrée.

### 9. Harmonie et séparation sujet/fond
Prends un plan terne et choisis un schéma : monochromatique (contraste + vignettes), analogue (densité + *relight*) ou complémentaire (chaud/froid sur le `Vectorscope`). [Chloé 1:00](https://youtu.be/vvzI6IIMD0g?t=60) [Chloé 2:00](https://youtu.be/vvzI6IIMD0g?t=120) Ajoute un `Overlay` discret (**15 % à 20 %** en exemple sur ses plans) via `Key Output > Gain`. [Chloé 1:20](https://youtu.be/_bCYuwk5gfM?t=80)
- **Réussite** : le regard va immédiatement vers le sujet, sans peau orange. [Chloé 62:00](https://youtu.be/ITwIkrQQC7c?t=3720)

### 10. Export et contrôle multi-écrans
Exporte le montage court de l'exercice 5 en `Rec.709 (Scene)` puis en `Gamma 2.4`. Vérifie les deux fichiers dans QuickTime et sur un téléphone ou iPad. [Chloé 5:20](https://youtu.be/LnICPQ9vZII?t=320) [Chloé 45:40](https://youtu.be/ITwIkrQQC7c?t=2740)
- **Réussite** : tu sais expliquer et prévenir l'écart visuel entre les deux fichiers.

## Programme de six semaines

| Semaine | Focus | Exercices | Volume conseillé |
|---|---|---|---|
| **S1** | Prise en main et gestion couleur | 1 et 2 | 4 séances de 30 min |
| **S2** | Exposition et balance | 3 et 4 | 4 séances de 40 min |
| **S3** | Raccords multi-caméras | 5 (sur 3 scènes) | 3 séances de 45 min |
| **S4** | Limites du signal et densité | 6 et 7 | 3 séances de 45 min |
| **S5** | Look créatif et séparation | 8 et 9 | 3 séances de 60 min |
| **S6** | Projet complet et livraison | 5 à 10 enchaînés | 1 mini-film de 60 s |

Fais une pause de **5 à 10 minutes toutes les 2 heures** pour reposer ta vue et réinitialiser ta perception des dominantes. [Chloé 63:40](https://youtu.be/ITwIkrQQC7c?t=3820)

## Critères de réussite globaux

Tu peux passer au niveau suivant si ton mini-film de la semaine 6 tient ces quatre seuils :
1. **Tout au bon endroit** : en CST, tes réglages sont entre `IN` et `OUT`. En RCM, aucune conversion ne traîne dans tes nœuds.
2. **Continuité** : d'un plan à l'autre, la luminosité du visage varie peu et les noirs ne virent pas au vert puis au rose.
3. **Sobriété** : un `Maj + D` montre une amélioration claire sans saturer la peau ni crier « filtre ».
4. **Méthode** : tu sais refaire le même export le lendemain.

## Contrôle

- [ ] J'ai réalisé au moins les exercices 1 à 5 sur mes propres plans
- [ ] J'ai comparé mes exports sur deux écrans différents
- [ ] J'ai respecté des pauses visuelles régulières
- [ ] Je sais nommer le rôle de chaque nœud de mon arbre type
- [ ] J'ai produit un mini-film de 60 s cohérent du premier au dernier plan
