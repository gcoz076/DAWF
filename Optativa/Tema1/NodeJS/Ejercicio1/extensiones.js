const fs = require('fs');
const path = require('path');

const directorio = process.argv[2] || __dirname;
const ficheros = fs.readdirSync(directorio);
const conteo = {};

ficheros.forEach(fichero => {
    let extension = path.extname(fichero);
    
    if (extension === '') {
        extension = '(sin extensión)';
    }
    
    conteo[extension] = (conteo[extension] || 0) + 1;
});

console.table(conteo);