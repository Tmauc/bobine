---
title: "Livrer : web, client, festival"
seoTitle: "Exporter pour YouTube, un client, la télé, un festival"
description: "Prépare le bon fichier pour YouTube, un client, la télévision ou un festival : image, son, sous-titres et contrôle avant l'envoi, avec les exigences publiées."
slug: "livrer-web-client-festival"
guide: "grading"
track: "Gérer la couleur jusqu'au bout"
order: 24
level: 2
updated: "2026-12-26"
---

Chaque destination attend son fichier, avec sa propre image, son niveau sonore et ses sous-titres. Tu vas les préparer un par un. **Si le destinataire a une fiche technique, suis-la avant ce chapitre.** Demande-la avant de commencer, pas la veille.

Un même court métrage de six minutes part à trois endroits : sur YouTube, chez la personne qui l'a commandé, et dans un festival. Il lui faut trois fichiers.

![Un master, un export par destination](diagram:delivery-map)

## Le tableau par destination

Relevé le 26 décembre 2026.

| Destination | Image | Son |
|---|---|---|
| YouTube | MP4, H.264, Rec.709, cadence du tournage | AAC, 48 kHz, autour de −14 LUFS |
| Client | Master peu compressé et copie légère | Selon sa fiche |
| Télévision en Europe | Rec.709, gamma 2,4 | −23 LUFS, crête à −1 dBTP au plus |
| Netflix, commande | Selon le cahier des charges | Dialogues à −27 LKFS, crête vers −2 dBTP |
| Festival de Clermont-Ferrand | DCP non chiffré | Toutes les salles n'ont pas le 5.1 |
| Berlinale | DCP ou ProRes | Selon sa page technique |

**LUFS** et **LKFS** désignent la même mesure du niveau perçu sur la durée. **dBTP** mesure la crête réelle.

Sources : [YouTube](https://support.google.com/youtube/answer/1722171?hl=fr), [EBU R 128](https://tech.ebu.ch/docs/r/r128.pdf), [Netflix, mixage](https://partnerhelp.netflixstudios.com/hc/en-us/articles/360001794307-Netflix-Sound-Mix-Specifications-Best-Practices-v1-6), [Clermont-Ferrand 2027](https://www.lecourt-clermont.org/wp-content/uploads/2026/06/FR-Reglement-international-2027.pdf), [Berlinale](https://www.berlinale.de/en/film-entry/technical-specifications/festival-media.html).

## YouTube

Sur la page Deliver, le préréglage **YouTube** produit un MP4 en H.264, profil High, avec un son AAC, à la cadence de la timeline. La case *Normalize Audio* ajuste le niveau. [Manuel Resolve 21, p. 4187](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf)

Les débits à choisir sont dans [finitions, export et erreurs](/montage/finitions-export-et-erreurs). Les −14 LUFS viennent du manuel de Resolve [Manuel Resolve 21, p. 4140](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf) : YouTube ne publie pas de cible.

Vertical : vois [monter pour l'écran vertical](/montage/monter-pour-l-ecran-vertical). HDR : vois [HDR](/etalonnage/hdr-comprendre-avant-de-livrer).

## Un client

Envoie deux fichiers :

- un **master** en ProRes 422 HQ ou DNxHR, qu'on pourra recompresser plus tard
- une **copie de visionnage** en H.264, qui s'ouvre partout

Demande où l'image sera vue. Pour la télévision, Chloé sort en gamma 2,4 [Chloé 68:02](https://youtu.be/qBv4stfM8gU?t=4082), pour les réseaux sociaux en gamma 2,2. [Chloé 68:22](https://youtu.be/qBv4stfM8gU?t=4102) Les étiquettes de couleur et le décalage sur Mac sont traités dans [exporter sans mauvaise surprise](/etalonnage/exporter-sans-mauvaise-surprise).

## Un festival

À Clermont-Ferrand, un film sélectionné se livre en **DCP**, le paquet de fichiers des salles de cinéma, **non chiffré**. Les sous-titres anglais sont obligatoires, **non incrustés**, au format XML ou MXF dans le DCP, avec le fichier SRT en plus. [Règlement 2027](https://www.lecourt-clermont.org/wp-content/uploads/2026/06/FR-Reglement-international-2027.pdf)

La Berlinale accepte aussi le ProRes 422, 422 HQ ou 4444, en 1920 × 1080 ou 2K, progressif, à 23,98, 24, 25 ou 29,97 images par seconde. En ProRes, les sous-titres doivent être incrustés. [Berlinale](https://www.berlinale.de/en/film-entry/technical-specifications/festival-media.html)

Deux festivals, deux règles opposées sur les sous-titres. Lis celle de l'année.

### Fabriquer un DCP

- **Studio** : format **DCP** sur la page Deliver, sans chiffrement. Le bouton *Edit* à côté du nom compose un nom aux normes. [Manuel Resolve 21, p. 4221 et 4222](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf)
- **Version gratuite** : l'export DCP intégré n'y est pas. Le manuel signale une version d'essai d'*easyDCP*, avec des limites. Sinon, envoie un master à un laboratoire. [Manuel Resolve 21, p. 4229](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf)

Un DCP ne part pas d'une image web. On étalonne d'abord pour la salle, en **P3** avec un gamma de 2,6. Dans le fichier final, l'image est ensuite codée en **X'Y'Z'**, sur 12 bits, pas en P3. [SMPTE ST 428-1](https://pub.smpte.org/doc/st428-1/20190212-pub/st428-1-2019.pdf) [Manuel Resolve 21, p. 254](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf) Demande au laboratoire, ou vérifie dans ton outil, quel espace il attend en entrée : une double conversion ruine les couleurs. Quand c'est possible, Chloé préfère contrôler une sortie P3 en salle. [Chloé 64:43](https://youtu.be/qBv4stfM8gU?t=3883) Fais tester ton DCP dans une salle avant l'échéance.

## Le son

1. Page Fairlight, réglages du projet : choisis la cible de l'indicateur de **loudness**.
2. Remets la mesure à zéro, lis le film **en entier**, note la valeur *Integrated* et la crête.
3. Corrige dans le mixage.

L'indicateur propose des normes toutes prêtes, dont *EBU R128*, *Netflix* et *YouTube*. [Manuel Resolve 21, p. 4135 à 4137](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf) La page Deliver sait aussi normaliser à l'export, sortie par sortie. [Manuel Resolve 21, p. 4206](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf) Un réglage global ne répare pas une voix noyée sous la musique : voir [musique et sound design](/montage/musique-et-sound-design).

## Les sous-titres

Dans les réglages de rendu, coche **Export Subtitle**, puis choisis : fichier séparé (SRT, WebVTT, IMSC1 ou DFXP), ou **Burn into video** pour les incruster. [Manuel Resolve 21, p. 4205](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf)

## Contrôler avant d'envoyer

Regarde **le fichier rendu**, pas la timeline, du début à la fin, avec un autre lecteur. Cherche une image noire, un titre coupé, un sous-titre en retard, un son qui sature. Vérifie le nom, la durée et la taille.

Pour notre court : une copie YouTube, un master et une copie légère pour la commande, un DCP avec SRT pour le festival. Quatre lignes dans la file de rendu, quatre contrôles.

## Erreurs fréquentes

| Ce que tu vois | Cause | Remède |
|---|---|---|
| Fichier refusé | Fiche technique non lue | Repars de la fiche |
| Son jugé trop fort ou trop faible | Niveau réglé à l'oreille | Mesure le film entier |
| Sous-titres en double | Incrustés et fichier joint | Choisis selon la destination |
| Image saccadée | Cadence changée à l'export | Garde celle de la timeline |
| Couleurs fausses en salle | Master web, ou mauvais espace d'entrée à l'encodage | Sors une version P3 pour le cinéma et annonce son espace |

## Contrôle

- [ ] La fiche du destinataire est lue et suivie
- [ ] Un rendu et un nom clair par destination
- [ ] Niveau mesuré sur le film entier
- [ ] Sous-titres au bon format
- [ ] Fichier rendu regardé en entier
