---
title: "Exposition et réglages caméra"
seoTitle: "Réglages vidéo : exposition, ISO, vitesse, cadence"
description: "Règle l'exposition, la cadence d'images et la couleur avant de tourner, et mesure avec la caméra au lieu de deviner."
slug: "exposition-et-reglages-camera"
guide: "editing"
track: "Tourner"
order: 2
level: 1
updated: "2026-12-26"
---

L'exposition est la quantité de lumière enregistrée. Trois réglages la contrôlent, et chacun change aussi l'aspect de l'image. Ce chapitre t'apprend à les régler dans l'ordre et à vérifier le résultat avant de filmer. En vidéo, l'un des trois est presque verrouillé : l'obturation.

![Triangle d'exposition : ouverture, obturation, ISO et leurs effets](diagram:exposure)

## Les réglages

### Diaphragme ou ouverture (aperture, f-stop)
Le trou par lequel passe la lumière. Petit chiffre (f/1.8) : grande ouverture, beaucoup de lumière, arrière-plan flou. Grand chiffre (f/11) : peu de lumière, presque tout est net.
- **Quand ouvrir** : isoler un visage, filmer de nuit.
- **Quand fermer** : paysage, groupe, sujet qui bouge vers toi.
- **Erreur fréquente** : filmer un visage à f/1.4, les yeux nets et le nez flou, puis perdre le point au moindre pas.

### Vitesse d'obturation (shutter speed)
La durée pendant laquelle chaque image capte la lumière. Elle règle le **flou de mouvement** (motion blur).

### Règle des 180° (180-degree shutter rule)
L'obturation vaut environ le double de la cadence. Le mouvement paraît alors naturel.

| Cadence | Obturation | Usage |
|---|---|---|
| 24 i/s | 1/50 | Rendu cinéma |
| 25 i/s | 1/50 | Standard européen |
| 30 i/s | 1/60 | Web, pays en 60 Hz |
| 50 i/s | 1/100 | Ralenti à 50 % en 25 i/s |
| 100 i/s | 1/200 | Ralenti à 25 % en 25 i/s |
| 120 i/s | 1/240 (souvent 1/250) | Ralenti à 20 % en 24 i/s |

- **Quand la briser** : obturation rapide pour un rendu nerveux et saccadé, lente pour des traînées de lumière.
- **Scintillement** (flicker) : sous éclairage artificiel, utilise 1/50 ou 1/100 si le courant est en 50 Hz, 1/60 ou 1/120 s'il est en 60 Hz.

### Sensibilité (ISO, gain)
L'amplification du signal. Plus elle monte, plus le **bruit** apparaît, surtout dans les ombres.
- **ISO natif** : la ou les valeurs où le capteur donne la meilleure dynamique. Elles sont dans le manuel de ta caméra et changent selon le profil d'image.
- **Erreur fréquente** : sous-exposer pour « garder un ISO bas ». Éclaircir au montage révèle souvent plus de bruit qu'un ISO correct.

### Filtre ND (neutral density)
Des lunettes de soleil pour l'objectif. Il retire de la lumière sans changer la couleur, ce qui permet de garder 1/50 et f/2.8 en plein jour.

| Filtre | Lumière retirée | Situation typique |
|---|---|---|
| ND8 | 3 diaphs | Ciel couvert |
| ND16 | 4 diaphs | Soleil voilé |
| ND64 | 6 diaphs | Plein soleil |
| ND variable | réglable | Déplacements, surveiller la croix sombre aux extrêmes |

### Diaph ou stop
L'unité de l'exposition. Un diaph de plus double la lumière. Passer de f/2.8 à f/4, de 1/50 à 1/100 ou d'ISO 800 à 400 retire un diaph.

::lab{id="calculators"}

## Mesurer au lieu de deviner

L'écran de la caméra ment : sa luminosité dépend de l'endroit où tu es.

- **Histogramme** : la répartition des tons, noirs à gauche, blancs à droite. Un pic collé au bord droit signale des hautes lumières perdues.
- **Zébra** : des hachures sur les zones au-dessus d'un seuil. En Rec.709, règle-le vers 95 % pour être prévenu juste avant que ça brûle. En Log, ce seuil trompe : beaucoup de profils atteignent leur maximum bien plus bas, et le zébra ne s'allumerait jamais. Cherche la valeur de ton profil dans le manuel de la caméra.
- **Forme d'onde** (waveform) : la luminosité de l'image de gauche à droite. L'outil le plus fiable, sur la caméra comme au montage.
- **Fausses couleurs** (false color) : chaque niveau d'exposition a sa couleur.
- **Focus peaking** : un liseré coloré sur ce qui est net.

**Priorité** : protège les hautes lumières importantes. Un ciel brûlé ne revient pas, une ombre remonte un peu. Au téléphone, baisse l'exposition d'environ 1 à 2 crans face aux vitres et au ciel. [TikTok @withgeorgy](https://www.tiktok.com/@withgeorgy/video/7455272387127430422)

## Cadence d'images (frame rate)

Le nombre d'images par seconde. Choisis la cadence du **projet** en premier, elle est difficile à changer ensuite. Dans Resolve, ce réglage se bloque dès qu'un fichier est dans le Media Pool. [Manuel Resolve 21, p. 144](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf) Une nouvelle timeline peut quand même avoir la sienne, avec *Use Custom Settings*. [Manuel Resolve 21, p. 697](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf)
- **24 ou 25** : récit, voyage, documentaire.
- **50, 60 et plus** : seulement pour les plans que tu comptes ralentir. À débit égal, chaque image y reçoit moins de données. [Pile et Face 6:11](https://youtu.be/9jHdmr24IT4?t=371)
- **VFR** (cadence variable) : fréquente avec les téléphones, elle peut décaler le son ou faire saccader la lecture. [Jack 3:56](https://youtu.be/S9OYXrZ69rU?t=236) Convertis ces fichiers en cadence fixe **avant** de les importer, par exemple avec un outil gratuit de la page [ressources](/ressources). Des proxys allègent la lecture, mais l'export repart des fichiers d'origine : ils ne corrigent pas un son qui dérive.

## Couleur à la prise de vue

### Balance des blancs (white balance)
Indique à la caméra ce qui est blanc. En kelvins : environ 3200 K pour une ampoule chaude, 5600 K pour le jour, 6500 K et plus à l'ombre.
- **Règle** : verrouille-la. En automatique, la teinte dérive pendant le plan et complique l'étalonnage.

### Rec.709 et Log
**Rec.709** est l'espace couleur standard des écrans : l'image est prête à montrer. Le **Log** enregistre une image grise et plate qui conserve plus de détails, à convertir ensuite. Les deux sont détaillés dans [comprendre l'image enregistrée](/etalonnage/comprendre-l-image-enregistree).
- **Quand filmer en Log** : fort contraste, caméra 10 bits, temps pour étalonner.
- **Quand l'éviter** : fichier 8 bits, faible lumière, livraison rapide.
- **Erreur fréquente** : sous-exposer en Log, ce qui salit les ombres.

### Profondeur de couleur et échantillonnage
**8 bits** donne 256 niveaux par couche, **10 bits** 1024. Le 10 bits évite les dégradés en escalier (**banding**). Si tu dois choisir entre 4K en 8 bits et 1080p en 10 bits pour étalonner, prends le 10 bits. [Pile et Face 3:01](https://youtu.be/29b-OXud5iY?t=181) **4:2:2** garde deux fois plus d'informations de couleur que **4:2:0**, utile pour un fond vert.

### Codec et conteneur
Le **codec** compresse (H.264, H.265, ProRes), le **conteneur** est la boîte (MP4, MOV). H.265 est léger à stocker mais lourd à lire.

## Réglages de départ

| Situation | Cadence | Obturation | Ouverture | Le reste |
|---|---|---|---|---|
| Marche en ville, jour | 25 | 1/50 | f/4 à f/5.6 | ND, ISO natif |
| Visage, intérieur | 25 | 1/50 | f/2 à f/2.8 | Sujet près d'une fenêtre |
| Rue la nuit | 25 | 1/50 | la plus grande | Monter l'ISO, chercher les enseignes, pas de ralenti [Pile et Face 2:50](https://youtu.be/FEgG1gaUfYk?t=170) |
| Ralenti dehors | 100 | 1/200 | f/2.8 | ND plus léger |
| Temps qui passe | 1 image / 2 à 5 s | 1 s si possible | f/8 | Trépied, tout en manuel |

## Contrôle avant de tourner

- [ ] Cadence et résolution identiques sur toutes les caméras
- [ ] Obturation au double de la cadence
- [ ] Balance des blancs verrouillée
- [ ] Zébra ou histogramme affiché
- [ ] Objectif propre
- [ ] Carte vidée et batterie chargée
