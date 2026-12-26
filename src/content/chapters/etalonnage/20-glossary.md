---
title: "Glossaire"
description: "Retrouve les termes de l’étalonnage en français et en anglais."
slug: "glossaire"
guide: "grading"
track: "Progresser"
order: 20
level: 3
updated: "2026-12-26"
---

| Français | Anglais | Définition |
|---|---|---|
| ACES | Academy Color Encoding System | Standard ouvert de gestion des couleurs pour l'échange cinéma et VFX ([Academy](https://docs.acescentral.com/)). |
| ACEScc | ACEScc | Espace de travail AP1 purement logarithmique, sans pied (*toe*) dans les noirs. |
| ACEScct | ACEScct | Espace AP1 avec pied (*toe*) doux sous `0.0078125`, proche des logs caméra. |
| Arbre à nœuds | Node Tree / Node Graph | Enchaînement visuel des opérations de correction d'un plan dans Resolve. |
| Balance des blancs | White Balance (WB) | Neutralisation d'une dominante pour que les gris et blancs restent neutres. |
| Bandeau d'escalier | Banding | Ruptures visibles dans un dégradé, fréquentes sur les fichiers 8 bits compressés. |
| Bruit | Noise | Granulations parasites numériques, amplifiées en sous-exposition ou forte densité. |
| Calibration | Calibration | Réglage d'un moniteur via sonde et LUT 3D pour afficher des couleurs exactes. |
| Carnation | Skin Tone | Teinte et luminosité naturelles de la peau humaine. |
| Chaîne | Channel | Un des trois canaux primaires d'une image : rouge, vert ou bleu. |
| Chroma Warp | Chroma Warp | Diagramme de chromaticité ajouté au `Color Warper` dans Resolve 20. |
| Cineon Film Log | Cineon Film Log | Courbe logarithmique simulant le négatif argentique, attendue par les LUTs film. |
| Color Management | Color Management | Conversion contrôlée entre espace caméra, espace de travail et espace de diffusion. |
| ColorSlice | ColorSlice | Palette à 6 vecteurs + peau dédiée à la saturation soustractive et à la densité. |
| ColorSync | ColorSync Utility | Moteur de gestion couleur de macOS (QuickTime, Safari, Aperçu). |
| ColorTrace | ColorTrace | Outil Resolve transférant un étalonnage vers une déclinaison (*cutdown*). |
| Color Warper | Color Warper | Grille visuelle teinte-saturation pour étirer les couleurs en douceur. |
| Compression de gamut | Gamut Compression | Réduction progressive des couleurs extrêmes pour éviter l'écrêtage néon. |
| Conformation | Conform | Reconstruction de la timeline montée dans le logiciel d'étalonnage via XML/EDL/AAF. |
| Contraste | Contrast | Écart de luminosité entre les zones sombres et claires de l'image. |
| Correction primaire | Primary Correction | Réglage global affectant toute l'image (exposition, balance, contraste, saturation). |
| Correction secondaire | Secondary Correction | Réglage ciblé sur une zone ou une couleur précise (masque, teinte, visage). |
| Courbe | Curve | Graphique reliant les valeurs d'entrée et de sortie (Y, R, G, B ou teinte). |
| Courbe log | Log Curve | Encodage plat préservant une grande dynamique dans les ombres et hautes lumières. |
| CST | Color Space Transform | Effet OpenFX convertissant manuellement un espace couleur et gamma vers un autre. |
| D65 | D65 | Point blanc standard de référence (~6500 K) pour la vidéo SDR Rec.709. |
| DCTL | DaVinci Color Transform Language | Script de traitement couleur sur mesure exécuté sur GPU (Studio). |
| Débruitage | Noise Reduction (NR) | Réduction spatiale ou temporelle du bruit d'image (fonctions avancées Studio). |
| Décalage gamma | Gamma Shift | Différence de contraste entre le visualiseur Resolve et un lecteur externe (QuickTime). |
| Densité | Density | Assombrissement des couleurs sans ajout de saturation, façon émulsion film. |
| DWG / DI | DaVinci Wide Gamut / Intermediate | Espace de travail propriétaire ultra-large et courbe log de Resolve. |
| Dynamique | Dynamic Range | Plage entre le noir le plus profond et le blanc le plus fort captables. |
| Éclairage de fond | Bias Lighting | Lumière neutre D65 placée derrière le moniteur pour stabiliser la vision. |
| Écrêtage | Clipping | Perte définitive de détail sous `0` (ombres) ou au-dessus de `1023` (hautes lumières). |
| EOTF | Electro-Optical Transfer Function | Courbe qui convertit le signal numérique en lumière sur l'écran. |
| Espace couleur | Color Space | Ensemble défini par un gamut, un point blanc et une courbe de transfert. |
| Étiquettes NCLC | NCLC Tags | Codes métadonnées (*primaires - transfert - matrice*) lus par les lecteurs vidéo. |
| Forme d'onde | Waveform | Scope mesurant la luminance (0 à 1023 en 10 bits) de gauche à droite. |
| Gain | Gain | Commande agissant principalement sur les hautes lumières. |
| Gamma | Gamma | Courbe de tonalité pilotant surtout les tons moyens et le contraste perçu. |
| Gamut | Gamut | Étendue des couleurs reproductibles par une caméra, un espace ou un écran. |
| Groupe de plans | Clip Group | Regroupement permettant des nœuds communs `Pre-Clip` et `Post-Clip`. |
| Halation | Halation | Halo rougeâtre/orangé autour des sources vives sur pellicule argentique. |
| Harmonie analogue | Analogous Harmony | Palette de teintes voisines sur la roue chromatique. |
| Harmonie complémentaire | Complementary Harmony | Opposition de deux teintes face à face sur la roue (ex. cyan/orange). |
| HDR Wheels | HDR Color Wheels | Roues réparties par zones d'exposition en diaphragmes (*stops*). |
| Highlight Mode | Highlight Mode | Aperçu isolant à l'écran les pixels sélectionnés par un masque ou un outil. |
| IRE | IRE | Unité relative mesurant le niveau du signal vidéo (0 noir, 100 blanc SDR). |
| Key Output | Key Output | Curseur dosant l'opacité finale d'un nœud (`Gain` de `0.000` à `1.000`). |
| Lift | Lift | Commande agissant principalement sur les noirs et les ombres. |
| Ligne de peau | Skin Tone Indicator | Axe repère du vecteurscope (~123°) indiquant la teinte de carnation. |
| Linéaire | Linear | Espace proportionnel à l'énergie lumineuse physique, utile pour l'exposition. |
| Look | Look | Signature chromatique et contrastée donnant l'ambiance artistique du film. |
| LUT | Look-Up Table | Tableau de conversion transformant des couleurs d'entrée en couleurs de sortie. |
| Magic Mask | Magic Mask | Masque IA de suivi automatique d'un sujet ou objet (Studio). |
| Mode de fusion | Composite Mode | Méthode de mélange entre l'entrée et la sortie d'un nœud (`Overlay`, `Color`, etc.). |
| Nit | Nit (cd/m²) | Unité de luminance, le standard SDR vise 100 nits. |
| Nœud calque | Layer Mixer | Mélangeur hiérarchique où la branche du bas prime sur celle du haut. |
| Nœud inversé | Outside Node | Nœud récupérant automatiquement le masque inverse du nœud précédent. |
| Nœud parallèle | Parallel Mixer | Mélangeur combinant plusieurs branches à priorité égale. |
| Nœud série | Serial Node | Nœud exécuté en cascade à la suite du précédent. |
| Offset | Offset | Décalage uniforme de l'ensemble des niveaux RVB de l'image. |
| Parade RVB | RGB Parade | Trois formes d'onde côte à côte séparant les canaux rouge, vert et bleu. |
| Pivot | Pivot | Point tonal fixe autour duquel s'applique le contraste. |
| PowerGrade | PowerGrade | Arbre de nœuds sauvegardé dans la galerie et réutilisable entre projets. |
| Power Window | Power Window | Masque géométrique adouci servant à corriger localement une zone. |
| Profondeur de bits | Bit Depth | Nombre de nuances par canal (256 en 8 bits, 1 024 en 10 bits). |
| Qualifier | Qualifier | Outil isolant une plage de teinte, saturation ou luminance en masque. |
| Raccord de plans | Shot Matching | Harmonisation visuelle entre des plans voisins d'une même scène. |
| RCM | Resolve Color Management | Gestion automatique des espaces couleur configurée au niveau du projet. |
| Rec.709 | Rec.709 | Standard vidéo haute définition (SDR) pour la télévision et le web. |
| Saturation soustractive | Subtractive Saturation | Saturation qui assombrit les couleurs en montant, comme sur pellicule. |
| Split Tone | Split Tone | Coloration distincte appliquée aux ombres et aux hautes lumières. |
| Tone Mapping | Tone Mapping | Compression douce de la dynamique d'un espace large vers un écran SDR. |
| Vecteurscope | Vectorscope | Scope circulaire mesurant la teinte (angle) et la saturation (rayon). |
