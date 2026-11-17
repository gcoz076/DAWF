import fs from 'fs/promises';
import pc from 'picocolors';
import { media, aprobados, mejor } from './notas.mjs';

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

    console.log('Media:', media(lista).toFixed(2));
    console.log('Aprobados:', aprobados(lista).length);
    const m = mejor(lista);
    console.log('Mejor alumno:', m ? m.nombre : 'Ninguno');
  } catch (err) {
    console.error('Error:', err.message);
  }
}

main();