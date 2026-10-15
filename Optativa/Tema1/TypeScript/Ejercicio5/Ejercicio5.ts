interface IDispElectronico {
    nombre: string;
    encendido: boolean;

    encender(): void;
    apagar(): void;
}

class Laptop implements IDispElectronico {
    nombre: string;
    encendido: boolean;
    modelo: string;

    constructor(modelo: string) {
        this.modelo = modelo;
        this.nombre = "Laptop";
        this.encendido = false;
    }

    encender(): void {
        this.encendido = true;
        console.log("Encendiendo la laptop " + this.modelo);
    }

    apagar(): void {
        this.encendido = false;
        console.log("Apagando la laptop " + this.modelo);
    }

    abrirPrograma(): void {
        console.log("Abriendo programa en la laptop " + this.modelo);
    }
}

class Telefono implements IDispElectronico {
    nombre: string;
    encendido: boolean;
    marca: string;

    constructor(marca: string) {
        this.marca = marca;
        this.nombre = "Teléfono";
        this.encendido = false;
    }

    encender(): void {
        this.encendido = true;
        console.log("Encendiendo el teléfono " + this.marca);
    }

    apagar(): void {
        this.encendido = false;
        console.log("Apagando el teléfono " + this.marca);
    }

    Llamada(): void {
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