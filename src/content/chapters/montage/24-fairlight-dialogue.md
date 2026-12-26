---
title: "Nettoyer une voix dans Fairlight"
seoTitle: "Nettoyer une voix dans Fairlight, version gratuite"
description: "Une chaîne pas à pas, le bruit d'abord, avec des repères à l'oreille et aux mesures, en version gratuite."
slug: "nettoyer-une-voix-dans-fairlight"
guide: "editing"
track: "Resolve pas à pas"
order: 24
level: 2
updated: "2026-12-26"
---

Une voix claire, régulière d'une phrase à l'autre et à un volume mesuré : voilà ce que tu vas obtenir, étape par étape. Exerce-toi sur trente secondes de ta propre voix, enregistrées dans une chambre : tu y trouveras sûrement un léger souffle et des « s » qui sifflent. Pour écrire et enregistrer, vois [la voix off](/montage/la-voix-off-et-la-parole).

![Ordre du traitement par défaut dans Fairlight](diagram:fairlight-voice-path)

## Gratuit ou Studio

Toute la chaîne ci-dessous se fait en version gratuite, *Dialogue Leveler* compris. [Blackmagic, fonctions Studio](https://documents.blackmagicdesign.com/SupportNotes/DaVinci_Resolve_Studio_Features.pdf) *Voice Isolation*, *Dialogue Separator* et *Audio Assistant* demandent Studio. [Manuel Resolve 21, p. 3982](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf) [Manuel Resolve 21, p. 4045](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf) [Manuel Resolve 21, p. 4093](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf)

## Avant de traiter

1. Écoute la voix au casque, en entier, et note ce qui gêne : souffle, ronflement, sifflement, volume inégal, écho.
2. L'écho d'une pièce ne se retire pas proprement avec ces outils. S'il est fort, réenregistre : Maxime recommande de se mettre sous une couette. [Pile et Face 2:46](https://youtu.be/X7E95hAIJ3M?t=166)
3. Monte d'abord : retire les silences, les hésitations et les bruits de bouche sur la page Edit.
4. Clique sur la page **Fairlight** dans la barre du bas. Les pistes sont en haut, le mixeur à droite : une tranche par piste.

**Le mixeur n'apparaît pas ?** Affiche-le par le bouton *Mixer* de la barre du haut. [Manuel Resolve 21, p. 3818](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf)

::map{page="fairlight" zones="toolbar,mixer,headers,timeline"}

## 1. Égaliser les niveaux des clips

1. Sélectionne tous les clips de la piste voix.
2. Clic droit, *Normalize Audio Levels*.
3. Choisis un mode de **sonie** (*loudness*), comme *BS.1770-4*, et une référence de **−18 LUFS**, un point de départ pour le web.
4. Mets *Set Level* sur *Independent*, pour que chaque clip soit réglé à part. Valide.

La sonie mesure le volume **perçu**. Les clips s'accordent donc à l'oreille, même si leurs pics diffèrent. C'est un réglage de volume, sans aucune dynamique. **Un clip touche le haut du mètre ?** Baisse la référence.

**Et le mode *True Peak* ?** Il aligne le pic le plus haut de chaque clip. Un « p » qui claque suffit alors à laisser toute la phrase trop basse. Garde-le pour empêcher un clip de saturer, pas pour accorder des phrases. [Manuel Resolve 21, p. 3997 et 3998](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf) **Une phrase reste faible ?** Elle est faible au milieu d'un clip fort : coupe-la et normalise-la à part.

## 2. Retirer le bruit

Le bruit d'abord : tout ce qui remonte ensuite les passages faibles le remonterait aussi. Le manuel conseille le même ordre. [Manuel Resolve 21, p. 4015](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf)

1. Dans la tranche de la piste, sous *Effects*, clique sur **+**.
2. Choisis *Fairlight FX > Noise Reduction*. [Manuel Resolve 21, p. 4014](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf)
3. Choisis le préréglage *De-Hiss* (souffle), ou *De-Rumble* (grondement).
4. Coche *Listen to Noise Only* : tu n'entends que ce qui est retiré.
5. Si tu reconnais des syllabes, baisse *Sensitivity* ou *Threshold*.
6. Décoche, réécoute la voix. [Manuel Resolve 21, p. 4121 et 4122](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf)

**La voix sonne métallique ou sous l'eau ?** Réduction trop forte : baisse *Dry/Wet*.

**Un bourdonnement fixe ?** Ajoute *De-Hummer*, sur 50 Hz, la fréquence du réseau électrique en France. *Listen to Hum only* permet de vérifier. [Manuel Resolve 21, p. 4102](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf)

## 3. Lisser avec Dialogue Leveler

1. Clique sur l'en-tête de la piste voix, puis ouvre l'*Inspector*, onglet *Audio*.
2. Active *Dialogue Leveler* (un réglage de piste, les *Track FX*). [Manuel Resolve 21, p. 3985](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf)
3. Garde le préréglage *Allow wider dynamics*, celui par défaut.
4. Coche *Lift Soft Dialogue*, que le manuel juge souvent le plus utile : il remonte les phrases basses. [Manuel Resolve 21, p. 4092](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf)

À l'oreille : les mots de fin de phrase sont enfin audibles. Dans la tranche, *Dialogue Leveler* passe toujours avant les effets ajoutés avec **+**. [Manuel Resolve 21, p. 4011](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf) Réécoute donc ta réduction de bruit une fois qu'il est actif. **Le souffle monte entre les phrases ?** Essaie *Background Reduction*, ou décoche *Lift Soft Dialogue*. [Manuel Resolve 21, p. 4093](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf)

## 4. Calmer les « s »

1. Ajoute *De-Esser* par **+**, après la réduction de bruit.
2. Coche *Listen to Ess Only*.
3. Tourne *Target Frequency* jusqu'à entendre surtout les sifflantes. Le manuel les situe souvent entre 5 et 8 kHz. [Manuel Resolve 21, p. 4101](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf)
4. Monte *Amount* peu à peu, décoche l'écoute isolée.

**Ça zozote ?** Trop de *Amount*.

## 5. Couper les graves, puis égaliser

1. Avec le bouton *Effects Order* de la tranche, place *EQ* avant *Dynamics*. [Manuel Resolve 21, p. 4015](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf)
2. Double-clique sur le petit graphe *EQ* de la tranche. [Manuel Resolve 21, p. 4022](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf)
3. Active la bande 1, coupée par défaut, et choisis *High Pass* (coupe-bas) vers 80 Hz. [Manuel Resolve 21, p. 4024](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf)
4. Voix sourde : baisse un peu vers 200 à 400 Hz.
5. Manque de clarté : monte un peu vers 3 à 5 kHz.

Ces fréquences sont des points de départ, à régler à l'oreille.

**Pourquoi changer l'ordre ?** Par défaut, une tranche traite les effets, puis *Dynamics*, puis *EQ*. Les graves inutiles, un pas ou un camion, feraient alors réagir le compresseur. Les deux ordres existent : garde celui d'usine si tu égalises beaucoup, car l'égaliseur change aussi la réaction du compresseur.

## 6. Compresser

Un compresseur réduit l'écart entre les sons forts et faibles. Il ne règle pas les aigus.

1. Double-clique sur le petit graphe *Dynamics* de la tranche. [Manuel Resolve 21, p. 4017](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf)
2. Active *Compressor*.
3. Ratio entre **2,5:1** et **3:1**, les valeurs que le manuel dit courantes pour les dialogues. [Manuel Resolve 21, p. 4020](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf)
4. Lis le passage le plus fort et baisse *Threshold* jusqu'à voir une réduction sur les seuls pics.
5. Rattrape le volume perdu avec *Makeup Gain*.
6. Active *Limiter* pour bloquer les pics restants. [Manuel Resolve 21, p. 4022](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf)

Tu préfères partir d'un réglage tout fait ? Le menu des préréglages de la fenêtre en propose. [Manuel Resolve 21, p. 4018](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf) Maxime les essaie un par un et compare. [Pile et Face 10:41](https://youtu.be/X7E95hAIJ3M?t=641) **La voix est plate et fatigante ?** Trop de compression : remonte *Threshold*.

## 7. Comparer, puis mesurer

**Attention au piège.** Le bouton *Effects In* de la tranche ne coupe que les effets ajoutés avec **+**. *Dialogue Leveler*, *Dynamics* et *EQ* restent actifs. [Manuel Resolve 21, p. 4016](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf) Pour un vrai avant et après, désactive aussi chacun des trois.

1. Boucle un passage (Cmd + /, Ctrl + / sous Windows) et compare.
2. Dans *Project Settings*, *General Options*, règle *Target Loudness level* sur **−14 LUFS**. Les LUFS mesurent le volume perçu. [Manuel Resolve 21, p. 4135](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf)
3. Lis toute la vidéo, voix et musique, et regarde la valeur *Integrated* du mètre de sonie. [Manuel Resolve 21, p. 4136](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf)
4. Ajuste les faders, puis recommence la mesure.
5. Vérifie que le mètre *Control Room* n'indique pas plus de **−1 dBTP** en vrai pic (*true peak*), un repère tiré de la norme EBU R 128. [Manuel Resolve 21, p. 4134](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf)

Le manuel donne −14 LUFS pour YouTube. [Manuel Resolve 21, p. 4044](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf) YouTube ne publie pas ce chiffre dans son aide : prends-le comme un usage. Pour la télévision ou un festival, la cible change : voir [livrer](/etalonnage/livrer-web-client-festival).

## Erreurs fréquentes

| Ce que tu entends | Cause probable | Remède |
|---|---|---|
| Voix métallique | Réduction de bruit trop forte | Baisse *Dry/Wet* |
| Souffle qui enfle entre les phrases | Compression ou Leveler qui remonte le bruit | Réduis-les, ou traite le bruit avant |
| Le « avant » sonne déjà traité | *Effects In* seul | Désactive aussi Leveler, Dynamics et EQ |
| Saturation dans les éclats | Trop de gain après compression | Baisse *Makeup Gain*, limiteur actif |
| La voix se noie sous la musique | Musique trop forte | Baisse la musique plutôt que de pousser la voix |

## Contrôle

- [ ] La voix est montée, puis normalisée en sonie
- [ ] Le bruit et les graves inutiles partent avant la compression
- [ ] Aucune syllabe mangée par la réduction de bruit
- [ ] Les « s » ne piquent pas au casque
- [ ] La sonie est mesurée sur la vidéo entière
- [ ] La voix reste claire sur un téléphone, à faible volume
