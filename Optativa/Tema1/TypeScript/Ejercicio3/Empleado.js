"use strict";
class Employee {
    constructor(nombre, apellido, edad, fechaInicio, fechaFinalizacion, profesion) {
        this.nombre = nombre;
        this.apellido = apellido;
        this.edad = edad;
        this.fechaInicio = fechaInicio;
        this.fechaFinalizacion = fechaFinalizacion;
        this.profesion = profesion;
    }
    getNombre() {
        return this.nombre;
    }
    setNombre(nombre) {
        this.nombre = nombre;
    }
    getApellido() {
        return this.apellido;
    }
    setApellido(apellido) {
        this.apellido = apellido;
    }
    getEdad() {
        return this.edad;
    }
    setEdad(edad) {
        this.edad = edad;
    }
    getFechaInicio() {
        return this.fechaInicio;
    }
    setFechaInicio(fechaInicio) {
        this.fechaInicio = fechaInicio;
    }
    getFechaFinalizacion() {
        return this.fechaFinalizacion;
    }
    setFechaFinalizacion(fechaFinalizacion) {
        this.fechaFinalizacion = fechaFinalizacion;
    }
    getProfesion() {
        return this.profesion;
    }
    setProfesion(profesion) {
        this.profesion = profesion;
    }
}
const empleado1 = new Employee("Carlos", "García", 30, new Date(2020, 0, 15), new Date(2024, 11, 31), "Programador");
const empleado2 = new Employee("María", "López", 28, new Date(2022, 5, 1), null, "Diseñadora");
console.log(`Nombre: ${empleado1.getNombre()}, Edad: ${empleado1.getEdad()}`);
console.log(`Nombre: ${empleado2.getNombre()}, Edad: ${empleado2.getEdad()}`);
//# sourceMappingURL=Empleado.js.map