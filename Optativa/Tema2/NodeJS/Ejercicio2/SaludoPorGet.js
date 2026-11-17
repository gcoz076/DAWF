const http = require('http');
const fs = require('fs');
const path = require('path');

const servidor = http.createServer((req, res) => {
    servidor.listen(3000, () => {
        console.log('Servidor escuchando en http://localhost:3000');
    });

    const url = new URL(req.url, `http://localhost:3000`);

    if (url.pathname === '/saludo') {
        const nombre = url.searchParams.get('nombre') || 'Desconocido';
        if (nombre) {
            res.writeHead(200, { 'Content-Type': 'text/html' });
            res.end(`<h1>¡Hola, ${nombre}!</h1>`);
        } else {
            res.writeHead(400, { 'Content-Type': 'text/html' });
            res.end('<h1>¡Hola, Desconocido!</h1>');
        }
    } else {
        res.writeHead(404, { 'Content-Type': 'text/html' });
        res.end('<h1>Página no encontrada</h1>');
    }
});