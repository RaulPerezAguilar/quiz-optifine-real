let partida = null;

function mostrar(id) {
    for (const seccion of ["inicio", "juego", "fin"]) {
        document.getElementById(seccion).classList.toggle("oculto", seccion !== id);
    }
}

function pintarInicio() {
    const record = obtenerRecord();
    document.getElementById("record").textContent = record === null
        ? "Todavía no hay récord."
        : `Récord: ${record.nombre} con ${record.puntos} puntos (${record.fecha})`;
    const lista = document.getElementById("historial");
    lista.innerHTML = "";
    for (const r of obtenerHistorial()) {
        const li = document.createElement("li");
        li.textContent = `${r.nombre}: ${r.puntos} puntos, ${r.quesitos} quesitos (${r.fecha})`;
        lista.appendChild(li);
    }
    mostrar("inicio");
}

function pintarMarcador(numero) {
    document.getElementById("marcador").textContent =
        `${partida.nombre} · Pregunta ${numero}/${partida.preguntas.length} · ${partida.puntos} puntos · ${partida.quesitos.length}/6 quesitos`;
}

function pintarPregunta() {
    const pregunta = preguntaActual(partida);
    pintarMarcador(partida.indice + 1);
    document.getElementById("quesito").textContent = QUESITOS[pregunta.quesito];
    document.getElementById("pregunta").textContent = pregunta.texto;
    document.getElementById("mensaje").textContent = "";
    document.getElementById("btn-siguiente").classList.add("oculto");
    const opciones = document.getElementById("opciones");
    opciones.innerHTML = "";
    pregunta.opciones.forEach((texto, i) => {
        const boton = document.createElement("button");
        boton.textContent = texto;
        boton.addEventListener("click", () => contestar(i));
        opciones.appendChild(boton);
    });
}

function contestar(opcion) {
    const resultado = responder(partida, opcion);
    const botones = document.querySelectorAll("#opciones button");
    botones.forEach((b, i) => {
        b.disabled = true;
        if (i === resultado.correcta) {
            b.classList.add("bien");
        } else if (i === opcion) {
            b.classList.add("mal");
        }
    });
    pintarMarcador(partida.indice);
    let mensaje = resultado.acierto ? "¡Correcto!" : "Fallaste.";
    if (resultado.quesitoNuevo) {
        mensaje += " Has ganado un quesito.";
    }
    document.getElementById("mensaje").textContent = mensaje;
    document.getElementById("btn-siguiente").classList.remove("oculto");
}

function siguiente() {
    if (partidaTerminada(partida)) {
        const nuevoRecord = guardarResultado(partida);
        document.getElementById("resultado").textContent =
            `${partida.nombre}: ${partida.aciertos} aciertos de ${partida.preguntas.length}, ${partida.puntos} puntos y ${partida.quesitos.length} quesitos.` +
            (nuevoRecord ? " ¡Nuevo récord!" : "");
        mostrar("fin");
        return;
    }
    pintarPregunta();
}

function empezar() {
    partida = crearPartida(document.getElementById("nombre").value);
    pintarPregunta();
    mostrar("juego");
}

window.addEventListener("load", () => {
    document.getElementById("btn-empezar").addEventListener("click", empezar);
    document.getElementById("btn-siguiente").addEventListener("click", siguiente);
    document.getElementById("btn-volver").addEventListener("click", pintarInicio);
    document.getElementById("btn-borrar").addEventListener("click", () => {
        borrarDatos();
        pintarInicio();
    });
    pintarInicio();
});
