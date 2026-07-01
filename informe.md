**Temática elegida:** API de Gestión de Películas (`/peliculas`)  

### Experimento A: El comportamiento de POST
1. **¿Cuántos elementos se crearon?** 

Al enviar la petición original y luego repetir el procedimiento 3 veces consecutivas, se crearon **4 elementos en total** en el servidor.

2. **¿El método POST es idempotente o no idempotente? Explique por qué.** 

El método POST NO es idempotente. Por definición, un método es idempotente si múltiples peticiones idénticas producen el mismo efecto que una sola. En este experimento, cada ejecución de POST generó un nuevo recurso con un identificador único (`id: 3`, `id: 4`, etc.) y modificó el estado del servidor de forma acumulativa, duplicando los datos.

### Experimento B: El comportamiento de PATCH

1. **¿El estado del recurso en el servidor cambió entre la segunda y la quinta petición?** 

No, el estado del recurso no cambió. Tras el primer impacto que modificó el campo booleano a `true`, las siguientes peticiones encontraron al recurso ya con ese valor y no sufrieron alteraciones adicionales.

2. **¿Qué código de estado devolvió el servidor en cada intento?**

El servidor devolvió de forma consistente el código 200 OK en los 5 intentos.

3. **¿Es PATCH idempotente en este escenario?** **Sí, en este escenario en particular PATCH se comporta de forma idempotente**. 

Al enviar una instrucción directa para asignar un valor estático (`"vista": true`), el estado final del servidor se mantiene idéntico sin importar cuántas veces se repita la petición.s

### Experimento C: El comportamiento de DELETE

1. **¿Qué código de estado devolvió la primera petición y qué código devolvió la segunda?** 

Tanto la primera como la segunda petición devolvieron el código 204 No Content, cumpliendo con el estándar solicitado en la consigna.

2. **A pesar de que las respuestas puedan ser diferentes (o iguales), ¿el estado del servidor cambió tras el segundo intento?** 

No, el estado del servidor no cambió. La primera petición eliminó físicamente el recurso del array. La segunda petición intentó borrar un recurso que ya no existía, por lo que el sistema no sufrió ninguna alteración extra.

3. **Concluya si DELETE es idempotente o no.** 

Se concluye que DELETE es un método idempotente. Aunque se ejecute infinitas veces sobre el mismo recurso, el efecto secundario neto en el servidor es exactamente el mismo que el de la primera petición: el recurso deja de existir.