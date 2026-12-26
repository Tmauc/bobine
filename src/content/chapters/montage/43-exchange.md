---
title: "Échanger un montage avec quelqu'un d'autre"
seoTitle: "EDL, XML, AAF, DRT : échanger un montage DaVinci Resolve"
description: "Ce que chaque format transporte ou perd, comment préparer l'envoi vers le son ou l'étalonnage, poser un repère de synchro et vérifier le résultat."
slug: "echanger-un-montage"
guide: "editing"
track: "Travailler longtemps"
order: 43
level: 3
updated: "2026-12-26"
---

Ta mixeuse travaille sur Pro Tools, ton étalonneur sur une autre machine. Tu vas leur envoyer le même film que le tien, coupe pour coupe, et le vérifier avant qu'ils ne le fassent à ta place.

Un fichier d'échange est une **liste de montage** : quel morceau de quel rush, à quel endroit. Il ne contient en général ni les images ni les sons. Les deux se repèrent au **timecode**, l'adresse de chaque image en heures, minutes, secondes et images, et au nom de fichier ou de bobine (*reel name*).

## Ce que chaque format transporte

| Format | Il garde | Il perd ou ne contient pas | Pour qui |
|---|---|---|---|
| **EDL** | Coupes, fondus enchaînés, ralentis à vitesse constante, sur **une seule** piste vidéo | Autres pistes, recadrages, opacité, médias | Un outil ancien ou un contrôle |
| **XML** (Final Cut) | Plusieurs pistes, transitions, opacité, vitesse, position et échelle sous conditions | Ta couleur Resolve, les effets non pris en charge, les médias | Premiere, Final Cut, un autre monteur |
| **AAF** | Pistes et coupes, pour Avid ou Pro Tools | Les effets que Resolve ne sait pas traduire, les effets audio | Le son, Media Composer |
| **OTIO** | La timeline, dans un format ouvert. La variante *.otioz* embarque les médias | Ce que l'autre logiciel ne lit pas | À essayer en premier hors Resolve, s'il le lit |
| **DRT** | Une timeline Resolve | Les médias | Une autre machine Resolve |
| **DRP** | Le projet entier | Les médias | Reprendre le projet |
| **DRA** | Le projet et ses médias | Rien du projet, mais il est lourd | Tout confier ou archiver |

Sources : [Manuel Resolve 21, p. 538](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf) pour l'EDL, [Manuel Resolve 21, p. 4172](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf) pour les effets renvoyés, [Manuel Resolve 21, p. 4242 à 4244](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf) pour les formats d'export. Le manuel conseille le DRT entre deux Resolve, l'OTIO vers un autre logiciel, et XML ou AAF sinon. Les DRP et DRA sont expliqués dans [sauvegarder et travailler à plusieurs](/montage/sauvegarder-et-travailler-a-plusieurs).

Ces exports ne figurent pas dans la liste des [fonctions Studio de Blackmagic](https://documents.blackmagicdesign.com/SupportNotes/DaVinci_Resolve_Studio_Features.pdf).

## Avant d'exporter

Prenons un court métrage de huit minutes. Demande d'abord à la personne en face ce qu'elle veut : logiciel, format, cadence, longueur des poignées. Les **poignées** (*handles*) sont les images gardées avant et après chaque plan, pour qu'elle puisse allonger un fondu.

1. **Verrouille le montage** : plus une coupe ne bouge.
2. Duplique la timeline et nomme la copie *court_envoi_v01*. Tu ne prépares que la copie.
3. Descends sur V1 les plans qui ne sont superposés à rien, et supprime les pistes vides.
4. Range à part, sur leur piste, les titres, les effets et les clips composés que l'autre logiciel risque de ne pas lire. [Manuel Resolve 21, p. 479](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf)
5. Nomme les pistes audio : *Inès*, *Sam*, *Pièce*, *Musique*.

## Le repère de synchro

Pose un **2-pop**, l'usage en postproduction : une image blanche et un bip d'une seule image, exactement deux secondes avant la première image du film. Le générateur *Solid Color* donne l'image. Pour le bip, enregistre le générateur de tonalité de Fairlight (*Test Tones*) sur une piste, puis garde une image. [Manuel Resolve 21, p. 3862](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf)

Au retour du mix ou de l'étalonnage, l'éclair et le bip tombent ensemble, ou quelque chose a glissé.

## Préparer les deux envois

![Depuis un montage verrouillé, deux envois différents : vers le son et vers l'étalonnage](diagram:edit-exchange)

### La vidéo de référence

Exporte le film tel que tu le vois, avec le timecode incrusté : *Workspace > Data Burn-In*, champ de timecode de la timeline. [Manuel Resolve 21, p. 4193](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf) C'est la preuve de ton intention quand un effet se perd.

### Vers le son

1. Page Deliver, choisis le préréglage **Pro Tools**.
2. Dans les réglages vidéo avancés, ajoute les poignées demandées avec *Add X frame handles*.
3. Lance le rendu et envoie **le dossier entier** : l'AAF, les sons et la vidéo.

N'utilise pas *File > Export AAF* pour Pro Tools : seul l'AAF écrit par ce préréglage convient. L'automation de volume part avec lui, **les effets Fairlight, l'égaliseur et la compression ne partent pas**. [Manuel Resolve 21, p. 4192 et 4193](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf) La personne au mixage repart donc de voix brutes.

### Vers l'étalonnage

1. Ouvre *File > Media Management*, choisis la timeline et *Copy*, en ne gardant que les portions utilisées, avec des poignées. Resolve copie ces médias et crée aussi un DRT relié à eux. [Manuel Resolve 21, p. 1169 à 1173](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf)
2. Pour un autre Resolve, envoie ce DRT avec les médias. Sinon, *File > Export > Timeline* (Maj + Cmd + O, Maj + Ctrl + O sous Windows) et choisis OTIO ou XML.

Envoie les rushs d'origine, pas tes [proxys](/montage/un-montage-fluide-sur-une-machine-modeste).

## Vérifier comme si tu recevais

1. Crée un projet vide.
2. *File > Import Timeline* (Maj + Cmd + I, Maj + Ctrl + I sous Windows), et désigne le dossier **des médias envoyés**, pas tes originaux. Pour un XML ou un AAF, *Use sizing information* reprend position, échelle et rotation. [Manuel Resolve 21, p. 523 et 529](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf)
3. Pose la vidéo de référence sur la piste du dessus et passe son mode de fusion (*Composite Mode*) en *Difference*. L'image devient noire là où les deux sont identiques.
4. Parcours tout le film. Toute forme visible est un écart : un plan décalé, un recadrage perdu, un effet absent. L'incrustation du timecode et ta couleur restent visibles, c'est normal.
5. Note les écarts avec leur timecode et joins la liste à l'envoi.

## Erreurs fréquentes

| Symptôme | Cause probable | Remède |
|---|---|---|
| Clips rouges à l'import | Médias absents ou renommés | Envoie le dossier complet, ne renomme rien |
| Une seule piste arrive | EDL | Un XML, ou une EDL par piste |
| Un plan est au mauvais moment | Cadences différentes | Accordez la cadence avant l'export |
| Impossible d'allonger un plan | Pas de poignées | Refais l'envoi avec des poignées |
| Le mix revient décalé | Film modifié après l'envoi | Verrouille, et versionne chaque envoi |

## Contrôle

- [ ] La personne a confirmé format, cadence et poignées
- [ ] La timeline envoyée est une copie numérotée
- [ ] Le 2-pop est à deux secondes de la première image
- [ ] La vidéo de référence affiche le timecode
- [ ] J'ai réimporté l'envoi dans un projet vide
