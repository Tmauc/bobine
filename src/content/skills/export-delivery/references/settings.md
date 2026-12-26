# Réglages

## YouTube, SDR

| Réglage             | 1080p                           | 2160p           |
| ------------------- | ------------------------------- | --------------- |
| Conteneur et codec  | MP4, H.264 High                 | MP4, H.264 High |
| Débit à 24 à 30 i/s | 8 Mb/s                          | 35 à 45 Mb/s    |
| Débit à 48 à 60 i/s | 12 Mb/s                         | 53 à 68 Mb/s    |
| Son                 | AAC-LC, 48 kHz, stéréo 384 kb/s | idem            |

Vertical : 1080 x 1920, sans bandes noires ajoutées. Sous-titres : fichier .srt séparé si possible.

## Gamma selon la destination

- Télévision et publicité TV : Rec.709, Gamma 2.4.
- Web ou ordinateur : Gamma 2.2 est un choix courant, aucune norme lue ne l'impose. Suis la demande de ton client ou de la plateforme.
- Web géré seul depuis un Mac : Rec.709 (Scene), auto-tag Rec.709-A décoché (option de correspondance QuickTime à partir de Resolve 20.2.2).
- Salle : suivre le cahier des charges (DCP). On étalonne en P3, gamma 2,6, et le DCP code l'image en X'Y'Z' sur 12 bits. Annonce toujours l'espace du master livré.

Data Levels sur Auto pour un export standard.

Source : {{site}}/montage/finitions-export-et-erreurs.md, {{site}}/etalonnage/exporter-sans-mauvaise-surprise.md, {{site}}/etalonnage/livrer-web-client-festival.md
