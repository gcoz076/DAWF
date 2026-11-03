const EventEmitter = require('events');

class Semaforo extends EventEmitter {
    constructor(ms) {
        super();
        const colores = ['verde', 'ámbar', 'rojo'];
        let indice = 0;

        this.intervalo = setInterval(() => {
            indice = (indice + 1) % colores.length;
            const color = colores[indice];
            
            this.emit('cambio', color);
            
            if (color === 'rojo') {
                this.emit('rojo');
            }
        }, ms);
    }

    parar() {
        clearInterval(this.intervalo);
        this.emit('parado');
    }
}

module.exports = Semaforo;