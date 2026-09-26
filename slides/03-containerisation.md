## Mes exigences d'un container

* un service = un container
* taille du container
* mise à jour facile
* Must have: logs unique et standard (json)
* 12-factor

!image(assets/gifs/picky.gif, Exigeant, 480, 360, gif)
//@ [] 00:45

## Comment containeriser cela ?

**1 processus = 1 container**

!image(assets/diagrams/2-containers-archi.svg, 2 containers, 1000, 500)
//@ [] 00:45

/*
1 processus = 1 container → web et PHP-FPM séparés.
Sur le papier : idéal. Mais que met-on dedans ?
*/

