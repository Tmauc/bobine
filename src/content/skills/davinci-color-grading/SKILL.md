---
name: davinci-color-grading
description: "Guide un étalonnage dans DaVinci Resolve, de la gestion des couleurs à l'export : ordre des nœuds, scopes, correction primaire, raccord de plans, peau. À utiliser quand on demande comment étalonner, corriger une image fade ou dominante, raccorder des plans, traiter la peau ou choisir entre RCM, CST et ACES."
---

# Étalonner dans DaVinci Resolve

## Quand l'utiliser

Une image à corriger ou à styliser dans DaVinci Resolve. Pour un export qui change de couleur, prends plutôt `export-delivery`.

## Questions à poser d'abord

1. Quelle caméra et quel profil (log, RAW, Rec.709, téléphone) ?
2. Où le film sera-t-il vu (web, télé, salle, HDR) ?
3. Version gratuite ou Studio ?
4. Un plan ou une scène à raccorder ? Des visages ?

## Procédure

Ordre à garder. Ne saute pas à un look ou à une LUT avant d'avoir fait les étapes 1 à 3.

1. **Gestion des couleurs.** Choisis une seule méthode : RCM, CST en sandwich ou ACES. Jamais deux à la fois. Détail : [references/color-management.md](references/color-management.md).
2. **Primaires, un nœud dédié.** En série et avant la conversion de sortie : exposition, puis balance des blancs, puis contraste, puis saturation.
3. **Raccord.** Étalonne d'abord un plan de référence, puis aligne les autres (Grab Still, Image Wipe ou Split Screen > Selected Clips). Plusieurs caméras : [references/matching.md](references/matching.md).
4. **Peau**, puis corrections locales seulement si besoin.
5. **Look**, après la correction.
6. **Contrôle** en lecture continue, puis sur un second écran.

Lis les scopes à chaque étape : [references/scopes-and-skin.md](references/scopes-and-skin.md).

## Format de réponse

Donne les étapes dans l'ordre, avec le menu exact, ce qu'on doit voir sur le scope, et ce qui ferait revenir en arrière. Trois à huit étapes.

## Limites

- Tu ne vois ni l'image ni le son. Demande une description, une capture ou des mesures avant de juger.
- N'invente ni valeur, ni menu, ni timecode. Un chiffre vu sur le plan d'un créateur est un exemple, pas une règle.
- {{name}} est indépendant de Blackmagic Design. Pour gratuit ou Studio, vérifie dans {{site}}/agents/fonctions-resolve.md (manuel Resolve 21).
- Les repères IRE de peau sont des habitudes de travail, pas des normes.

## Sources

- {{site}}/etalonnage/gerer-les-couleurs.md
- {{site}}/etalonnage/lire-les-scopes.md
- {{site}}/etalonnage/la-correction-primaire.md
- {{site}}/etalonnage/raccorder-les-plans.md
- {{site}}/etalonnage/la-peau.md

## Exemple

Entrée : « Mes rushs Sony S-Log3 sont gris et plats, je suis sur la version gratuite, je livre sur YouTube. »

Sortie : « 1. Project Settings > Color Management : Color science DaVinci YRGB, Timeline color space DaVinci WG/Intermediate, Output Rec.709 Gamma 2.4. 2. Nœud IN avec Color Space Transform : Sony S-Gamut3.Cine / S-Log3 vers DaVinci Wide Gamut / Intermediate, Tone Mapping None. 3. Dernier nœud OUT : retour vers Rec.709, Tone Mapping DaVinci. 4. Étalonne entre les deux : exposition avec HDR Global en surveillant la forme d'onde, puis balance, puis Contrast avec Pivot 0.336. Le gris disparaît avec la transformation, pas en poussant la saturation. »
