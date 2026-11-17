const fs = require('fs/promises');

fs.readFile('config.json', 'utf8')
  .then(function(datos) {
    const config = JSON.parse(datos);
    return fs.readFile(config.entrada, 'utf8').then(function(texto) {
      return { config: config, texto: texto };
    });
  })
  .then(function(resultado) {
    const lineas = resultado.texto.trim().split('\n').length;
    const informe = 'Fichero: ' + resultado.config.entrada + '\nLineas: ' + lineas + '\n';
    return fs.writeFile(resultado.config.salida, informe);
  })
  .then(function() {
    console.log('Informe creado correctamente');
  })
  .catch(function(err) {
    console.error('Error:', err.message);
  });