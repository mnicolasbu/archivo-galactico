# PEC4. Archivo Galáctico

## Aplicación publicada

- **URL de la PWA** - https://archivo-galactico.netlify.app/
- **Tema del taller** - Consulta de personajes de Star Wars. Hay un catálogo que se puede ver en tarjetas o en tabla, una ficha de cada personaje con sus detalles, una página de resultados y otra de estadísticas con las notas del taller.
- **API pública** - SWAPI (https://www.swapi.tech/api/people)

## Entorno

- **Node.js** - v24.21.0
- **Angular** - 19.2.25 (Angular CLI 19.2.27, Angular Material y CDK 19.2.19)

## Cómo ejecutar el proyecto

| Paso | Comando |
|---|---|
| Instalar las dependencias | `npm install` |
| Arrancar la aplicación en local | `ng serve` |
| Compilar para producción | `ng build` |
| Ejecutar las pruebas con cobertura | `ng test --no-watch --code-coverage --browsers=ChromeHeadless` |

## Resultado de las pruebas

```text
Chrome Headless 158.0.0.0 (Windows 10): Executed 10 of 10 SUCCESS (0.003 secs / 0.175 secs)
TOTAL: 10 SUCCESS

=============================== Coverage summary ===============================
Statements   : 65.71% ( 69/105 )
Branches     : 47.22% ( 17/36 )
Functions    : 55.81% ( 24/43 )
Lines        : 68.13% ( 62/91 )
================================================================================
```

Pruebas ejecutadas: 10. Superadas: 10. Fallidas: 0.

## Funcionamiento sin conexión

| Recurso | Qué se guarda en caché y por qué |
|---|---|
| Archivos de la aplicación | Se descargan todos al instalar el service worker (prefetch): HTML, CSS, JS, el manifest y el favicon. Así la aplicación puede arrancar aunque no haya red. Los dos HTML (index.html e index.csr.html) se guardan sin comprobar su huella, porque Netlify les añade un comentario al publicarlos y la comprobación fallaba. Las tipografías de Google Fonts se guardan en un grupo aparte (lazy) la primera vez que se cargan con conexión, para que el texto mantenga su aspecto sin red. |
| Fichero notas_pec4.csv | Se guarda la primera vez que se abre Resultados o Estadísticas con conexión (lazy) y se actualiza cuando sale una versión nueva de la aplicación. Así las notas se siguen viendo sin red. |
| Respuestas de la API | Estrategia freshness: primero se intenta la red para tener datos actuales, y si falla o tarda más de 5 segundos se usa la última respuesta guardada. Se guardan como máximo 50 respuestas durante 1 día. |

**Ficha utilizada para la prueba** - Luke Skywalker (ID 1)

1. Con conexión, abro la URL publicada, espero a que cargue el catálogo, entro en la ficha de Luke Skywalker y pulso Mostrar detalles. Después visito Resultados y Estadísticas, y recargo la página una vez para que el service worker ya controle la aplicación.
2. Sin conexión (modo Offline en la pestaña Network de las herramientas del navegador), recargo la página y repito el mismo recorrido: catálogo, ficha de Luke Skywalker, Resultados y Estadísticas.
3. Sin conexión se pudieron consultar el catálogo, la ficha de Luke Skywalker con todos sus detalles, la tabla de Resultados y los dos gráficos de Estadísticas. La limitación es que los datos de la API solo están disponibles si se visitaron antes con conexión. En la consola sale un error 504 de un planeta (planets/8) que no estaba en caché, y no afecta al funcionamiento.
