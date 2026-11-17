const fs = require('fs/promises');
const pc = require('picocolors');
const notas = require('./notas');

async function main() {
  try {
    const contenido = await fs.readFile('notas.json', 'utf8');
    const lista = JSON.parse(contenido);

    for (let i = 0; i < lista.length; i++) {
      const alumno = lista[i];
      const texto = alumno.nombre + ': ' + alumno.nota;
      if (alumno.nota >= 5) {
        console.log(pc.green(texto));
      } else {
        console.log(pc.red(texto));
      }
    }

    const notaMedia = notas.media(lista);
    const listaAprobados = notas.aprobados(lista);
    const elMejor = notas.mejor(lista);

    console.log('Media:', notaMedia.toFixed(2));
    console.log('Aprobados:', listaAprobados.length);
    console.log('Mejor alumno:', elMejor.nombre);
  } catch (err) {
    console.error('Error:', err.message);
  }
}

main();