---
title: "Mixer dans Fairlight"
seoTitle: "Mixage DaVinci Resolve : bus, automation et livraison"
description: "Des voix nettoyées au mix final : ambiances, bruitages, musique, bus, automation, niveaux de livraison et contrôle au casque puis sur téléphone."
slug: "mixer-dans-fairlight"
guide: "editing"
track: "Resolve pas à pas"
order: 42
level: 2
updated: "2026-12-26"
---

Au bout de ce chapitre, ta scène a un son qui tient : des voix devant, une pièce qui existe, des gestes qu'on entend et une musique qui sait se retirer. Prenons la scène du piano de [monter une scène de fiction](/montage/monter-une-scene-de-fiction) : Inès, Sam, une tasse, des pas et quelques notes.

Un **mix** règle les sons les uns par rapport aux autres. Nettoyer vient avant, et se fait dans [nettoyer une voix dans Fairlight](/montage/nettoyer-une-voix-dans-fairlight). Commence quand le montage image ne bouge plus.

## Gratuit ou Studio

Le mixeur, les bus multiples et l'automation sont dans la version gratuite. [Blackmagic, fonctions Studio](https://documents.blackmagicdesign.com/SupportNotes/DaVinci_Resolve_Studio_Features.pdf) L'assistant de mixage automatique, *AI Audio Assistant*, demande Studio. [Manuel Resolve 21, p. 4045](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf)

## 1. Ranger les pistes

Une piste par famille de son, nommée : *Inès*, *Sam*, *Pièce*, *Gestes*, *Piano*. Un clip d'ambiance égaré sur une piste de voix subira les réglages de la voix.

- **Ambiance** : le [son de la pièce](/glossaire/son-d-ambiance-seul), continu sous toute la scène, avec des fondus au début et à la fin. Elle cache les coupes entre les prises.
- **Bruitages** (*foley*) : la tasse posée, les pas d'Inès. Cale chacun sur l'image où le contact se voit.
- **Musique** : entre tard. Ici, après le dernier « Chez des gens bien ».

## 2. Créer les bus

Un **bus** rassemble plusieurs pistes sur une seule tranche du mixeur. Tu règles toutes les voix d'un geste, sans toucher à leur équilibre entre elles.

![Cinq pistes rangées dans quatre bus qui alimentent la sortie principale](diagram:mix-buses)

1. Page Fairlight, menu *Fairlight > Bus Format*.
2. Avec *Add Bus*, crée quatre bus stéréo : *Voix*, *Ambiance*, *Effets*, *Musique*. Garde *Bus 1* et renomme-le *Main*. Valide. [Manuel Resolve 21, p. 3880](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf)
3. Ouvre *Fairlight > Bus Assign*. Sélectionne la sortie (*Out*) de *Main* et clique sur *Unassign All* : les pistes ne l'alimentent plus en direct.
4. Envoie chaque piste dans son bus, puis les quatre bus dans *Main*. [Manuel Resolve 21, p. 3883 et 3884](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf)

**Un son reste présent quand tu coupes son bus ?** Sa piste va encore directement dans *Main*.

## 3. Équilibrer, dans cet ordre

Coupe d'abord les bus autres que *Voix*, avec leur bouton *Mute*.

1. **Voix seules.** Toutes les répliques doivent se comprendre sans toucher au volume. Un mot trop fort se corrige sur le clip, pas avec le fader du bus.
2. **Ambiance.** Monte son fader depuis le silence jusqu'à ce que la pièce apparaisse, puis baisse un peu.
3. **Effets.** La tasse s'entend, sans voler la réplique.
4. **Musique.** En dernier, sous les voix.

Les repères de niveaux de départ sont dans [musique et sound design](/montage/musique-et-sound-design).

Le **panoramique** place un son entre gauche et droite, avec le réglage *Pan* de la tranche. Garde les voix au centre. Un bruitage peut pencher légèrement du côté où on le voit. [Manuel Resolve 21, p. 4027](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf) Si le son saute d'une oreille à l'autre à chaque contrechamp, reviens au centre.

## 4. Écrire l'automation

L'**automation** fait bouger un réglage tout seul pendant la lecture. Ici : le son de la pièce monte un peu pendant le long silence, puis s'efface quand le piano entre.

1. Active le bouton *Toggle Automation*, à droite des commandes de lecture. Les bus deviennent visibles dans la timeline. [Manuel Resolve 21, p. 4050](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf)
2. Dans l'en-tête de la piste, ouvre la liste qui affiche *None* et choisis le fader. Agrandis la piste si la liste manque.
3. Option + clic (Alt sous Windows) sur la ligne pose un point. Pose-en quatre : début de la montée, haut, début de la descente, bas.
4. Fais glisser les points. Le niveau change en pente entre deux points. [Manuel Resolve 21, p. 4051 à 4053](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf)

**Tu ne peux plus copier ni supprimer un clip ?** Tu es encore dans la vue d'automation : ces commandes agissent alors sur les points. F4 bascule entre les deux vues. [Manuel Resolve 21, p. 4051 et 4053](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf)

Pour une musique qui doit baisser sous une voix pendant dix minutes, le *Ducker* le fait sans points à la main. Son réglage est dans [monter un vlog](/montage/monter-un-vlog).

## 5. Sortir au bon niveau

Le niveau attendu dépend de la destination. Web, télévision et festival sont comparés dans [livrer](/etalonnage/livrer-web-client-festival). Choisis-le avant de mesurer.

1. Règle *Project Settings > General Options > Target Loudness level* sur la cible. [Manuel Resolve 21, p. 4044](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf)
2. Lis tout le film et relève la valeur *Integrated*, le volume perçu sur la durée. Le mètre *Control Room* affiche la crête réelle. [Manuel Resolve 21, p. 4134 à 4136](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf)
3. Trop fort ou trop faible ? Bouge le fader de *Main*, pas les quatre bus, et relis depuis le début.

Pour une livraison qui demande des **stems**, c'est-à-dire une version séparée de chaque famille : *Timeline > Bounce Mix to Track* crée un nouveau son à partir des bus que tu choisis. [Manuel Resolve 21, p. 4045](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf) Sur la page Deliver, l'onglet *Audio* permet aussi d'exporter plusieurs bus par *Output Track*. [Manuel Resolve 21, p. 4206](https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_21_Reference_Manual.pdf)

## 6. Contrôler au casque, puis au téléphone

1. **Casque**, du début à la fin, sans regarder : clics aux coupes, trous dans l'ambiance, souffle qui change d'un plan à l'autre.
2. **Casque, volume bas** : chaque réplique reste compréhensible.
3. **Exporte**, envoie le fichier sur un téléphone et écoute par son haut-parleur. Les graves disparaissent presque : un grondement qui portait la tension n'existe peut-être plus.
4. Note les timecodes, corrige, exporte de nouveau.

## Erreurs fréquentes

| Ce que tu entends | Cause probable | Remède |
|---|---|---|
| La pièce s'éteint entre deux répliques | Ambiance absente ou trouée | Un son de pièce continu sous la scène |
| Tout monte d'un coup | Piste envoyée dans son bus et dans *Main* | Retire l'envoi direct |
| La musique pompe | Ducker trop fort | Réduis *Duck Amount* |
| La voix disparaît au téléphone | Musique ou ambiance trop proche | Baisse-les, puis réécoute |
| Un bruitage sonne collé | Il est sec, la voix a l'écho de la pièce | Baisse-le et glisse-le sous l'ambiance |

## Contrôle

- [ ] Chaque piste passe par un seul bus
- [ ] Les voix se comprennent sans la musique ni l'image
- [ ] L'ambiance ne s'arrête jamais sans raison
- [ ] La valeur *Integrated* a été lue sur le film entier
- [ ] L'export a été écouté au casque et sur un téléphone
