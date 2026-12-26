---
name: export-delivery
description: "Choisit les réglages d'export dans DaVinci Resolve selon la destination (YouTube, web, télé, client, festival, archive) et contrôle le fichier avant envoi. À utiliser quand on demande quel codec, quel débit, quel gamma, ou avant une livraison."
---

# Exporter et livrer

## Quand l'utiliser

Un montage terminé à transformer en fichier.

## Questions à poser d'abord

1. Destination exacte, et y a-t-il un cahier des charges ? Il passe avant tout le reste.
2. Résolution, cadence, SDR ou HDR ?
3. Système de travail (macOS change la question du gamma) et version de Resolve ?

## Procédure

1. Garde la résolution et la cadence de la timeline.
2. Choisis codec, débit et gamma : [references/settings.md](references/settings.md).
3. Deliver > Add to Render Queue > Render All.
4. Regarde le fichier exporté en entier, sur un second appareil.
5. Garde un fichier d'archive de haute qualité (ProRes 422 HQ ou DNxHR HQX).

## Limites

- Tu ne vois ni l'image ni le son. Demande une description, une capture ou des mesures avant de juger.
- N'invente ni valeur, ni menu, ni timecode. Un chiffre vu sur le plan d'un créateur est un exemple, pas une règle.
- {{name}} est indépendant de Blackmagic Design. Pour gratuit ou Studio, vérifie dans {{site}}/agents/fonctions-resolve.md (manuel Resolve 21).
- La livraison HDR demande Studio. DCP et IMF natifs sont Studio dans le manuel 21.
- Les débits conseillés par une plateforme changent : renvoie à sa page d'aide pour une livraison critique.

## Sources

- {{site}}/montage/finitions-export-et-erreurs.md
- {{site}}/etalonnage/exporter-sans-mauvaise-surprise.md
- {{site}}/etalonnage/livrer-web-client-festival.md
- {{site}}/etalonnage/hdr-comprendre-avant-de-livrer.md

## Exemple

Entrée : « Export 4K 25 i/s pour YouTube depuis Windows. »

Sortie : « MP4, H.264 High, 3840 x 2160, 25 i/s, 35 à 45 Mb/s, AAC 48 kHz stéréo 384 kb/s, Rec.709. Garde aussi une archive ProRes 422 HQ ou DNxHR HQX. Regarde le fichier en entier avant de l'envoyer. »
