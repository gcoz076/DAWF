interface Producto {
  id: number;
  nombre: string;
  precio: number;
  stock: number;
}

class Tienda {
  public nombre: string;
  private productos: Producto[] = [];

  constructor(nombre: string) {
    this.nombre = nombre;
  }

  public agregarProducto(producto: Producto): void {
    this.productos.push(producto);
  }

  public comprar(idProducto: number, cantidad: number): string {
    const producto = this.productos.find((p) => p.id === idProducto);

    if (!producto) {
        return "Producto no encontrado.";
    }

    if (cantidad <= 0 || producto.stock < cantidad) {
        return "Stock insuficiente o cantidad no válida.";
    }

    producto.stock -= cantidad;
    const total = cantidad * producto.precio;

    return `Compra realizada: ${cantidad} x ${producto.nombre}. Total: ${total.toFixed(2)} €. Stock restante: ${producto.stock}.`;
    }

    public valorTotalInventario(): number {
    let total = 0;

    for (const producto of this.productos) {
      total += producto.precio * producto.stock;
    }

    return total;
    }

    public mostrarInventario(): void {
    console.log(`--- Inventario de ${this.nombre} ---`);
    for (const producto of this.productos) {
        console.log(
        `[${producto.id}] ${producto.nombre} | Precio: ${producto.precio.toFixed(2)} € | Stock: ${producto.stock}`
        );
    }
}
}

const miTienda = new Tienda("Tienda DAM");

miTienda.agregarProducto({ id: 1, nombre: "Teclado Mecánico", precio: 65, stock: 8 });
miTienda.agregarProducto({ id: 2, nombre: "Ratón Inalámbrico", precio: 30, stock: 5 });
miTienda.agregarProducto({ id: 3, nombre: "Alfombrilla XL", precio: 15, stock: 12 });

console.log(miTienda.comprar(1, 2)); 
console.log(miTienda.comprar(2, 20)); 
console.log(miTienda.comprar(99, 1)); 

miTienda.mostrarInventario();
console.log(`Valor total del inventario: ${miTienda.valorTotalInventario().toFixed(2)} €`);