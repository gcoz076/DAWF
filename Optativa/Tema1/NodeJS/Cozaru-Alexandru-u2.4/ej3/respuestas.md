Respuestas Ejercicio 3

1. Para el servidor, vuelve a lanzarlo y visita /firmas. ¿Qué ha pasado con las firmas y por qué?
Las firmas han desaparecido y el array está vacío, porque la variable firmas está en memoria. Al parar el servidor, esa memoria se libera. Para que se queden, habría que escribirlas en un fichero o guardarlas en una base de datos.

2. ¿Por qué let cuerpo tiene que declararse dentro de la función que atiende cada petición y no al principio del fichero?
Si fuera global, al recibir peticiones POST casi simultáneas, los trozos de los cuerpos de distintas peticiones se mezclarían en esa única variable. Al ser local a la función de callback, hacemos que cada petición POST tenga su propia cadena de texto.

3. Si el formulario tuviera required en todos sus campos, ¿haría falta validar igualmente en el servidor? Razona la respuesta.
Sí es necesario. Las validaciones del navegador son útiles para la experiencia del usuario, pero pueden ser esquivadas fácilmente modificando el HTML quitando el atributo required desde el inspector o desactivando JavaScript.

4. Firma con el nombre Hola en h1 rojo. ¿Qué aparece en la página de agradecimiento? ¿Por qué es un problema de seguridad?
Sin la función escaparHTML, el nombre introducido se renderizaría directamente como código HTML, mostrando la palabra Hola en tamaño H1 y color rojo. Es un problema de seguridad llamado inyección de código. Un atacante podría insertar etiquetas script con código JavaScript malicioso que se ejecutaría en el navegador del resto de personas.
