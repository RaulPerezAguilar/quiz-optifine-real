# Quiz 100% OPTIFINE REAL V1.16.5

Proyecto evolutivo de Desarrollo Web en Entorno Cliente (2º DAW, curso 2026/27).
Equipo **Roboco 1.16.5 JS**: David (`chideivi`), Jhonal (`maduro`) y Raúl (`rauchy`).

## 1. Descripción de la aplicación

Juego de preguntas por turnos para 1 a 4 jugadores en el mismo ordenador, inspirado en los quesitos clásicos. En cada turno el jugador gira una ruleta que elige uno de los 6 quesitos y responde una pregunta de esa categoría con 4 opciones y 20 segundos.

- Si acierta, suma puntos (100 más 5 por cada segundo que le sobre), gana el quesito si aún no lo tenía y sigue jugando.
- Si falla o se le acaba el tiempo, pasa el turno.
- Gana quien consigue primero todos los quesitos (6 en partida completa o 3 en partida rápida).

Las preguntas son nuestras y el 90 % son de coña, con humor de clase (Ubrique, juan carlitos, Mr.Linux, Windows FC…). Solo hay una pregunta seria por quesito. Además, desde la propia app se pueden añadir preguntas nuevas.

Quesitos: Deportes y ocio, Geografía, Historia, Arte y literatura, Ciencia y naturaleza, y Entretenimiento.

## 2. Funcionalidades

### Fase 1: JavaScript Vanilla, DOM y localStorage (esta entrega)
- Alta de 1 a 4 jugadores con validación (nombres no vacíos ni repetidos).
- Ruleta animada de 6 quesitos.
- Preguntas con opciones desordenadas, temporizador de 20 s y respuesta con ratón o con las teclas 1 a 4.
- Marcador en vivo con puntos y quesitos de cada jugador.
- Partida guardada automáticamente: se puede salir y pulsar «Continuar partida».
- Ranking top 10 guardado en localStorage.
- Estadísticas por jugador: partidas, victorias, porcentaje de aciertos, media de puntos, y mejor y peor quesito.
- Editor de preguntas propias: añadir, borrar, exportar e importar en JSON.
- Banco inicial de 60 preguntas (10 por quesito, 54 de coña y 6 serias).

### Fases siguientes
| Fase | Tecnología | Qué añadimos |
|---|---|---|
| 2 | jQuery + AJAX | Interfaz con jQuery, animaciones y preguntas extra cargadas por AJAX (JSON del proyecto y API pública de trivial). |
| 3 | Node.js | API REST con base de datos: usuarios, preguntas compartidas, ranking global y salas multijugador. |
| 4 | Angular | SPA en TypeScript con componentes, servicios y RxJS contra la API de Node. |

## 3. Base del proyecto

```
index.html
css/estilos.css
js/datos/preguntas.js        banco de preguntas y categorías
js/modelo/Pregunta.js        clase Pregunta (validación y mezcla de opciones)
js/modelo/Jugador.js         clase Jugador (puntos, quesitos, aciertos)
js/modelo/Partida.js         clase Partida (turnos, ruleta, reglas)
js/almacen/Almacen.js        persistencia en localStorage
js/almacen/Estadisticas.js   cálculo de estadísticas
js/ui/Interfaz.js            DOM de la partida (ruleta, preguntas, marcador)
js/ui/Paneles.js             DOM de ranking, estadísticas y editor
js/app.js                    controlador: une todas las capas
```

Para probarlo, abrid `index.html` en el navegador. No hace falta servidor ni librerías.

## 4. Reparto del trabajo (por capas)

| Persona | Rama | Capa | Archivos |
|---|---|---|---|
| David | `chideivi` | Datos y lógica del juego | `js/datos/`, `js/modelo/` |
| Jhonal | `maduro` | Interfaz (DOM) y controlador | `index.html`, `css/`, `js/ui/Interfaz.js`, `js/app.js` |
| Raúl | `rauchy` | Persistencia, estadísticas y editor | `js/almacen/`, `js/ui/Paneles.js` |

## 5. Ramas de Git

- `main`: versión estable que se entrega.
- `develop`: integración; aquí se fusionan las ramas personales.
- `chideivi`, `maduro`, `rauchy`: una rama por persona, creadas desde `develop`.

Flujo: cada uno trabaja en su rama → Pull Request a `develop` → cuando todo funciona, Pull Request de `develop` a `main`.

## 6. Herramientas de coordinación

- **GitHub Projects**: tablero con las tareas de cada fase (Por hacer, En curso, Hecho).
- **GitHub Issues**: una issue por tarea o fallo, asignada a su responsable y enlazada a su PR.
- **Discord**: reuniones de voz y compartir pantalla cuando trabajamos a la vez.
- **WhatsApp**: avisos rápidos (PR pendiente de revisar, quién está con qué).
