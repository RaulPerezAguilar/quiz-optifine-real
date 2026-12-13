const CLAVE_RECORD = "quizV1.record";
const CLAVE_HISTORIAL = "quizV1.historial";
const MAX_HISTORIAL = 5;

function obtenerRecord() {
    const record = localStorage.getItem(CLAVE_RECORD);
    return record === null ? null : JSON.parse(record);
}

function obtenerHistorial() {
    const historial = localStorage.getItem(CLAVE_HISTORIAL);
    return historial === null ? [] : JSON.parse(historial);
}

function guardarResultado(partida) {
    const resultado = {
        nombre: partida.nombre,
        puntos: partida.puntos,
        quesitos: partida.quesitos.length,
        fecha: new Date().toLocaleDateString("es-ES")
    };
    const historial = obtenerHistorial();
    historial.unshift(resultado);
    localStorage.setItem(CLAVE_HISTORIAL, JSON.stringify(historial.slice(0, MAX_HISTORIAL)));
    const record = obtenerRecord();
    const nuevoRecord = record === null || resultado.puntos > record.puntos;
    if (nuevoRecord) {
        localStorage.setItem(CLAVE_RECORD, JSON.stringify(resultado));
    }
    return nuevoRecord;
}

function borrarDatos() {
    localStorage.removeItem(CLAVE_RECORD);
    localStorage.removeItem(CLAVE_HISTORIAL);
}
