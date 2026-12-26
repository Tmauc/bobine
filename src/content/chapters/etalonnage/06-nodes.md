---
title: "Construire un arbre de nœuds"
seoTitle: "Nœuds DaVinci Resolve : construire son arbre"
description: "Pourquoi séparer tes réglages, les types de nœuds, les groupes et la timeline, et un arbre type détaillé nœud par nœud."
slug: "construire-un-arbre-de-noeuds"
guide: "grading"
track: "Corriger"
order: 6
level: 2
updated: "2026-12-26"
---

Dans Resolve, chaque réglage vit dans un **nœud** : une boîte qui reçoit l'image, la modifie et la passe à la suivante [Chloé 1:57](https://youtu.be/G581AnXvIYY?t=117). Tu vas ranger tes réglages dans un arbre lisible, que tu pourras corriger des semaines plus tard sans tout refaire.

## Pourquoi séparer tes réglages ?

À l'intérieur d'un même nœud, Resolve applique un ordre fixe [Manuel Resolve 21, p. 3469](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf). Une LUT (table de couleurs toute faite) posée sur un nœud passe notamment en dernier [Manuel Resolve 21, p. 3207](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf). Chloé montre qu'une réduction de bruit active dans le même nœud qu'une saturation agit avant celle-ci : pour inverser la priorité, il faut placer chaque outil sur un nœud distinct [Chloé 4:18](https://youtu.be/G581AnXvIYY?t=258).

L'ordre des nœuds change aussi le résultat en cascade. Si tu refroidis fortement l'image *en amont* d'un nœud de **sélection** (*qualifier*) sur la peau, tu détruis le signal que ce masque cherchait [Chloé 7:36](https://youtu.be/G581AnXvIYY?t=456). Donne donc une seule fonction à chaque nœud.

## Les types de nœuds

| Type | Fonction | Raccourci (Mac / Win) |
|---|---|---|
| **Série** (*serial*) | Enchaîne les effets l'un après l'autre | `Option + S` / `Alt + S` (après), `Maj + S` (avant) [Chloé 3:18](https://youtu.be/_NHOm_4Zgtc?t=198) |
| **Parallèle** (*parallel mixer*) | Envoie la même image à plusieurs branches et mélange leurs résultats à parts égales, sans priorité [Chloé 8:33](https://youtu.be/G581AnXvIYY?t=513) | `Option + P` / `Alt + P` [Chloé 3:35](https://youtu.be/_NHOm_4Zgtc?t=215) |
| **Calque** (*layer mixer*) | Empile avec priorité au nœud du **bas** [Chloé 14:01](https://youtu.be/G581AnXvIYY?t=841) et donne accès aux modes de fusion | `Option + L` / `Alt + L` [Chloé 4:16](https://youtu.be/_NHOm_4Zgtc?t=256) |
| **Extérieur** (*outside*) | Inverse automatiquement le masque du nœud précédent [Chloé 21:15](https://youtu.be/G581AnXvIYY?t=1275) | `Option + O` / `Alt + O` [Chloé 4:52](https://youtu.be/_NHOm_4Zgtc?t=292) |
| **Partagé** (*shared*) | Relie un même réglage à plusieurs plans | Clic droit > *Save as Shared Node* [Manuel Resolve 21, p. 3436](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf) |
| **Composé** (*compound*) | Replie un sous-arbre en un seul bloc | Clic droit > *Create Compound Node* |

**Garder un élément à part** : mets-le sur la branche du bas d'un Layer Mixer. Darren Mostyn fait ainsi ressortir une pierre bleue saturée au-dessus d'un look désaturé [Darren Mostyn 2:55](https://youtu.be/tRUrX_-GbzA?t=175). La même pile sert à comparer deux looks : tu coupes et remets le nœud du bas [Darren Mostyn 9:45](https://youtu.be/tRUrX_-GbzA?t=585).

**Un piège** : ne crée pas de nœud parallèle ou calque quand la conversion d'entrée (`IN`) est sélectionnée, il se brancherait à côté d'elle. Ajoute d'abord un nœud en série après `IN` [Chloé 3:59](https://youtu.be/_NHOm_4Zgtc?t=239). Pour tester ou réorganiser : `Cmd + D` / `Ctrl + D` désactive le nœud actif, `Maj + D` court-circuite tout l'étalonnage [Chloé 5:13](https://youtu.be/_NHOm_4Zgtc?t=313), et `Cmd` / `Ctrl` + glisser échange deux nœuds [Chloé 7:47](https://youtu.be/_NHOm_4Zgtc?t=467).

## Les quatre niveaux : groupes et timeline

Resolve applique quatre arbres, dans cet ordre [Manuel Resolve 21, p. 3441](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf) :
1. **`Group Pre-Clip`** : commun à tout un groupe, exécuté **avant** chaque plan (conversion Log → espace de travail, débruitage) [Chloé 3:40](https://youtu.be/WNyK-KSjyDQ?t=220) [Chloé 9:27](https://youtu.be/WNyK-KSjyDQ?t=567).
2. **`Clip`** : propre au plan sélectionné (exposition, balance, retouches locales).
3. **`Group Post-Clip`** : commun au groupe, exécuté **après** les plans (look, conversion finale) [Chloé 6:51](https://youtu.be/WNyK-KSjyDQ?t=411).
4. **`Timeline`** : appliqué en tout dernier à tous les plans de la timeline, y compris ceux hors groupe [Chloé 8:20](https://youtu.be/WNyK-KSjyDQ?t=500).

### Créer un groupe caméra (pas à pas)
1. Page **Color**, affiche le bandeau **Clips**. Sélectionne les plans d'une même caméra (`Shift`+clic ou `Cmd`/`Ctrl`+clic) [Chloé 2:26](https://youtu.be/WNyK-KSjyDQ?t=146).
2. Clic droit sur une vignette > **Add Into New Group** [Manuel Resolve 21, p. 3439](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf), saisis le nom (ex. `ARRI`) et valide [Chloé 2:48](https://youtu.be/WNyK-KSjyDQ?t=168). Une petite chaîne verte apparaît sur chaque vignette [Chloé 3:19](https://youtu.be/WNyK-KSjyDQ?t=199) [Manuel Resolve 21, p. 3438](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf).
3. Ouvre le menu déroulant en haut du graphe de nœuds : tu disposes maintenant de `Group Pre-Clip`, `Clip`, `Group Post-Clip` et `Timeline`.
4. Place le **Color Space Transform** (CST) d'entrée en `Pre-Clip` et le CST de sortie en `Post-Clip`. Leurs réglages sont dans [RCM ou CST](/etalonnage/rcm-ou-cst). **En RCM**, saute cette étape : le groupe te sert seulement à partager une correction ou un look.

::map{page="color" zones="nodes,clips"}

![L’arbre type de Chloé, simplifié](diagram:chloe-node-tree)

## Pour débuter : tout en série

Mets tes nœuds les uns après les autres. Chacun reçoit l'image déjà corrigée par le précédent, et une erreur se retrouve en coupant les nœuds un par un.

`IN` → `EXPOSITION` → `WB` (balance des blancs) → `CONTRASTE` → `SATURATION` → `LOCAL` (peau, ciel, fenêtres) → `LOOK` → `EFFETS` → `OUT`

**En RCM**, enlève `IN` et `OUT`. Garde le nœud parallèle pour plus tard : le manuel le présente pour un groupe de corrections secondaires, qui partent ainsi de la même image sans se gêner [Manuel Resolve 21, p. 3474 à 3476](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf). Ses branches n'ont pas de priorité et ne voient pas le travail des autres.

## L'arbre type de Chloé, nœud par nœud

Voici l'arbre que Chloé montre dans un live, entre deux CST [Chloé 49:56](https://youtu.be/oANK-EZ4FaM?t=2996) [Chloé 51:25](https://youtu.be/oANK-EZ4FaM?t=3085). Il demande plus d'habitude que l'arbre en série : la branche basse part de l'image de départ, pas encore équilibrée. **En RCM**, garde les étapes 2 à 5 et saute `IN` et `OUT` : le projet convertit déjà.

1. **`IN` (CST d'entrée)** : convertit la caméra vers *DaVinci Wide Gamut / Intermediate* [Blackmagic](https://documents.blackmagicdesign.com/InformationNotes/DaVinci_Resolve_17_Wide_Gamut_Intermediate.pdf). Si tu débruites, fais-le juste après ce nœud [Chloé 58:50](https://youtu.be/K96rqXEQfjs?t=3530).
2. **Bloc parallèle 1** (même source pour deux branches) [Chloé 26:56](https://youtu.be/oANK-EZ4FaM?t=1616) :
   - Branche haute : **`BALANCE`** (exposition/contraste) → **`WB`** (balance des blancs).
   - Branche basse : **`DEN/SUB`** (densité et saturation soustractive, précédée au besoin d'un nœud de correction de lumière et d'un nœud de peau) [Chloé 28:27](https://youtu.be/oANK-EZ4FaM?t=1707).
   - Son intérêt : les réglages de couleur partent de la source, sans intermédiaire [Chloé 27:00](https://youtu.be/oANK-EZ4FaM?t=1620). Son prix : si le plan est sombre ou teinté, ils travaillent sur ce défaut. Dans ce cas, reviens à la série.
3. **Bloc parallèle 2 (`RELIGHT`)** : deux ou trois *Power Windows* pour assombrir les bords et diriger le regard vers le sujet [Chloé 29:57](https://youtu.be/oANK-EZ4FaM?t=1797).
4. **`LOOK`** : ambiance créative ou LUT conçue pour *DaVinci Wide Gamut* [Chloé 30:48](https://youtu.be/oANK-EZ4FaM?t=1848) [Chloé 53:31](https://youtu.be/oANK-EZ4FaM?t=3211).
5. **`EFFETS`** : texture et grain, toujours placés en fin de chaîne créative [Chloé 55:07](https://youtu.be/oANK-EZ4FaM?t=3307).
6. **`OUT` (CST de sortie)** : convertit *DaVinci Wide Gamut / Intermediate* vers `Rec.709` [ITU BT.709](https://www.itu.int/rec/R-REC-BT.709-6-201506-I/en).

## Contrôle

- [ ] Chaque nœud porte un libellé clair (*Node Label*) et une seule fonction
- [ ] Les nœuds parallèles ou calques ne sont pas branchés en parallèle *avec* `IN`
- [ ] En CST, toutes mes corrections créatives se trouvent *entre* `IN` et `OUT`
- [ ] En CST, les conversions répétées sont mutualisées dans `Group Pre-Clip` et `Group Post-Clip`
- [ ] Le grain et la texture arrivent après le look et les corrections locales
