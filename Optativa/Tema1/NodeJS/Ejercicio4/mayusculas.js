const fs = require('fs');

process.stdout.write('¿Qué fichero quieres copiar?: ');

process.stdin.once('data', (respuesta) => {
    const origen = respuesta.toString().trim();
    const destino = `MAYUS-${origen}`;
    
    const lectura = fs.createReadStream(origen, 'utf8');
    const escritura = fs.createWriteStream(destino);
    
    let bytesLeidos = 0;

    lectura.on('error', (err) => {
        console.error(err.message);
        process.exit(1);
    });

    lectura.on('data', (chunk) => {
        bytesLeidos += Buffer.byteLength(chunk);
        escritura.write(chunk.toUpperCase());
    });

    lectura.on('end', () => {
        escritura.end();
    });

    escritura.on('finish', () => {
        console.log(`Creado ${destino} (${bytesLeidos} bytes)`);
        process.exit();
    });
});