---
title: "Recettes DaVinci Resolve"
seoTitle: "DaVinci Resolve : recettes de montage pour débuter"
description: "Les pages de Resolve, ce qui est gratuit ou réservé à Studio, les raccourcis de départ et des gestes courants."
slug: "recettes-davinci-resolve"
guide: "editing"
track: "Façonner"
order: 15
level: 3
updated: "2026-12-26"
---

Des gestes courts, à ouvrir quand tu en as besoin : titres, sons, effets d'image. Ils viennent de vidéos faites sur Resolve 18.6 et 19, alors que Blackmagic en est à la [version 21](https://www.blackmagicdesign.com/products/davinciresolve). Un nom de menu peut avoir changé : cherche alors le nom anglais dans le panneau Effects. Pour le reste, lis [ce que change Resolve 21](/montage/resolve-21-ce-qui-change).

## Les pages

| Page | Pour |
|---|---|
| Media | Importer, synchroniser, vérifier les métadonnées |
| Photo | [Trier et étalonner des photos](/etalonnage/la-page-photo) (arrivée avec Resolve 21) |
| Cut | [Assemblage rapide](/montage/la-page-cut-pour-aller-vite) |
| Edit | [Montage principal](/montage/la-page-edit-en-profondeur) |
| Fusion | [Effets et animations par nœuds](/montage/fusion-sans-peur) |
| Color | Étalonnage |
| Fairlight | Son et mixage |
| Deliver | Export |

## Gratuit ou Studio

La version gratuite monte et finalise jusqu'en Ultra HD 3840 × 2160 à 60 i/s. [Blackmagic, Resolve](https://www.blackmagicdesign.com/products/davinciresolve) Elle lit aussi le 10 bits : ProRes et DNxHR partout, H.265 sur Mac et sous Windows si le système le lit. Le blocage courant est le **H.264 en 10 bits sous Windows**, et sous Linux tout le H.264 et le H.265 demandent Studio. [Blackmagic, formats et codecs](https://documents.blackmagicdesign.com/SupportNotes/DaVinci_Resolve_21_Supported_Codec_List.pdf) Vérifie tes fichiers avec [choisir son matériel](/montage/choisir-son-materiel). Les recettes qui demandent la version payante portent la mention **Studio**. Pour une fonction précise, cherche-la dans la table [gratuit ou Studio](/gratuit-ou-studio).

## Raccourcis de départ

Les vingt premiers à apprendre sont dans [les raccourcis qui changent tout](/montage/les-raccourcis-qui-changent-tout). Ces trois-là servent dans les recettes, sur Mac puis sous Windows. [Manuel Resolve 21, p. 1257 et 3457](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf)

| Action | Touche |
|---|---|
| Commandes de vitesse | Cmd + R (Ctrl + R) |
| Nouveau nœud en série | Option + S (Alt + S) |
| Plein écran d'étalonnage | Maj + F [TikTok @creatorsergeant](https://www.tiktok.com/@creatorsergeant/video/7421533386818342150) |

## Démarrer un projet

1. Crée le projet et règle **cadence et résolution** avant d'importer.
2. Glisse les dossiers de rushs dans le Media Pool.
3. Crée les [proxys](/montage/un-montage-fluide-sur-une-machine-modeste) si la lecture saccade.
4. Crée trois timelines : `selects`, `edit_v0`, `offcuts`.
5. Nomme les pistes et enregistre ce projet comme modèle.
6. Active les [sauvegardes automatiques](/montage/sauvegarder-et-travailler-a-plusieurs).

## Montage

### Enlever les silences
Page Edit, *Clip > Audio Operations > Ripple Delete Silence*, puis *Remove*. [Manuel Resolve 21, p. 1155](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf)

**Avec Studio**, *Audio Transcription* le fait aussi, depuis le Media Pool. [Manuel Resolve 21, p. 723 et 1018](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf) [TikTok @creatorsergeant](https://www.tiktok.com/@creatorsergeant/video/7416333052772617478)
- **À éviter** sur une scène d'émotion : les silences y jouent un rôle.

### Recadrer en vertical
Timeline verticale, clip sélectionné, Inspecteur, *Smart Reframe*, zone d'intérêt automatique. **Studio.** [TikTok @2sunburn](https://www.tiktok.com/@2sunburn/video/7438208396169465121) Le recadrage à la main est dans [monter pour l'écran vertical](/montage/monter-pour-l-ecran-vertical).

### Compte à rebours
Un Text+ avec le modificateur TimeCode, un clip composé, puis la vitesse inversée. [TikTok @creatorsergeant](https://www.tiktok.com/@creatorsergeant/video/7418564737950059781)

## Titres

### Texte derrière un sujet
1. Clip sur V1, titre sur V2, copie du clip sur V3.
2. Page Color sur V3 : *Magic Mask*, trace un trait sur le sujet, lance le suivi.
3. Clic droit dans les nœuds, *Add Alpha Output*, relie la sortie bleue du nœud à la sortie alpha.
4. Affine le bord du masque.

**Studio.** [TikTok @resolvedtools](https://www.tiktok.com/@resolvedtools/video/7423780928419417386) Variante dans Fusion pour un bâtiment : [TikTok @resolvedtools](https://www.tiktok.com/@resolvedtools/video/7434187927040576810)
- **Version gratuite** : un plan fixe et un masque dessiné à la main, pas à pas dans [Fusion sans peur](/montage/fusion-sans-peur).

### Texte qui se brouille puis se fixe
Text+, clic droit dans le champ, *TextScramble*, puis animer *Randomness* jusqu'à 0. [TikTok @creatorsergeant](https://www.tiktok.com/@creatorsergeant/video/7433796276447169797)

### Plusieurs styles dans un titre
Clic droit dans le champ d'un Text+, *Character Level Styling*, puis réglages dans Fusion. [TikTok @creatorsergeant](https://www.tiktok.com/@creatorsergeant/video/7440107833690950968)

### Texte en perspective
Effet *Transform*, mode *Interactive - Canvas*, déplace les coins. [TikTok @creatorsergeant](https://www.tiktok.com/@creatorsergeant/video/7441216368214641975)

### Texte ou logo sur un tissu
Fusion, *Surface Tracker*, suivi avant puis arrière, mode *Softlight*. **Studio.** [Manuel Resolve 21, p. 3775](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf) [TikTok @creatorsergeant](https://www.tiktok.com/@creatorsergeant/video/7451977887411965190) Sur la peau, pour un faux tatouage, le même outil suit les plis : *Soft Light* laisse passer le grain de peau et les ombres [TikTok @etienne.millet](https://www.tiktok.com/@etienne.millet/video/7630132972787633430). Autre démonstration [TikTok @resolvedtools](https://www.tiktok.com/@resolvedtools/video/7715097286417632525).

### Texte en négatif
Titre au-dessus du clip, mode de fusion *Difference*. [TikTok @resolvedtools](https://www.tiktok.com/@resolvedtools/video/7432351554885225771)

### Calques Photoshop
Clic droit sur le `.psd` dans la timeline, *Split PSD Layers in Place* : une piste par calque. [Manuel Resolve 21, p. 979](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf) [Pile et Face 4:27](https://youtu.be/V-nDbOg83iM?t=267)

## Son

### Trouver un bruitage
Fairlight, *Sound Library*, télécharger la banque gratuite Blackmagic, chercher en anglais. Taper `***` affiche tout. [TikTok @2sunburn](https://www.tiktok.com/@2sunburn/video/7441224381931523360)

### Dégager la voix
Égaliseur de la piste musique : baisse les aigus à partir de 1 à 2 kHz. [TikTok @florentinangoston](https://www.tiktok.com/@florentinangoston/video/7437190301845900577) La démonstration va jusqu'à −20 dB, commence plutôt vers −4 dB.

### Retirer la voix d'une chanson
Inspecteur, Audio, *Music Remixer*, *Voice* au minimum. **Studio.** [TikTok @creatorsergeant](https://www.tiktok.com/@creatorsergeant/video/7448638088999341317) Le réflexe à garder : pas de musique chantée sous quelqu'un qui parle [TikTok @creatorsergeant](https://www.tiktok.com/@creatorsergeant/video/7711358977921109266).

### Effacer un clic
Fairlight, zoom maximal jusqu'aux échantillons, redessine la pointe. [TikTok @creatorsergeant](https://www.tiktok.com/@creatorsergeant/video/7447153756212432133)

## Image

### Flou d'arrière-plan simulé
*Depth Map*, puis un flou relié à son masque. **Studio.** [TikTok @spirit.raw](https://www.tiktok.com/@spirit.raw/video/7446466532848225558) Resolve 21 réunit tout dans **CineFocus** : tu choisis le point net puis la profondeur de champ. **Studio.** [TikTok @resolvedtools](https://www.tiktok.com/@resolvedtools/video/7719916543085202719) [Manuel Resolve 21, p. 3599](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf)

### Contours animés
Copie du clip, *Edge Detect*, mode *Add*, puis zoom animé. Un accent, pas un style. [TikTok @creatorsergeant](https://www.tiktok.com/@creatorsergeant/video/7445359891650268421)

## Exporter
Les valeurs sont dans [finitions, export et erreurs](/montage/finitions-export-et-erreurs).
