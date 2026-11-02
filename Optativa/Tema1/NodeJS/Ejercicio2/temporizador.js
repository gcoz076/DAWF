const args = process.argv.slice(2);
const segundos = Number(args[0]);

const mensaje = args.slice(1).join(' ') || '¡Tiempo!';

if (!Number.isInteger(segundos) || segundos <= 0) {
    console.error('Uso: node temporizador.js <segundos> [mensaje]');
    process.exit(1);
}

let quedan = segundos;
console.time('Duración total');

setTimeout(() => {
    console.log('¡Ya vas por la mitad!');
}, (segundos * 1000) / 2);

const intervalo = setInterval(() => {
    quedan--;
    
    if (quedan > 0) {
        console.log(`Quedan ${quedan} s`);
    } else {
        clearInterval(intervalo);
        console.log(mensaje);
        console.timeEnd('Duración total');
    }
}, 1000);