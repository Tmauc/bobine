---
title: "Un montage fluide sur une machine modeste"
seoTitle: "DaVinci Resolve saccade : proxy, cache et réglages"
description: "Trouve ce qui saccade, puis applique le bon remède : résolution proxy, fichiers proxy, cache de rendu et réglages de timeline."
slug: "un-montage-fluide-sur-une-machine-modeste"
guide: "editing"
track: "Resolve pas à pas"
order: 26
level: 2
updated: "2026-12-26"
---

Ta lecture saccade ? Tu vas trouver ce qui bloque, puis appliquer le bon remède, du plus rapide au plus lourd. Les proxys, le cache et la résolution de travail sont dans la version gratuite.

Le cas le plus courant : une heure de rushs en 4K H.265 tournés au téléphone, sur un portable de 8 Go de mémoire. En version gratuite, ce format est accéléré sur Mac, mais pas sous Windows, où il pèse souvent plus lourd. Sous Linux, il ne se lit qu'avec Studio. [Blackmagic, formats et codecs](https://documents.blackmagicdesign.com/SupportNotes/DaVinci_Resolve_21_Supported_Codec_List.pdf) Le tableau par système est dans [choisir son matériel](/montage/choisir-son-materiel).

![Quel remède selon l'endroit qui saccade](diagram:playback-diagnosis)

## 1. Diagnostiquer

1. Lis un plan sans effet. Regarde en haut du viewer : un compteur d'images par seconde et un voyant de charge. Vert, il reste de la marge. Rouge, la lecture ne suit pas. [Manuel Resolve 21, p. 199](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf)
2. Lis un plan avec des effets et de la couleur.
3. Sur la page Cut, appuie sur **Maj + D** pour couper l'étalonnage et les effets Fusion, et relis. [Manuel Resolve 21, p. 661](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf)

| Ce que tu observes | Le problème est | Va à |
|---|---|---|
| Ça saccade même sans effet | La lecture du fichier | Proxys, étape 3 |
| Fluide après Maj + D | Le calcul des effets et de la couleur | Étapes 2 et 4 |
| Ça saccade sur les plans Fusion | La composition | Étape 4 |
| Arrêts irréguliers partout | Le disque | Étape 6 |

Rappuie sur Maj + D pour réafficher tes effets.

## 2. Baisser la résolution de travail

Le plus rapide, aucun fichier créé.

1. Menu *Playback > Timeline Proxy Resolution*.
2. Choisis *Half Resolution*, puis *Quarter Resolution* si besoin.
3. Relis le plan : le compteur doit remonter.

C'est un allègement à la volée : les tailles et les masques restent justes, et l'export n'est pas dégradé par ce réglage. [Manuel Resolve 21, p. 200 et 201](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf) Malgré son nom, il n'a rien à voir avec les fichiers proxy. [Manuel Resolve 21, p. 201](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf)

**Le voyant reste rouge ?** Le calcul n'est pas le problème : passe aux proxys.

## 3. Créer des proxys

Un **proxy** (proxy media) est une copie légère d'un rush, utilisée pour monter.

### Régler avant de générer

1. Ouvre *Project Settings* (la roue en bas à droite), *Master Settings*, section *Optimized Media and Render Cache*.
2. *Proxy media resolution* : *Half* ou *Quarter*, ou le choix automatique.
3. *Proxy media format* : **ProRes LT** sur Mac, **DNxHR LB** sous Windows. Le manuel les propose comme codecs légers et faciles à monter. [Manuel Resolve 21, p. 147](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf) [Manuel Resolve 21, p. 221](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf) Maxime fait le même choix. [Pile et Face 9:15](https://youtu.be/4EkjNoUMG6k?t=555)

### Générer

1. Dans le Media Pool, sélectionne les clips.
2. Clic droit, *Generate Proxy Media*.
3. Attends la barre de progression. Une icône *PXY* apparaît sur les clips. [Manuel Resolve 21, p. 214](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf)

Les fichiers vont dans le dossier *Proxy generation location* des réglages du projet : vérifie qu'il y a de la place. [Manuel Resolve 21, p. 214](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf)

### Les utiliser

Menu *Playback > Proxy Handling* sur la page Edit, ou le sélecteur en haut du viewer. [Manuel Resolve 21, p. 215 et 219](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf) Choisis **Prefer Proxies**.

**Aucune icône PXY ?** La génération n'a pas abouti : relance-la sur un seul clip. **Ligne violette sur la timeline ?** Les originaux sont introuvables, Resolve ne lit plus que les copies. [Manuel Resolve 21, p. 220](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf)

À l'export, la page Deliver reprend les fichiers d'origine, sauf si tu coches *Use proxy media*. [Manuel Resolve 21, p. 220](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf) Ne la coche pas pour ta version finale.

## 4. Activer le cache de rendu

Le **cache** (render cache) calcule à l'avance les passages lourds et les garde sur le disque.

1. Menu *Playback > Render Cache > Smart*. **Option + R** (Alt + R) fait tourner Off, Smart, User sur les pages Edit et Color. [Manuel Resolve 21, p. 206](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf)
2. Un repère rouge au-dessus d'un passage signale qu'il reste à calculer. [Manuel Resolve 21, p. 209](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf)
3. Arrête de toucher à la souris quelques secondes. Le calcul en arrière-plan, actif par défaut, démarre après le délai réglé dans *Master Settings*. [Manuel Resolve 21, p. 209](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf)

*Smart* choisit seul quoi calculer. *User* te laisse marquer les clips, avec le cache automatique des effets Fusion activé par défaut. [Manuel Resolve 21, p. 209](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf) **Disque plein ?** *Playback > Delete Render Cache*. [Manuel Resolve 21, p. 211](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf)

## 5. Alléger le projet

- **Résolution de timeline** : monte en 1920 × 1080 même avec des rushs 4K, et remonte avant l'export. Resolve recalcule tailles et cadrages avec la timeline. [Manuel Resolve 21, p. 292](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf)
- **Performance Mode** : activé par défaut en mode automatique, dans *Preferences > User > Playback Settings*. Il n'abîme pas l'export. [Manuel Resolve 21, p. 200](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf)
- **Fichiers RAW** : baisse *Decode Quality* dans *Camera Raw*, puis coche à l'export *Force debayer res to highest quality*. [Manuel Resolve 21, p. 201](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf)

## 6. Vérifier le disque

1. Garde les rushs et le cache sur un disque rapide, un SSD interne ou externe. Maxime insiste sur ce point. [Pile et Face 3:00](https://youtu.be/4EkjNoUMG6k?t=180)
2. Laisse de la place libre.
3. Ferme le navigateur et les autres logiciels lourds pendant le montage.

## Erreurs fréquentes

| Ce que tu vois | Cause | Remède |
|---|---|---|
| Toujours saccadé après les proxys | *Proxy Handling* désactivé | Choisis *Prefer Proxies* |
| Ligne violette | Originaux introuvables | Rebranche le disque ou relie les clips |
| Image floue dans le viewer | Résolution proxy au quart | Repasse en *None* pour juger la netteté |
| Export en petite qualité | *Use proxy media* coché | Décoche avant de relancer |
| Le disque se remplit | Cache et proxys conservés | *Delete Render Cache*, supprime les vieux proxys à la main |

Pour ne plus y penser, coche *Delete Cache files older than* dans les préférences : le vieux cache s'efface seul. [Manuel Resolve 21, p. 117](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf) [Pile et Face 6:47](https://youtu.be/V-nDbOg83iM?t=407)

## Contrôle

- [ ] Je sais si c'est la lecture, les effets ou le disque qui bloque
- [ ] La résolution de travail est réduite quand il le faut
- [ ] Les proxys sont créés et *Prefer Proxies* est actif
- [ ] *Use proxy media* est décoché à l'export
- [ ] Je juge la netteté et la couleur sur l'image complète
