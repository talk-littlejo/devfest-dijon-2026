## Que met-on dans ces containers ? .[sbs]

<div class="layers">
<div>!image(assets/diagrams/containers-content-0.svg, Arborescence d'une app PHP, 1100, 619)</div>
<div class="step">!image(assets/diagrams/containers-content-1.svg, PHP-FPM a besoin du code PHP, 1100, 619)</div>
<div class="step">!image(assets/diagrams/containers-content-2.svg, Le serveur HTTP sert les statiques, 1100, 619)</div>
<div class="step">!image(assets/diagrams/containers-content-3.svg, public/ est nécessaire aux deux, 1100, 619)</div>
</div>
//@ [] 00:45

/*
App PHP : public/ + code (src/, vendor/).
[clic] code PHP → container PHP-FPM.
[clic] statiques → container web (FPM ne les sert jamais).
[clic] piège : nginx doit voir index.php, et tout partage public/.
→ impossible de couper en deux.
*/

## Et avec un vrai Drupal ?

!image(assets/diagrams/drupal-content.svg, Avec Drupal tout web/ est nécessaire aux deux containers, 1100, 619)
//@ [] 00:30

/*
Cas réel : c'est pire.
- CSS/JS rangés DANS core/, modules/, themes/, à côté du PHP
- files/ écrit par Drupal à l'exécution (uploads, CSS/JS agrégés)
→ tout web/ dans les deux, + volume partagé obligatoire.
*/

## Que met-on dans ces containers ?

Par simplification: on va avoir le même contenu sur les deux containers

!image(assets/gifs/twins.gif, Des copies identiques, 480, 360, gif)
//@ [] 00:15


## Solution 1 : un volume partagé .[tagged sbs]

!image(assets/diagrams/2-containers-archi-volume.svg, Volume partagé, 1100, 584)
//@ [] 00:45

<p class="tags"><span class="step tag con">⚠️ qui met à jour le volume ?</span><span class="step tag con">⚠️ état hors de l'image</span></p>

/*
Code + statiques dans un volume commun.
- qui met à jour le volume, en même temps que les images ?
- en Kubernetes : rien de propre.
Contraire au principe : pull, start new, stop old.
*/

## Solution 2 : le même contenu .[tagged sbs]

!image(assets/diagrams/2-containers-archi-content.svg, Même contenu, 1100, 584)

<p class="tags"><span class="step tag con">⚠️ images dupliquées</span><span class="step tag con">⚠️ versions désalignées</span></p>

/*
Toute l'app dans les 2 images.
- images dupliquées
- au déploiement : web et FPM pas à la même version
→ « essayez avec un autre navigateur ? »
*/
//@ [] 00:45

## Solution 3 : tout dans 1 container .[tagged sbs]

!image(assets/diagrams/1-container-archi.svg, 1 container, 1100, 584)

<p class="tags"><span class="step tag pro">✅ déploiement simple</span><span class="step tag con">⚠️ logs mélangés</span><span class="step tag con">⚠️ 2 processus à superviser</span></p>

/*
Tant pis pour 1 processus = 1 container : nginx + FPM ensemble.
✅ plus de souci de déploiement (ma solution pendant longtemps)
⚠️ logs mélangés, 2 processus à superviser
→ Et si le problème, c'était l'archi elle-même ?
*/
//@ [] 00:45
