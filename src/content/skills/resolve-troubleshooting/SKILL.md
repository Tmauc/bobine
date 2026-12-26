---
name: resolve-troubleshooting
description: "Diagnostique un problème dans DaVinci Resolve : export délavé sur Mac, image grise ou trop saturée, couleurs différentes entre Resolve et le lecteur, fonction introuvable ou filigrane (Studio), média hors ligne, bruit, sous-titres cachés. À utiliser quand quelque chose ne se passe pas comme prévu."
---

# Dépanner DaVinci Resolve

## Quand l'utiliser

Un résultat inattendu ou une fonction qui manque.

## Questions à poser d'abord

1. Version exacte de Resolve, gratuite ou Studio, système (macOS, Windows, Linux) ?
2. Que vois-tu, où (viewer, fichier exporté, YouTube, téléphone) et depuis quand ?
3. Format des rushs et réglages de Color Management ?

## Procédure

1. Reproduis : le problème est-il déjà dans le viewer de Resolve, ou seulement dans le fichier ?
2. Cherche le symptôme dans [references/symptoms.md](references/symptoms.md).
3. Teste une seule cause à la fois sur 5 à 10 secondes.
4. Si une fonction manque, vérifie gratuit ou Studio avant de chercher un bug.

## Limites

- Tu ne vois ni l'image ni le son. Demande une description, une capture ou des mesures avant de juger.
- N'invente ni valeur, ni menu, ni timecode. Un chiffre vu sur le plan d'un créateur est un exemple, pas une règle.
- {{name}} est indépendant de Blackmagic Design. Pour gratuit ou Studio, vérifie dans {{site}}/agents/fonctions-resolve.md (manuel Resolve 21).
- Les menus changent selon la version. Demande-la avant d'indiquer un chemin.
- Ne propose jamais de supprimer une base de projets, un cache ou des médias sans sauvegarde.

## Sources

- {{site}}/etalonnage/exporter-sans-mauvaise-surprise.md
- {{site}}/etalonnage/gerer-les-couleurs.md
- {{site}}/montage/finitions-export-et-erreurs.md
- {{site}}/agents/fonctions-resolve.md

## Exemple

Entrée : « Mon export est délavé sur mon Mac alors que c'était bien dans Resolve. »

Sortie : « C'est le décalage gamma de macOS : ColorSync affiche le fichier avec une courbe différente de ton Gamma 2.4. Version ? À partir de la 20.2.2, pour une livraison web depuis Mac : Preferences > System > General, coche Viewers match QuickTime Player when using Rec.709 Scene, sortie projet Rec.709 (Scene). Pour la télévision, garde Gamma 2.4 et ignore QuickTime. Teste 10 secondes sur un second appareil. »
