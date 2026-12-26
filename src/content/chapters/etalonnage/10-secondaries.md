---
title: "Les corrections locales"
seoTitle: "Power Window, qualifier et Magic Mask dans Resolve"
description: "Isole un visage, un ciel ou un vêtement avec le qualifier, les Power Windows, le tracking, Magic Mask et Color Warper."
slug: "les-corrections-locales"
guide: "grading"
track: "Sculpter"
order: 10
level: 2
updated: "2026-12-26"
---

Les **corrections locales** (*secondaries*, ou secondaires) modifient une zone précise de l'image : visage, ciel, vêtement, arrière-plan [Chloé 38:40](https://youtu.be/K96rqXEQfjs?t=2320). Elles affinent une bonne correction primaire mais ne la remplacent jamais. Place-les au milieu de ton arbre à nœuds, souvent en parallèle pour ne pas perturber tes primaires.

![Où placer les corrections locales dans l’arbre](diagram:secondaries-flow)

| Outil | Usage principal | Édition Resolve |
|---|---|---|
| **Qualifier** | Isoler par teinte, saturation, luminance | Gratuit & Studio |
| **Power Window** | Masque géométrique adouci | Gratuit & Studio |
| **Magic Mask** | Masque IA de personne ou d'objet | Studio uniquement |
| **Relight** (FX) | Rééclairer selon le relief 3D estimé | Studio uniquement |
| **ColorSlice** | Densité et saturation soustractive par vecteur | Gratuit & Studio (19+) |
| **Color Warper** | Déplacer des teintes en continu | Gratuit & Studio |

Le manuel marque `Magic Mask v2` et `Relight` comme réservés à Studio. [Manuel Resolve 21, p. 3339 et 3696](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf)

## Qualifier (sélecteur HSL)

Le **Qualifier** génère un masque à partir de la teinte (*Hue*), de la saturation (*Saturation*) et de la luminance (*Luminance*).
1. Page **Color**, crée un nœud série (`Alt+S` / `Option+S`).
2. Palette **Qualifier** > mode **HSL**, clique la zone avec la pipette.
3. Active aussitôt le mode **Highlight** (`Shift+H`) pour voir réellement ce que tu sélectionnes [Chloé 7:20](https://youtu.be/_NHOm_4Zgtc?t=440).
4. Affine **Width** (largeur), **Soft** (adoucissement), puis **Matte Finesse** (**Denoise**, **Blur Radius**) pour éviter les bords crénelés.

Ne modifie jamais la balance des blancs en amont d'un **Qualifier** peau déjà réglé : tu casses l'entrée du masque [Chloé 7:40](https://youtu.be/G581AnXvIYY?t=460). Pour protéger la peau tout en refroidissant le décor, Chloé utilise un **Layer Mixer** (mélangeur de calques) avec la peau placée sur la branche la plus basse, donc prioritaire [Chloé 15:20](https://youtu.be/G581AnXvIYY?t=920). Évite le **Qualifier** sur des rushs 8 bits Rec.709 : le manque d'information produit des plaques [Chloé 2:40](https://youtu.be/NCubXqEd-pY?t=160) [Chloé 3:20](https://youtu.be/NCubXqEd-pY?t=200).

## Power Windows et tracking

Une **Power Window** (fenêtre) est une forme (cercle, polygone, dégradé, courbe) qui limite l'action du nœud.
1. Page **Color**, palette **Window**, choisis **Circle**.
2. Place-la sur le sujet et monte **Soft 1** pour fondre la transition [Chloé 48:00](https://youtu.be/K96rqXEQfjs?t=2880).
3. Pour agir sur l'extérieur sans redessiner la forme, fais clic droit sur le nœud > **Add Node** > **Add Outside** (`Alt+O` / `Option+O`) [Chloé 21:00](https://youtu.be/G581AnXvIYY?t=1260).
4. Pour une vignette récurrente, ouvre le menu `...` de la palette **Window** > **Save as New Preset** [Chloé 11:40](https://youtu.be/HH7o3DLyuRc?t=700).

Si le sujet ou la caméra bouge, ouvre la palette **Tracker** (mode **Window**), coche les paramètres utiles (**Pan**, **Tilt**, **Zoom**, **Rotate**, **Perspective 3D** selon le plan), puis lance le suivi avant et arrière. Si le suivi décroche, utilise le mode **Frame** pour corriger à la main avec des images clés (*keyframes*). Pour des zones minuscules et mobiles comme les dents, Chloé note que le suivi par **Power Window** devient long et compliqué [Chloé 12:40](https://youtu.be/VCj_XEcEQWQ?t=760).

## Magic Mask

**Magic Mask** isole automatiquement personnes, visages ou objets grâce à l'IA [Manuel Resolve 21, p. 3339](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf). Dans **DaVinci Resolve 20**, **AI Magic Mask 2** ([Blackmagic](https://documents.blackmagicdesign.com/SupportNotes/DaVinci_Resolve_20_New_Features_Guide.pdf)) fonctionne par points : Chloé clique sur le sujet (et ses reflets dans un miroir), affine au pinceau (`+` / `-`) et obtient un suivi plus stable que l'ancienne version [Chloé 3:00](https://youtu.be/Z2tyZq12pAY?t=180) [Chloé 3:20](https://youtu.be/Z2tyZq12pAY?t=200) [Chloé 3:40](https://youtu.be/Z2tyZq12pAY?t=220) [Chloé 4:20](https://youtu.be/Z2tyZq12pAY?t=260).

Dans **DaVinci Resolve 21**, le menu `...` de **AI Magic Mask 2** propose **Render in Place Magic Mask** ([Blackmagic](https://documents.blackmagicdesign.com/SupportNotes/DaVinci_Resolve_21_New_Features_Guide.pdf)). Chloé convertit ainsi son masque en *matte* (cache) externe lié par un câble bleu, pour le réutiliser sur d'autres nœuds sans re-tracker [Chloé 11:40](https://youtu.be/KGssBjxYZSk?t=700) [Chloé 12:20](https://youtu.be/KGssBjxYZSk?t=740).

## Relighting (rééclairage)

Le plugin **Relight** (catégorie **Resolve FX Refine**) simule une source lumineuse directionnelle ou ponctuelle. Chloé lui reproche toutefois un rendu parfois plastique et un calcul GPU lourd qui ralentit la lecture [Chloé 0:40](https://youtu.be/n1YLzhEoHCI?t=40) [Chloé 3:20](https://youtu.be/n1YLzhEoHCI?t=200). Elle utilise deux alternatives fluides :
- **Relight global** : un nœud en clic droit > **Composite Mode** > **Luminosity**, puis palette **RGB Mixer** avec les icônes de liaison/compensation par canal actives (ajoutées dans Resolve 19) pour déplacer la lumière d'une dominante colorée à l'autre sans casser le naturel [Chloé 4:20](https://youtu.be/n1YLzhEoHCI?t=260) [Chloé 5:20](https://youtu.be/n1YLzhEoHCI?t=320) [Chloé 6:00](https://youtu.be/n1YLzhEoHCI?t=360).
- **Relight local** : une **Power Window** circulaire associée aux roues **HDR**, clic droit sur le nœud > **Gamma** > **Linear**, en montant doucement la roue **Light** (`Exp`) [Chloé 10:00](https://youtu.be/S9xcX00qeyM?t=600) [Chloé 4:20](https://youtu.be/srq8RDbZVs8?t=260).

## ColorSlice et Color Warper

**ColorSlice** agit sur 7 vecteurs (`Red`, `Skin`, `Yellow`, `Green`, `Cyan`, `Blue`, `Magenta`) avec des curseurs de teinte (`Hue`), densité (`Den.`) et saturation soustractive (`Sat.`). Clique sur la demi-lune (**Highlight**) d'une tranche pour visualiser la zone touchée [Chloé 1:40](https://youtu.be/Me3PD5wElAs?t=100). Une sélection très serrée peut introduire du bruit [Chloé 2:00](https://youtu.be/Me3PD5wElAs?t=120). Petite nuance entre deux vidéos de Chloé : dans l'une elle dit que **Center** agrandit ou réduit la sélection [Chloé 12:20](https://youtu.be/IwDWgUJqHCU?t=740), dans l'autre elle explique avec justesse qu'il déplace le centre à l'intérieur du secteur fixe (« part de camembert ») du vecteur [Chloé 2:40](https://youtu.be/Me3PD5wElAs?t=160).

Le **Color Warper** déforme une grille Teinte, Saturation en douceur. Depuis Resolve 20, son mode **Chroma Warp** ([Blackmagic](https://documents.blackmagicdesign.com/SupportNotes/DaVinci_Resolve_20_New_Features_Guide.pdf)) agit à la fois sur la teinte, la saturation et l'exposition (densité) [Chloé 5:40](https://youtu.be/Z2tyZq12pAY?t=340). Utilise le mode **Normal** pour les retouches douces, **Point To Point** pour changer nettement un vêtement ou un objet, et l'outil **Pin** (épingle) pour protéger une couleur voisine du débordement (*spill*) [Chloé 6:20](https://youtu.be/Z2tyZq12pAY?t=380) [Chloé 6:40](https://youtu.be/Z2tyZq12pAY?t=400) [Chloé 7:40](https://youtu.be/Z2tyZq12pAY?t=460).

## Contrôle

- [ ] Mes corrections locales interviennent après une primaire équilibrée
- [ ] J'ai vérifié chaque Qualifier ou masque en mode **Highlight**
- [ ] Les bords de mes Power Windows sont suffisamment adoucis et suivis
- [ ] Le tracking et le Magic Mask ne scintillent pas en lecture temps réel
- [ ] Aucun bruit ni débordement de couleur n'apparaît dans les zones voisines
