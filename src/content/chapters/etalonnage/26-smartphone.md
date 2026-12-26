---
title: "Filmer et étalonner au téléphone"
seoTitle: "Étalonner une vidéo de téléphone : SDR, HDR, Log"
description: "Choisis entre SDR, HDR et Log sur ton téléphone, convertis chaque profil dans la version gratuite de Resolve et calme la netteté trop numérique."
slug: "filmer-et-etalonner-au-telephone"
guide: "grading"
track: "Gérer la couleur jusqu'au bout"
order: 26
level: 2
updated: "2026-12-26"
---

Un téléphone filme en SDR, en HDR ou en Log, et chacun se traite autrement. Tu vas reconnaître ce que le tien a enregistré, le convertir, puis calmer l'aspect trop net qui trahit l'appareil.

L'exemple est une balade au marché filmée sur iPhone, avec des plans dans les trois profils. Sur Android, les noms changent, la logique reste.

## Trois profils, trois libertés

![SDR, HDR et Log : de l'image finie à l'image à construire](diagram:phone-profiles)

| Profil | Ce que tu obtiens | À choisir si |
|---|---|---|
| **SDR** | Image finie, peu de marge | Tu publies sans retouche |
| **HDR** | Plus d'information, à convertir | Fort contraste, iPhone sans Log |
| **Log** | Image grise, le plus de latitude | Tu étalonnes et tu exposes avec soin |

Maxime, de Pile et Face, résume : en SDR Apple décide, en Log c'est toi. [Pile et Face 1:50](https://youtu.be/mJF9hddIvPk?t=110) Après comparaison sur un contre-jour, Maxime préfère le Log : le HDR garde un peu plus d'information, mais son image lui paraît trop accentuée. C'est son avis sur ses plans. [Pile et Face 11:36](https://youtu.be/mJF9hddIvPk?t=696)

## Régler le téléphone

- **HDR** : les iPhone compatibles filment en Dolby Vision. Pour du SDR, coupe *HDR Video* dans les réglages de l'appareil photo, section *Record Video*. [Apple](https://support.apple.com/guide/iphone/adjust-hdr-camera-settings-iph2cafe2ebc/ios)
- **Log** : il passe par le format ProRes, sur certains modèles Pro seulement. [Apple, ProRes](https://support.apple.com/en-us/109041) Sur les iPhone 17 Pro et 18 Pro, on choisit entre *Log* et *Log 2*. [Apple](https://support.apple.com/guide/iphone/record-prores-video-iphde02c478d/ios)
- **Poids** : un fichier ProRes pèse jusqu'à 30 fois plus qu'un HEVC. [Apple, ProRes](https://support.apple.com/en-us/109041)

L'application gratuite [Blackmagic Camera](https://www.blackmagicdesign.com/products/blackmagiccamera) permet de fixer cadence, obturation, balance des blancs et ISO, et d'afficher une LUT à l'écran sans l'enregistrer. Pile et Face la conseille aussi pour filmer en Log avec des fichiers plus légers. [Pile et Face 13:16](https://youtu.be/mJF9hddIvPk?t=796)

Avant de filmer :

1. **Verrouille la balance des blancs.** En automatique, la couleur de départ change d'un plan à l'autre. [Chloé 47:01](https://youtu.be/ITwIkrQQC7c?t=2821)
2. **Garde un seul profil par tournage** : tu auras une seule conversion.
3. **Verrouille la caméra**, pour que l'objectif ne change pas en plein plan [Pile et Face 4:20](https://youtu.be/GESz9osKKpo?t=260), et coche *Preserve Settings* [Pile et Face 6:07](https://youtu.be/GESz9osKKpo?t=367).
4. **Fige l'exposition** d'un appui long [Pile et Face 9:27](https://youtu.be/GESz9osKKpo?t=567). Maxime la baisse de 0,3 à 0,7 diaph pour les ciels [Pile et Face 9:38](https://youtu.be/GESz9osKKpo?t=578).

## Reconnaître le profil dans Resolve

Sélectionne le plan et ouvre ses métadonnées : Maxime y lit *Rec.709* pour le SDR, *Rec.2100* pour le HDR, et *Apple Log* pour le Log. [Pile et Face 2:09](https://youtu.be/mJF9hddIvPk?t=129) À l'œil, le HDR non converti a un voile gris et le Log est nettement plat.

## Convertir, en version gratuite

Dans les réglages du projet : *DaVinci YRGB*, espace de travail **DaVinci WG / Intermediate**, sortie **Rec.709 Gamma 2.4**. Sur Mac, Maxime choisit *Rec.709 (Scene)* : la raison est dans [exporter sans mauvaise surprise](/etalonnage/exporter-sans-mauvaise-surprise).

Puis un nœud **Color Space Transform** à l'entrée :

| Profil | Input Color Space | Input Gamma |
|---|---|---|
| HDR | Rec.2020 | Rec.2100 HLG |
| Apple Log | Rec.2020 | Apple Log |
| Apple Log 2 | Apple Log 2 | Apple Log |
| SDR | Rec.709 | Rec.709 |

Sortie de ce nœud : **DaVinci Wide Gamut** et **DaVinci Intermediate**. Le dernier nœud fait le chemin vers Rec.709, avec *Tone Mapping* sur **DaVinci**.

Apple documente des primaires Rec.2020 pour le [Log](https://developer.apple.com/documentation/avfoundation/avcapturecolorspace/applelog), et ses propres primaires pour le [Log 2](https://developer.apple.com/documentation/avfoundation/avcapturecolorspace/applelog2). Ne choisis pas *Apple Log 2* pour un plan en Log simple, même si une démonstration le montre. La ligne HDR reprend le réglage de Pile et Face. [Pile et Face 3:49](https://youtu.be/mJF9hddIvPk?t=229)

Le SDR est déjà fini : tu peux aussi l'étalonner légèrement sans aucune conversion, dans un projet en Rec.709. Sous un PowerGrade prévu pour le Log, retire les deux CST. [Pile et Face 4:48](https://youtu.be/LYoiSfDycUA?t=288)

Range ces conversions dans des groupes, comme dans [RCM ou CST](/etalonnage/rcm-ou-cst).

**En RCM**, ne pose aucun de ces nœuds : dans le Media Pool, clic droit sur les plans, *Input Color Space*, puis le couple de la même ligne du tableau.

## Corriger

Ajoute un nœud (une case de réglage, sur la page Color) entre les deux conversions, ou un simple nœud **en RCM**. Sur son plan HDR, Maxime baisse un peu l'exposition dans les roues *HDR* et monte légèrement la saturation, en surveillant la forme d'onde (le graphe de luminosité). [Pile et Face 4:16](https://youtu.be/mJF9hddIvPk?t=256) Fais de même à ton goût : ces réglages dépendent de la scène. La suite est dans [la correction primaire](/etalonnage/la-correction-primaire).

Sur notre marché : le plan à l'ombre remonte, l'étal en plein soleil redescend.

## Calmer la netteté

Le téléphone accentue beaucoup les détails. Trois gestes, du plus sûr au plus visible :

1. **Midtone Detail** en négatif, sur un nœud à part, dans les roues primaires. La commande adoucit les zones peu détaillées et épargne les arêtes. Elle va de -100 à 100. [Manuel Resolve 21, p. 3193](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf) Sur son plan, Maxime est à -30. [Pile et Face 7:18](https://youtu.be/LYoiSfDycUA?t=438)
2. Une **lueur diffuse** (*Glow*) légère sur les hautes lumières. L'effet est dans la version gratuite.
3. Un **grain** fin. L'effet *Film Grain* demande **Studio** [Blackmagic, fonctions Studio](https://documents.blackmagicdesign.com/SupportNotes/DaVinci_Resolve_Studio_Features.pdf), mais il existe une [méthode gratuite](/etalonnage/halation-et-grain).

Juge en plein écran, en lecture, avec et sans le nœud. Si les cils ou le texte d'une enseigne disparaissent, c'est trop.

## Erreurs fréquentes

| Ce que tu vois | Cause | Remède |
|---|---|---|
| Image grise et délavée | HDR ou Log non converti | Ajoute la bonne conversion |
| Plan SDR saturé et dur | Conversion Log sur une image finie | Retire-la |
| Couleurs trop vives sur un plan Log | *Apple Log 2* choisi pour du Log | Repasse en Rec.2020 |
| Couleur qui change entre deux prises | Balance des blancs automatique | Verrouille-la au tournage |
| Peau en plastique | Adoucissement trop fort | Remonte *Midtone Detail* |

## Contrôle

- [ ] Je sais dans quel profil chaque plan a été filmé
- [ ] Chaque profil a sa conversion d'entrée, et une seule
- [ ] Les plans d'un même lieu se suivent sans saut de couleur
- [ ] L'adoucissement reste invisible à vitesse normale
- [ ] J'ai regardé le résultat sur un téléphone
