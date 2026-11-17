const fs = require('fs/promises');

function esperar(ms) {
  return new Promise(function(resolve) {
    setTimeout(resolve, ms);
  });
}

async function procesar() {
  try {
    const datos = await fs.readFile('config.json', 'utf8');
    const config = JSON.parse(datos);

    const texto = await fs.readFile(config.entrada, 'utf8');
    const lineas = texto.trim().split('\n').length;

    const informe = 'Fichero: ' + config.entrada + '\nLineas: ' + lineas + '\n';

    await esperar(1000);

    await fs.writeFile(config.salida, informe);
    console.log('Informe creado correctamente');
  } catch (err) {
    console.error('Error:', err.message);
  }
}

procesar();