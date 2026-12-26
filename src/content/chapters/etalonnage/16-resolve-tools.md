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

Ce chapitre se consulte plus qu'il ne se lit : ce que contient ta version, ce qui a changé de Resolve 19 à 21, les raccourcis de la page Color et les pupitres.

## Ce que contient ta version

La version gratuite a tout ce qu'il faut pour étalonner :

- les roues `Primaries`, `Log` et `HDR`, et toutes les courbes
- `ColorSlice`, comme le confirme Chloé [Chloé](https://youtu.be/Me3PD5wElAs), et le `Color Warper` avec `Chroma Warp`
- le `Qualifier` et les `Power Windows`
- `ColorTone Diffuser` [Manuel Resolve 21, p. 3625](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf)
- les LUT *Film Looks*, qui attendent un signal `Rec.709 / Cineon Film Log` [Chloé 4:33](https://youtu.be/NBIe2u5bczc?t=273)

Il faut **Studio** pour `Magic Mask` [Manuel Resolve 21, p. 3339](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf), `Film Look Creator` [Manuel Resolve 21, p. 3630](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf) et la réduction de bruit [Blackmagic, fonctions Studio](https://documents.blackmagicdesign.com/SupportNotes/DaVinci_Resolve_Studio_Features.pdf).

Toutes les fonctions, une par une, et le prix du moment sont dans [gratuit ou Studio](/gratuit-ou-studio). Le prix change avec le pays et l'année : Chloé citait environ 275 € fin 2024 [Chloé 0:37](https://youtu.be/LTZegHU80Yo?t=37) et 325 $ aux États-Unis en avril 2025. [Chloé 0:12](https://youtu.be/Z2tyZq12pAY?t=12)

## Nouveautés couleur de Resolve 19 à 21

- **Resolve 19** : ajout de **`ColorSlice`** (7 vecteurs + densité et saturation soustractive), **`Film Look Creator`**, **`AI UltraNR`** dans la réduction de bruit spatiale (Studio), et blanchiment des **`Teeth`** dans `Face Refinement`. [Chloé 0:37](https://youtu.be/VCj_XEcEQWQ?t=37) [Chloé 6:52](https://youtu.be/VCj_XEcEQWQ?t=412) [Chloé 12:40](https://youtu.be/VCj_XEcEQWQ?t=760) [Chloé 13:11](https://youtu.be/VCj_XEcEQWQ?t=791)
- **Resolve 20** [Blackmagic](https://documents.blackmagicdesign.com/SupportNotes/DaVinci_Resolve_20_New_Features_Guide.pdf) : **`AI Magic Mask 2`** (sélection par points, contours plus stables sur les reflets) [Chloé 3:03](https://youtu.be/Z2tyZq12pAY?t=183) [Chloé 4:48](https://youtu.be/Z2tyZq12pAY?t=288), **`Chroma Warp`** dans `Color Warper` (modes `Normal`, `Point To Point` et `Pin` pour figer une couleur) [Chloé 6:41](https://youtu.be/Z2tyZq12pAY?t=401) [Chloé 7:33](https://youtu.be/Z2tyZq12pAY?t=453), et **`Show Viewer Overlays on Remote Monitor`** pour montrer ses Power Windows au client distant. [Chloé 10:45](https://youtu.be/Z2tyZq12pAY?t=645)
- **Resolve 20.1** (août 2025) : **`Split Tone`** autonome, **`ColorTone Diffuser`**, paramètre **`Atmosphere`** dans `Light Rays` et `Glow` (+ `Secondary Glow`), **`Add Grain To Skin Areas`** dans `AI Face Refinement`, support ACES 2.0 dans les DCTL et recherche d'effets universelle (`Maj + Espace`). [Chloé 0:46](https://youtu.be/qRpT-H46eYQ?t=46) [Chloé 4:05](https://youtu.be/qRpT-H46eYQ?t=245) [Chloé 8:58](https://youtu.be/qRpT-H46eYQ?t=538)
- **Resolve 21** [Blackmagic](https://documents.blackmagicdesign.com/SupportNotes/DaVinci_Resolve_21_New_Features_Guide.pdf) : **`MultiMaster Trim Manager`** (réservé à Studio, un seul *hero grade* décliné en SDR Rec.709 et HDR Rec.2020 sans dupliquer la timeline) [Chloé 6:01](https://youtu.be/KGssBjxYZSk?t=361), **`Render in Place Magic Mask`** (transforme un masque IA en *External Matte* réutilisable sans relancer le suivi) [Chloé 11:39](https://youtu.be/KGssBjxYZSk?t=699), **Group Grade Versions** (plusieurs options de look au niveau d'un groupe) [Chloé 2:45](https://youtu.be/vmERtb73ECI?t=165), vue **Layer List** du graphe de nœuds, piles de nœuds (*node stacks*) portées de 4 à 8 couches, nouvelle page **`Photo`**, améliorations ACES AMF et outils IA réservés à Studio (`AI CineFocus`, `AI UltraSharpen`, `AI Blemish Removal`). Chloé regrette de voir arriver sur la page Color des outils qui transforment les visages. [Chloé 1:10](https://youtu.be/KGssBjxYZSk?t=70)

**Avant une mise à jour** : Chloé déconseille formellement d'installer une version majeure ou une bêta en cours de projet client. Le rendu d'un outil comme `Film Look Creator` peut changer, et les plugins cesser de marcher. [Chloé 4:35](https://youtu.be/PZG0hWRdso8?t=275) [Chloé 5:51](https://youtu.be/PZG0hWRdso8?t=351) Sauvegarde d'abord ta [bibliothèque de projets](/montage/sauvegarder-et-travailler-a-plusieurs) [Chloé 5:25](https://youtu.be/PZG0hWRdso8?t=325) et attends la version stable. [Chloé 6:39](https://youtu.be/PZG0hWRdso8?t=399) Les étapes sont dans [ce que change Resolve 21](/montage/resolve-21-ce-qui-change).

## Raccourcis essentiels (page Color)

Apprends-les par petits groupes, jusqu'à ne plus y penser. [Chloé 2:16](https://youtu.be/_NHOm_4Zgtc?t=136) Ceux du montage sont dans [les raccourcis qui changent tout](/montage/les-raccourcis-qui-changent-tout).

| Action | macOS | Windows |
|---|---|---|
| Nœud série après / avant | `Option + S` / `Maj + S` | `Alt + S` / `Maj + S` |
| Nœud parallèle / Layer / Outside | `Option + P` / `Option + L` / `Option + O` | `Alt + P` / `Alt + L` / `Alt + O` |
| Désactiver le nœud actif / Bypass total | `Cmd + D` / `Maj + D` | `Ctrl + D` / `Maj + D` |
| `Cinema Viewer` / `Full Screen Viewer` / `Enhanced Viewer` | `Cmd + F` / `Maj + F` / `Option + F` | `Ctrl + F` / `Maj + F` / `Alt + F` |
| Réinitialiser le zoom du viewer (`Zoom to Fit`) | `Maj + Z` | `Maj + Z` |
| Mode `Highlight` (vérifier un `Qualifier`) | `Maj + H` | `Maj + H` |
| Échanger la place de deux nœuds (*swap*) | Glisser + `Cmd` | Glisser + `Ctrl` |

Ce sont les réglages d'usine. [Manuel Resolve 21, p. 3457 et 3458](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf) Dans Resolve 21, Chloé assigne aussi des raccourcis personnalisés (`Option + Cmd + 1` / `Option + Cmd + 2`) dans `Keyboard Customization > Switch to Node Layer` pour sauter entre `Group Post-Clip` et `Group Pre-Clip`. [Chloé 4:12](https://youtu.be/KGssBjxYZSk?t=252)

## Cinq façons de gagner du temps

1. **Un groupe par caméra** : la conversion et le look se règlent une fois. [Chloé 1:29](https://youtu.be/sgxZY7C7Q6o?t=89) [Chloé 3:15](https://youtu.be/sgxZY7C7Q6o?t=195) Voir [l'arbre de nœuds](/etalonnage/construire-un-arbre-de-noeuds).
2. **`ColorTrace`** : l'étalonnage du film passe sur ses versions courtes. [Chloé 8:28](https://youtu.be/sgxZY7C7Q6o?t=508) Voir [raccorder les plans](/etalonnage/raccorder-les-plans).
3. **La `Gallery` agrandie** : elle importe un étalonnage depuis n'importe quel autre projet, sans l'avoir rangé en `PowerGrade`. [Chloé 2:56](https://youtu.be/srq8RDbZVs8?t=176) Pour n'en copier qu'un nœud ou revenir au plan de référence [Chloé 5:41](https://youtu.be/HH7o3DLyuRc?t=341), suis aussi [raccorder les plans](/etalonnage/raccorder-les-plans).
4. **Les préréglages de `Power Window`** : dans la palette `Window`, menu `...` > `Save as New Preset`, pour retrouver ta vignette favorite en un clic.
5. **Les sauvegardes de timeline** : elles te ramènent en arrière après un retour client. Voir [sauvegarder](/montage/sauvegarder-et-travailler-a-plusieurs).

## Les pupitres (Control Panels)

Un pupitre accélère le travail [Chloé 6:27](https://youtu.be/sNRUaqndtqI?t=387), mais passe après un bon écran. [Chloé 48:49](https://youtu.be/ITwIkrQQC7c?t=2929) Les prix du moment sont dans [Ressources](/ressources).

- **Micro Color Panel** : environ 500 € en 2024 [Chloé 6:33](https://youtu.be/sNRUaqndtqI?t=393), en **Bluetooth** ou **USB-C**, compatible iPad [Chloé 1:49](https://youtu.be/sNRUaqndtqI?t=109). Ses 37 boutons et ses deux touches `Shift` [Chloé 1:02](https://youtu.be/sNRUaqndtqI?t=62) pilotent les fenêtres, le sélecteur et les volets, avec moins de souris. [Chloé 4:30](https://youtu.be/sNRUaqndtqI?t=270) Garde le guide de démarrage à portée au début : les fonctions secondaires ne sont pas écrites sur les touches. [Chloé 5:49](https://youtu.be/sNRUaqndtqI?t=349) Blackmagic l'avait envoyé gratuitement à Chloé pour avis. [Chloé 0:04](https://youtu.be/sNRUaqndtqI?t=4)
- **Ancien Micro Panel** (~800 € à l'époque) : devenu moins intéressant que le `Micro Color Panel` selon Chloé (moins de fonctions [Chloé 1:11](https://youtu.be/LTZegHU80Yo?t=71), câble USB-C vers USB-A [Chloé 2:30](https://youtu.be/sNRUaqndtqI?t=150)). [Chloé 6:57](https://youtu.be/sNRUaqndtqI?t=417)
- **Mini Panel** : plus complet, mais pas indispensable face au `Micro Color Panel` vu l'écart de prix selon Chloé. [Chloé 7:12](https://youtu.be/sNRUaqndtqI?t=432)

## Contrôle

- [ ] Je sais quels outils de ma timeline demandent une licence Studio
- [ ] J'ai sauvegardé ma bibliothèque de projets avant toute mise à jour
- [ ] Je n'installe pas de bêta sur un projet client en cours
- [ ] Je sais créer, désactiver et échanger mes nœuds au clavier
