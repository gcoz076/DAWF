function contarPalabras(texto: string): number {
    var palabras: string[] = texto.split(" ");
    return palabras.length;
}

console.log(contarPalabras("Hola mundo"));
console.log(contarPalabras("Esto es un ejercicio"));
console.log(contarPalabras("Hola"));
console.log(contarPalabras(""));

function getAvenger(nombre: string, poder?: string, arma: string = "arco"): string {
    let mensaje = nombre;
    if (poder) {
        mensaje += " tiene el poder de " + poder;
        mensaje += " y utiliza un " + arma;
    }
    return mensaje;
}

console.log(getAvenger("Ojo de Halcón"));
console.log(getAvenger("Thor", "controlar el trueno", "martillo"));
console.log(getAvenger("Hulk", "superfuerza"));
console.log(getAvenger("Viuda Negra", undefined, "pistolas"));