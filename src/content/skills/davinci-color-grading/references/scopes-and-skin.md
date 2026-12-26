# Scopes et peau

## Quel scope

- Forme d'onde : exposition, noirs, blancs.
- Parade RVB : dominante dans les ombres ou les hautes lumières.
- Vectorscope : teinte (angle) et saturation (distance au centre).

- Pour viser un point : coche Display Qualifier Focus, mets le viewer en mode Qualifier et survole la zone.
- Pour grossir une dominante : sur un nœud provisoire en fin de chaîne, monte Saturation au maximum, corrige Temp et Tint en amont, puis supprime ce nœud.

En SDR 10 bits l'échelle va de 0 à 1023. Un plan de nuit n'a pas à toucher le haut.

## Peau

- Vectorscope, coche Show Skin Tone Indicator et Show 2x Zoom. Isole une joue avec une Power Window temporaire.
- Au-dessus de la ligne vers le rouge : visage rougeaud. En dessous vers le jaune : teint terreux.
- La ligne indique une teinte, pas une luminosité. Repères courants en Rec.709 : peau claire 60 à 70 IRE, moyenne 45 à 60, foncée 30 à 45. N'éclaircis pas une peau foncée pour atteindre le repère d'une peau claire.
- Correction douce : Color Warper, grille 16 x 16, ou vecteur Skin de ColorSlice. Évite un Qualifier serré.

## Primaires, repères de Chloé Tavel

- En log, la roue Global des roues HDR ouvre l'image sans relever les noirs comme Offset.
- Sur un nœud en Gamma > Linear, l'exposition se règle avec Gain, qui multiplie la lumière. Offset y décolle les noirs.
- Pivot : 0.336 correspond au gris à 18 % en DaVinci Intermediate, au lieu du 0.435 affiché par défaut dans les roues Primaries. Choisis-le selon l'image.
- Color Boost remonte d'abord les couleurs peu saturées.

Source : {{site}}/etalonnage/lire-les-scopes.md, {{site}}/etalonnage/la-peau.md, {{site}}/etalonnage/la-correction-primaire.md
