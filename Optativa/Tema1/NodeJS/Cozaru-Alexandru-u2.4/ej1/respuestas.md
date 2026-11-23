Respuestas Ejercicio 1

1. Al recargar, en la terminal aparece a veces GET /favicon.ico. ¿Quién hace esa petición y qué le responde tu servidor?
El navegador hace esta petición de forma automática para intentar cargar el icono de la pestaña. Como el servidor no tiene una ruta definida para /favicon.ico, entra en la condición final y responde con un código de estado 404 y el HTML de error.

2. Si escribes la hora directamente como valor dentro del objeto de rutas, siempre sale la misma. ¿Por qué ocurre?
Porque el objeto de rutas y la llamada a new Date se ejecuta una única vez cuando empieza el script. La hora se queda almacenada en la memoria. Para que cambie, el cálculo de la hora debe ejecutarse dinámicamente dentro de la función que atiende la petición.
