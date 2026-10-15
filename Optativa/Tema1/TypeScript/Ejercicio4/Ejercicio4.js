"use strict";
class Animal {
    constructor(nombre, edad, tipo) {
        this.nombre = nombre;
        this.edad = edad;
        this.tipo = tipo;
    }
    getNombre() {
        return this.nombre;
    }
    setNombre(nombre) {
        this.nombre = nombre;
    }
    getEdad() {
        return this.edad;
    }
    setEdad(edad) {
        this.edad = edad;
    }
    getTipo() {
        return this.tipo;
    }
    setTipo(tipo) {
        this.tipo = tipo;
    }
    hacerRuido() {
        console.log("El animal hace un ruido.");
    }
}
class Perro extends Animal {
    constructor(nombre, edad, tipo, raza) {
        super(nombre, edad, tipo);
        this.raza = raza;
    }
    getRaza() {
        return this.raza;
    }
    setRaza(raza) {
        this.raza = raza;
    }
    ladrar() {
        console.log("Guau guau");
    }
}
class Pajaro extends Animal {
    constructor(nombre, edad, tipo, puedeVolar) {
        super(nombre, edad, tipo);
        this.puedeVolar = puedeVolar;
    }
    getPuedeVolar() {
        return this.puedeVolar;
    }
    setPuedeVolar(puedeVolar) {
        this.puedeVolar = puedeVolar;
    }
    volar() {
        if (this.puedeVolar) {
            console.log("El pájaro está volando.");
        }
        else {
            console.log("Este pájaro no puede volar.");
        }
    }
}
const perro = new Perro("Toby", 5, "Perro", "Labrador");
const pajaro = new Pajaro("Piolín", 2, "Pájaro", true);
console.log(`Nombre: ${perro.getNombre()}`);
console.log(`Edad: ${perro.getEdad()}`);
console.log(`Tipo: ${perro.getTipo()}`);
console.log(`Raza: ${perro.getRaza()}`);
perro.hacerRuido();
perro.ladrar();
console.log("--------------------");
console.log(`Nombre: ${pajaro.getNombre()}`);
console.log(`Edad: ${pajaro.getEdad()}`);
console.log(`Tipo: ${pajaro.getTipo()}`);
console.log(`Puede volar: ${pajaro.getPuedeVolar()}`);
pajaro.hacerRuido();
pajaro.volar();
//# sourceMappingURL=Ejercicio4.js.map