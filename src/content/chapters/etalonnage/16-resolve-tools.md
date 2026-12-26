---
title: "Les outils couleur de Resolve"
seoTitle: "Resolve gratuit ou Studio : les outils couleur"
description: "Ce que la page Color offre en version gratuite et en Studio, les nouveautés, les raccourcis et les pupitres de commande."
slug: "les-outils-couleur-de-resolve"
guide: "grading"
track: "Créer un look"
order: 16
level: 3
updated: "2026-12-26"
---

Bien connaître l'outil disponible dans ta licence, ses nouveautés et ses raccourcis fait gagner des heures sur chaque montage.



## Gratuit vs Studio (page Color)

Tableau établi avec le manuel Resolve 21 et la liste des fonctions Studio [Fonctions Studio, Blackmagic (version 19)](https://documents.blackmagicdesign.com/SupportNotes/DaVinci_Resolve_Studio_Features.pdf), consultés le 26 décembre 2026.

| Outil | Gratuit | Studio | Précision |
|---|---|---|---|
| **Primaries** (`Lift/Gamma/Gain`, `Offset`, `Log`) | Oui | Oui | Base de tout étalonnage |
| **HDR Palette** (6 zones + `Global`) | Oui | Oui | Plages en diaphragmes (*stops*) |
| **Curves** (`Custom`, `Hue vs ...`) | Oui | Oui | Contrôle fin |
| **ColorSlice** (19+) | Oui | Oui | Non marqué Studio, Chloé le confirme [Chloé 0:00](https://youtu.be/Me3PD5wElAs?t=0) |
| **Color Warper** & **Chroma Warp** (20+) | Oui | Oui | Non marqués Studio dans le manuel |
| **Qualifier** / **Power Windows** | Oui | Oui | Masques manuels |
| **LUTs *Film Looks* natives** | Oui | Oui | Attendent un signal `Cineon Film Log` [Chloé 4:40](https://youtu.be/NBIe2u5bczc?t=280) |
| **Magic Mask** (v2 en 20+) | Non* | Oui | IA, `Magic Mask v2` marqué Studio [Manuel Resolve 21, p. 3339](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf) |
| **Film Look Creator** (19+) | Non* | Oui | Marqué Studio dans le manuel [Manuel Resolve 21, p. 3630](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf) |
| **ColorTone Diffuser** (20.1+) | Oui | Oui | Pas de mention Studio dans le manuel [Manuel Resolve 21, p. 3625](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf) |
| **Noise Reduction** (`Temporal`, `Spatial`, `UltraNR`) | Non* | Oui | Réservées à Studio [Fonctions Studio, Blackmagic (version 19)](https://documents.blackmagicdesign.com/SupportNotes/DaVinci_Resolve_Studio_Features.pdf) |

*\*Fonctions payantes. Prix affiché par [Blackmagic](https://www.blackmagicdesign.com/products/davinciresolve/studio) pour DaVinci Resolve Studio : 295 $ (consulté le 26 décembre 2026). Chloé citait environ 275 € hors promo (novembre 2024) [Chloé 0:40](https://youtu.be/LTZegHU80Yo?t=40) et 325 $ aux États-Unis (avril 2025). [Chloé 0:15](https://youtu.be/Z2tyZq12pAY?t=15)*

## Nouveautés couleur de Resolve 19 à 21

- **Resolve 19** : ajout de **`ColorSlice`** (7 vecteurs + densité et saturation soustractive), **`Film Look Creator`**, **`AI UltraNR`** dans la réduction de bruit spatiale (réservée à Studio [Fonctions Studio, Blackmagic (version 19)](https://documents.blackmagicdesign.com/SupportNotes/DaVinci_Resolve_Studio_Features.pdf)), et blanchiment des **`Teeth`** dans `Face Refinement`. [Chloé 0:40](https://youtu.be/VCj_XEcEQWQ?t=40) [Chloé 7:00](https://youtu.be/VCj_XEcEQWQ?t=420) [Chloé 12:40](https://youtu.be/VCj_XEcEQWQ?t=760) [Chloé 13:00](https://youtu.be/VCj_XEcEQWQ?t=780)
- **Resolve 20** [Blackmagic](https://documents.blackmagicdesign.com/SupportNotes/DaVinci_Resolve_20_New_Features_Guide.pdf) : **`AI Magic Mask 2`** (sélection par points, moins de *jittering* sur les reflets) [Chloé 3:00](https://youtu.be/Z2tyZq12pAY?t=180) [Chloé 4:20](https://youtu.be/Z2tyZq12pAY?t=260), **`Chroma Warp`** dans `Color Warper` (modes `Normal`, `Point To Point` et `Pin` pour figer une couleur) [Chloé 6:40](https://youtu.be/Z2tyZq12pAY?t=400) [Chloé 7:40](https://youtu.be/Z2tyZq12pAY?t=460), et **`Show Viewer Overlays on Remote Monitor`** pour montrer ses Power Windows au client distant. [Chloé 10:40](https://youtu.be/Z2tyZq12pAY?t=640)
- **Resolve 20.1** (août 2025) : **`Split Tone`** autonome, **`ColorTone Diffuser`**, paramètre **`Atmosphere`** dans `Light Rays` et `Glow` (+ `Secondary Glow`), **`Add Grain To Skin Areas`** dans `AI Face Refinement`, support ACES 2.0 dans les DCTL et recherche d'effets universelle (`Shift+Space`). [Chloé 1:00](https://youtu.be/qRpT-H46eYQ?t=60) [Chloé 4:20](https://youtu.be/qRpT-H46eYQ?t=260) [Chloé 9:20](https://youtu.be/qRpT-H46eYQ?t=560)
- **Resolve 21** [Blackmagic](https://documents.blackmagicdesign.com/SupportNotes/DaVinci_Resolve_21_New_Features_Guide.pdf) : **`MultiMaster Trim Manager`** (réservé à Studio, un seul *hero grade* décliné en SDR Rec.709 et HDR Rec.2020 sans dupliquer la timeline) [Chloé 6:00](https://youtu.be/KGssBjxYZSk?t=360), **`Render in Place Magic Mask`** (transforme un masque IA en *External Matte* réutilisable sans re-tracker) [Chloé 11:40](https://youtu.be/KGssBjxYZSk?t=700), **Group Grade Versions** (plusieurs options de look au niveau d'un groupe) [Chloé 2:40](https://youtu.be/vmERtb73ECI?t=160), vue **Layer List** du graphe de nœuds, piles de nœuds (*node stacks*) portées de 4 à 8 couches, nouvelle page **`Photo`**, améliorations ACES AMF et outils IA réservés à Studio (`AI CineFocus`, `AI UltraSharpen`, `AI Blemish Removal`). *(Remarque : Chloé critique la mise en place d'outils morphologiques type VFX en page Color.)* [Chloé 1:20](https://youtu.be/KGssBjxYZSk?t=80)

**Règle de mise à jour** : Chloé déconseille formellement d'installer une mise à jour majeure ou une bêta publique en cours de projet client, les mathématiques d'outils comme `Film Look Creator` peuvent changer et les plugins OFX tiers casser. [Chloé 4:54](https://youtu.be/PZG0hWRdso8?t=294) [Chloé 6:26](https://youtu.be/PZG0hWRdso8?t=386) Sauvegarde toujours ta base dans `Project Manager` (`i` > `Back Up` sur sa démo Resolve 20) [Chloé 5:34](https://youtu.be/PZG0hWRdso8?t=334) et attends la version stable. [Chloé 6:42](https://youtu.be/PZG0hWRdso8?t=402)

## Raccourcis essentiels (page Color)

Développer la « mémoire musculaire » fluidifie chaque séance. [Chloé 2:18](https://youtu.be/_NHOm_4Zgtc?t=138)

| Action | macOS | Windows |
|---|---|---|
| Nœud série après / avant | `Option+S` / `Shift+S` | `Alt+S` / `Shift+S` |
| Nœud parallèle / Layer / Outside | `Option+P` / `Option+L` / `Option+O` | `Alt+P` / `Alt+L` / `Alt+O` |
| Désactiver le nœud actif / Bypass total | `Cmd+D` / `Shift+D` | `Ctrl+D` / `Shift+D` |
| `Cinema Viewer` / `Full Screen Viewer` / `Enhanced Viewer` | `Cmd+F` / `Shift+F` / `Option+F` | `Ctrl+F` / `Shift+F` / `Alt+F` |
| Réinitialiser le zoom du viewer (`Zoom to Fit`) | `Shift+Z` | `Shift+Z` |
| Mode `Highlight` (vérifier un `Qualifier`) | `Shift+H` | `Shift+H` |
| Échanger la place de deux nœuds (*swap*) | Glisser + `Cmd` | Glisser + `Ctrl` |

Raccourcis du clavier par défaut : voir le manuel. [Manuel Resolve 21, p. 3457 et 3458](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf)

Insère toujours un nœud correcteur dédié avant de créer un nœud parallèle ou layer, plutôt que directement depuis un nœud `IN`. [Chloé 4:00](https://youtu.be/_NHOm_4Zgtc?t=240) En Resolve 21, Chloé assigne aussi des raccourcis personnalisés (`Option+Cmd+1` / `Option+Cmd+2`) dans `Keyboard Customization > Switch to Node Layer` pour sauter entre `Group Post-Clip` et `Group Pre-Clip`. [Chloé 4:40](https://youtu.be/KGssBjxYZSk?t=280)

## Cinq fonctions pour gagner du temps

1. **Groupes par caméra**, sélectionne les plans d'une même caméra, clic droit > `Add into a New Group` (*Create New Group* dans le manuel [Manuel Resolve 21, p. 3441](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf)). Pose le `CST` d'entrée en `Group Pre-Clip`, le look et le `CST` de sortie en `Group Post-Clip`. [Chloé 1:40](https://youtu.be/sgxZY7C7Q6o?t=100) [Chloé 2:40](https://youtu.be/sgxZY7C7Q6o?t=160)
2. **`ColorTrace`**, ouvre la déclinaison (15 s, 30 s), puis depuis la page `Media` choisis `Timelines > ColorTrace > ColorTrace From Timeline` pour reporter l'étalonnage du montage maître. [Manuel Resolve 21, p. 3535](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf) [Chloé 8:35](https://youtu.be/sgxZY7C7Q6o?t=515) [Chloé 9:40](https://youtu.be/sgxZY7C7Q6o?t=580) *(Divergence : Chloé parle d'« IA » dans `HH7o3DLyuRc` [Chloé 9:20](https://youtu.be/HH7o3DLyuRc?t=560), alors que le manuel dit qu'il associe les plans par timecode source et, en mode `Automatic`, par nom de clip. [Manuel Resolve 21, p. 3534](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf))*
3. **Gallery étendue et `Display Node Graph`**, agrandis `Gallery` pour importer un grade depuis n'importe quel autre projet sans l'avoir sauvé en `PowerGrade`. [Chloé 3:20](https://youtu.be/srq8RDbZVs8?t=200) Fais clic droit sur un *still* > `Display Node Graph` pour ne copier qu'un seul nœud *(dépose-le sur un nœud vide pour ne pas écraser une balance)* [Chloé 7:00](https://youtu.be/HH7o3DLyuRc?t=420), et `Match Reference Wipe Frame` pour sauter au plan de référence. [Chloé 5:46](https://youtu.be/HH7o3DLyuRc?t=346)
4. **Préréglages de `Power Window`**, dans la palette `Window`, menu `...` > `Save as New Preset` pour retrouver ta vignette favorite en un clic.
5. **Sauvegardes automatiques de timeline**, `Preferences > User > Project Save and Load`, active `Timeline Backups` (toutes les 10 min par défaut) pour revenir en arrière après un retour client. [Manuel Resolve 21, p. 93](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf)

*(Astuce bonus : dans les roues `HDR`, le curseur `Black Offset` / `B/Ofs` débouche des noirs très sombres en relevant délicatement le pied du signal.)* [Chloé 1:00](https://youtu.be/srq8RDbZVs8?t=60)

## Les pupitres (Control Panels)

*(Transparence : Blackmagic a envoyé gratuitement le `Micro Color Panel` à Chloé pour avis.)* [Chloé 0:00](https://youtu.be/sNRUaqndtqI?t=0) Un pupitre accélère le travail [Chloé 6:40](https://youtu.be/sNRUaqndtqI?t=400), mais reste secondaire face à un bon écran d'étalonnage. [Chloé 48:50](https://youtu.be/ITwIkrQQC7c?t=2930)

- **Micro Color Panel** (559 $ chez [Blackmagic](https://www.blackmagicdesign.com/products/davinciresolve/studio) au 26 décembre 2026, environ 500 € en 2024 [Chloé 6:34](https://youtu.be/sNRUaqndtqI?t=394), connexion **Bluetooth** et **USB-C**, compatible iPad [Chloé 1:46](https://youtu.be/sNRUaqndtqI?t=106)) : 37 boutons avec deux touches `Shift` [Chloé 1:04](https://youtu.be/sNRUaqndtqI?t=64) qui pilotent les Power Windows, le sélecteur et les wipes en réduisant l'usage de la souris et du Stream Deck. [Chloé 4:32](https://youtu.be/sNRUaqndtqI?t=272) Garde le guide de démarrage rapide à portée au début, car les fonctions secondaires ne sont pas sérigraphiées. [Chloé 5:40](https://youtu.be/sNRUaqndtqI?t=340)
- **Ancien Micro Panel** (~800 € à l'époque) : devenu moins intéressant que le `Micro Color Panel` selon Chloé (moins de fonctions [Chloé 1:20](https://youtu.be/LTZegHU80Yo?t=80), câble USB-C vers USB-A [Chloé 2:20](https://youtu.be/sNRUaqndtqI?t=140)). [Chloé 7:00](https://youtu.be/sNRUaqndtqI?t=420)
- **Mini Panel** (2 319 $ chez [Blackmagic](https://www.blackmagicdesign.com/products/davinciresolve/studio) au 26 décembre 2026) : plus complet en fonctionnalités, mais pas indispensable face au `Micro Color Panel` vu l'écart de prix selon Chloé. [Chloé 7:00](https://youtu.be/sNRUaqndtqI?t=420)

## Contrôle

- [ ] Je sais quels outils de ma timeline demandent une licence Studio
- [ ] J'ai sauvegardé ma base de données (`Back Up`) avant toute mise à jour majeure
- [ ] Je n'installe pas une bêta publique sur un projet client en cours
- [ ] Je maîtrise les raccourcis de base pour créer, désactiver et échanger mes nœuds
- [ ] J'utilise des groupes par caméra et `Timeline Backups` sur mes montages multi-plans
- [ ] J'ai prévu de calibrer ou améliorer mon écran avant d'investir dans un pupitre
