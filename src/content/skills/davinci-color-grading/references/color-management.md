# Gestion des couleurs

| Méthode                          | Où                                  | Quand                                |
| -------------------------------- | ----------------------------------- | ------------------------------------ |
| RCM (DaVinci YRGB Color Managed) | Project Settings > Color Management | Projet simple, RAW                   |
| CST en sandwich                  | Nœuds sur la page Color             | Plusieurs caméras, contrôle par plan |
| ACES                             | Project Settings                    | Échange avec VFX ou 3D               |

## CST en sandwich

1. Project Settings : Color science `DaVinci YRGB`, Timeline color space `DaVinci WG/Intermediate`, Output `Rec.709 Gamma 2.4`.
2. Premier nœud `IN` : Resolve FX Color > Color Space Transform. Input = profil exact de la caméra. Output = DaVinci Wide Gamut / Intermediate. Tone Mapping `None`.
3. Dernier nœud `OUT` : Input DWG / Intermediate, Output Rec.709 / Gamma 2.4. Tone Mapping `DaVinci`. Gamut Mapping `Saturation Mapping` si des couleurs vives écrêtent.
4. Tout l'étalonnage se fait entre `IN` et `OUT`.
5. Plusieurs plans d'une caméra : groupe, `IN` en Group Pre-Clip, `OUT` en Group Post-Clip.

## RCM

Vérifie l'Input Color Space de chaque clip non RAW (clic droit sur la vignette). Si l'option n'apparaît pas, le RAW a été reconnu.

## ACES

ACEScct et ACEScc sont identiques au-dessus de 0.0078125. ACEScct ajoute un pied qui donne des noirs plus laiteux quand on remonte le Lift, le manuel le juge le plus intuitif pour la plupart des étalonneurs. Coche « Use color space aware grading tools » et « Apply ACES reference gamut compress ».

## Pièges

- RCM actif plus CST d'entrée : double conversion.
- Tone mapping à la fois dans le projet et sur un CST.
- Contraste ou saturation réglés après `OUT` : l'image y est déjà réduite à l'écran, travaille avant.
- LUT Film Looks : le CST juste avant sort en Output Color Space `Rec.709` et Output Gamma `Cineon Film Log`. Aucune conversion après la LUT.

Source : {{site}}/etalonnage/gerer-les-couleurs.md
