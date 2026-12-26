---
title: "Raccorder les plans"
seoTitle: "Raccorder les couleurs entre deux plans"
description: "Compare les plans dans Resolve, raccorde une scène pas à pas, décline avec les groupes et ColorTrace."
slug: "raccorder-les-plans"
guide: "grading"
track: "Corriger"
order: 8
level: 2
updated: "2026-12-26"
---

Le **raccord de plans** (*shot matching*) rend une séquence cohérente au montage : deux plans qui se suivent ne doivent pas changer brutalement de luminosité, de température ou de contraste. Tu vas choisir un plan de référence, comparer les autres à lui et reporter tes réglages. Les scopes n'ont pas à donner des chiffres identiques : c'est l'œil qui juge, en lecture.

## Pourquoi tes yeux restent indispensables

Un même visage paraît différent dès que le fond, les vêtements ou l'éclairage changent [Chloé 62:20](https://youtu.be/1M2uPbBnBoE?t=3740). Chloé se méfie donc des raccords automatiques : ils recopient des valeurs sans tenir compte de l'ombre, du décor ou de la direction du regard [Chloé 63:20](https://youtu.be/1M2uPbBnBoE?t=3800).

![Raccorder : un espace commun, un plan de référence, puis les autres](diagram:pipeline-matching)

## Comparer efficacement dans Resolve

Trois fonctions évitent de deviner de mémoire :
- **Image fixe (*still*) et volet (*Image Wipe*)** : sauvegarde ton plan de référence dans la **Gallery** (`Grab Still`), puis compare-le en écran partagé avec le plan à raccorder [Chloé 5:00](https://youtu.be/HH7o3DLyuRc?t=300).
- **Retour rapide au plan de référence** : sur une longue timeline, clic droit sur le *still* > **`Match Reference Wipe Frame`** ramène immédiatement la tête de lecture sur l'image exacte du plan étalonné [Chloé 5:40](https://youtu.be/HH7o3DLyuRc?t=340).
- **Vue côte à côte (*Split Screen*)** : page **Color**, affiche **Clips**, sélectionne deux vignettes avec `Cmd`/`Ctrl`+clic, puis ouvre le menu **Split Screen** du viewer > **`Selected Clips`** [Manuel Resolve 21, p. 3140](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf) [Chloé 47:00](https://youtu.be/oANK-EZ4FaM?t=2820). Tu vois les deux plans côte à côte sans passer par la galerie. Pour comparer avec une image fixe, choisis **`Selected Still Images`** dans le même menu, après avoir sélectionné le *still* dans la galerie. Darren Mostyn affiche alors les deux images entières et superpose leurs traces au vectorscope [Darren Mostyn 2:36](https://youtu.be/e4sCVGFoHlM?t=156).

**En RCM**, une image de la galerie peut être convertie deux fois et fausser la comparaison, a signalé Chloé dans un live. Si une image fixe te paraît étrange, compare directement les plans avec *Split Screen* [Chloé 43:20](https://youtu.be/WmR_cruttHU?t=2600).

## Méthode pas à pas : raccorder une scène

1. Choisis un **plan de référence** (*hero shot*) représentatif de la lumière de la scène (souvent un plan moyen où le visage est lisible). Étalonne-le en premier.
2. Enregistre un *still* (clic droit sur le viewer > **Grab Still**), puis active **Image Wipe** (ou utilise `Split Screen > Selected Clips`).
3. Pour reporter tout l'arbre vers un plan identique, sélectionne le plan cible puis clique molette sur le *still* ou la vignette de référence (ou clic droit > **Apply Grade**) [Manuel Resolve 21, p. 3138 et 3424](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf) [Chloé 24:20](https://youtu.be/K96rqXEQfjs?t=1460).
4. Pour copier **un seul nœud** (ex. le look ou la LUT, sans écraser la balance propre au plan cible), fais clic droit sur le *still* > **`Display Node Graph`** et glisse uniquement le nœud voulu [Chloé 7:00](https://youtu.be/HH7o3DLyuRc?t=420). Dépose-le sur un nœud vide ou dans un espace libre : posé sur un nœud déjà réglé, il l'écrase.
5. Sur le plan cible, ajuste d'abord l'exposition, puis la balance des blancs et le contraste dans tes nœuds `BALANCE` / `WB`.
6. Lis la coupe en lecture continue (pas uniquement en arrêt sur image) et vérifie les peaux et les noirs.

::lab{id="match"}

## Groupes et versions courtes

- **Groupes par caméra ou par scène** : regrouper les plans d'une même caméra accélère la conversion et le look commun [Chloé 1:40](https://youtu.be/sgxZY7C7Q6o?t=100). La création d'un groupe est dans [l'arbre de nœuds](/etalonnage/construire-un-arbre-de-noeuds). Dans **Resolve 21**, les **Group Grade Versions** permettent d'enregistrer et de basculer plusieurs options de look directement au niveau du groupe [Blackmagic](https://documents.blackmagicdesign.com/SupportNotes/DaVinci_Resolve_21_New_Features_Guide.pdf) [Chloé 2:40](https://youtu.be/vmERtb73ECI?t=160).
- **Reporter vers une version courte (*cutdown*) avec `ColorTrace`** : ne recopie jamais les images fixes une par une avec `Grab All Stills` [Chloé 8:20](https://youtu.be/HH7o3DLyuRc?t=500). Ouvre la nouvelle timeline, puis depuis la page **Media** choisis **Timelines > ColorTrace > ColorTrace From Timeline** [Manuel Resolve 21, p. 3535](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf) [Chloé 9:40](https://youtu.be/HH7o3DLyuRc?t=580), puis choisis la timeline source [Chloé 8:40](https://youtu.be/sgxZY7C7Q6o?t=520) et valide **`Copy Grade and Exit`** [Chloé 10:40](https://youtu.be/HH7o3DLyuRc?t=640) (*Copier l'étalonnage et refermer* en VF [Chloé 9:40](https://youtu.be/sgxZY7C7Q6o?t=580)). Si un plan reste entouré d'un **cadre bleu**, clique dessus pour désigner manuellement la bonne prise [Chloé 9:20](https://youtu.be/sgxZY7C7Q6o?t=560). Chloé parle d'« IA » [Chloé 9:20](https://youtu.be/HH7o3DLyuRc?t=560), mais l'outil associe simplement les plans par **timecode source** et, en mode `Automatic`, par nom de clip [Manuel Resolve 21, p. 3534](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf).

## Et avec plusieurs caméras ?

Amène d'abord toutes les images dans un espace commun, avec un groupe par caméra. Si tu copies un arbre complet vers une autre caméra, change tout de suite son **CST d'entrée** [Chloé 24:20](https://youtu.be/K96rqXEQfjs?t=1460). La suite, avec ou sans charte de couleurs, est dans [raccorder plusieurs caméras](/etalonnage/raccorder-plusieurs-cameras).

## Contrôle

- [ ] Un plan de référence clair est choisi et étalonné en premier par scène
- [ ] Chaque caméra possède son propre groupe et le bon CST d'entrée
- [ ] J'ai comparé les coupes en `Image Wipe` ou `Split Screen > Selected Clips`
- [ ] J'ai copié uniquement les nœuds utiles (sans écraser les corrections propres au plan)
- [ ] Les changements de température ou de densité des visages restent naturels en lecture continue
