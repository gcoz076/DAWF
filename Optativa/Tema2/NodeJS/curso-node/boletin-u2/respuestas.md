# Respuestas Teóricas - Boletín U2

## Ejercicio 1: Código bloqueante y no bloqueante

a) Orden de salida: A, D true, C, B.
- A: Es código sincrónico normal. Se ejecuta inmediatamente en la pila de llamadas.
- setTimeout: Registra el callback de 'B' en la cola de temporizadores para más tarde.
- fs.readFile: Inicia la lectura asíncrona de fondo en el sistema.
- fs.readFileSync: Es bloqueante. Congela el hilo principal hasta terminar de leer.
- D true: Se ejecuta justo al terminar la lectura bloqueante.
- C: Se ejecuta cuando el sistema termina la lectura asíncrona y el Event Loop pasa el callback a la pila.
- B: Se ejecuta al final cuando salta el temporizador.

b) Bloqueantes vs No bloqueantes:
- Bloqueante: fs.readFileSync (detiene el programa).
- No bloqueantes: setTimeout y fs.readFile (se ejecutan en segundo plano).

c) Archivo 'no-existe.txt':
En lugar de 'C', se muestra el error por consola. El programa no se detiene abruptamente porque el error se gestiona dentro del callback con el parámetro `err`.

d) process.version vs document.title:
- process.version: Muestra la versión de Node.js porque `process` es un objeto global de Node.
- document.title: Lanza ReferenceError porque `document` es del navegador (DOM) y no existe en Node.js.

## Ejercicio 2: Callbacks, promesas y async/await

a) Callback Hell:
Es el anidamiento progresivo de funciones asíncronas una dentro de otra para forzar el orden de ejecución, generando código piramidal difícil de leer y mantener.

d) Gestión de errores al borrar alumnos.txt:
- En procesar.js (callbacks): Hay que comprobar el error en 3 sitios distintos (en cada callback).
- En procesar-then.js (.then): Se gestiona en 1 solo sitio (en el .catch final).
- En procesar-async.js (async/await): Se gestiona en 1 solo sitio (en el bloque catch del try/catch).

## Ejercicio 3: Módulos y npm

4. node --watch app.js:
La opción `--watch` vigila los archivos. Al modificar y guardar notas.json, el programa se reinicia automáticamente en la consola.

5 y 7. package.json vs package-lock.json:
- package.json: Es la ficha del proyecto con los scripts y las dependencias necesarias.
- package-lock.json: Guarda la versión exacta de cada paquete instalado para asegurar la reproducibilidad del entorno.

8. ES Modules (.mjs):
En ES Modules es obligatorio incluir la extensión completa del archivo (`import ... from './notas.mjs'`). En CommonJS con `require('./notas')` se podía omitir la extensión.