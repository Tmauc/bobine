---
title: "Installer Resolve et sortir sa première vidéo"
seoTitle: "Installer DaVinci Resolve et exporter sa première vidéo"
description: "Télécharge la version gratuite, crée un projet, assemble trois clips, coupe et retrouve ton fichier exporté."
slug: "installer-resolve-et-sortir-sa-premiere-video"
guide: "editing"
track: "Démarrer"
order: 40
level: 1
updated: "2026-12-26"
---

Ce soir, tu ne montes pas ton vlog. Tu installes le logiciel, tu colles trois clips, tu enlèves un morceau et tu sors un fichier. Une fois ce trajet fait en entier, le reste devient plus simple.

Il te faut trois vidéos courtes de ton téléphone, copiées dans un dossier de ton ordinateur, et une connexion internet. Compte une petite heure, dont une bonne partie à attendre le téléchargement. Les menus sont donnés en anglais.

## Gratuit ou Studio ?

Prends la version gratuite : elle suffit pour tout ce chapitre et pour une première vidéo complète. Studio est la version payante, utile le jour où un outil précis te manque, voir [gratuit ou Studio](/gratuit-ou-studio).

## 1. Télécharge le logiciel

Ouvre la [page officielle de DaVinci Resolve](https://www.blackmagicdesign.com/fr/products/davinciresolve) et clique sur **Téléchargement gratuit**. Choisis la version sans le mot « Studio », puis ton système.

- **Tu dois voir** : un formulaire, puis un gros fichier qui se télécharge.
- **Si ça ne marche pas** : vérifie que ton ordinateur est assez récent, avec le tableau de [choisir son matériel](/montage/choisir-son-materiel). Ne télécharge jamais Resolve ailleurs que chez Blackmagic.

## 2. Installe et ouvre

Ouvre le fichier téléchargé, lance l'installation et accepte les réglages proposés. Redémarre si on te le demande, puis ouvre **DaVinci Resolve**.

- **Tu dois voir** : le *Project Manager*, une fenêtre qui liste tes projets. [Manuel Resolve 21, p. 15](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf)
- **Si ça ne marche pas** : si le logiciel se ferme tout seul, mets à jour le système et le pilote de la carte graphique, puis réessaie.

## 3. Crée ton projet

Clique sur **New Project**, en bas de la fenêtre. Écris `premiere-video`, puis clique sur **Create**. [Manuel Resolve 21, p. 77](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf)

- **Tu dois voir** : l'interface de Resolve, vide, avec une rangée de pages tout en bas.
- **Si ça ne marche pas** : si le bouton est caché, fais un double-clic sur *Untitled Project*. [Manuel Resolve 21, p. 15](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf)

## 4. Va sur la page Cut

Clique sur **Cut**, dans la rangée du bas. C'est la page la plus simple pour assembler vite. [Manuel Resolve 21, p. 655](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf)

::map{page="cut" zones="pages,import,pool,viewer,lower"}

- **Tu dois voir** : une zone vide à gauche (le *Media Pool*, la réserve de clips), un écran, et la timeline en bas.
- **Si ça ne marche pas** : si la réserve n'est pas là, clique sur *Media Pool*, tout en haut à gauche.

## 5. Importe trois clips et règle la cadence

La cadence est le nombre d'images par seconde. Celle du projet se fixe avec le premier import : ensuite, ce réglage est bloqué. [Manuel Resolve 21, p. 144](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf) Tu t'es trompé ? Rien n'est perdu : *File > New Timeline*, puis *Use Custom Settings*, crée une timeline avec sa propre cadence. [Manuel Resolve 21, p. 697 et 861](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf)

Clique sur **Import Media**, en haut du Media Pool, et sélectionne tes trois vidéos. Si Resolve propose de changer la cadence du projet, clique sur **Change** : il prend celle de tes clips. [Manuel Resolve 21, p. 673](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf)

- **Tu dois voir** : trois vignettes à gauche. Un double-clic sur l'une d'elles l'affiche dans l'écran.
- **Si ça ne marche pas** : si un clip n'apparaît pas, ou joue le son sans l'image, son format n'est sans doute pas lu par ta version. Essaie un autre clip, puis lis [Resolve ne lit pas mes fichiers](/depannage#fichiers-non-lus).

## 6. Pose les clips bout à bout

Sélectionne le premier clip, puis clique sur le bouton *Append*, sous le Media Pool. Fais pareil avec les deux autres. [Manuel Resolve 21, p. 716 à 721](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf)

::map{page="cut" zones="edits"}

- **Tu dois voir** : trois blocs qui se suivent dans la timeline. Appuie sur **Espace** : la vidéo se lit.
- **Si ça ne marche pas** : passe la souris sur les boutons sans cliquer, leur nom s'affiche. En cas d'erreur, Cmd + Z sur Mac ou Ctrl + Z sous Windows annule.

## 7. Enlève un morceau

Trouve un passage inutile. Place la tête de lecture (la ligne verticale) à l'endroit où il commence, puis clique sur l'icône des ciseaux (*Split Clips*), à l'extrême gauche des boutons de montage, sous le Media Pool. [Manuel Resolve 21, p. 744](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf) Recommence là où il finit. Clique sur le morceau du milieu et appuie sur **Suppr**.

- **Tu dois voir** : le morceau disparaît et la suite se rapproche toute seule. [Manuel Resolve 21, p. 746](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf)
- **Si ça ne marche pas** : si tout le clip part, tu n'avais coupé qu'une fois. Annule et coupe aussi l'autre côté.

## 8. Enregistre le projet

Fais Cmd + S sur Mac, Ctrl + S sous Windows.

- **Tu dois voir** : rien de spécial, c'est normal. Ton projet se retrouvera dans le *Project Manager* à la prochaine ouverture.
- **À savoir** : le projet n'est pas la vidéo. Il contient tes coupes et des liens vers tes fichiers. [Manuel Resolve 21, p. 77](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf) Ne déplace pas les trois vidéos d'origine.

## 9. Exporte

Ouvre le menu **File > Quick Export**. Choisis **H.264 Master**, puis clique sur **Export**. Choisis le *Bureau* comme dossier, écris un nom et clique sur **Save**. [Manuel Resolve 21, p. 811](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf)

- **Tu dois voir** : une barre de progression, puis plus rien quand c'est fini.
- **Si ça ne marche pas** : si le menu est grisé, clique d'abord dans la timeline. Si l'export s'arrête en route, vérifie la place libre sur le disque.

## 10. Retrouve ton fichier et regarde-le

Ouvre ton Bureau et double-clique sur la vidéo.

- **Tu dois voir** : tes trois clips, avec le son, sans le passage enlevé.
- **Si ça ne marche pas** : si tu ne trouves rien, cherche le nom du fichier avec la recherche de ton ordinateur. S'il n'existe pas, refais l'export en regardant bien le dossier choisi.

Envoie ce fichier à quelqu'un, ou regarde-le sur ton téléphone. Il est moche ? Aucune importance : tu connais maintenant tout le trajet, du rush au fichier.

## Contrôle

- [ ] Resolve s'ouvre et mon projet est dans la liste
- [ ] Mes trois clips se suivent dans la timeline
- [ ] J'ai enlevé un passage et la suite s'est rapprochée
- [ ] Ma vidéo s'ouvre en dehors de Resolve, avec le son

La suite : prépare un vrai tournage avec [les cinq plans d'une scène](/montage/couverture-d-une-scene), puis monte plus vite avec [la page Cut](/montage/la-page-cut-pour-aller-vite).
