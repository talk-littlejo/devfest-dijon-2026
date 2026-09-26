## Et les autres langages ?

<table class="langs">
<tr><th>Langage</th><th>Serveur applicatif</th><th>HTTP intégré</th></tr>
<tr class="php"><td>PHP</td><td>PHP-FPM</td><td>❌</td></tr>
<tr><td>Java</td><td>Spring Boot, Quarkus</td><td>✅</td></tr>
<tr><td>Python</td><td>Uvicorn</td><td>✅</td></tr>
<tr><td>Node.js</td><td>runtime Node.js</td><td>✅</td></tr>
<tr><td>Go</td><td>net/http</td><td>✅</td></tr>
<tr><td>Rust</td><td>Actix Web, Axum</td><td>✅</td></tr>
<tr><td>.NET</td><td>Kestrel</td><td>✅</td></tr>
<tr><td>Ruby</td><td>Puma</td><td>✅</td></tr>
</table>

/*
(laisser lire)
Les autres embarquent leur serveur HTTP : container = app qui écoute sur un port.
Seul PHP gardait web + FPM…
*/
//@ [] 00:45

## Et les autres langages ?

<table class="langs">
<tr><th>Langage</th><th>Serveur applicatif</th><th>HTTP intégré</th></tr>
<tr class="php"><td>PHP</td><td>PHP-FPM</td><td>❌</td></tr>
<tr><td>Java</td><td>Spring Boot, Quarkus</td><td>✅</td></tr>
<tr><td>Python</td><td>Uvicorn</td><td>✅</td></tr>
<tr><td>Node.js</td><td>runtime Node.js</td><td>✅</td></tr>
<tr><td>Go</td><td>net/http</td><td>✅</td></tr>
<tr><td>Rust</td><td>Actix Web, Axum</td><td>✅</td></tr>
<tr><td>.NET</td><td>Kestrel</td><td>✅</td></tr>
<tr><td>Ruby</td><td>Puma</td><td>✅</td></tr>
<tr class="franken"><td>PHP</td><td>FrankenPHP</td><td>✅</td></tr>
</table>

/*
… jusqu'à FrankenPHP : 1 image, 1 port, 1 processus.
*/
//@ [] 00:15

## Containeriser ≠ **transposer**

/*
Leçon du REX : ne pas copier l'archi du serveur (nginx + FPM).
C'est ça qui crée volume partagé, versions désalignées, 2 processus.
Containeriser = droit de remettre l'archi en cause.
*/
//@ [] 00:45
