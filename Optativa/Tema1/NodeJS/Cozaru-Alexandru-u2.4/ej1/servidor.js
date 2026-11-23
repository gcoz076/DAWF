const http = require('http');

const servidor = http.createServer((req, res) => {
    console.log(`${req.method} ${req.url}`);
    res.setHeader('Content-Type', 'text/html; charset=utf-8');

    if (req.url === '/') {
        res.writeHead(200);
        res.end('<h1>Inicio</h1><p><a href="/sobre-mi">Sobre mí</a> | <a href="/aficiones">Aficiones</a> | <a href="/hora">Hora</a></p>');
    } else if (req.url === '/sobre-mi') {
        res.writeHead(200);
        res.end('<h1>Sobre mí</h1><p>Me llamo Estudiante y esta es mi presentación. Lleva tildes y eñes ñ.</p>');
    } else if (req.url === '/aficiones') {
        res.writeHead(200);
        res.end('<h1>Mis aficiones</h1><ul><li>Leer</li><li>Programar</li><li>Cine</li></ul>');
    } else if (req.url === '/hora') {
        res.writeHead(200);
        res.end(`<h1>Hora actual</h1><p>Son las ${new Date().toLocaleTimeString('es-ES')}</p>`);
    } else {
        res.writeHead(404);
        res.end('<h1>Error 404: la ruta no existe</h1><p><a href="/">Volver a inicio</a></p>');
    }
});

servidor.listen(3000, () => {
    console.log('Servidor en http://localhost:3000');
});
