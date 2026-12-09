function pediriempos() {
    var tiempo = prompt("Ingrese el tiempo de entrenamiento en minutos: ");
    listado = tiempo.split(",");
    listadoNumero = [];
    for (var i = 0; i < listado.length; i++) {
        if (listado[i] != "") {
            numero = parseInt(listado[i]);
            if (numero >= 10 && numero <= 180) {
                listadoNumero.push(numero);
            } else {
                print("duracion no valida");
            }
        } else {
            print("no es un numero");
        }
    }
    return listadoNumero;
}

function calcularTotal(tiempos) {
    total = 0;
    for (var i = 0; i < tiempos.length; i++) {
        total += tiempos[i];
    }
    return total;
}

function tipoSesion(minutos) {
    switch (true) {
        case minutos < 30:
            return "Expres";
            break;
        case minutos >= 30 && minutos <= 59:
            return "Estándar";
            break;
        case minutos >= 60 && minutos <= 89:
            return "Intensa";
            break;
        case minutos >= 90:
            return "Maratón";
            break;
        default:
            return "Desconocido";
    }
}

listadoTiempos = pediriempos();
total = calcularTotal(listadoTiempos);
tipo = tipoSesion(72);

alert("El total de minutos entrenados es: " + total + " y el tipo de sesión es: " + tipo);