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

Deux étapes distinctes : la **correction** (color correction) rend les plans justes et cohérents, l'**étalonnage créatif** (color grading, look) leur donne une ambiance. Toujours dans cet ordre. Tu trouveras ici le chemin court, de l'image grise au look, pour finir un montage. Chaque étape a son chapitre complet dans le guide Étalonnage.

![Chaîne d'étalonnage en neuf nœuds](diagram:grade-chain)

## La chaîne, nœud par nœud

Un **nœud** (node) est une étape de traitement. Un nœud, une fonction : tu pourras corriger sans tout refaire.

| Nœud | Rôle | Outil dans Resolve |
|---|---|---|
| 1. Entrée | Convertir le Log de ta caméra vers l'espace de travail, *DaVinci Wide Gamut* et *DaVinci Intermediate* | Color Space Transform (CST) |
| 2. Exposition | Placer la luminosité | Roue Global HDR, ou Offset |
| 3. Balance | Neutraliser la dominante | Température, Teinte |
| 4. Contraste | Donner du relief | Contraste et Pivot, Courbes |
| 5. Saturation | Doser la couleur | Saturation, Color Boost |
| 6. Local | Visage, ciel, objet gênant | Qualifier, Power Window |
| 7. Look | L'ambiance | Courbes, roues, LUT créative |
| 8. Texture | Halo, grain | Effets |
| 9. Sortie | Convertir vers Rec.709 | CST |

L'**espace de travail** est le grand espace de couleur dans lequel tu règles l'image. Dans le CST du nœud 1, c'est la sortie (*Output Color Space* et *Output Gamma*). Dans celui du nœud 9, c'est l'entrée.

On retrouve souvent la même logique : conversion, LUT film, corrections, texture, masque. [TikTok @amryraw](https://www.tiktok.com/@amryraw/video/7445318108472036630) Un arbre de nœuds plus complet : [TikTok @shotbykrish](https://www.tiktok.com/@shotbykrish/video/7433499539010587937) Pour construire le tien, lis [l'arbre de nœuds](/etalonnage/construire-un-arbre-de-noeuds).

### Convertir le Log
Une image grise livrée telle quelle est une erreur que Jack relève dans une émission : il faut un « délog », par exemple la LUT du constructeur. [Jack 0:26](https://youtu.be/ScbxXTqafLU?t=26) [Jack 1:14](https://youtu.be/ScbxXTqafLU?t=74)
- **Resolve** : sur le nœud d'entrée, choisis l'espace et le gamma exacts de ta caméra. Le nœud de sortie finit en Rec.709. **En RCM**, saute les lignes 1 et 9 du tableau. Les réglages sont dans [RCM ou CST](/etalonnage/rcm-ou-cst). Exemple Sony : [TikTok @2sunburn](https://www.tiktok.com/@2sunburn/video/7438573276714028320)
- **Une seule conversion** : une LUT de conversion **ou** un CST, jamais les deux.
- **Erreur fréquente** : choisir S-Log2 pour du S-Log3. Le contraste devient impossible à régler.

### LUT
Un tableau qui transforme des couleurs en d'autres. Une **LUT technique** convertit, une **LUT créative** donne un style. Elle attend une image bien exposée : corrige **avant** elle, et baisse son intensité.

## Lire les outils de mesure (scopes)

![Forme d'onde : la hauteur indique la luminosité](diagram:waveform)

- **Forme d'onde** (waveform) : noirs vers 0, blancs vers 1023. Garde un peu de marge.
- **Parade RVB** : trois formes d'onde. Si le bleu flotte au-dessus dans un gris, l'image est bleue.
- **Vecteurscope** : teinte et saturation. La ligne *skin tone indicator* aide à juger la peau.

La lecture complète, avec les réglages d'affichage, est dans [lire les scopes](/etalonnage/lire-les-scopes).

## Corriger un plan en cinq gestes

1. Place le visage à une luminosité agréable.
2. Règle les noirs et les blancs. Méthode rapide avec les pipettes Lift et Gain : [TikTok @creatorsergeant](https://www.tiktok.com/@creatorsergeant/video/7417080358270815494)
3. Neutralise un gris ou un blanc réel de l'image.
4. Ajoute le contraste.
5. Compare avec le plan précédent, en écran partagé.

**Lift, Gamma, Gain** : ombres, tons moyens, hautes lumières. **Offset** : tout ensemble. Le détail est dans [la correction primaire](/etalonnage/la-correction-primaire).

## Raccorder les plans (shot matching)

- Choisis un **plan de référence** par scène et étalonne-le en premier.
- Capture une image fixe (*still*) et compare en volet.
- Copie la correction vers les plans semblables : sélectionne le plan à corriger, puis clic molette sur la vignette déjà corrigée [Manuel Resolve 21, p. 3424](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf) [TikTok @creatorsergeant](https://www.tiktok.com/@creatorsergeant/video/7432495851974462725), ou sélection multiple puis application [TikTok @2sunburn](https://www.tiktok.com/@2sunburn/video/7437831071128997152).
- Travaille avec des **groupes** pour appliquer un look à toute une scène.

Pour comparer deux plans et copier un seul nœud, va voir [raccorder les plans](/etalonnage/raccorder-les-plans).

## Corrections locales (secondaries)

À poser une fois l'image entière équilibrée. Les gestes sont dans [les corrections locales](/etalonnage/les-corrections-locales).

- **Power Window** : un masque de forme, avec bord doux et suivi. Assombrir les bords, éclaircir un visage. [TikTok @etienne.millet](https://www.tiktok.com/@etienne.millet/video/7435961976095788320)
- **Qualifier** : sélectionne une couleur. Peau, sable, vêtement trop vif. [TikTok @etienne.millet](https://www.tiktok.com/@etienne.millet/video/7437802788257565984)
- **Teinte contre teinte** (Hue vs Hue) : décale une seule teinte, par exemple un ciel. [TikTok @creatorsergeant](https://www.tiktok.com/@creatorsergeant/video/7455317641788427525)
- **Un raccord à cacher** : Jack désature des chaussettes rouges pour que le cycliste filmé ressemble à celui vu plus tôt dans la vidéo. [Jack 31:05](https://youtu.be/94zpDVGey-c?t=1865)
- **Saturation douce** par un nœud réglé en HSV (teinte, saturation, luminosité), canal 2 seul. Les gestes sont dans [densité et saturation soustractive](/etalonnage/densite-et-saturation-soustractive). [TikTok @_mightymad](https://www.tiktok.com/@_mightymad/video/7448413375924604206)

## Un style qui revient souvent

Beaucoup de vidéos de voyage partagent la même recette de couleurs :

![Un style courant : ombres bleu-vert, lumières ambrées, un accent](diagram:palette)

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

Les effets *Halation*, *Film Grain* et *Film Look Creator* demandent Studio. [Blackmagic, Studio](https://www.blackmagicdesign.com/products/davinciresolve/studio) Tu peux aussi les imiter en version gratuite : suis [halation et grain](/etalonnage/halation-et-grain).

### Faire évoluer la couleur
La palette peut raconter : froide au départ, chaude à l'arrivée. Exemple d'un glissement vers le bleu-vert en fin de séquence : [TikTok @michael.abroad](https://www.tiktok.com/@michael.abroad/video/7449045223134465302)

## Exporter la même couleur que dans Resolve

Sur Mac, l'image peut paraître plus pâle dans QuickTime que dans Resolve. On voit souvent conseiller l'étiquette **Rec.709-A**. [TikTok @2sunburn](https://www.tiktok.com/@2sunburn/video/7446737574560845078) Elle vise les lecteurs Apple et peut boucher les noirs ailleurs. Commence plutôt par [exporter sans mauvaise surprise](/etalonnage/exporter-sans-mauvaise-surprise), qui compare les méthodes. Dans tous les cas, exporte dix secondes et regarde-les sur tes appareils.

## Passe couleur

- [ ] Luminosité de l'écran fixe, pièce peu colorée
- [ ] Conversion Log unique et correcte
- [ ] Les visages paraissent vivants
- [ ] Deux plans voisins ne se contredisent pas
- [ ] J'ai comparé avec et sans étalonnage
- [ ] J'ai fait une pause avant de valider
