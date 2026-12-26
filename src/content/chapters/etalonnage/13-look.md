---
title: "Construire un look"
description: "Un look (look development) donne une direction artistique cohérente à toute une scène. Il se construit toujours après la correction primaire et la conversion d'entrée, en…"
slug: "construire-un-look"
guide: "grading"
track: "Créer un look"
order: 13
level: 3
updated: "2026-12-26"
---

Un **look** (*look development*) donne une direction artistique cohérente à toute une scène. Il se construit toujours après la correction primaire et la conversion d'entrée, en partant d'une intention claire plutôt que d'une recette appliquée au hasard.

![Un look se construit du bas vers le haut](diagram:look-stack)

## Partir d'une référence et d'une harmonie

Avant de toucher une roue, Chloé importe une image fixe (*still*) de film depuis ShotDeck dans `Gallery` et la compare à son plan via `Image Wipe` et la **forme d'onde** (*Waveform*) pour lire les écarts d'exposition avant la couleur. [Chloé 1:00](https://youtu.be/oF9vfGS9uMY?t=60)

Elle s'appuie aussi sur trois **harmonies de couleurs** (*color harmonies*) visibles sur le vecteurscope (*Vectorscope*) : [Chloé 1:00](https://youtu.be/vvzI6IIMD0g?t=60)

| Harmonie | Forme sur le vecteurscope | Levier principal |
|---|---|---|
| **Monochromatique** (*monochromatic*) | Une seule ligne de teinte | Contraste, densité, vignettes lumineuses |
| **Analogue** (*analogous*) | Un cône étroit de teintes voisines | Densité légère et respect du naturel |
| **Complémentaire** (*complementary*) | Deux teintes opposées (ex. cyan/orange) | Séparation chromatique |

Chloé rappelle de ne pas forcer une peau orange sur fond cyan sur une image pensée comme monochromatique ou analogue, sous peine de trahir le chef opérateur. [Chloé 4:20](https://youtu.be/vvzI6IIMD0g?t=260)

Pour structurer un cadre sans tout saturer, elle utilise la règle **60-30-10** : 60 % de couleur dominante, 30 % de secondaire et 10 % d'accent. [Chloé 3:00](https://youtu.be/_bCYuwk5gfM?t=180)

## Contraste et densité avant les teintes

Un bon contraste ancre l'image dans un espace de travail large comme DaVinci Wide Gamut / Intermediate, conçu par [Blackmagic](https://documents.blackmagicdesign.com/InformationNotes/DaVinci_Resolve_17_Wide_Gamut_Intermediate.pdf) pour encaisser ombres et hautes lumières sans écrêtage.

- Dans `Primaries - Color Wheels`, Chloé place le **Pivot** à `0.336`, le gris à 18 % tel que l'encode **DaVinci Intermediate** [Blackmagic](https://documents.blackmagicdesign.com/InformationNotes/DaVinci_Resolve_17_Wide_Gamut_Intermediate.pdf). [Chloé 6:00](https://youtu.be/vvzI6IIMD0g?t=360) *(Valeur liée à cette courbe, pas universelle.)*
- Pour un contraste dense et naturel sans durcir artificiellement, elle ajoute un nœud vide en bout d'arbre, clique droit > `Composite Mode` > `Overlay`, puis baisse `Key` > `Key Output` > `Gain` entre **15 % et 20 %** (`0.150` à `0.200`). [Chloé 13:00](https://youtu.be/IwDWgUJqHCU?t=780) [Chloé 1:20](https://youtu.be/_bCYuwk5gfM?t=80)
- Pour la **saturation soustractive** (*subtractive saturation*, inspirée des colorants pellicule qui absorbent la lumière : plus c'est saturé, plus c'est sombre), elle privilégie `ColorSlice` avec `Sat.Balance` à `-1.00` [Chloé 6:40](https://youtu.be/IwDWgUJqHCU?t=400) [Chloé 2:00](https://youtu.be/srq8RDbZVs8?t=120) ou un nœud en `HSV` (canal 2 seul). [Chloé 5:00](https://youtu.be/IwDWgUJqHCU?t=300)

Chloé avertit toutefois d'utiliser `ColorSlice` avec parcimonie : un vecteur trop étroit et trop poussé génère du bruit sur les transitions, surtout entre peau et rouges. [Chloé 2:20](https://youtu.be/Me3PD5wElAs?t=140) [Chloé 8:00](https://youtu.be/Me3PD5wElAs?t=480)

## Le split tone (trois méthodes)

Le **split tone** sépare la teinte des ombres et celle des hautes lumières. Chloé recommande de placer un pivot sur le **gris moyen** (*middle gray*, 18 % de gris) pour séparer proprement les deux zones. [Chloé 4:40](https://youtu.be/hVQW2hMaBr0?t=280)

1. **Courbes `YRGB` manuelles (gratuit et Studio)**, page `Color`, crée un nœud série entre corrections et retouches. Mets `HDR Global` `Sat` à `0.00` et `Cont` à `0.000` pour obtenir un gris moyen plat. Passe le viewer en `Qualifier`, clique sur ce gris dans `Curves - Custom`, délie `YRGB`, aligne `R` et `B` sur le point blanc en maintenant `Option`/`Alt`, puis réactive et réinitialise `HDR Global`. [Chloé 5:40](https://youtu.be/hVQW2hMaBr0?t=340) [Chloé 6:00](https://youtu.be/hVQW2hMaBr0?t=360) Retire ensuite du rouge dans les ombres pour injecter du cyan. Chloé évite de charger les hautes lumières, jugées moins propres. [Chloé 8:20](https://youtu.be/hVQW2hMaBr0?t=500)
2. **Effet `Split Tone` ou `Film Look Creator`**, dans Resolve 19+, `Film Look Creator` propose un `Split Tone` intégré, puis Resolve 20.1 l'a extrait en Resolve FX autonome avec modes `Natural`, `Strong`, `Custom` et `Protect Neutrals`. [Chloé 1:00](https://youtu.be/qRpT-H46eYQ?t=60) [Chloé 2:00](https://youtu.be/qRpT-H46eYQ?t=120) Chloé regrette l'absence de courbes visibles dans ces modules et vérifie donc leur effet sur une rampe de gris lue au `Waveform`. [Chloé 10:40](https://youtu.be/hVQW2hMaBr0?t=640) [Chloé 1:00](https://youtu.be/qRpT-H46eYQ?t=60)
3. **DCTL dédié**, elle montre aussi des DCTL tiers PixelTools *(liens affiliés `FRENCHIE10` en description)* permettant d'afficher les courbes et de nettoyer noirs et blancs extrêmes (`Clean Blacks` / `Clean Whites`). [Chloé 15:00](https://youtu.be/hVQW2hMaBr0?t=900)

Pour un **Teal & Orange** plus organique que `Lift`/`Gamma` ou les courbes, Chloé utilise un nœud `RGB Mixer` (`Blue Output` : `R 0.00`, `G 1.00`, `B 0.00`), puis dose `Key Output` > `Gain` (exemple sur son plan : `0.599`) et tourne `Hue` à `48.60`. [Chloé 8:40](https://youtu.be/BPPIUPfeK6U?t=520) [Chloé 9:40](https://youtu.be/BPPIUPfeK6U?t=580) [Chloé 10:00](https://youtu.be/BPPIUPfeK6U?t=600) *Note technique : Chloé parle de « printer lights », mais une substitution de canal diffère des vrais printer lights additifs R/V/B.*

## LUTs créatives et émulation pellicule

Chloé défend l'usage des LUTs : elle dit en utiliser dans la quasi-totalité de ses projets, tant qu'elles sont bien construites et placées dans le bon espace colorimétrique. [Chloé 29:40](https://youtu.be/1M2uPbBnBoE?t=1780)

Deux voies gratuites existent dans Resolve :

- **LUTs *Film Looks* natives (gratuites)**, `LUTs > Film Looks` contient six LUTs `Rec709` (`Kodak 2383` et `Fujifilm 3513DI`, déclinées en `D55`, `D60`, `D65` : `D55` plus chaud, `D65` plus froid). [Chloé 5:40](https://youtu.be/NBIe2u5bczc?t=340) Elles exigent impérativement un signal **`Cineon Film Log`** en entrée : règle donc l'`Output Gamma` du `CST` précédent sur `Cineon Film Log`, jamais sur `Gamma 2.4`. [Chloé 5:00](https://youtu.be/NBIe2u5bczc?t=300) Selon Chloé, ces émulations de tirage (*Film Print Emulation*) font déjà « 70 % du travail ». [Chloé 13:20](https://youtu.be/NBIe2u5bczc?t=800)
- **ARRI Look Library (gratuite)**, sur le site officiel ARRI, télécharge les **3D-LUTs `.cube` *log-to-log*** (ignore les fichiers `ALF2`/`ALF4`, illisibles dans Resolve). [Chloé 2:20](https://youtu.be/aGkHzXs1RSk?t=140) Place le dossier via `Project Settings > Color Management > Open LUT Folder`, puis clic droit > `Refresh` dans la palette `LUTs`. [Chloé 3:40](https://youtu.be/aGkHzXs1RSk?t=220) Encapsule la LUT entre deux `CST` (`caméra → ARRI LogC3`, puis `ARRI LogC3 → DWG/DI`, ou `LogC4` selon le pack). [Chloé 4:20](https://youtu.be/aGkHzXs1RSk?t=260) [Chloé 6:20](https://youtu.be/aGkHzXs1RSk?t=380)

*(Transparence : dans ses vidéos, Chloé utilise et vend aussi ses propres packs de LUTs en DWG, comme `Bangkok`, `Saint Tropez` ou `Frenchie's Signature LUTs`.)*

## Film Look Creator et dosage

**Film Look Creator** (introduit en Resolve 19, réservé à **Studio** [Manuel Resolve 21, p. 3630](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf)) regroupe contraste, `Fade`, `White Balance`, `Subtractive Sat`, `Bleach Bypass`, `Split Tone`, halation, bloom et grain. [Chloé 7:00](https://youtu.be/VCj_XEcEQWQ?t=420) Chloé le choisit en partant du preset `Clean Slate` et précise qu'il s'inspire du film sans copier une pellicule précise, contrairement à un plugin tiers payant comme Dehancer *(code affilié `FRENCHIE10`)* qui associe toujours un négatif à un papier de tirage (*Print* : `Kodak 2383`, `Fujifilm 3513`, `Kodak Endura`). [Chloé 2:20](https://youtu.be/NaqraebIQFU?t=140) [Chloé 14:40](https://youtu.be/NaqraebIQFU?t=880)

Pour doser n'importe quel look sans casser le gamma :

- **Baisse `Key Output > Gain`** (ex. `0.500` à `0.700` selon le plan) sur une LUT *log-to-log* ou `DWG`, car elle ne fait pas de conversion d'espace. [Chloé 8:00](https://youtu.be/aGkHzXs1RSk?t=480) [Chloé 66:20](https://youtu.be/K96rqXEQfjs?t=3980) [Chloé 5:00](https://youtu.be/sgxZY7C7Q6o?t=300)
- **Évite de baisser l'opacité** d'une LUT qui convertit en même temps vers Rec.709 : tu fausserais la courbe de gamma. [Chloé 8:00](https://youtu.be/aGkHzXs1RSk?t=480)
- **Reste léger sur les effets globaux** : dans `Film Look Creator`, vérifie le `White Balance` et la densité sur ton propre plan plutôt que de recopier des valeurs comme `White Balance: 10091` ou `Fade: 0.495`, qui ne valent que pour l'essai de Chloé.

## Contrôle

- [ ] J'ai importé une référence et comparé son niveau d'exposition au `Waveform`
- [ ] J'ai choisi une harmonie (monochromatique, analogue ou complémentaire) cohérente avec le plan
- [ ] Ma LUT créative reçoit exactement l'espace d'entrée qu'elle attend (`DWG`, `ARRI LogC` ou `Cineon Film Log`)
- [ ] Mon `Split Tone` respecte le gris moyen et ne salit ni les noirs ni les blancs
- [ ] J'ai dosé l'intensité du look via `Key Output > Gain` sur une LUT non convertissante
- [ ] J'ai vérifié le rendu peau et transitions après `ColorSlice` ou `Overlay`
