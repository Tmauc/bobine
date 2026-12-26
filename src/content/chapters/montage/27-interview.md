---
title: "Monter une interview"
seoTitle: "Monter une interview, méthode pas à pas"
description: "Transforme un long entretien en quelques minutes claires : écoute, structure sur papier, coupes cachées, images d'illustration et sous-titres."
slug: "monter-une-interview"
guide: "editing"
track: "Selon ton projet"
order: 27
level: 2
updated: "2026-12-26"
---

D'un long entretien, tu vas tirer un film court où la personne parle clairement, sans lui faire dire autre chose que ce qu'elle a voulu dire. L'ordre ne change pas : d'abord les mots, ensuite les images.

Nora fabrique des guitares. Tu as 40 minutes d'entretien avec elle, deux caméras, un micro-cravate, et il te faut un film de 3 minutes.

![Une voix continue, et trois façons de cacher les coupes](diagram:interview-cuts)

## Si tu tournes encore

Trois choix faciliteront tout le montage. Maxime, de Pile et Face, commence par dix à quinze minutes de souvenirs heureux, qu'il sait ne pas utiliser. [Pile et Face 18:37](https://youtu.be/nBbnRv9wECI?t=1117) La personne le regarde lui, pas l'objectif. [Pile et Face 19:03](https://youtu.be/nBbnRv9wECI?t=1143) Et il pose une seconde caméra plus serrée, qui servira à cacher les coupes. [Pile et Face 9:58](https://youtu.be/a1wrk4YsmTU?t=598)

Avant de commencer, Maxime rappelle que ce n'est pas du direct : on peut reprendre ou faire retirer un passage. [Pile et Face 22:33](https://youtu.be/9caRoYQ7HMo?t=1353) En documentaire, il laisserait aujourd'hui un micro caché sur la personne pendant l'action, pour garder les échanges que la caméra capte mal. [Pile et Face 18:27](https://youtu.be/HChJ25qIsMY?t=1107) Préviens-la.

Pour le reste, vois la [couverture d'un entretien](/montage/couverture-d-une-scene) et la [prise de son](/montage/lumiere-et-prise-de-son).

## 1. Réunir les angles et le son

Avec plusieurs caméras, réunis les plans et le son du micro dans un **clip multicaméra** (multicam), aligné d'après le son. Il se fait en version gratuite. [Manuel Resolve 21, p. 1061 et 1062](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf) Les réglages sont dans [monter à plusieurs caméras](/montage/monter-a-plusieurs-cameras). Pose ensuite ce clip dans une nouvelle timeline.

Avec une seule caméra et un son séparé, une [synchronisation](/montage/organiser-et-derusher) suffit.

## 2. Écouter avant de couper

Écoute tout, une fois, sans rien supprimer. Appuie sur **M** pour poser un marqueur à chaque phrase forte, puis note en trois mots ce qu'elle raconte.

Maxime dérushe l'interview avant de regarder les autres plans : c'est là qu'il trouve le squelette du film. [Pile et Face 31:02](https://youtu.be/nBbnRv9wECI?t=1862)

**Avec Studio**, Resolve peut transcrire. Clic droit sur le clip dans le Media Pool, puis *AI Tools > Audio Transcription > Transcribe*. Dans la fenêtre de transcription, sélectionne une phrase : ses points d'entrée et de sortie se posent seuls, et tu peux l'envoyer dans la timeline. [Manuel Resolve 21, p. 1018 et 1028](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf)

**En version gratuite**, les marqueurs et une feuille de papier font le même travail, plus lentement.

## 3. Construire sur le papier

Recopie les phrases retenues, une par ligne. Puis déplace les lignes, pas les clips.

| Moment du film | Phrase de Nora (exemple) | Image prévue |
|---|---|---|
| Accroche | « La première, je l'ai cassée exprès. » | Gros plan des mains |
| Qui elle est | « Je répare depuis douze ans. » | L'atelier |
| Problème | « Le bois bouge, moi je dois attendre. » | Planches qui sèchent |
| Bascule | « J'ai failli arrêter. » | Son visage, rien d'autre |
| Fin | « Quand elle sonne, je me tais. » | Elle joue |

L'ordre de l'entretien n'est pas celui du film. Maxime déplace des passages de la fin vers le début. [Pile et Face 31:23](https://youtu.be/nBbnRv9wECI?t=1883) Sur son documentaire, il a même changé de sujet en dérushant : la matière la plus forte n'était pas celle prévue. [Pile et Face 31:46](https://youtu.be/nBbnRv9wECI?t=1906)

Une limite : ne colle jamais deux bouts de phrases pour faire dire une chose qui n'a pas été dite. Relis ta version en te demandant si Nora la signerait.

## 4. Monter la voix seule

1. Ouvre le clip dans le viewer source, pose **I** et **O** autour d'une phrase.
2. **Maj + F12** l'ajoute à la fin de la timeline.
3. Recommence dans l'ordre de ta feuille.
4. Resserre. Sélectionne un morceau inutile et appuie sur **Suppr** (**Fn + Retour arrière** sur un portable Mac) : le trou se referme.

[Manuel Resolve 21, p. 904, 933 et 1014](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf)

Ferme les yeux et écoute. Tu dois entendre une personne qui pense, avec ses respirations. Garde le silence qui suit « J'ai failli arrêter ». Pour les enchaînements, reprends les [coupes en J et en L](/montage/le-rythme), où le son change avant ou après l'image.

## 5. Cacher les coupes

Une coupe dans un même plan fait sauter la tête. Choisis selon la situation.

| Situation | Solution |
|---|---|
| Deux caméras | Changer d'angle |
| Une caméra en 4K, sortie en 1080p | Alterner deux valeurs avec le Zoom de l'Inspecteur |
| La phrase évoque un geste ou un lieu | Un B-roll par-dessus |
| Petite coupe, tête presque immobile | Smooth Cut |
| Rien de tout cela | Laisser la coupe franche, assumée |

**Changer d'angle.** Sur la page Edit, choisis *Multicam* dans le menu de mode du viewer source. Sélectionne le bouton *Video Only* pour garder le son du micro. Lance la lecture et clique sur un angle : la coupe se crée. **Option + clic** (Mac) ou **Alt + clic** (Windows) change l'angle du morceau en cours sans ajouter de coupe. [Manuel Resolve 21, p. 1066 et 1067](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf)

**Smooth Cut.** Cette transition fabrique des images intermédiaires entre deux positions proches. Sur la page Cut, place la tête de lecture sur la coupe et clique sur *Smooth Cut*. Réduis ensuite sa durée d'une seconde à 2 à 6 images, comme le conseille le manuel. Il échoue si le fond ou la personne bougent beaucoup. [Manuel Resolve 21, p. 778](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf) Depuis Resolve 20, il s'appuie sur Speed Warp, [une fonction Studio](https://documents.blackmagicdesign.com/SupportNotes/DaVinci_Resolve_Studio_Features.pdf). En version gratuite, sélectionne la transition et décoche *Speed Warp* dans l'*Inspector* : elle revient à l'ancien calcul, par flux optique. [Manuel Resolve 21, p. 778](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf)

## 6. Illustrer après, jamais avant

Quand la voix tient seule, pose le B-roll (les images d'illustration) sur V2, la piste au-dessus. Sur la page Cut, l'icône *Video Only* évite d'écraser ton son avec celui du plan. [Manuel Resolve 21, p. 714](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf)

- **Montre ce qui est dit** : « le bois bouge » appelle les planches, pas un sourire.
- **Reviens au visage** pour les phrases qui coûtent.
- **Ajoute des plans de respiration** : un détail, une ambiance, entre deux parties. [Pile et Face 30:22](https://youtu.be/nBbnRv9wECI?t=1822)
- **Demande des archives** quand le passé n'a pas d'image. Maxime préfère une photo imparfaite mais parlante à un long plan face caméra. [Pile et Face 34:44](https://youtu.be/nBbnRv9wECI?t=2084)

Une scène rejouée après coup doit se voir comme telle, par son style ou par un carton.

## 7. Le son, puis les sous-titres

Sur chaque coupe de voix qui claque, sélectionne le point de coupe et fais **Maj + T** : un fondu audio s'ajoute. [Manuel Resolve 21, p. 1196](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf) Étends le silence du lieu sous les trous. Si le volume varie ou si la pièce fait du bruit, passe par [nettoyer une voix dans Fairlight](/montage/nettoyer-une-voix-dans-fairlight).

Fais les sous-titres en dernier, quand plus rien ne bouge.

- **Studio** : *Timeline > AI Tools > Create Subtitles from Audio*. [Manuel Resolve 21, p. 1275](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf)
- **Gratuit** : clic droit sur l'en-tête d'une piste, *Add Subtitle Track*, puis saisie à la main. Tu peux aussi importer un fichier `.srt` avec *Import Subtitle* dans le Media Pool. [Manuel Resolve 21, p. 1270 et 1272](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf)

Relis chaque nom propre. Les règles de lisibilité sont dans [textes et habillage](/montage/textes-et-habillage).

## Erreurs fréquentes

| Ce que tu vois | Cause | Remède |
|---|---|---|
| La tête saute | Coupe dans le même cadre | Autre angle, autre valeur ou B-roll |
| La bouche se déforme | Smooth Cut entre deux positions trop éloignées | Retire-le, couvre la coupe |
| La voix change de timbre | Le son suit l'angle de la caméra | Refais le changement en *Video Only* |
| Les phrases s'enchaînent sans air | Respirations toutes coupées | Rends quelques images |
| On regarde les images et on perd le propos | B-roll sans rapport | Montre le sujet de la phrase, ou le visage |
| Trois minutes sans surprise | Entretien monté dans l'ordre | Ouvre sur la phrase la plus forte |

Le montage est fixé ? Passe à la couleur avec [étalonner une interview](/etalonnage/etalonner-une-interview).

Garde les plans écartés sur une timeline à part. Maxime conserve la sienne : couper un beau plan devient plus facile. [Pile et Face 36:00](https://youtu.be/nBbnRv9wECI?t=2160)

## Contrôle

- [ ] La voix seule se comprend, les yeux fermés
- [ ] Aucune phrase ne dit autre chose que dans l'entretien
- [ ] Chaque saut d'image est caché ou voulu
- [ ] Les moments forts restent sur le visage
- [ ] Les noms et les sous-titres sont relus
- [ ] La personne a vu le film, si tu le lui as promis
