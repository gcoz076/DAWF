const http = require('http');
const os = require('os');
const crypto = require('crypto');

const puerto = process.env.PORT || 3000;

const servidor = http.createServer((req, res) => {
    console.log(`${req.method} ${req.url}`);

    if (req.url === '/') {
        res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
        res.end('<h1>Servidor de 2º DAM</h1><p>Prueba a visitar /info o /dado</p>');
    } else if (req.url === '/info') {
        res.writeHead(200, { 'Content-Type': 'application/json' });
        const datos = {
            os: os.type(),
            cpus: os.cpus().length,
            node: process.version
        };
        res.end(JSON.stringify(datos));
    } else if (req.url === '/dado') {
        res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
        const numero = crypto.randomInt(1, 7);
        res.end(`<h1>Has sacado un ${numero}</h1>`);
    } else {
        res.writeHead(404, { 'Content-Type': 'text/html; charset=utf-8' });
        res.end('<h1>404 - Página no encontrada</h1>');
    }
});

servidor.listen(puerto, () => {
    console.log(`Servidor en http://localhost:${puerto}`);
});