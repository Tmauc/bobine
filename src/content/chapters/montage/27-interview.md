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

À la fin, tu sauras tirer d'un long entretien un film court où la personne parle clairement, sans dire autre chose que ce qu'elle a voulu dire. L'ordre ne change pas : d'abord les mots, ensuite les images.

L'exemple qui suit est inventé : Nora fabrique des guitares. Tu as 40 minutes d'entretien, deux caméras, un micro-cravate, et tu veux un film de 3 minutes.

![Une voix continue, et trois façons de cacher les coupes](diagram:interview-cuts)

## Si tu tournes encore

Trois choix faciliteront tout le montage. Maxime, de la chaîne Pile et Face, commence par dix à quinze minutes de souvenirs heureux, qu'il sait ne pas utiliser. [Pile et Face 18:40](https://youtu.be/nBbnRv9wECI?t=1120) La personne le regarde lui, pas l'objectif. [Pile et Face 19:00](https://youtu.be/nBbnRv9wECI?t=1140) Et il pose une seconde caméra plus serrée, qui servira à cacher les coupes. [Pile et Face 10:00](https://youtu.be/a1wrk4YsmTU?t=600)

Pour le reste, vois la [couverture d'un entretien](/montage/couverture-d-une-scene) et la [prise de son](/montage/lumiere-et-prise-de-son).

## 1. Réunir les angles et le son

Si tu as plusieurs caméras, fabrique un **clip multicaméra** (multicam) :

1. Importe les deux plans et le son du micro dans le Media Pool.
2. Sélectionne-les, clic droit, *Create Multicam Clip Using Selected Clips*.
3. Dans *Angle Sync*, choisis *Sound* : Resolve aligne les fichiers d'après leur son. Il faut donc que chaque caméra ait enregistré le sien.
4. Clique sur *Create*, puis pose ce clip dans une nouvelle timeline.

La création de clips multicaméra ne fait pas partie des fonctions réservées à Studio. [Manuel Resolve 21, p. 1061](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf) [Blackmagic, tableau des fonctions](https://documents.blackmagicdesign.com/SupportNotes/DaVinci_Resolve_Studio_Features.pdf)

Avec une seule caméra et un son séparé, une [synchronisation](/montage/organiser-et-derusher) suffit.

## 2. Écouter avant de couper

Écoute tout, une fois, sans rien supprimer. Appuie sur **M** pour poser un marqueur à chaque phrase forte, puis note en trois mots ce qu'elle raconte.

Maxime dérushe l'interview avant de regarder les autres plans : c'est là qu'il trouve le squelette du film. [Pile et Face 31:00](https://youtu.be/nBbnRv9wECI?t=1860)

**Avec Studio**, Resolve peut transcrire. Clic droit sur le clip dans le Media Pool, puis *AI Tools > Audio Transcription > Transcribe*. Dans la fenêtre de transcription, sélectionne une phrase : ses points d'entrée et de sortie se posent seuls, et tu peux l'envoyer dans la timeline. La transcription et le montage par le texte sont réservés à Studio. [Manuel Resolve 21, p. 1018 et 1028](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf)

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

L'ordre de l'entretien n'est pas celui du film. Maxime déplace des passages de la fin vers le début. [Pile et Face 31:20](https://youtu.be/nBbnRv9wECI?t=1880) Sur son documentaire, il a même changé de sujet en dérushant : la matière la plus forte n'était pas celle prévue. [Pile et Face 32:00](https://youtu.be/nBbnRv9wECI?t=1920)

Une limite : ne colle jamais deux bouts de phrases pour faire dire une chose qui n'a pas été dite. Relis ta version en te demandant si Nora la signerait.

## 4. Monter la voix seule

1. Ouvre le clip dans le viseur source, pose **I** et **O** autour d'une phrase.
2. **Shift+F12** l'ajoute à la fin de la timeline, sur Mac comme sur Windows.
3. Recommence dans l'ordre de ta feuille.
4. Resserre. Sélectionne un morceau inutile et appuie sur la touche de suppression avant (**Fn+Retour arrière** sur un portable Mac, **Suppr** sur Windows) : le trou se referme.

[Manuel Resolve 21, p. 912 et 913](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf)

Ferme les yeux et écoute. Tu dois entendre une personne qui pense, avec ses respirations. Garde le silence qui suit « J'ai failli arrêter ». Pour les enchaînements, reprends les [coupes en J et en L](/montage/le-rythme).

## 5. Cacher les coupes

Une coupe dans un même plan fait sauter la tête. Choisis selon la situation.

| Situation | Solution |
|---|---|
| Deux caméras | Changer d'angle |
| Une caméra en 4K, sortie en 1080p | Alterner deux valeurs avec le Zoom de l'Inspecteur |
| La phrase évoque un geste ou un lieu | Un B-roll par-dessus |
| Petite coupe, tête presque immobile | Smooth Cut |
| Rien de tout cela | Laisser la coupe franche, assumée |

**Changer d'angle.** Sur la page Edit, choisis *Multicam* dans le menu de mode du viseur source. Sélectionne le bouton *Video Only* pour garder le son du micro. Lance la lecture et clique sur un angle : la coupe se crée. **Option+clic** (Mac) ou **Alt+clic** (Windows) change l'angle du morceau en cours sans ajouter de coupe. [Manuel Resolve 21, p. 1066](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf)

**Smooth Cut.** Ce raccord fabrique des images intermédiaires entre deux positions proches. Sur la page Cut, place la tête de lecture sur la coupe et clique sur *Smooth Cut*. Réduis ensuite sa durée d'une seconde à 2 à 6 images, comme le conseille le manuel. Il échoue si le fond ou la personne bougent beaucoup. [Manuel Resolve 21, p. 778](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf) Le manuel ne le réserve pas à Studio. Il précise qu'il utilise désormais Speed Warp, [une fonction Studio](https://documents.blackmagicdesign.com/SupportNotes/DaVinci_Resolve_Studio_Features.pdf) : en version gratuite, essaie avant de compter dessus.

## 6. Illustrer après, jamais avant

Quand la voix tient seule, pose le B-roll sur V2. Sur la page Cut, l'icône *Video Only* évite d'écraser ton son avec celui du plan. [Manuel Resolve 21, p. 714](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf)

- **Montre ce qui est dit** : « le bois bouge » appelle les planches, pas un sourire.
- **Reviens au visage** pour les phrases qui coûtent.
- **Ajoute des plans de respiration** : un détail, une ambiance, entre deux parties. [Pile et Face 30:20](https://youtu.be/nBbnRv9wECI?t=1820)
- **Demande des archives** quand le passé n'a pas d'image. Maxime préfère une photo imparfaite mais parlante à un long plan face caméra. [Pile et Face 34:20](https://youtu.be/nBbnRv9wECI?t=2060)

Une scène rejouée après coup doit se voir comme telle, par son style ou par un carton.

## 7. Le son, puis les sous-titres

Sur chaque coupe de voix qui claque, sélectionne le point de coupe et fais **Shift+T** : un fondu audio s'ajoute. [Manuel Resolve 21, p. 1196](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf) Étends le silence du lieu sous les trous. Si le volume varie, le *Dialogue Leveler* existe en version gratuite. *Voice Isolation*, contre le bruit, demande Studio. [Blackmagic, tableau des fonctions](https://documents.blackmagicdesign.com/SupportNotes/DaVinci_Resolve_Studio_Features.pdf) La suite est dans [la voix off et la parole](/montage/la-voix-off-et-la-parole).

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

Garde les plans écartés sur une timeline à part. Maxime conserve la sienne : couper un beau plan devient plus facile. [Pile et Face 36:00](https://youtu.be/nBbnRv9wECI?t=2160)

## Avant de livrer

- [ ] La voix seule se comprend, les yeux fermés
- [ ] Aucune phrase ne dit autre chose que dans l'entretien
- [ ] Chaque saut d'image est caché ou voulu
- [ ] Les moments forts restent sur le visage
- [ ] Les noms et les sous-titres sont relus
- [ ] La personne a vu le film, si tu le lui as promis
