const Semaforo = require('./semaforo');

const semaforo = new Semaforo(1000);
let vecesRojo = 0;

semaforo.on('cambio', (color) => {
    console.log(color);
});

semaforo.once('rojo', () => {
    console.log('(primer rojo: ¡frena!)');
});

semaforo.on('rojo', () => {
    vecesRojo++;
    if (vecesRojo === 2) {
        semaforo.parar();
    }
});

semaforo.on('parado', () => {
    console.log('Semáforo apagado');
});