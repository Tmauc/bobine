# Contribuer à Bobine

Les fichiers de `src/content` font foi. Leur chemin relatif à la collection, sans extension, est leur identifiant. Utilise des noms anglais en kebab-case et conserve la casse des identifiants de vidéos. Le slug français fixe l’URL. Les dates sont des chaînes ISO. Les exemples ci-dessous illustrent le format, les domaines example.org et les auteurs fictifs servent uniquement aux exemples.

## chapters/montage/01-mindset.md

```md
---
title: "Penser comme un monteur"
description: "Choisis ce que le public doit ressentir avant de découper ta scène."
slug: penser-comme-un-monteur
guide: editing
track: Préparer
order: 1
level: 1
updated: "2026-12-26"
---

Commence par préciser ton intention. [Jack 0:00](https://youtu.be/pttknI7MowU?t=0)

![Les étapes du montage](diagram:workflow)
```

Dossiers montage (editing) et etalonnage (grading). Niveau de 1 à 3. Une barre oblique inverse s’affiche telle quelle : elle n’échappe aucun signe. Un module s’insère seul sur sa ligne avec `::lab{id="nom-du-module"}`.

Un plan de Resolve s’insère de la même façon, avec `::map{page="color" zones="scopes,nodes"}`. Seules les zones citées sont mises en lumière. Les identifiants des plans et des zones sont dans `src/data/screen-maps.json`. Chaque zone y donne son nom anglais, son nom français, son usage, sa page du manuel et sa boîte (x, y, largeur, hauteur) sur une grille de 100 sur 64. Ces plans sont dessinés par nous : jamais de capture, d’icône ni de couleur du logiciel.

## effects/sound-bridge.json

Difficulté et importance vont de 1 à 3. Les références des deux tableaux utilisent le même format, en secondes. Indique null pour les informations absentes. Une recette peut être tutorial, reconstructed ou verified. Le champ demo est facultatif. related contient les identifiants des fiches de la même collection.

```json
{
  "slug": "pont-sonore",
  "type": "son",
  "name": "Pont sonore",
  "nameEn": "Sound bridge",
  "summary": "Le son relie deux plans.",
  "when": "Pour adoucir une coupe.",
  "shooting": "",
  "steps": ["Prolonge le son du premier plan."],
  "avoid": "Une rupture de niveau.",
  "difficulty": 1,
  "mustHave": 3,
  "studioOnly": false,
  "recipeStatus": "reconstructed",
  "tutorials": [],
  "examples": [
    {
      "author": "Camille",
      "url": "https://example.org/plan",
      "start": 0,
      "end": 2,
      "observed": "Le son continue.",
      "confident": true
    }
  ],
  "related": []
}
```

## glossary/sound-bridge.json

example est facultatif. sources contient les identifiants des fiches sources sans extension. Une liste vide est possible pour une définition originale.

```json
{
  "slug": "pont-sonore",
  "term": "Pont sonore",
  "termEn": "Sound bridge",
  "definition": "Le même son traverse la coupe entre deux images.",
  "example": "Tu entends encore la mer quand le plan passe dans le train.",
  "related": [],
  "sources": []
}
```

## creators/camille.json

```json
{
  "slug": "camille",
  "name": "Camille",
  "role": "Monteuse",
  "platforms": ["https://example.org"],
  "bio": "Camille monte des portraits.",
  "teaches": ["Montage son"],
  "sourcesNote": "Exemples sur ses propres plans."
}
```

## sources/web-plan.json

Préfixe les identifiants par youtube-, tiktok- ou web-. published vaut null si la date manque. accessed indique la consultation du document ou du relevé local.

```json
{
  "platform": "web",
  "title": "Le plan",
  "author": "Camille",
  "url": "https://example.org/plan",
  "published": null,
  "accessed": "2026-12-26"
}
```

## resources/editing-guide.json

```json
{
  "name": "Guide de montage",
  "url": "https://example.org/guide",
  "category": "Guide",
  "pricing": "Gratuit",
  "license": "CC BY 4.0",
  "summary": "Exercices sur le son.",
  "checked": "2026-12-26",
  "checkUrl": "https://example.org/conditions"
}
```

## resolve-features/dynamic-zoom.json

Une fonction de Resolve par fichier. availability vaut studio, free ou unknown. La mention « Studio Version Only » du manuel fait foi. Chaque source donne la page du PDF et la version du document.

```json
{
  "name": "Zoom dynamique",
  "nameEn": "Dynamic Zoom",
  "category": "edit",
  "availability": "free",
  "note": "Décrit dans le manuel sans la mention « Studio Version Only ».",
  "sources": [
    {
      "title": "Manuel de référence",
      "url": "https://example.org/manual#page=442",
      "page": 442,
      "version": "21"
    }
  ],
  "checked": "2026-12-26"
}
```

## troubleshooting/orange-faces.json

Un problème de la page /depannage, dit comme le dirait le lecteur. slug est l’ancre dans la page. order est unique. words sert à la recherche seulement. Écris les noms de menus _entre astérisques_. chapter vaut "editing/ordre" ou "grading/ordre", pages liste les pages du manuel. map est facultatif et montre un plan : `{ "page": "edit", "zones": ["headers"] }`.

```json
{
  "slug": "visages-orange",
  "problem": "Mes visages sont orange",
  "group": "Couleur",
  "order": 11,
  "words": "peau orange, teint",
  "cause": "La saturation déborde.",
  "action": "Dans *ColorSlice*, baisse *Sat.* de la tranche *Skin*.",
  "check": "Le nuage se rapproche du centre.",
  "next": "Les murs sont orange aussi : baisse *Temp*.",
  "chapter": "grading/9",
  "pages": [3157]
}
```

## src/data/asset-credits.json

Une entrée couvre toutes les variantes du même média. Utilise des chemins publics depuis la racine du site.

```json
[
  {
    "id": "sea",
    "files": ["/media/sea.avif"],
    "title": "La mer",
    "author": "Camille",
    "sourceUrl": "https://example.org/sea",
    "license": "CC BY 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by/4.0/",
    "modifications": "Recadrage",
    "accessed": "2026-12-26",
    "attribution": "La mer, Camille, CC BY 4.0, recadrage."
  }
]
```
