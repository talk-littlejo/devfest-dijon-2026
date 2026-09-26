## Demo

!image(assets/gifs/demo-gods.gif, Les dieux de la démo, 480, 360, gif)

/*
1. Dockerfile
2. compose build (déjà en cache : le dire)
3. compose.yaml
4. compose up → Drupal dans le navigateur

Avant : image buildée, images pullées, Drupal installé
(pas de `down` : la base n'est pas persistée), zoom terminal.
Plan B : les 2 slides suivantes.
*/

//@ [] 00:45

## Le Dockerfile .[#split]

[[left]]

<div class="asciinema" data-cast="assets/casts/frankenphp-dockerfile.cast" data-loop></div>

[[/left]]

[[right]]

- **multi-stage** builds
- **base** : image officielle
  et extensions PHP
  - surtout pas la version Alpine
- **build** : `composer install`
- **runtime** : l'app,
  rien d'autre

[[/right]]

/*
Récap en vidéo : vim parcourt les étapes, puis docker build (tout en cache).
- base : image officielle + extensions en 1 ligne
- build : composer install
- runtime : uniquement le résultat
Prod : ne pas tourner en root (doc FrankenPHP).
*/
//@ [] 00:45

## Pour tester : compose.yaml .[#split]

[[left]]

<div class="asciinema" data-cast="assets/casts/frankenphp-compose.cast" data-loop data-overlay="assets/screenshots/drupal-demo.avif" data-overlay-from="18" data-overlay-to="24.6" data-overlay-in=".split > .right"></div>

[[/left]]

[[right]]

- config par **variables d'env**
- `docker compose up`
- logs **JSON** sur stdout

<p class="caption">github.com/littlejo/frankenphp-drupal</p>

[[/right]]

/*
Récap en vidéo : compose.yaml dans vim, puis docker compose up
(à ~18 s : capture de Drupal par-dessus les logs des requêtes).
- SERVER_ROOT : web/ de Drupal
- SERVER_NAME ":80" : HTTP simple, TLS géré par l'Ingress
- CADDY_SERVER_EXTRA_DIRECTIVES : bout de Caddyfile (logs JSON)
Repo à cloner. En prod : même image sur K8s.
*/
//@ [] 00:45
