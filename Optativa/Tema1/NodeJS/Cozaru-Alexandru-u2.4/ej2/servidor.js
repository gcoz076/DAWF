const http = require('http');
const fs = require('fs');
const path = require('path');

const tipos = {
    '.html': 'text/html; charset=utf-8',
    '.css': 'text/css; charset=utf-8'
};

const rutas = {
    '/': 'index.html',
    '/contacto': 'contacto.html',
    '/estilos.css': 'estilos.css'
};

const servidor = http.createServer((req, res) => {
    console.log(`${req.method} ${req.url}`);

    let fichero = rutas[req.url];
    let codigo = 200;

    if (!fichero) {
        fichero = '404.html';
        codigo = 404;
    }

    const rutaAbsoluta = path.join(__dirname, 'paginas', fichero);
    const extension = path.extname(rutaAbsoluta);
    const contentType = tipos[extension] || 'text/plain';

    fs.readFile(rutaAbsoluta, (err, contenido) => {
        if (err) {
            res.writeHead(500, { 'Content-Type': 'text/plain; charset=utf-8' });
            res.end('500: Error interno del servidor al leer el fichero');
            return;
        }
        res.writeHead(codigo, { 'Content-Type': contentType });
        res.end(contenido);
    });
});

servidor.listen(3000, () => {
    console.log('Servidor en http://localhost:3000');
});
