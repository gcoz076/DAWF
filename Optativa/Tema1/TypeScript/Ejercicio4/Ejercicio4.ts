class Animal {
    private nombre: string;
    private edad: number;
    private tipo: string;

    constructor(nombre: string, edad: number, tipo: string) {
        this.nombre = nombre;
        this.edad = edad;
        this.tipo = tipo;
    }

    getNombre(): string {
        return this.nombre;
    }

    setNombre(nombre: string): void {
        this.nombre = nombre;
    }

    getEdad(): number {
        return this.edad;
    }

    setEdad(edad: number): void {
        this.edad = edad;
    }

    getTipo(): string {
        return this.tipo;
    }

    setTipo(tipo: string): void {
        this.tipo = tipo;
    }

    hacerRuido(): void {
        console.log("El animal hace un ruido.");
    }
}

class Perro extends Animal {
    private raza: string;

    constructor(nombre: string, edad: number, tipo: string, raza: string) {
        super(nombre, edad, tipo);
        this.raza = raza;
    }

    getRaza(): string {
        return this.raza;
    }

    setRaza(raza: string): void {
        this.raza = raza;
    }

    ladrar(): void {
        console.log("Guau guau");
    }
}

class Pajaro extends Animal {
    private puedeVolar: boolean;

    constructor(nombre: string, edad: number, tipo: string, puedeVolar: boolean) {
        super(nombre, edad, tipo);
        this.puedeVolar = puedeVolar;
    }

    getPuedeVolar(): boolean {
        return this.puedeVolar;
    }

    setPuedeVolar(puedeVolar: boolean): void {
        this.puedeVolar = puedeVolar;
    }

    volar(): void {
        if (this.puedeVolar) {
            console.log("El pájaro está volando.");
        } else {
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
