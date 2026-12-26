---
title: "Monter un documentaire"
seoTitle: "Monter un documentaire : trouver le fil des rushs"
description: "Trouve le fil dans des heures de rushs, range-les, construis en blocs déplaçables et raconte le passé sans le maquiller."
slug: "monter-un-documentaire"
guide: "editing"
track: "Selon ton projet"
order: 28
level: 3
updated: "2026-12-26"
---

Voici une méthode pour passer d'un disque plein de fichiers à un film qui suit un seul fil, sans te perdre et sans inventer ce qui n'a pas eu lieu.

On suivra une boulangerie de village qui cherche quelqu'un pour la reprendre. Tu as douze heures de rushs, un entretien, des photos de famille, et tu vises douze minutes.

![Le présent découpé en morceaux, le passé glissé entre eux](diagram:documentary-weave)

## 1. Écrire le fil avant d'ouvrir le logiciel

Une phrase : « Jean veut transmettre son four avant l'été. » Elle contient une personne, un désir et une échéance. Tout bloc qui ne la touche pas devra se défendre. Si l'échéance peut mal tourner, filme l'entretien avant : après un échec, la personne n'aura peut-être plus envie de parler. [Pile et Face 13:50](https://youtu.be/HChJ25qIsMY?t=830)

Avant de monter, Maxime, de Pile et Face, regarde d'autres documentaires en les analysant : rythme, façon de raconter, plans filmés ou non. [Pile et Face 14:47](https://youtu.be/nBbnRv9wECI?t=887) Choisis un film proche du tien et note la durée de ses dix premiers passages.

## 2. Ranger pour retrouver

Fais un chutier (bin) par jour, plus un pour les entretiens et un pour les archives. La méthode générale est dans [organiser et dérusher](/montage/organiser-et-derusher).

Ensuite, ajoute des mots-clés aux plans (four, pain, famille, vitrine) dans les métadonnées, puis crée un **chutier intelligent** (Smart Bin) : clic droit dans la zone des Smart Bins, *Add Smart Bin*, et une règle sur le mot-clé. Il se remplit seul, même avec des plans de jours différents. Si la zone n'apparaît pas, active *Show Smart Bins* dans le menu d'options du Media Pool. [Manuel Resolve 21, p. 362](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf)

## 3. Dérusher la parole, puis les images

Commence par les entretiens : ils donnent le squelette. Ensuite seulement, cherche les plans qui l'habillent. C'est l'ordre de Maxime. [Pile et Face 31:02](https://youtu.be/nBbnRv9wECI?t=1862) Les gestes sont détaillés dans [monter une interview](/montage/monter-une-interview).

Tiens un journal, une ligne par moment utile.

| Fichier et timecode | Ce qui se passe | Ce que ça prouve | Bloc |
|---|---|---|---|
| J2, 14:02 | Jean compte les fournées | Le métier l'use | Présent |
| Entretien, 22:40 | « Mon père a fait pareil. » | Trois générations | Passé |
| J5, 06:15 | La candidate rate sa pâte | Rien n'est gagné | Obstacle |

Un moment vrai passe avant un plan parfait : garde-le même si le point pompe un peu. [Pile et Face 18:43](https://youtu.be/HChJ25qIsMY?t=1123)

## 4. Accepter de changer de sujet

Ta phrase de départ est une hypothèse. Maxime partait sur la qualification d'un athlète. Au dérushage, l'accident et la reconstruction pesaient plus lourd, et il a changé de film. [Pile et Face 31:46](https://youtu.be/nBbnRv9wECI?t=1906) Il assume ensuite le prix : presque aucune image de ce passé. [Pile et Face 33:20](https://youtu.be/nBbnRv9wECI?t=2000)

Si tu pivotes, réécris la phrase et refais le tri. Ne garde pas l'ancien fil « pour rentabiliser ».

## 5. Construire en blocs

Un documentaire est un assemblage de segments autonomes : entretien, confession, terrain, préparation. Jack les étiquette tous pour pouvoir les déplacer entiers. [Jack 9:00](https://youtu.be/SDOqpqRUH5M?t=540) Sur un film de course, il n'a pas suivi l'ordre des faits : départ de l'épreuve d'abord, puis la préparation insérée entre les étapes. [Jack 9:40](https://youtu.be/SDOqpqRUH5M?t=580) Il garde aussi une difficulté en réserve pour la révéler plus tard. [Jack 14:40](https://youtu.be/SDOqpqRUH5M?t=880)

Dans l'exemple : la vidéo s'ouvre à quatre heures du matin, devant le four. On apprend la date de fermeture, puis viennent les photos du père, puis la candidate.

Dans Resolve, deux façons de fabriquer un bloc :

- **Couleur** : sélectionne les clips d'un bloc, clic droit, *Clip Color*. [Manuel Resolve 21, p. 1052](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf)
- **Clip composé** (compound clip) : sélectionne, clic droit, *New Compound Clip*, nomme le bloc. Il se déplace d'un seul geste et se décompose si besoin. [Manuel Resolve 21, p. 1077](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf)

Les autres outils de récit, boucles ouvertes et contrepoint, sont dans [construire l'histoire](/montage/construire-l-histoire).

## 6. Trois versions, jamais une seule

Avant chaque passe, duplique la timeline : clic droit dessus dans le Media Pool, *Duplicate Timeline*. [Manuel Resolve 21, p. 864](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf)

1. **V0, trop longue** : tous les blocs dans un ordre plausible. Trente minutes, c'est normal.
2. **V1, la structure** : déplace et supprime des blocs entiers. Ne peaufine aucune coupe.
3. **V2, le rythme** : resserre à l'intérieur des blocs, avec [le rythme](/montage/le-rythme).

Pour voir le plan sans la timeline, pose un marqueur nommé au début de chaque bloc. Puis, dans l'index de montage (Edit Index), filtre avec *Show Markers* et exporte la liste en `.csv`. Imprimée, elle se réorganise au stylo. [Manuel Resolve 21, p. 829 et 830](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf)

## 7. Raconter ce qu'on n'a pas filmé

Trois ressources, de la plus sûre à la plus délicate.

1. **Archives** : photos et vidéos prêtées par la famille. Maxime les a demandées en nombre, et préfère une image faible mais juste à un visage qui dure. [Pile et Face 34:24](https://youtu.be/nBbnRv9wECI?t=2064) Pour animer une photo, active *Dynamic Zoom* dans l'Inspecteur, et utilise *Swap* pour inverser le sens du mouvement. [Manuel Resolve 21, p. 944](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf)
2. **Inserts** : un détail ou une ambiance qui situe et laisse respirer. [Pile et Face 30:22](https://youtu.be/nBbnRv9wECI?t=1822)
3. **Reconstitution** : une scène rejouée. Maxime en tourne une, volontairement stylisée plutôt que réaliste. [Pile et Face 33:38](https://youtu.be/nBbnRv9wECI?t=2018)

Règle : le public doit comprendre ce qui est rejoué. Change nettement de style ou écris-le à l'image. Vérifie aussi que tu as le droit d'utiliser chaque archive et l'accord des personnes reconnaissables.

## 8. Le son tient les morceaux ensemble

Sous chaque bloc, laisse l'ambiance du lieu en continu, et fais-la déborder sur le bloc voisin. Le spectateur change d'époque sans décrocher. N'ajoute la musique qu'une fois la structure fixée, sinon elle décide à ta place. Les réglages sont dans [musique et sound design](/montage/musique-et-sound-design).

## Erreurs fréquentes

| Ce que tu vois | Cause | Remède |
|---|---|---|
| Le film ressemble à un agenda | Ordre du tournage | Ouvre sur un moment sous tension |
| On décroche au quart | L'échéance n'est pas dite | Pose l'enjeu tôt |
| Trois passages disent la même chose | Attachement aux rushs | Garde le meilleur |
| Un beau plan sans fonction | Il a coûté cher à filmer | Mets-le dans la timeline des chutes |
| Le spectateur croit une scène rejouée authentique | Aucun signe distinctif | Carton ou style à part |

Fais enfin regarder la V2 à quelqu'un qui ne connaît pas l'histoire, avec la méthode de [montrer son montage](/montage/montrer-son-montage-et-ecouter).

## Contrôle

- [ ] La phrase du film tient toujours, ou a été réécrite
- [ ] Chaque bloc fait avancer ou éclaire ce fil
- [ ] Les archives et les reconstitutions sont identifiables
- [ ] Les droits et les accords sont rangés avec le projet
- [ ] Une personne extérieure raconte l'histoire sans aide
