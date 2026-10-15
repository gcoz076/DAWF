"use strict";
class Laptop {
    constructor(modelo) {
        this.modelo = modelo;
        this.nombre = "Laptop";
        this.encendido = false;
    }
    encender() {
        this.encendido = true;
        console.log("Encendiendo la laptop " + this.modelo);
    }
    apagar() {
        this.encendido = false;
        console.log("Apagando la laptop " + this.modelo);
    }
    abrirPrograma() {
        console.log("Abriendo programa en la laptop " + this.modelo);
    }
}
class Telefono {
    constructor(marca) {
        this.marca = marca;
        this.nombre = "Teléfono";
        this.encendido = false;
    }
    encender() {
        this.encendido = true;
        console.log("Encendiendo el teléfono " + this.marca);
    }
    apagar() {
        this.encendido = false;
        console.log("Apagando el teléfono " + this.marca);
    }
    Llamada() {
        console.log("Haciendo llamada desde el teléfono " + this.marca);
    }
}
console.log("Ejercicio 5 - Interfaces");
var laptop1 = new Laptop("Dell XPS 13");
laptop1.encender();
laptop1.abrirPrograma();
laptop1.apagar();
var telefono1 = new Telefono("iPhone 13");
telefono1.encender();
telefono1.Llamada();
telefono1.apagar();
//# sourceMappingURL=Ejercicio5.js.map