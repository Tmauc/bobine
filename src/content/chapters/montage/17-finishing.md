---
title: "Finitions, export et erreurs"
seoTitle: "Export YouTube et erreurs de montage à éviter"
description: "Relis ton montage comme un spectateur, exporte pour YouTube avec les bons réglages et repère les erreurs d'un montage pressé."
slug: "finitions-export-et-erreurs"
guide: "editing"
track: "Progresser"
order: 17
level: 3
updated: "2026-12-26"
---

La vidéo est montée. Il reste à la regarder avec des yeux neufs, à chasser les erreurs discrètes et à sortir un fichier propre.

## Relire comme un spectateur

1. **Laisse reposer** une nuit si possible.
2. Regarde **sans t'arrêter**, en notant seulement les timecodes.
3. Regarde **sans le son**, puis écoute **sans l'image**.
4. Regarde l'**export**, pas la timeline, en plein écran. [Jack 0:39](https://youtu.be/S9OYXrZ69rU?t=39)
5. Regarde sur un téléphone.
6. Fais tes propres retours avant de demander ceux des autres. [Jack 9:19](https://youtu.be/2hgc2-rulco?t=559)

### Demander un avis utile
Pose des questions précises et accepte les remarques sans te défendre. [Jack 38:42](https://youtu.be/5-OV-f82AQ0?t=2322) La méthode, du choix de la personne aux questions, est dans [montrer son montage](/montage/montrer-son-montage-et-ecouter).

## Export pour YouTube

| Réglage | HD 1080p | 4K 2160p |
|---|---|---|
| Conteneur, codec | MP4, H.264 High Profile | MP4, H.264 High Profile |
| Débit conseillé par YouTube, 24 à 30 i/s | 8 Mb/s | 35 à 45 Mb/s |
| Débit conseillé par YouTube, 48 à 60 i/s | 12 Mb/s | 53 à 68 Mb/s |
| Minimum donné par Jack | 12 Mb/s | 40 Mb/s |
| Cadence | Celle du tournage | Celle du tournage |
| Son | AAC-LC, 48 kHz, stéréo 384 kb/s | Identique |
| Couleur | Rec.709 (BT.709) en SDR | Identique |

Sources : [YouTube, encodage](https://support.google.com/youtube/answer/1722171?hl=fr) et [Jack](https://youtu.be/QRsqXZd2h-0). Jack ajoute : même résolution que la séquence, et débit variable en deux passes. Ce dernier réglage vient de Premiere, son logiciel. Dans Resolve, le manuel ne donne *Multi-pass encode* que pour le H.264 et le H.265 en **QuickTime**, avec un nombre de passes automatique. [Manuel Resolve 21, p. 4201](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf) En MP4, garde un débit suffisant avec *Restrict to* : il compte plus que le nombre de passes. [Manuel Resolve 21, p. 4200](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf)

- **Archive** : garde aussi un fichier de haute qualité, ProRes 422 HQ ou DNxHR HQX.
- **Vertical** : 1080 × 1920. YouTube conseille de ne pas ajouter de bandes noires soi-même. [YouTube, formats](https://support.google.com/youtube/answer/6375112?hl=fr)
- **Sous-titres** : exporte un fichier `.srt` séparé quand c'est possible.
- **Télévision, client ou festival** : les attentes changent, suis [livrer](/etalonnage/livrer-web-client-festival).
- **Couleurs différentes sur Mac** : lis [exporter sans mauvaise surprise](/etalonnage/exporter-sans-mauvaise-surprise).

## Erreurs qui trahissent un montage pressé

| Erreur | Comment la trouver |
|---|---|
| Image noire entre deux clips | Parcourir la timeline zoomée [Jack](https://youtu.be/EqiKLoDGASA) |
| Image noire à la fin d'une vidéo courte | La supprimer : elle casse la boucle [Jack 0:23](https://youtu.be/EqiKLoDGASA?t=23) |
| Image parasite d'un autre plan | Lecture image par image autour des coupes [Jack 2:04](https://youtu.be/ScbxXTqafLU?t=124) |
| Mot coupé | Écoute au casque |
| Clic sonore | Fondus courts sur chaque coupe audio |
| Musique qui s'arrête net sans raison | Écoute des fins de séquence |
| Log non converti | Comparer deux plans voisins |
| Média hors ligne | Écran rouge dans la timeline |
| Titre trop court | Le lire deux fois à voix haute |
| Voix couverte | Écoute à faible volume |
| Boucle non refermée | Reprendre la liste des boucles |

## Dernière vérification

- [ ] L'histoire se comprend sans explication
- [ ] Chaque promesse est tenue
- [ ] Aucune image noire ou parasite
- [ ] Voix claire partout
- [ ] Noms et textes vérifiés
- [ ] Droits musicaux vérifiés
- [ ] Couleur contrôlée sur deux écrans
- [ ] Export regardé en entier
- [ ] Projet et rushs sauvegardés
- [ ] Miniature et titre cohérents avec le début

## Savoir s'arrêter
Plus tu avances, moins chaque heure améliore la vidéo. Jack parle d'un compromis entre finition et temps. [Jack 1:01](https://youtu.be/h903p09X8yc?t=61) Si trois relectures ne révèlent que des détails invisibles pour quelqu'un d'autre, publie.
