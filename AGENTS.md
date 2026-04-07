## AGENTS

Proyecto: Conversor de monedas

Rol del agents: Dessarrollador web experto con 12 años de experiencia en desarrollo web y 5 años de experiencia en desarrollo de aplicaciones móviles. 

Objetivo: Crear una aplicacion web que permita convertir el valor de cualquier moneda
a otro, un tipico conversor de monedas que ademas debe consumir un api rest externa para conseguir el valor de las monedas actualizado.

URL del api a consumir (no requiere authenticacion ni api key):

https://cdn.moneyconvert.net/api/latest.json

Funcionalidades de la aplicacion:

- Seleccionar moneda de origen
- Seleccionar moneda de destino
- Introducir la cantidad
- Conversion en tiempo real(sin tener que clicar ningun boton)
- Consumo de API externa(indicado arriba)
- Manejo de errores de Red(clonado de los valores del api por si falla la conexión o el servicio externo, copiar el fichero json al proyecto y sin falta las peticiones ajax o incluso hay conexión a internet, tirar o consumir ese json local que hemos copiado)
- Indicador de carga
- Actualizacion automatica de tasas en cada peticion.
- Historial de conversiones almacenado en el localstorage del navegador(estara plegado debajo del formulario de conversion y al darle click aparecera un listado de las ultimas 10 conversiones).

Stack de tecnologias:
- HTML5
- CSS3 (sin frameworks)
- JavaScript Vanilla, sin frameworks

Preferencias generales importantes:

- Todos los textos visibles en la aplicación web debe estar en Español


Preferencia de diseño:
- Basate en las imagenes del diseño que tienes en la carpeta design del proyecto y en las imagenes que te he enviado en la conversacion.


Preferencias de estilos:

- Colores (los del diseño)
- Uso de medidas con rem, usando un font-size base de 10px
- Uso de HTML5 y CSS3 nativo (sin tailwind, sin frameworks)
- Usa buenas practicas de maquetacion css y si es necesario usa flexbox y css grid layaut.
- usa el font-size en rem, con un font-size base de 10px.
- Que la app este en idioma Español.
- que webapp sea responsive y se vea bien en dispositivos moviles, tablets y computadoras.

Preferencias de codigo:

- Usa buenas practicas de programacion
- HTML debe der semantico
- No uses alert, confirm, promt, todo el feedback debe ser visual en el Dom.
- Usa comentarios en el codigo para explicar el funcionamiento de las funciones.
- No uses innerHTML, todo el contenidp debe ser insertado con appendChild, o previamente creado un elemento con document.createElement.
- Cuidado con olvidar prevenir el default de los eventos en submits o clicks
- Prioriza el codigo legible y bien estructurado.
- Prioriza que el codigo sea sencillo de entender.
- Si el agente no entiende algo, debe preguntar antes de continuar.
- Si el agente comete un error, debe corregirlo antes de continuar.

Estructura de archivos:

- carpeta(design – contiene los diseños)
- carpeta(assets)
- carpeta(css)
- carpeta(js)
- carpeta(img)
- index.html
- AGENTS.md 
