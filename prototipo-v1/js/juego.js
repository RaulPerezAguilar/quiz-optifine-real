const PREGUNTAS_POR_PARTIDA = 10;
const PUNTOS_ACIERTO = 100;

function mezclar(lista) {
    const copia = [...lista];
    for (let i = copia.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [copia[i], copia[j]] = [copia[j], copia[i]];
    }
    return copia;
}

function crearPartida(nombre) {
    return {
        nombre: nombre.trim() === "" ? "Jugador" : nombre.trim(),
        puntos: 0,
        aciertos: 0,
        quesitos: [],
        preguntas: mezclar(PREGUNTAS).slice(0, PREGUNTAS_POR_PARTIDA),
        indice: 0
    };
}

function preguntaActual(partida) {
    return partida.preguntas[partida.indice];
}

function responder(partida, opcion) {
    const pregunta = preguntaActual(partida);
    const acierto = opcion === pregunta.correcta;
    let quesitoNuevo = false;
    if (acierto) {
        partida.puntos += PUNTOS_ACIERTO;
        partida.aciertos++;
        if (!partida.quesitos.includes(pregunta.quesito)) {
            partida.quesitos.push(pregunta.quesito);
            quesitoNuevo = true;
        }
    }
    partida.indice++;
    return { acierto, correcta: pregunta.correcta, quesitoNuevo };
}

function partidaTerminada(partida) {
    return partida.indice >= partida.preguntas.length;
}
