---
title: "Recettes DaVinci Resolve"
description: "Blackmagic affiche actuellement la version 21.  Les recettes issues des vidéos ont été montrées sur des versions 18.6 et 19, et je n'ai pas pu les essayer : un nom de menu peut…"
slug: "recettes-davinci-resolve"
guide: "editing"
track: "Façonner"
order: 15
level: 3
updated: "2026-12-26"
---

Blackmagic affiche actuellement la version 21. [Blackmagic, Resolve](https://www.blackmagicdesign.com/products/davinciresolve) Les recettes issues des vidéos ont été montrées sur des versions 18.6 et 19, et je n'ai pas pu les essayer : un nom de menu peut avoir changé. Dans ce cas, cherche le nom anglais dans le panneau Effects ou dans l'aide.

## Les pages

| Page | Pour |
|---|---|
| Media | Importer, synchroniser, vérifier les métadonnées |
| Photo | Retoucher des photos (arrivée avec Resolve 21) |
| Cut | Assemblage rapide |
| Edit | Montage principal |
| Fusion | Effets et animations par nœuds |
| Color | Étalonnage |
| Fairlight | Son et mixage |
| Deliver | Export |

## Gratuit ou Studio

La version gratuite monte et finalise jusqu'en Ultra HD 3840 × 2160 à 60 i/s et accepte la plupart des formats 8 bits. [Blackmagic, Resolve](https://www.blackmagicdesign.com/products/davinciresolve)

| Fonction | Version | Source |
|---|---|---|
| Magic Mask, Smart Reframe, Speed Warp | Studio | Liste officielle |
| Voice Isolation, Music Remixer | Studio | Manuel Resolve 21 |
| Depth Map, SuperScale, détection des coupes | Studio | Liste officielle |
| Réduction de bruit vidéo, grain, Film Look Creator | Studio | Liste officielle |
| Travail à plusieurs, étalonnage HDR | Gratuit | Page officielle |
| Masters Dolby Vision et HDR10+, scopes HDR | Studio | Liste officielle |
| Transcription et sous-titres automatiques | Studio | Manuel Resolve 21, p. 723 et 1018 |
| Surface Tracker | Studio | Manuel Resolve 21, p. 3775 |
| Flux optique, CST, Qualifier, Power Window, courbes | Gratuit | Non marqués Studio dans le manuel |

Sources officielles : [Blackmagic, Studio](https://www.blackmagicdesign.com/products/davinciresolve/studio) [Blackmagic, Resolve](https://www.blackmagicdesign.com/products/davinciresolve) [Fonctions Studio, Blackmagic (version 19)](https://documents.blackmagicdesign.com/SupportNotes/DaVinci_Resolve_Studio_Features.pdf) [Manuel Resolve 21, p. 723](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf)

## Raccourcis de départ

Réglages d'usine sur Mac. [Manuel Resolve 21, p. 850, 964, 1099 et 1257](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf) Ils peuvent avoir été changés : contrôle-les dans *DaVinci Resolve > Keyboard Customization*.

| Action | Touche |
|---|---|
| Reculer, arrêter, avancer | J, K, L |
| Point d'entrée, de sortie | I, O |
| Outil sélection, trim, lame | A, T, B |
| Couper à la tête de lecture | Cmd + B (*Razor*) ou Cmd + \ (*Split Clip*) |
| Aimantation | N |
| Marqueur | M |
| Activer ou désactiver un clip | D |
| Voir toute la timeline | Maj + Z |
| Commandes de vitesse | Cmd + R |
| Nouveau nœud en série | Option + S |
| Plein écran d'étalonnage | Maj + F [TikTok @creatorsergeant](https://www.tiktok.com/@creatorsergeant/video/7421533386818342150) |

## Démarrer un projet

1. Crée le projet et règle **cadence et résolution** avant d'importer.
2. Glisse les dossiers de rushs dans le Media Pool.
3. Crée les proxys si la lecture saccade.
4. Crée trois timelines : `selects`, `edit_v0`, `offcuts`.
5. Nomme les pistes et enregistre ce projet comme modèle.
6. Active la sauvegarde automatique et les sauvegardes de timeline.

## Montage

### Enlever les silences
Media Pool, clic droit, *Audio Transcription*, puis suppression des silences dans la fenêtre de transcription. Studio. [Manuel Resolve 21, p. 1018](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf) [TikTok @creatorsergeant](https://www.tiktok.com/@creatorsergeant/video/7416333052772617478)
- **À éviter** sur une scène d'émotion : les silences y jouent un rôle.

### Recadrer en vertical
Timeline verticale, clip sélectionné, Inspecteur, *Smart Reframe*, zone d'intérêt automatique. Studio. [TikTok @2sunburn](https://www.tiktok.com/@2sunburn/video/7438208396169465121)
- **À la main** : Zoom et Position avec deux images clés.

### Compte à rebours
Un Text+ avec le modificateur TimeCode, un clip composé, puis la vitesse inversée. [TikTok @creatorsergeant](https://www.tiktok.com/@creatorsergeant/video/7418564737950059781)

## Titres

### Texte derrière un sujet
1. Clip sur V1, titre sur V2, copie du clip sur V3.
2. Page Color sur V3 : *Magic Mask*, trace un trait sur le sujet, lance le suivi.
3. Clic droit dans les nœuds, *Add Alpha Output*, relie la sortie bleue du nœud à la sortie alpha.
4. Affine le bord du masque.

Studio. [TikTok @resolvedtools](https://www.tiktok.com/@resolvedtools/video/7423780928419417386) Variante dans Fusion pour un bâtiment : [TikTok @resolvedtools](https://www.tiktok.com/@resolvedtools/video/7434187927040576810)
- **Version gratuite** : plan fixe et masque dessiné à la main.

### Texte qui se brouille puis se fixe
Text+, clic droit dans le champ, *TextScramble*, puis animer *Randomness* jusqu'à 0. [TikTok @creatorsergeant](https://www.tiktok.com/@creatorsergeant/video/7433796276447169797)

### Plusieurs styles dans un titre
Clic droit dans le champ d'un Text+, *Character Level Styling*, puis réglages dans Fusion. [TikTok @creatorsergeant](https://www.tiktok.com/@creatorsergeant/video/7440107833690950968)

### Texte en perspective
Effet *Transform*, mode *Interactive - Canvas*, déplace les coins. [TikTok @creatorsergeant](https://www.tiktok.com/@creatorsergeant/video/7441216368214641975)

### Texte ou logo sur un tissu
Fusion, *Surface Tracker* (Studio), suivi avant puis arrière, mode *Softlight*. [TikTok @creatorsergeant](https://www.tiktok.com/@creatorsergeant/video/7451977887411965190)

### Texte en négatif
Titre au-dessus du clip, mode de fusion *Difference*. [TikTok @resolvedtools](https://www.tiktok.com/@resolvedtools/video/7432351554885225771)

## Son

### Trouver un bruitage
Fairlight, *Sound Library*, télécharger la banque gratuite Blackmagic, chercher en anglais. Taper `***` affiche tout. [TikTok @2sunburn](https://www.tiktok.com/@2sunburn/video/7441224381931523360)

### Dégager la voix
Égaliseur de la piste musique : baisse les aigus à partir de 1 à 2 kHz. [TikTok @florentinangoston](https://www.tiktok.com/@florentinangoston/video/7437190301845900577) La démonstration va jusqu'à −20 dB, commence plutôt vers −4 dB.

### Retirer la voix d'une chanson
Inspecteur, Audio, *Music Remixer*, *Voice* au minimum. Studio. [TikTok @creatorsergeant](https://www.tiktok.com/@creatorsergeant/video/7448638088999341317)

### Effacer un clic
Fairlight, zoom maximal jusqu'aux échantillons, redessine la pointe. [TikTok @creatorsergeant](https://www.tiktok.com/@creatorsergeant/video/7447153756212432133)

## Image

### Log vers Rec.709
Page Color, effet *Color Space Transform*, entrée de ta caméra, sortie Rec.709. [TikTok @2sunburn](https://www.tiktok.com/@2sunburn/video/7438573276714028320)

### Flou d'arrière-plan simulé
*Depth Map*, puis un flou relié à son masque. Studio. [TikTok @spirit.raw](https://www.tiktok.com/@spirit.raw/video/7446466532848225558)

### Contours animés
Copie du clip, *Edge Detect*, mode *Add*, puis zoom animé. Un accent, pas un style. [TikTok @creatorsergeant](https://www.tiktok.com/@creatorsergeant/video/7445359891650268421)

## Exporter
Page Deliver : voir le chapitre Finitions pour les valeurs.
