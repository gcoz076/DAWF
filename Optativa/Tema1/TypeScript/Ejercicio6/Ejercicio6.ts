class Almacen {
    private Elementos: any[];

    constructor() {
        this.Elementos = [];
    }

    agregarElemento(elemento: any): void {
        this.Elementos.push(elemento);
    }

    obtenerElementos(posicion: number): any[] {
        return [this.Elementos[posicion]];
    }

    listarElementos(): void {
        console.log("Elementos en el almacén:");
        for (var elemento of this.Elementos) {
            console.log(elemento);
        }
    }
}

var almacen = new Almacen();
var laptop = "Laptop";
var telefono = "Teléfono";
var numero = 42;

almacen.agregarElemento(laptop);
almacen.agregarElemento(telefono);
almacen.agregarElemento(numero);

var accede = almacen.obtenerElementos(1);
console.log("accediendo al elemento en la posición 1:", accede);

almacen.listarElementos();