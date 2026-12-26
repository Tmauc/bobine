---
title: "Monter une publicité courte"
seoTitle: "Monter une publicité vidéo de 30, 15 et 6 secondes"
description: "Une idée, un produit, une action demandée : construis un film de trente secondes, décline-le en quinze et six, et mets le produit en valeur."
slug: "monter-une-publicite-courte"
guide: "editing"
track: "Selon ton projet"
order: 32
level: 2
updated: "2026-12-26"
---

Trente secondes suffisent pour dire ce qu'on vend, pourquoi, et quoi faire ensuite. Tu vas monter ce film, le faire valider, puis en tirer des versions de 15 et 6 secondes.

Le produit de ce chapitre est une gourde. Tu l'as filmée sur une table, avec quelques plans d'une randonneuse. Une seule promesse : l'eau reste froide toute la journée.

![Un film de 30 secondes, puis ses versions de 15 et 6 secondes](diagram:commercial-cutdowns)

## Avant la timeline : une phrase

« Ton eau reste fraîche jusqu'au sommet. » Une seule promesse.

Demande aussi au client la durée exacte, les formats d'image, les mentions obligatoires et l'endroit où le film passera. La télévision et certains secteurs ont leurs règles : fais-les confirmer par écrit.

## Le squelette

Google résume ses conseils pour YouTube en quatre points : retenir l'attention, montrer la marque tôt et souvent, créer un lien, dire clairement quoi faire. [Google, ABCD](https://support.google.com/google-ads/answer/14783551?hl=en) Traduit pour la gourde :

| Temps | Fonction | Image et son |
|---|---|---|
| 0 à 3 s | Accrocher | Une gorgée dehors en plein soleil, le bruit des glaçons |
| 3 à 8 s | Nommer | La gourde et sa marque, plein cadre |
| 8 à 20 s | Prouver | La montée, la chaleur, les glaçons toujours là |
| 20 à 25 s | Relier | Le visage au sommet |
| 25 à 30 s | Demander | Produit, texte et voix : quoi faire, où |

Ces temps sont une proposition, à adapter. Sur YouTube, le spectateur peut passer une annonce « skippable » après 5 secondes : la marque et la promesse doivent arriver avant. [Google, formats](https://support.google.com/google-ads/answer/2375464?hl=en)

## Monter le 30 secondes

1. Nomme la timeline avec sa durée et place les six à huit plans indispensables.
2. Cale la voix ou le texte, puis ajuste les images autour.
3. Pour boucher un trou avec un plan trop court ou trop long : pose **I** et **O** sur la source et sur la timeline, puis **Maj + F11**. *Fit to Fill* change la vitesse du plan pour remplir exactement l'intervalle. [Manuel Resolve 21, p. 990 et 1009](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf) Ne l'utilise pas sur une personne qui parle.
4. Sur un plan fixe du produit, ajoute un léger zoom avec deux images clés sur *Zoom* dans l'Inspecteur. Dans la publicité qu'il décortique, Maxime monte jusqu'à 120 % : un exemple sur son plan, pas une règle. [Pile et Face 2:06](https://youtu.be/PxwzpxIFhq8?t=126)

Au-delà de 100 %, vérifie la netteté, surtout sur l'étiquette.

### Les raccords

La coupe franche suffit presque partout. Quand un objet traverse tout le cadre, il peut cacher un changement de plan à l'aide d'un masque : une canette, un passant, un poteau. [Pile et Face 8:27](https://youtu.be/PxwzpxIFhq8?t=507) Maxime réserve aussi ses transitions de zoom à deux plans qui ont un lien. [Pile et Face 10:20](https://youtu.be/PxwzpxIFhq8?t=620) Voir [transitions et effets](/montage/transitions-mouvement-et-effets).

## Faire regarder le produit

L'œil va vers la zone claire et nette. Sur un plan de plusieurs canettes, Maxime éclaire celle du centre, assombrit les autres et floute légèrement les fruits autour. [Pile et Face 11:30](https://youtu.be/PxwzpxIFhq8?t=690)

Au tournage déjà : essuie produit et table [Pile et Face 4:28](https://youtu.be/WfXuea8tLmM?t=268), cale une planche ou une assiette pour l'incliner vers l'objectif [Pile et Face 8:10](https://youtu.be/06HE1QPM4eY?t=490). Sur une bouteille, une lampe menée en arc fait glisser un reflet [Pile et Face 5:27](https://youtu.be/WfXuea8tLmM?t=327), puis placée derrière elle révèle la couleur du liquide [Pile et Face 9:40](https://youtu.be/WfXuea8tLmM?t=580).

Sur la page **Color**, en version gratuite :

1. Ajoute une **Power Window** autour de la gourde et adoucis son bord.
2. Remonte un peu la luminosité dans ce nœud.
3. **Option + O** (Mac) ou **Alt + O** (Windows) crée un nœud extérieur (*Outside Node*), qui agit sur tout le reste.
4. Assombris-le légèrement.
5. Lance le suivi si la gourde bouge.

[Manuel Resolve 21, p. 3481](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf)

L'effet ne doit pas se voir. Désactive les deux nœuds pour comparer, et garde la couleur du produit fidèle : le client la connaît. Voir [les corrections locales](/etalonnage/les-corrections-locales).

## Le son

Chaque geste visible a son bruit : bouchon, glaçons, gorgée, pas sur les cailloux. Regarde puis écoute le film **sans la musique** : s'il devient plat, le travail sonore manque. Maxime montre sa publicité dans cette version pour faire entendre chaque effet. [Pile et Face 12:32](https://youtu.be/PxwzpxIFhq8?t=752) La méthode est dans [musique et sound design](/montage/musique-et-sound-design).

Le volume exigé dépend du diffuseur. Demande sa fiche technique avant de mixer.

## Faire valider sans malentendu

Envoie un export qui affiche le timecode à l'image : *Workspace > Data Burn-In*, puis ajoute le champ de timecode de la timeline. Le client écrit « à 00:12, la main cache le logo » au lieu de « vers le milieu ». [Manuel Resolve 21, p. 308 et 309](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf) Désactive cet affichage avant l'export final : il s'écrit dans le fichier.

Demande des retours groupés, d'une seule personne qui décide.

## Décliner en 15 et 6 secondes

Termine et fais valider le 30 secondes. Puis, dans le Media Pool, clic droit sur la timeline, *Duplicate Timeline*, une copie par durée. [Manuel Resolve 21, p. 864](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf)

- **15 secondes** : accroche, produit, une preuve, l'action.
- **6 secondes** : une image, la marque, quelques mots. C'est la durée du format « bumper » de YouTube, qu'on ne peut pas passer. [Google, formats](https://support.google.com/google-ads/answer/2375464?hl=en)

Ne compresse pas le 30 secondes en accélérant tout. Enlève des idées. Pour les versions verticales, vois [monter pour l'écran vertical](/montage/monter-pour-l-ecran-vertical).

## Erreurs fréquentes

| Ce que tu vois | Cause | Remède |
|---|---|---|
| « C'était une pub pour quoi ? » | Marque seulement à la fin | Montre-la tôt, sur le produit |
| Trois messages, aucun retenu | Tout le catalogue dans le film | Une promesse par version |
| Produit perdu dans le décor | Lumière uniforme | Fenêtre et nœud extérieur |
| Texte illisible | Trop de mots, trop vite | Lis-le deux fois à voix haute |
| Version 6 s incompréhensible | 30 s coupé au hasard | Reconstruis autour d'une image |

## Contrôle

- [ ] La promesse tient en une phrase et se voit
- [ ] Marque et produit arrivent avant 5 secondes
- [ ] La dernière image dit quoi faire
- [ ] Chaque durée est exacte à l'image près
- [ ] Mentions, droits et affirmations sont validés par le client
- [ ] La couleur du produit est juste
