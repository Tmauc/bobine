---
title: "Gérer les couleurs"
description: "La gestion des couleurs (color management) traduit ce que ta caméra a enregistré vers l'espace de ton écran de livraison. Ne commence jamais à étalonner un rush Log directement…"
slug: "gerer-les-couleurs"
guide: "grading"
track: "Comprendre"
order: 4
level: 1
updated: "2026-12-26"
---

La gestion des couleurs (*color management*) traduit ce que ta caméra a enregistré vers l'espace de ton écran de livraison. Ne commence jamais à étalonner un rush Log directement dans les roues primaires en poussant la saturation à l'aveugle : sans conversion mathématique, ta base reste instable. [Chloé 2:00](https://youtu.be/fmkjoH-M64A?t=120)

## Quel pipeline choisir ?

Trois méthodes couvrent la quasi-totalité des projets sous DaVinci Resolve. Il n'y a pas de gagnant universel entre DaVinci Wide Gamut et ACES : le choix dépend de ton projet et de tes livrables. [Chloé 7:40](https://youtu.be/qBv4stfM8gU?t=460)

| Méthode | Où elle se règle | Avantage principal | Limite |
|---|---|---|---|
| **RCM** (*DaVinci YRGB Color Managed*) | `Project Settings` | Rapide, automatique sur les RAW | Moins souple pour sauter d'un espace à l'autre |
| **CST sur nœuds** (*Color Space Transform*) | Page `Color`, nœuds | Contrôle total par plan ou par groupe | Un peu plus long à mettre en place |
| **ACES** (*Academy Color Encoding System*) | `Project Settings` ou `ACES Transform` | Standard partagé avec les studios VFX/3D | Courbes et rendu à apprivoiser |

Chloé résume le choix RCM contre CST ainsi : le mode projet est idéal pour aller vite sur un pipeline simple, tandis que le mode par nœuds offre plus de liberté pour changer d'espace de couleur en cours de route (par exemple vers Cineon pour une LUT film). [Chloé 11:00](https://youtu.be/fmkjoH-M64A?t=660)

![Trois façons d’aller de la caméra à l’écran](diagram:cm-pipelines)

## Pourquoi travailler en DaVinci Wide Gamut ?

**DaVinci Wide Gamut (DWG)** est un espace de travail créé par [Blackmagic](https://documents.blackmagicdesign.com/InformationNotes/DaVinci_Resolve_17_Wide_Gamut_Intermediate.pdf) plus vaste que Rec.709, P3, Rec.2020, ARRI Wide Gamut et ACES AP1. Il s'associe à **DaVinci Intermediate (DI)**, une courbe logarithmique conçue pour préserver ombres et hautes lumières pendant l'étalonnage.

Travailler dans un grand espace puis sortir en Rec.709 t'offre plus de nuances de couleur et plus de marge en luminance avant écrêtage (*clipping*). [Chloé 2:40](https://youtu.be/MiMwtmvNKOc?t=160) Les outils dits *color space aware* (sensibles à l'espace, comme les roues **HDR** et le **Color Warper**) adaptent alors leur comportement à DWG.

## Méthode 1 : RCM (automatique au niveau projet)

1. Page **Color**, ouvre **Project Settings** (engrenage en bas à droite) > **Color Management**.
2. Passe **Color science** sur **`DaVinci YRGB Color Managed`**.
3. Pour démarrer simplement en SDR, laisse **Automatic color management** coché, **Color processing mode** sur `SDR` et **Output color space** sur `SDR Rec.709`, puis clique **Save**. [Chloé 4:20](https://youtu.be/fmkjoH-M64A?t=260)
4. Pour travailler en DWG, décoche **Automatic color management**, choisis `Custom`, règle **Timeline color space** sur **`DaVinci WG/Intermediate`**, **Timeline working luminance** sur **`HDR 1000`** (Chloé précise que `HDR 1000` suffit tant que tu n'exportes pas en HDR [Chloé 6:40](https://youtu.be/MiMwtmvNKOc?t=400)), et **Output color space** sur **`Rec.709 Gamma 2.4`**, qui correspond à la référence vidéo de l'[UIT-R BT.1886](https://www.itu.int/rec/R-REC-BT.1886-0-201103-I/en). Aucune norme lue n'impose un gamma pour le web : suis la demande de ton destinataire et teste le résultat.
5. **Vérifie chaque clip non-RAW** : fais clic droit sur chaque vignette de la timeline. Si l'option **Input Color Space** n'apparaît pas, Resolve a reconnu les métadonnées RAW. [Chloé 8:40](https://youtu.be/MiMwtmvNKOc?t=520) Pour les autres (H.264, ProRes), Resolve lit les métadonnées couleur quand le fichier en contient [Manuel Resolve 21, p. 235](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf). Vérifie, et si besoin choisis toi-même le bon couple caméra (ex. `Sony S-Gamut3.Cine/S-Log3` ou `Panasonic V-Gamut/V-Log`). [Chloé 5:20](https://youtu.be/fmkjoH-M64A?t=320)

## Méthode 2 : CST en « sandwich » (manuelle par nœuds)

1. Dans **Project Settings** > **Color Management**, règle **Color science** sur **`DaVinci YRGB`**, **Timeline color space** sur **`DaVinci WG/Intermediate`** et **Output color space** sur **`Rec.709 Gamma 2.4`**.
2. Page **Color**, glisse **Effects** > **Resolve FX Color** > **Color Space Transform** sur le nœud `01` nommé **`IN`** :
   - **Input Color Space / Gamma** : le profil exact de ta caméra (ex. `Sony S-Gamut3.Cine` / `Sony S-Log3`).
   - **Output Color Space / Gamma** : **`DaVinci Wide Gamut`** / **`DaVinci Intermediate`**.
   - **Tone Mapping Method** : **`None`** (Chloé choisit `None` sur `IN` pour éviter toute transformation intermédiaire vers l'espace de travail [Chloé 9:40](https://youtu.be/NBIe2u5bczc?t=580), même si elle laisse parfois `DaVinci` par défaut dans d'autres démos).
3. Ajoute un dernier nœud nommé **`OUT`** avec un second **CST** :
   - **Input** : `DaVinci Wide Gamut` / `DaVinci Intermediate`.
   - **Output** : `Rec.709` / `Gamma 2.4` (ou `Cineon Film Log` juste avant une LUT *Film Looks* native de Resolve, qui attend ce gamma [Chloé 4:40](https://youtu.be/NBIe2u5bczc?t=280)).
   - **Tone Mapping Method** : `DaVinci` (ou `Luminance Mapping`) et **Gamut Mapping Method** : `Saturation Mapping` (nom du manuel) si des couleurs néon écrêtent. [Manuel Resolve 21, p. 3614](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf)
4. **Étalonne toujours entre `IN` et `OUT`** : jamais avant `IN` ni après `OUT`. [Chloé 14:20](https://youtu.be/MiMwtmvNKOc?t=860)
5. Pour gagner du temps sur plusieurs plans de la même caméra, sélectionne-les > clic droit > **Add into a New Group** (le manuel écrit *Create New Group*, [Manuel Resolve 21, p. 3441](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf)), puis place `IN` dans **`Group Pre-Clip`** et `OUT` dans **`Group Post-Clip`**. [Chloé 5:20](https://youtu.be/WNyK-KSjyDQ?t=320) [Chloé 7:20](https://youtu.be/WNyK-KSjyDQ?t=440)

## Méthode 3 : ACES (échange VFX et standardisation)

Selon la documentation officielle [Academy](https://docs.acescentral.com/), ACES sépare deux familles de primaires : **AP0** (`ACES2065-1`, linéaire) pour l'archivage et l'échange, et **AP1** pour le travail (`ACEScg` pour la 3D/VFX, `ACEScc` et `ACEScct` pour l'étalonnage). Chloé rappelle qu'ACES garantit une interprétation identique entre stations et logiciels [Chloé 0:20](https://youtu.be/O36mhnZLAsw?t=20), et l'utilise surtout avec des équipes VFX. [Chloé 13:40](https://youtu.be/O36mhnZLAsw?t=820) *(La vidéo source contient aussi une promotion affiliée pour deux plugins tiers, Diachromie et Diaphanie.)*

- **`ACEScc` contre `ACEScct`** : Chloé présente ce choix comme purement esthétique [Chloé 1:20](https://youtu.be/O36mhnZLAsw?t=80). La différence est précise : les deux sont identiques au-dessus de `0.0078125`, et `ACEScct` ajoute en dessous un pied (*toe*) qui donne des noirs plus « laiteux » quand tu remontes le `Lift`. [Academy](https://docs.acescentral.com/encodings/acescct/) Le manuel juge `ACEScct` le plus intuitif pour la plupart des étalonneurs. [Manuel Resolve 21, p. 153](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf)
- **ACES 1.3 contre 2.0** : **ACES 2** refond les *Output Transforms*, avec un contraste moyen moins appuyé, des hautes lumières plus douces et moins d'écrêtage des couleurs. [Academy](https://docs.acescentral.com/background/about-aces-2/) Garde une version plus ancienne pour rouvrir un ancien projet ou si ton prestataire l'impose. [Manuel Resolve 21, p. 153](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf) DaVinci Resolve 21 améliore aussi le nommage et les dossiers **AMF** (ACES Metadata File) [Blackmagic](https://documents.blackmagicdesign.com/SupportNotes/DaVinci_Resolve_21_New_Features_Guide.pdf).

Réglage projet rapide :
1. **Project Settings** > **Color Management** > **Color science** : `ACEScct` (ou `ACEScc`).
2. **ACES version** : `ACES 2.0` (si disponible dans ta version de Resolve).
3. **ACES Input Transform** : le profil de ta caméra (ex. `Sony SLog3 SGamut3Cine - CSC`).
4. **ACES Output Transform** : `Rec.709 BT.1886 (D60 simulation)` (nom vu dans la démo en SDR, la liste change selon la version d'ACES, le manuel écrit `Rec.709 (D60 Sim)`). [Manuel Resolve 21, p. 256](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf)
5. Coche **`Use color space aware grading tools`** et **`Apply ACES reference gamut compress`**. [Chloé 4:00](https://youtu.be/O36mhnZLAsw?t=240) [Chloé 5:00](https://youtu.be/O36mhnZLAsw?t=300)

## Pièges fréquents et note macOS

- **Double conversion** : ne mélange jamais RCM actif et CST d'entrée/sortie sur le même plan, et évite d'activer le *tone mapping* à la fois dans le projet et sur un CST.
- **Mélanger `ACEScct` et `ACEScc`** : en mode nodal (`ACES Transform`), vérifie que le nœud `IN` et le nœud `OUT` partagent exactement le même espace de travail. [Chloé 10:40](https://youtu.be/O36mhnZLAsw?t=640)
- **Oublier `Apply ACES reference gamut compress`** : sur des éclairages néon ou très saturés, l'image risque d'écrêter ou de dériver en teinte.
- **Décalage gamma Mac (*gamma shift*)** : depuis **DaVinci Resolve 20.2.2**, une option dédiée existe dans **Preferences** > **System** > **General** (démonstration de l'invité Adelain) : coche **`Viewers match QuickTime Player when using Rec.709 Scene`** et décoche le tag automatique **`Rec.709-A`**, puis règle la sortie projet sur `Rec.709 (Scene)`. Le manuel décrit ces deux cases dans les préférences. [Manuel Resolve 21, p. 110](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf) [Chloé 3:20](https://youtu.be/rLr4rhBvkrw?t=200) [Chloé 4:03](https://youtu.be/rLr4rhBvkrw?t=243) Cela ne change rien pour **`Rec.709 Gamma 2.4`** : dans le test sans compensation, `Rec.709` et `Rec.709-A` restent délavés dans QuickTime (tandis que `Gamma 2.4` et `Same as project` y restent proches du viewer), et tous les tags sont délavés sur Frame.io et YouTube. [Chloé 7:06](https://youtu.be/rLr4rhBvkrw?t=426) [Chloé 7:26](https://youtu.be/rLr4rhBvkrw?t=446)

## Contrôle

- [ ] Je n'étalonne jamais un fichier Log à la main sans conversion de couleur active
- [ ] En mode RCM, j'ai vérifié l'**Input Color Space** de chaque clip non-RAW
- [ ] En mode CST sandwich, tous mes nœuds d'étalonnage sont placés **entre `IN` et `OUT`**
- [ ] Je n'ai pas de double conversion (pas de RCM + CST, pas de double *tone mapping*)
- [ ] En ACES, j'ai coché `Use color space aware grading tools` et `Apply ACES reference gamut compress`
- [ ] Mes réglages de sortie (`Gamma 2.4`, `Gamma 2.2` ou `Rec.709 Scene`) correspondent à la destination et à mon OS
