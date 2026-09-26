## Archi avec les containers .[#mid-cover-left]

[[img]]

!image(assets/photos/port-of-miami.jpg)

[[/img]]
//@ [] 00:15

## En Docker : c'est simple

!image(assets/diagrams/docker-archi.svg, Architecture Docker, 1122, 532)

/*
1 container = serveur web + PHP. On expose le port, fini.
Plus de FastCGI, de 2 images, de volume.
→ exemple : le Drupal.
*/
//@ [] 00:45

## En Kubernetes

!image(assets/diagrams/kubernetes-archi-ingress.svg, Architecture Kubernetes, 1112, 522)

/*
Même image. Trio standard : Ingress / Gateway → Service → Deployment.
Rien de spécifique : se déploie comme une app Go, Java ou Python.
*/

//@ [] 00:45

