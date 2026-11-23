const http = require('http');
const fs = require('fs');
const path = require('path');
const url = require('url');

const firmas = [];

function escaparHTML(texto) {
    return texto.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

const servidor = http.createServer((req, res) => {
    const miUrl = new URL(req.url, 'http://localhost:3000');
    const pathname = miUrl.pathname;

    console.log(`${req.method} ${req.url}`);

    if (req.method === 'GET' && pathname === '/') {
        const rutaFormulario = path.join(__dirname, 'recursos', 'formulario.html');
        fs.readFile(rutaFormulario, (err, contenido) => {
            if (err) {
                res.writeHead(500);
                res.end('Error leyendo formulario');
                return;
            }
            res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
            res.end(contenido);
        });
    } 
    else if (req.method === 'POST' && pathname === '/firmar') {
        let cuerpo = '';
        
        req.on('data', trozo => {
            cuerpo += trozo.toString();
        });
        
        req.on('end', () => {
            const params = new URLSearchParams(cuerpo);
            const nombre = params.get('nombre') ? params.get('nombre').trim() : '';
            const mensaje = params.get('mensaje') ? params.get('mensaje').trim() : '';

            if (!nombre || !mensaje || mensaje.length > 200) {
                res.writeHead(400, { 'Content-Type': 'text/html; charset=utf-8' });
                res.end('<h1>Error 400: Datos no validos</h1><a href="/">Volver</a>');
                return;
            }

            firmas.push({ nombre, mensaje, fecha: new Date() });
            
            res.writeHead(201, { 'Content-Type': 'text/html; charset=utf-8' });
            res.end(`<h1>Gracias por firmar, ${escaparHTML(nombre)}</h1><a href="/">Volver</a>`);
        });
    } 
    else if (req.method === 'GET' && pathname === '/firmas') {
        const filtroNombre = miUrl.searchParams.get('nombre');
        
        let resultado = firmas;
        if (filtroNombre) {
            resultado = firmas.filter(f => f.nombre === filtroNombre);
        }
        
        res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
        res.end(JSON.stringify(resultado, null, 2));
    } 
    else {
        res.writeHead(404, { 'Content-Type': 'text/html; charset=utf-8' });
        res.end('<h1>Error 404</h1>');
    }
});

servidor.listen(3000, () => {
    console.log('Servidor en http://localhost:3000');
});
