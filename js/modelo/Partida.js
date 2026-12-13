class Partida {
    static PUNTOS_BASE = 100;
    static PUNTOS_POR_SEGUNDO = 5;
    static SEGUNDOS_POR_PREGUNTA = 20;

    #jugadores;
    #banco;
    #objetivo;
    #turno = 0;
    #usadas = new Set();
    #categoriaActual = null;
    #preguntaActual = null;
    #terminada = false;
    #ganador = null;

    constructor(nombres, banco, objetivo = CATEGORIAS.length) {
        const limpios = nombres.map(n => String(n).trim()).filter(n => n !== "");
        if (limpios.length < 1 || limpios.length > 4) {
            throw new Error("La partida necesita entre 1 y 4 jugadores");
        }
        if (new Set(limpios.map(n => n.toLowerCase())).size !== limpios.length) {
            throw new Error("Los nombres de los jugadores no pueden repetirse");
        }
        if (!Number.isInteger(objetivo) || objetivo < 1 || objetivo > CATEGORIAS.length) {
            throw new Error("Número de quesitos para ganar no válido");
        }
        this.#jugadores = limpios.map(n => new Jugador(n));
        this.#banco = banco;
        this.#objetivo = objetivo;
    }

    get jugadores() {
        return this.#jugadores;
    }

    get jugadorActual() {
        return this.#jugadores[this.#turno];
    }

    get objetivo() {
        return this.#objetivo;
    }

    get categoriaActual() {
        return this.#categoriaActual;
    }

    get preguntaActual() {
        return this.#preguntaActual;
    }

    get terminada() {
        return this.#terminada;
    }

    get ganador() {
        return this.#ganador;
    }

    girarRuleta() {
        if (this.#terminada) {
            throw new Error("La partida ha terminado");
        }
        const categoria = CATEGORIAS[Math.floor(Math.random() * CATEGORIAS.length)];
        this.#categoriaActual = categoria.id;
        this.#preguntaActual = this.#sacarPregunta(categoria.id);
        return categoria;
    }

    #sacarPregunta(categoria) {
        const indices = [];
        this.#banco.forEach((p, i) => {
            if (p.categoria === categoria) {
                indices.push(i);
            }
        });
        if (indices.length === 0) {
            throw new Error(`No hay preguntas de ${categoria}`);
        }
        let libres = indices.filter(i => !this.#usadas.has(i));
        if (libres.length === 0) {
            indices.forEach(i => this.#usadas.delete(i));
            libres = indices;
        }
        const elegido = libres[Math.floor(Math.random() * libres.length)];
        this.#usadas.add(elegido);
        return this.#banco[elegido].mezclada();
    }

    responder(indice, segundosRestantes) {
        if (!this.#preguntaActual) {
            throw new Error("No hay ninguna pregunta en juego");
        }
        const jugador = this.jugadorActual;
        const categoria = this.#categoriaActual;
        const correcta = this.#preguntaActual.correcta;
        const acierto = indice === correcta;
        let puntos = 0;
        let quesitoNuevo = false;

        if (acierto) {
            const segundos = Math.max(0, Math.min(Partida.SEGUNDOS_POR_PREGUNTA, Math.floor(segundosRestantes)));
            puntos = Partida.PUNTOS_BASE + segundos * Partida.PUNTOS_POR_SEGUNDO;
            quesitoNuevo = jugador.registrarAcierto(categoria, puntos);
            if (jugador.quesitos.length >= this.#objetivo) {
                this.#terminada = true;
                this.#ganador = jugador;
            }
        } else {
            jugador.registrarFallo(categoria);
            this.#turno = (this.#turno + 1) % this.#jugadores.length;
        }

        this.#preguntaActual = null;
        this.#categoriaActual = null;
        return { acierto, correcta, puntos, quesitoNuevo, categoria, jugador, terminada: this.#terminada };
    }

    clasificacion() {
        return [...this.#jugadores].sort((a, b) => b.quesitos.length - a.quesitos.length || b.puntos - a.puntos);
    }

    toJSON() {
        return {
            jugadores: this.#jugadores.map(j => j.toJSON()),
            objetivo: this.#objetivo,
            turno: this.#turno,
            usadas: [...this.#usadas],
            terminada: this.#terminada
        };
    }

    static desdeObjeto(obj, banco) {
        const p = new Partida(obj.jugadores.map(j => j.nombre), banco, obj.objetivo);
        p.#jugadores = obj.jugadores.map(j => Jugador.desdeObjeto(j));
        p.#turno = obj.turno;
        p.#usadas = new Set(obj.usadas.filter(i => i < banco.length));
        p.#terminada = obj.terminada;
        return p;
    }
}
