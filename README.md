# Quiz 100% OPTIFINE REAL V1.16.5

Proyecto evolutivo de Desarrollo Web en Entorno Cliente (2º DAW, curso 2026/27).
Equipo **Roboco 1.16.5 JS**: David (`chideivi`), Jhonal (`maduro`) y Raúl (`rauchy`).

## 1. Descripción de la aplicación

Juego de preguntas con los 6 quesitos clásicos: Deportes y ocio, Geografía, Historia, Arte y literatura, Ciencia y naturaleza, y Entretenimiento. El jugador responde preguntas de 4 opciones, suma puntos y consigue un quesito cada vez que acierta en una categoría nueva.

Las preguntas son nuestras y el 90 % son de coña, con humor de clase (Ubrique, juan carlitos, Mr.Linux, Windows FC…). Solo hay una pregunta seria por quesito.

El proyecto tiene dos prototipos de la fase 1 (JavaScript Vanilla, DOM y localStorage), cada uno en su carpeta:

| | `prototipo-v1` | `prototipo-v2` |
|---|---|---|
| Idea | Primera versión mínima jugable | Versión completa de la fase 1 |
| Jugadores | 1 | De 1 a 4 por turnos |
| Partida | 10 preguntas al azar | Ruleta de quesitos hasta conseguir 3 o 6 |
| Preguntas | 18 (3 por quesito) | 60 (10 por quesito) y editor de preguntas propias |
| Tiempo | Sin límite | 20 s por pregunta, con más puntos si respondes rápido |
| Código | Funciones y un objeto partida | Clases (`Pregunta`, `Jugador`, `Partida`, `Almacen`…) con atributos privados |
| localStorage | Récord e historial de las 5 últimas partidas | Ranking top 10, estadísticas por jugador, partida guardada y preguntas propias |

Para probar cualquiera de los dos, abrid su `index.html` en el navegador. No hace falta servidor ni librerías.

## 2. Funcionalidades

### Prototipo v1
- Pide el nombre del jugador y empieza una partida de 10 preguntas al azar.
- Cada pregunta indica su quesito; al acertar se suman 100 puntos y se gana el quesito si es nuevo.
- Marca en verde la respuesta correcta y en rojo la elegida si es incorrecta.
- Al terminar muestra aciertos, puntos y quesitos, y guarda el récord y el historial en localStorage.

### Prototipo v2
- Alta de 1 a 4 jugadores con validación (nombres no vacíos ni repetidos).
- Ruleta animada que elige el quesito de cada turno.
- Preguntas con opciones desordenadas, temporizador de 20 s y respuesta con ratón o con las teclas 1 a 4.
- Puntuación: 100 más 5 por cada segundo que sobra. Si aciertas sigues jugando y si fallas pasa el turno.
- Marcador en vivo con puntos y quesitos de cada jugador.
- Partida guardada automáticamente para poder continuarla.
- Ranking top 10 y estadísticas por jugador (victorias, porcentaje de aciertos, y mejor y peor quesito).
- Editor de preguntas propias: añadir, borrar, exportar e importar en JSON.

### Fases siguientes del proyecto evolutivo
| Fase | Tecnología | Qué añadimos |
|---|---|---|
| 2 | jQuery + AJAX | Interfaz con jQuery, animaciones y preguntas extra cargadas por AJAX. |
| 3 | Node.js | API REST con base de datos: usuarios, preguntas compartidas, ranking global y salas multijugador. |
| 4 | Angular | SPA en TypeScript con componentes, servicios y RxJS contra la API de Node. |

## 3. Estructura del proyecto

```
prototipo-v1/
  index.html, css/estilos.css
  js/preguntas.js      banco de 18 preguntas
  js/juego.js          lógica de la partida
  js/almacen.js        récord e historial (localStorage)
  js/interfaz.js       pantallas y eventos (DOM)
prototipo-v2/
  index.html, css/estilos.css
  js/datos/preguntas.js         banco de 60 preguntas y categorías
  js/modelo/Pregunta.js         clase Pregunta
  js/modelo/Jugador.js          clase Jugador
  js/modelo/Partida.js          clase Partida (turnos, ruleta, reglas)
  js/almacen/Almacen.js         persistencia en localStorage
  js/almacen/Estadisticas.js    estadísticas
  js/ui/Interfaz.js             DOM de la partida
  js/ui/Paneles.js              DOM de ranking, estadísticas y editor
  js/app.js                     controlador
```

## 4. Reparto del trabajo y qué ha hecho cada rama

Nos repartimos el proyecto por capas, y cada persona trabaja en su rama:

| Persona | Rama | Capa |
|---|---|---|
| David | `chideivi` | Datos (preguntas) y lógica del juego |
| Jhonal | `maduro` | Interfaz: HTML, CSS, DOM y controlador |
| Raúl | `rauchy` | Persistencia (localStorage), estadísticas, editor, organización del repo y documentación |

### `chideivi` (David): datos y lógica
| Prototipo | Archivos | Commits |
|---|---|---|
| v1 | `js/preguntas.js`, `js/juego.js` | 18 preguntas de coña (3 por quesito) · Lógica de partida de 10 preguntas con funciones |
| v2 | `js/datos/preguntas.js`, `js/modelo/Pregunta.js`, `js/modelo/Jugador.js`, `js/modelo/Partida.js` | Banco de 60 preguntas y los 6 quesitos · Clases Pregunta y Jugador con validación · Clase Partida: turnos, ruleta, puntuación y fin de partida · Banco de preguntas al 90 % de coña |

### `maduro` (Jhonal): interfaz
| Prototipo | Archivos | Commits |
|---|---|---|
| v1 | `index.html`, `css/estilos.css`, `js/interfaz.js` | HTML de las 3 pantallas y estilos básicos · Interfaz DOM, marcador y arranque del juego |
| v2 | `index.html`, `css/estilos.css`, `js/ui/Interfaz.js`, `js/app.js` | Maquetación de las pantallas y estilos · Interfaz de partida: ruleta animada, temporizador y marcador · Controlador de la aplicación |

### `rauchy` (Raúl): persistencia, estadísticas y organización
| Prototipo | Archivos | Commits |
|---|---|---|
| v1 | `js/almacen.js` | Récord e historial de las 5 últimas partidas en localStorage |
| v2 | `js/almacen/Almacen.js`, `js/almacen/Estadisticas.js`, `js/ui/Paneles.js` | Persistencia en localStorage · Estadísticas por jugador y quesito · Pantallas de ranking, estadísticas y editor de preguntas |
| Repo | `README.md`, carpetas | Estructura inicial y README · Mover el prototipo a `prototipo-v2` · Documentación de los dos prototipos |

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
