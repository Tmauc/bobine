---
title: "La couleur"
seoTitle: "Correction couleur pour débutant dans DaVinci Resolve"
description: "La chaîne de nœuds, les outils de mesure, cinq gestes pour corriger un plan, le raccord entre plans et l'export des couleurs."
slug: "la-couleur"
guide: "editing"
track: "Façonner"
order: 13
level: 3
updated: "2026-12-26"
---

Deux étapes distinctes : la **correction** (color correction) rend les plans justes et cohérents, l'**étalonnage créatif** (color grading, look) leur donne une ambiance. Toujours dans cet ordre.

![Chaîne d'étalonnage en neuf nœuds](diagram:grade-chain)

## La chaîne, nœud par nœud

Un **nœud** (node) est une étape de traitement. Un nœud, une fonction : tu pourras corriger sans tout refaire.

| Nœud | Rôle | Outil dans Resolve |
|---|---|---|
| 1. Entrée | Convertir le Log de ta caméra vers l'espace de travail | Color Space Transform (CST) |
| 2. Exposition | Placer la luminosité | Roue Global HDR, ou Offset |
| 3. Balance | Neutraliser la dominante | Température, Teinte |
| 4. Contraste | Donner du relief | Contraste et Pivot, Courbes |
| 5. Saturation | Doser la couleur | Saturation, Color Boost |
| 6. Local | Visage, ciel, objet gênant | Qualifier, Power Window |
| 7. Look | L'ambiance | Courbes, roues, LUT créative |
| 8. Sortie | Convertir vers Rec.709 | CST |
| 9. Texture | Halo, grain | Effets, après la conversion au départ |

Plusieurs exemples de la collection suivent la même logique : conversion, LUT film, corrections, texture, masque. [TikTok @amryraw](https://www.tiktok.com/@amryraw/video/7445318108472036630) Un arbre de nœuds plus complet : [TikTok @shotbykrish](https://www.tiktok.com/@shotbykrish/video/7433499539010587937)

### Convertir le Log
Une image grise livrée telle quelle est une erreur que Jack relève dans une émission : il faut un « délog », par exemple la LUT du constructeur. [Jack 0:20](https://youtu.be/ScbxXTqafLU?t=20) [Jack 1:20](https://youtu.be/ScbxXTqafLU?t=80)
- **Resolve** : dans le CST, choisis l'espace et le gamma exacts de ta caméra en entrée, Rec.709 en sortie. Exemple Sony : [TikTok @2sunburn](https://www.tiktok.com/@2sunburn/video/7438573276714028320)
- **Une seule conversion** : une LUT de conversion **ou** un CST, jamais les deux.
- **Erreur fréquente** : choisir S-Log2 pour du S-Log3. Le contraste devient impossible à régler.

### LUT
Un tableau qui transforme des couleurs en d'autres. Une **LUT technique** convertit, une **LUT créative** donne un style. Elle attend une image bien exposée : corrige **avant** elle, et baisse son intensité.

## Lire les outils de mesure (scopes)

![Forme d'onde : la hauteur indique la luminosité](diagram:waveform)

- **Forme d'onde** (waveform) : noirs vers 0, blancs vers 1023. Garde un peu de marge.
- **Parade RVB** : trois formes d'onde. Si le bleu flotte au-dessus dans un gris, l'image est bleue.
- **Vecteurscope** : teinte et saturation. La peau s'aligne près de la ligne dédiée (*skin tone indicator*), quelle que soit la carnation.
- **Histogramme** : répartition générale.

## Corriger un plan en cinq gestes

1. Règle les noirs et les blancs. Méthode rapide avec les pipettes Lift et Gain : [TikTok @creatorsergeant](https://www.tiktok.com/@creatorsergeant/video/7417080358270815494)
2. Neutralise un gris ou un blanc réel de l'image.
3. Place le visage à une luminosité agréable.
4. Ajoute le contraste.
5. Compare avec le plan précédent, en écran partagé.

**Lift, Gamma, Gain** : ombres, tons moyens, hautes lumières. **Offset** : tout ensemble.

## Raccorder les plans (shot matching)

- Choisis un **plan de référence** par scène et étalonne-le en premier.
- Capture une image fixe (*still*) et compare en volet.
- Copie la correction vers les plans semblables : sélectionne le plan à corriger, puis clic molette sur la vignette déjà corrigée [Manuel Resolve 21, p. 3424](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf) [TikTok @creatorsergeant](https://www.tiktok.com/@creatorsergeant/video/7432495851974462725), ou sélection multiple puis application [TikTok @2sunburn](https://www.tiktok.com/@2sunburn/video/7437831071128997152).
- Travaille avec des **groupes** pour appliquer un look à toute une scène.

## Corrections locales (secondaries)

- **Power Window** : un masque de forme, avec bord doux et suivi. Assombrir les bords, éclaircir un visage. [TikTok @etienne.millet](https://www.tiktok.com/@etienne.millet/video/7435961976095788320)
- **Qualifier** : sélectionne une couleur. Peau, sable, vêtement trop vif. [TikTok @etienne.millet](https://www.tiktok.com/@etienne.millet/video/7437802788257565984)
- **Teinte contre teinte** (Hue vs Hue) : décale une seule teinte, par exemple un ciel. [TikTok @creatorsergeant](https://www.tiktok.com/@creatorsergeant/video/7455317641788427525)
- **Un raccord à cacher** : Jack désature des chaussettes rouges pour que le cycliste filmé ressemble à celui vu plus tôt dans la vidéo. [Jack 31:00](https://youtu.be/94zpDVGey-c?t=1860)
- **Saturation douce** par un nœud en HSV, canal 2 seul. [TikTok @_mightymad](https://www.tiktok.com/@_mightymad/video/7448413375924604206)

## Le style de la sélection Inspiration

Sur les 100 vidéos analysées, les descriptions convergent. Ce portrait vient d'une analyse à l'œil : ce sont des tendances, pas des mesures.

![Tendance de la collection : ombres bleu-vert, lumières ambrées, un accent](diagram:palette)

- **Séparation** : ombres bleu-vert (teal), lumières ambrées.
- **Contraste** marqué, noirs denses ou parfois légèrement relevés.
- **Halation** : lueur orangée autour des sources.
- **Grain** fin et discret.
- **Une couleur forte** par image : un rouge de taxi, une veste orange.

### Recette de départ
1. Conversion et correction propres.
2. Ombres : une touche de bleu-vert, sans toucher aux noirs purs.
3. Hautes lumières : une touche d'ambre.
4. Protège la peau : vérifie le vecteurscope et isole-la si elle tourne.
5. Baisse la saturation des verts et des bleus trop électriques.
6. Halation faible, puis grain faible.
7. Reviens à 70 % de l'effet : le premier réglage est presque toujours trop fort.

**Exemples** : démonstration de rendu pellicule [TikTok @dehancer](https://www.tiktok.com/@dehancer/video/7433527082799385888), jaune-vert et taxis rouges [TikTok @_______mikii](https://www.tiktok.com/@_______mikii/video/7454131508341640455), halo chaud [TikTok @fundaysfilms](https://www.tiktok.com/@fundaysfilms/video/7423060477036547334).

- **Halation, grain et Film Look Creator** sont présentés par Blackmagic comme des fonctions Studio. [Blackmagic, Studio](https://www.blackmagicdesign.com/products/davinciresolve/studio)
- **Version gratuite** : grain par une vidéo de grain en mode Incrustation (*Overlay*), halo en floutant seulement les hautes lumières sur un nœud à part.

### Faire évoluer la couleur
La palette peut raconter : froide au départ, chaude à l'arrivée. Exemple d'un glissement vers le bleu-vert en fin de séquence : [TikTok @michael.abroad](https://www.tiktok.com/@michael.abroad/video/7449045223134465302)

## Exporter la même couleur que dans Resolve

Sur Mac, l'image peut paraître plus pâle dans QuickTime que dans Resolve. Une solution courante est de régler la timeline et l'étiquette gamma d'export sur **Rec.709-A**. [TikTok @2sunburn](https://www.tiktok.com/@2sunburn/video/7446737574560845078)
- **À savoir** : cela règle surtout l'affichage dans l'univers Apple. Fais un essai de dix secondes et regarde-le sur tes appareils.
- **Autre piste** : les préférences de Resolve ont aussi une case pour que le viewer imite QuickTime. [Manuel Resolve 21, p. 110](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf) Le chapitre [Exporter sans mauvaise surprise](/etalonnage/exporter-sans-mauvaise-surprise) compare les méthodes.

## Passe couleur

- [ ] Luminosité de l'écran fixe, pièce peu colorée
- [ ] Conversion Log unique et correcte
- [ ] Les visages paraissent vivants
- [ ] Deux plans voisins ne se contredisent pas
- [ ] J'ai comparé avec et sans étalonnage
- [ ] J'ai fait une pause avant de valider
