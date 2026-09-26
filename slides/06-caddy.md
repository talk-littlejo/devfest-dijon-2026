## Caddy .[#split]

[[left]]

<div class="asciinema" data-cast="assets/casts/caddy-https.cast" data-loop></div>

[[/left]]

[[right]]

- un **serveur web** écrit en **Go**
- depuis **2014** (Matt Holt)
- **TLS automatique**
- config simple : le **Caddyfile**
- logs **JSON** + métriques
  (Prometheus / OTel)

[[/right]]

/*
FrankenPHP ne réinvente pas le serveur web : il s'appuie sur Caddy.
À gauche : Caddyfile de 7 lignes → certificat Let's Encrypt tout seul.
Modulaire → on peut y brancher… PHP.
*/
//@ [] 00:45

## **Franken**PHP, techniquement

!image(assets/diagrams/frankenphp-archi.svg, Un seul binaire, 1280, 720)

/*
Moteur PHP = Zend Engine (C) + pont C ↔ Go.
→ UN binaire : Caddy + moteur PHP (comme eBPF : du C dans du Go).
C'est la clé de la containerisation simple.
*/
//@ [] 00:45

## Bonus : le **worker mode**

!image(assets/diagrams/worker-mode.svg, Classique vs worker mode, 1280, 720)

/*
Classique : l'app redémarre à chaque requête.
Worker : démarre 1 fois, reste en mémoire → plus de requêtes/s.
Schéma illustratif, pas des mesures.
⚠️ l'état fuit entre requêtes (globales, singletons).
Bonus, pas le sujet.
*/
//@ [] 00:45
