## Brève histoire de l'hébergement des sites PHP .[#mid-cover-left]

[[img]]

!image(assets/photos/ibm-pc-5150.jpg)

[[/img]]

Un brin caricatural

//@ [] 00:15

## Années 90 : CGI

!image(assets/diagrams/cgi.svg, CGI, 1200, 705)

/*
1 requête = 1 processus PHP lancé puis tué.
OK à faible trafic, ruineux quand le site grossit.
*/
//@ [] 00:45

## Années 2000 : FastCGI

!image(assets/diagrams/fcgi.svg, FastCGI, 1100, 753)

/*
Pool de processus PHP déjà démarrés.
nginx → socket Unix (ou TCP :9000) → PHP-FPM.
FPM = FastCGI Process Manager : gère le pool selon la charge.
→ nos 2 briques.
*/
//@ [] 00:45

## Années 2010 : **toujours** FastCGI

!image(assets/diagrams/fcgi.svg, FastCGI, 1100, 753)

/*
(pause) Oui, même slide.
20 ans sans bouger. FPM intégré à PHP 5.3.3 (2010).
*/
//@ [] 00:15

## Années 2020

**70 %** des sites web en PHP

🐛 failles ↑ → 🔄 mettre à jour **souvent** → 🤖 **automatiser** → 📦 containers

!image(assets/gifs/this-is-fine.gif, This is fine, 480, 360, gif)

/*
~70 % des sites (langage serveur connu, W3Techs).
LLM → plus de failles → mettre à jour souvent → automatiser.
Rebuild + redeploy = containers.
*/
//@ [] 00:45
