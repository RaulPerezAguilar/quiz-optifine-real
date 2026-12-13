class Almacen {
    static CLAVE_PREGUNTAS = "quizOptifine.preguntas";
    static CLAVE_RANKING = "quizOptifine.ranking";
    static CLAVE_ESTADISTICAS = "quizOptifine.estadisticas";
    static CLAVE_PARTIDA = "quizOptifine.partida";
    static MAX_RANKING = 10;

    static #leer(clave, porDefecto) {
        try {
            const valor = localStorage.getItem(clave);
            return valor === null ? porDefecto : JSON.parse(valor);
        } catch {
            return porDefecto;
        }
    }

    static #guardar(clave, valor) {
        try {
            localStorage.setItem(clave, JSON.stringify(valor));
            return true;
        } catch {
            return false;
        }
    }

    static preguntasPropias() {
        const lista = Almacen.#leer(Almacen.CLAVE_PREGUNTAS, []);
        const validas = [];
        for (const obj of lista) {
            try {
                validas.push(Pregunta.desdeObjeto(obj, true));
            } catch {
            }
        }
        return validas;
    }

    static anadirPregunta(pregunta) {
        const lista = Almacen.preguntasPropias().map(p => p.toJSON());
        lista.push(pregunta.toJSON());
        return Almacen.#guardar(Almacen.CLAVE_PREGUNTAS, lista);
    }

    static borrarPregunta(indice) {
        const lista = Almacen.preguntasPropias().map(p => p.toJSON());
        lista.splice(indice, 1);
        return Almacen.#guardar(Almacen.CLAVE_PREGUNTAS, lista);
    }

    static importarPreguntas(lista) {
        let anadidas = 0;
        const actuales = Almacen.preguntasPropias().map(p => p.toJSON());
        for (const obj of lista) {
            try {
                actuales.push(Pregunta.desdeObjeto(obj).toJSON());
                anadidas++;
            } catch {
            }
        }
        Almacen.#guardar(Almacen.CLAVE_PREGUNTAS, actuales);
        return anadidas;
    }

    static bancoCompleto() {
        return [...PREGUNTAS_BASE.map(o => Pregunta.desdeObjeto(o)), ...Almacen.preguntasPropias()];
    }

    static ranking() {
        return Almacen.#leer(Almacen.CLAVE_RANKING, []);
    }

    static registrarResultados(partida) {
        const ranking = Almacen.ranking();
        const fecha = new Date().toLocaleDateString("es-ES");
        for (const j of partida.jugadores) {
            ranking.push({
                nombre: j.nombre,
                puntos: j.puntos,
                quesitos: j.quesitos.length,
                ganador: partida.ganador === j,
                fecha
            });
        }
        ranking.sort((a, b) => b.puntos - a.puntos);
        Almacen.#guardar(Almacen.CLAVE_RANKING, ranking.slice(0, Almacen.MAX_RANKING));
        Estadisticas.acumular(partida);
    }

    static estadisticas() {
        return Almacen.#leer(Almacen.CLAVE_ESTADISTICAS, {});
    }

    static guardarEstadisticas(datos) {
        return Almacen.#guardar(Almacen.CLAVE_ESTADISTICAS, datos);
    }

    static guardarPartida(partida) {
        return Almacen.#guardar(Almacen.CLAVE_PARTIDA, partida.toJSON());
    }

    static cargarPartida(banco) {
        const datos = Almacen.#leer(Almacen.CLAVE_PARTIDA, null);
        if (!datos || datos.terminada) {
            return null;
        }
        try {
            return Partida.desdeObjeto(datos, banco);
        } catch {
            return null;
        }
    }

    static borrarPartida() {
        localStorage.removeItem(Almacen.CLAVE_PARTIDA);
    }

    static borrarRankingYEstadisticas() {
        localStorage.removeItem(Almacen.CLAVE_RANKING);
        localStorage.removeItem(Almacen.CLAVE_ESTADISTICAS);
    }
}
