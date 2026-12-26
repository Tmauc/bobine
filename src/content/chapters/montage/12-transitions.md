---
title: "Transitions, mouvement et effets"
seoTitle: "Transitions vidéo : lesquelles utiliser, et quand"
description: "Les transitions du tournage et du montage, le recadrage, la vitesse, et comment savoir quand garder la coupe franche."
slug: "transitions-mouvement-et-effets"
guide: "editing"
track: "Façonner"
order: 12
level: 2
updated: "2026-12-26"
---

Une transition doit dire quelque chose : le temps passe, l'idée continue, l'énergie monte. Sinon, garde la coupe franche. Ce chapitre t'aide à choisir la bonne, à la préparer au tournage et à la fabriquer dans Resolve.

## Choisir

| Tu veux dire | Choisis |
|---|---|
| Et ensuite | Coupe franche |
| Plus tard, ailleurs | Fondu, plan de lieu, coupe en J |
| Ces deux choses se ressemblent | Raccord de forme |
| On se déplace vite | Panoramique filé |
| Le souvenir revient | Changement de texture ou de format |
| Fin de chapitre | Fondu au noir, silence, carton |

## Les transitions qui viennent du tournage

### Raccord de forme (match cut)
Un mouvement, une forme ou un symbole se prolonge d'un plan à l'autre. [Jack 3:24](https://youtu.be/YDOmFWMfZ4E?t=204)

![Raccord de forme : même forme, même taille, même place dans le cadre](diagram:match-cut)

- **Resolve** : place le second plan au-dessus, baisse son opacité à 50 %, aligne-le avec Zoom et Position, puis remets 100 %. [TikTok @mydirectorsjourney](https://www.tiktok.com/@mydirectorsjourney/video/7423260372926319905)
- **Erreur fréquente** : une forme semblable mais placée ailleurs dans le cadre.

### Volet naturel (natural wipe, occlusion)
Quelque chose bouche l'objectif : passant, mur, véhicule. Coupe au moment le plus sombre ou le plus plein.

### Panoramique filé (whip pan)
Finis le plan A et commence le plan B par le même mouvement rapide, dans la même direction. Coupe dans le flou. [TikTok @peace_gates](https://www.tiktok.com/@peace_gates/video/7418918816916180232)

### Couvrir l'objectif
La main ferme un plan et en ouvre un autre. Simple, à garder pour un moment important. [TikTok @gakulange](https://www.tiktok.com/@gakulange/video/7420024183100362005)

## Les transitions du montage

- **Fondu enchaîné** (cross dissolve) : temps qui passe, douceur. Pas entre deux morceaux d'un même face caméra, où l'on voit la coupe à travers. [Jack 4:40](https://youtu.be/kdEo0YxzmD8?t=280)
- **Fondu au noir** (fade to black) : fin de chapitre.
- **Fuite de lumière** (light leak), **brûlure de pellicule** (film burn) : souvenir. Vite répétitif si le même flash revient à chaque changement de lieu. Une fuite de lumière en mode *Screen* peut aussi lier deux plans qui raccordent mal. [Pile et Face 11:08](https://youtu.be/CwsYPCMKxNE?t=668)
- **Glitch** : numérique, futuriste. **Super 8** : archives, nostalgie. [Jack 0:52](https://youtu.be/S9OYXrZ69rU?t=52)
- **Clignotement** (flicker) : des fragments du plan B sur le plan A, calés sur un son. [TikTok @creatorsergeant](https://www.tiktok.com/@creatorsergeant/video/7442666794013216055)

### Effets à la mode, à doser
Lancer d'objet, coup de pied, datamoshing : spectaculaires une fois, lassants trois fois. [TikTok @gakulange](https://www.tiktok.com/@gakulange/video/7454496282778930453) [TikTok @gakulange](https://www.tiktok.com/@gakulange/video/7414833737776581908) [TikTok @gakulange](https://www.tiktok.com/@gakulange/video/7419647964718697749)

## Recadrer dans l'image

### Zoom progressif (push in)
Vers l'avant pour introduire ou intensifier, vers l'arrière pour conclure. [Jack 0:26](https://youtu.be/S9OYXrZ69rU?t=26)
- Vise les **yeux**, pas la bouche. [Jack 4:00](https://youtu.be/kdEo0YxzmD8?t=240)
- Réserve-le aux mots importants. [Jack 5:00](https://youtu.be/kdEo0YxzmD8?t=300)
- **Limite** : au-delà de la taille réelle des pixels, l'image devient molle. En 4K dans une timeline HD, tu as jusqu'à 200 %.

### Images clés et accélération (keyframes, easing)
Une image clé fixe une valeur à un instant. L'**accélération douce** (ease in, ease out) évite les départs mécaniques. [Jack 0:31](https://youtu.be/S9OYXrZ69rU?t=31)
- **Resolve** : clic droit sur l'image clé dans l'Inspecteur, puis Ease In ou Ease Out. [TikTok @creatorsergeant](https://www.tiktok.com/@creatorsergeant/video/7419015912507968774)

### Deux cadres avec une seule caméra
Filme large en 4K, puis alterne plan large et recadrage serré.

## La vitesse

### Ralenti (slow motion)
Demande une cadence élevée au tournage. Garde-le pour un geste, une expression, un sommet.

### Accéléré (time-lapse)
Résume un processus ou une attente.

### Rampe de vitesse (speed ramp)
La vitesse change pendant le plan : lent sur l'important, rapide sur le trajet.

![Rampe de vitesse : rapide sur le trajet, lent sur le geste](diagram:speed-ramp)

La méthode pas à pas est dans [ralentis et rampes propres](/montage/ralentis-et-rampes-propres). Une rampe sur chaque plan lasse vite : garde-la pour un moment.

### Créer des images manquantes
Le **flux optique** (optical flow) calcule des images intermédiaires. Il se trompe avec les mains, l'eau et les grillages. **Speed Warp** va plus loin et demande Studio, même si cette démonstration dit le contraire. [TikTok @creatorsergeant](https://www.tiktok.com/@creatorsergeant/video/7450861749105954053) [Blackmagic, Studio](https://www.blackmagicdesign.com/products/davinciresolve/studio)

### Zoom compensé au montage (vertigo)
Avance vers le sujet en filmant en 4K. Au montage, dans une timeline 1080p, commence le plan agrandi à 200 % et redescends vers 100 % avec deux images clés : le sujet garde sa taille, le décor change. [TikTok @etienne.millet](https://www.tiktok.com/@etienne.millet/video/7444603907050949910)

### Zoom infini
Plusieurs plans fixes, du large au serré, emboîtés dans Fusion. [TikTok @etienne.millet](https://www.tiktok.com/@etienne.millet/video/7442742172417314080)

## Plusieurs images à la fois

- **Incrustation** (picture-in-picture, PiP) : montre une preuve pendant qu'on raconte. Une vidéo verticale bordée d'une couleur constante est plus propre que des bandes noires. [Jack 2:40](https://youtu.be/n1SGGcNGxnA?t=160)
- **Écran partagé** (split screen) : comparer, ou séparer deux chapitres en cinq secondes.
- **Cadre arrondi** sur fond noir : une signature visuelle, à garder constante. [TikTok @amryraw](https://www.tiktok.com/@amryraw/video/7430885464502062369)

## Contrôle

- [ ] Je peux dire en un mot à quoi sert chaque transition
- [ ] Aucun effet n'est répété sans raison
- [ ] Le regard sait où aller après chaque coupe
- [ ] Rien n'est flou à cause d'un zoom excessif
