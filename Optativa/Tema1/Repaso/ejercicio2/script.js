function cambiarEstado() {
    const estado = document.getElementById("estado");
    estado.textContent = "Estado: cupo completo por hoy.";
}

function alternarFoto() {
    const foto = document.getElementById("fotoPista");
    if (foto.getAttribute("src") === "pista1.jpg") {
        foto.setAttribute("src", "pista2.jpg");
    } else {
        foto.setAttribute("src", "pista1.jpg");
    }
}

function agregarTextoATurnos(texto) {
    const turnos = document.getElementById("turnos");
    const list = document.createElement("li");
    list.textContent = texto;
    turnos.appendChild(list);
}

function anadirTurno() {
    agregarTextoATurnos("20:00 - Pista Central");
}

function eliminarUltimoTurno() {
    const turnos = document.getElementById("turnos");
    const ultimo = turnos.lastElementChild;
    if (ultimo) {
        turnos.removeChild(ultimo);
    }
}

function marcarUltimoTurno() {
    const turnos = document.getElementById("turnos");
    const ultimo = turnos.lastElementChild;
    if (ultimo) {
        ultimo.style.fontWeight = "bold";
        ultimo.style.backgroundColor = "yellow";
    }
}

function anadirTurnoAleatorio() {
    const turnoAleatorio = [
        "21:00 - Pista Hora",
        "22:00 - Pista Baja",
        "17:00 - Pista Central"
    ];
    const numeroAleatorio = Math.floor(Math.random() * turnoAleatorio.length);
    agregarTextoATurnos(turnoAleatorio[numeroAleatorio]);
}

function anadirTurnoPersonalizado() {
    const input = document.getElementById("nuevoTurno");
    const texto = input.value.trim();

    if (texto !== "") {
        agregarTextoATurnos(texto);
        input.value = "";
    }
}