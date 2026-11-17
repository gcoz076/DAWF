const os =require('os');
const path = require('path');
const fs = require('fs');

const ruta = path.join(__dirname, 'ficha.txt');
const texto = "id: ${crypto.randomUUID()}" +
 "fecha: ${new Date().toLocaleString()}" +
 "usuario: ${os.userInfo().username}";

fs.writeFile(ruta, texto, (err) => {
    if (err) {
        console.error('Error al escribir el archivo:', err);
    } else {
        console.log('Archivo escrito correctamente en', ruta);
    }
});