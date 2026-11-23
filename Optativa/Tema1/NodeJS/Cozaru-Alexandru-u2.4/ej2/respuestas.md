Respuestas Ejercicio 2

1. Al cargar / aparecen dos peticiones en la terminal. ¿Cuáles son y por qué?
Aparecen GET / y GET /estilos.css. La primera petición se hace cuando escribimos la URL en el navegador para obtener el documento HTML. Cuando el navegador procesa el HTML y encuentra la etiqueta link rel stylesheet, lanza la segunda petición al servidor para descargar y aplicar el css.

2. Imagina que tienes que servir un vídeo de 500 MB. ¿Qué problema tendría fs.readFile y qué alternativa de las vistas en clase usarías?
El método fs.readFile carga el contenido del fichero en la memoria antes de enviarlo. Con archivos grandes de 500 MB, esto llenaria  la memoria del servidor si hay varias peticiones, pudiendo tumbarlo. La alternativa es usar streams para leer y enviar el archivo a trozos.
