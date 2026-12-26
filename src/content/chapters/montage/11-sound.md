---
title: "Musique et sound design"
seoTitle: "Musique et sound design au montage vidéo"
description: "Choisis et monte la musique, superpose les couches du son, mixe et vérifie les droits avant de publier."
slug: "musique-et-sound-design"
guide: "editing"
track: "Façonner"
order: 11
level: 2
updated: "2026-12-26"
---

Pour Jack, la musique est « la moitié du job ». [Jack 1:12](https://youtu.be/YDOmFWMfZ4E?t=72) Tu vas construire les couches du son une par une, monter ta musique, puis régler les niveaux pour que la voix passe toujours devant.

## Les couches du son

![Les cinq couches du son : voix, ambiance, foley, effets, musique](diagram:sound-layers)

1. **Voix** : toujours prioritaire.
2. **Ambiance** (ambience, atmos) : le lieu. Vent, foule, pièce.
3. **Bruitages réalistes** (foley) : ce qu'on voit doit s'entendre. Pas, tissu, verre.
4. **Effets artificiels** (SFX) : whoosh, impact, riser.
5. **Musique** : l'émotion et le tempo.

Un bruitage peut venir d'ailleurs : des coups à une porte, découpés, imitent un poivron qui roule. [Pile et Face 14:11](https://youtu.be/CwsYPCMKxNE?t=851)

Méthode en trois couches ambiance, foley, artificiel : [TikTok @ckstudiio](https://www.tiktok.com/@ckstudiio/video/7438672799604100398). Exemple d'ambiance continue sous des bruitages : [TikTok @iykezachariah](https://www.tiktok.com/@iykezachariah/video/7452516051570543879)

## Choisir et monter la musique

### Avant de poser un morceau
- Quelle émotion, et à quel moment change-t-elle ?
- Où sont l'**intro**, le **crescendo**, le **drop**, le **pont**, la **fin** ? Pose un marqueur sur chacun.
- Le morceau laisse-t-il de la place à la voix ?

### Monter sur la musique
- Couper **sur** chaque temps devient vite mécanique. Place les moments importants sur les temps forts et laisse les autres vivre.
- Remonte le morceau **sur les mesures** pour l'adapter à ta durée. [Jack 1:23](https://youtu.be/YDOmFWMfZ4E?t=83) Avec Studio, *Music Editor* le fait seul. [Manuel Resolve 21, p. 1148](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf) [Pile et Face 1:38](https://youtu.be/V-nDbOg83iM?t=98)
- Fais coïncider le drop avec l'**émotion**, qui n'est pas toujours l'événement attendu. [Jack 38:20](https://youtu.be/94zpDVGey-c?t=2300)
- Évite une musique épique sur toute une longue séquence : garde-la pour les dernières secondes les plus intenses, comme Jack le fait sur les dernières répétitions. [Jack 15:05](https://youtu.be/5-OV-f82AQ0?t=905)

::lab{id="rhythm"}

### Couper la musique
Le geste le plus fort est parfois le silence : couper net la musique quand on revient au terrain. Le même geste prépare une scène tendue. [Jack 5:00](https://youtu.be/tdAOxvETnbg?t=300)

### Finir un morceau
- **Réverbération** : la dernière note résonne, plus élégante qu'un fondu. [Jack 1:29](https://youtu.be/YDOmFWMfZ4E?t=89) [TikTok @multiply.sound](https://www.tiktok.com/@multiply.sound/video/7437918341232102686)
- **Vraie fin** : colle la fin du morceau à l'endroit voulu.
- **Coupe nette** : sur une action ou une blague.
- **Filtre passe-bas** : la musique semble passer derrière une porte. [TikTok @adamwienckowski_](https://www.tiktok.com/@adamwienckowski_/video/7420909820779171102)

## Vocabulaire des effets

| Terme | Son | Rôle |
|---|---|---|
| Riser | Monte | Annonce, tension |
| Hit, impact | Choc | Souligne une arrivée |
| Boom, sub drop | Grave profond | Poids |
| Whoosh, swoosh | Souffle | Mouvement |
| Downer, dip | Descend | Révélation, chute |
| Stinger | Accent bref | Ponctuation |
| Drone | Nappe tenue | Inquiétude, attente |

- **Un effet guide l'émotion** : riser, impact et ambiance orientent l'attente. [Jack 7:23](https://youtu.be/YDOmFWMfZ4E?t=443)
- **Superpose du grave à l'aigu** pour donner du corps à un mouvement. [Jack 0:57](https://youtu.be/S9OYXrZ69rU?t=57)
- **Varie** la vitesse ou la hauteur de deux effets identiques. [Jack 1:47](https://youtu.be/S9OYXrZ69rU?t=107)
- **Direction** : pour Jack, un mouvement de gauche à droite évoque le futur, l'inverse le passé. [Jack 7:42](https://youtu.be/YDOmFWMfZ4E?t=462)
- **Erreur fréquente** : un whoosh sur chaque coupe. S'il est prévisible, enlève-le.

### Une blague moyenne
Coupe la musique et zoome légèrement : le vide fait rire. [Jack 1:14](https://youtu.be/S9OYXrZ69rU?t=74)

## Mixer

![Repères de niveaux sonores en dBFS](diagram:levels)

| Élément | Repère de départ |
|---|---|
| Voix, pointes | −12 à −6 dBFS |
| Musique sous une voix | 12 à 20 dB plus bas que la voix |
| Ambiance | À peine audible, mais on remarque son absence |
| Effets | Sous la voix, sauf intention |
| Pic maximal final | −1 dBTP |
| Niveau moyen final | Autour de −14 LUFS pour le web |

- **LUFS** : le volume perçu sur la durée. **dBTP** : la crête réelle. Pour les mesurer, suis [nettoyer une voix dans Fairlight](/montage/nettoyer-une-voix-dans-fairlight).
- **Atténuation automatique** (ducking) : la musique baisse quand la voix parle.
- **Faire de la place** : creuse les médiums ou les aigus de la musique, plutôt que de tout baisser. [TikTok @florentinangoston](https://www.tiktok.com/@florentinangoston/video/7437190301845900577)
- **Chevauchement** : si la voix se perd, cherche si la musique occupe les mêmes fréquences. Jack relève ce défaut dans un montage d'élève. [Jack 3:00](https://youtu.be/u7qOHhde060?t=180)
- **Fondus courts** : deux à cinq images aux extrémités de chaque son évitent les clics.
- **Écoute** au casque, sur téléphone, puis à faible volume. Si la voix reste claire, le mixage tient.

## Droits
Une musique « trouvée sur TikTok » n'est pas libre pour autant. Vérifie la licence pour ta plateforme et garde la preuve. Une musique sous droits peut bloquer ou démonétiser une vidéo.

## Passe son

- [ ] Aucune saturation
- [ ] Une ambiance sous chaque scène
- [ ] Les gestes importants s'entendent
- [ ] La musique change quand l'émotion change
- [ ] Au moins un vrai silence
- [ ] La voix est claire au téléphone
