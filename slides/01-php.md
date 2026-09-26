## Un site PHP, c'est 2 briques

!image(assets/diagrams/application-server.svg, Serveur web + serveur applicatif, 1521, 462)

/*
- statique → servi direct par nginx / Apache
- dynamique (stock, formulaire, login) → PHP-FPM génère le HTML
Archi classique, simple… sur une machine.
*/
//@ [] 00:45
