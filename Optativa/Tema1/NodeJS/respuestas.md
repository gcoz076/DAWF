1a)
- querystring: Nivel 3 (Legacy). Significa que se mantiene, pero hay alternativas mejores. La documentación recomienda usar la API URLSearchParams.
- new Buffer(): Nivel 0 (Deprecated). Significa que está obsoleto y no hay que usarlo. Las alternativas propuestas son usar Buffer.alloc() o Buffer.from().

1b)
- Obligatorios: path y callback.
- Opcionales: options.
- ¿Cómo lo sabes?: Porque en la documentación de Node, todo lo que va entre corchetes es opcional.

2e)
- ¿Por qué el programa termina solo después de clearInterval?: Porque el evento repetitivo del temporizador mantiene el programa en ejecución activa.
- ¿Qué pasaría si no lo llamaras?: El programa no terminaría nunca por sí solo por que seguiría contando en negativo y tendrías que pararlo a la fuerza pulsando Ctrl + C en la terminal.

3b)
Texto   | Caracteres | Bytes
hola    | 4          | 4
España  | 6          | 7
5 €     | 3          | 5

No siempre coinciden porque hay caracteres especiales que ocupan más de un byte al guardarse usando la codificación UTF-8

4e)
- ¿Por qué aquí no puedes usar directamente lectura.pipe(escritura)?: Porque pipe pasa los datos crudos exactamente igual que entran como una tubería. No nos permite manipular los trozos de información por el camino para aplicarles el paso a mayúsculas antes de guardarlos.
- ¿Por qué hace falta process.exit() al final?: Porque al interactuar con el usuario mediante el teclado, el flujo de entrada de la terminal se queda abierto escuchando y el programa se queda colgado esperando. Con process.exit() forzamos el cierre manual al acabar la tarea.

6e)
- ¿Por qué en la terminal aparece también GET /favicon.ico?: Porque los navegadores web siempre hacen una petición automática por detrás buscando el icono de la pestaña cada vez que entras a una página web.
- ¿Qué ocurre si arrancas el servidor dos veces a la vez en el mismo puerto?: Node lanzará un error y el segundo servidor se colgará, porque el puerto 3000 ya está ocupado y bloqueado por el primero.