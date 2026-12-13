class App {
    #ui;
    #partida = null;
    #tiempoRestante = null;
    #respondida = false;

    constructor() {
        this.#ui = new Interfaz();
        this.#ui.anadirFilaJugador();
        this.#ui.anadirFilaJugador();
        Paneles.rellenarCategorias();
        this.#enlazarEventos();
        this.#actualizarContinuar();
    }

    #enlazarEventos() {
        const $ = id => document.getElementById(id);
        $("btn-anadir-jugador").addEventListener("click", () => {
            if (!this.#ui.anadirFilaJugador()) {
                this.#ui.error("error-inicio", "Máximo 4 jugadores.");
            }
        });
        $("btn-jugar").addEventListener("click", () => this.#nuevaPartida());
        $("btn-continuar").addEventListener("click", () => this.#continuarPartida());
        $("btn-girar").addEventListener("click", () => this.#girar());
        $("btn-siguiente").addEventListener("click", () => this.#siguiente());
        $("btn-salir").addEventListener("click", () => this.#salir());
        $("btn-ranking").addEventListener("click", () => {
            Paneles.pintarRanking();
            this.#ui.mostrar("ranking");
        });
        $("btn-estadisticas").addEventListener("click", () => {
            Paneles.pintarEstadisticas();
            this.#ui.mostrar("estadisticas");
        });
        $("btn-preguntas").addEventListener("click", () => {
            this.#pintarPreguntas();
            this.#ui.mostrar("preguntas");
        });
        $("btn-borrar-ranking").addEventListener("click", () => {
            if (confirm("¿Borrar el ranking y las estadísticas?")) {
                Almacen.borrarRankingYEstadisticas();
                Paneles.pintarRanking();
            }
        });
        $("form-pregunta").addEventListener("submit", e => this.#guardarPregunta(e));
        $("btn-exportar").addEventListener("click", () => Paneles.exportar());
        $("input-importar").addEventListener("change", e => this.#importar(e));
        document.querySelectorAll(".volver").forEach(b => b.addEventListener("click", () => this.#irAlInicio()));
        document.addEventListener("keydown", e => this.#teclado(e));
    }

    #irAlInicio() {
        this.#ui.pararTemporizador();
        this.#actualizarContinuar();
        this.#ui.error("error-inicio", "");
        this.#ui.mostrar("inicio");
    }

    #actualizarContinuar() {
        document.getElementById("btn-continuar").hidden = Almacen.cargarPartida(Almacen.bancoCompleto()) === null;
    }

    #nuevaPartida() {
        const objetivo = Number(document.getElementById("objetivo").value);
        try {
            this.#partida = new Partida(this.#ui.leerJugadores(), Almacen.bancoCompleto(), objetivo);
        } catch (error) {
            this.#ui.error("error-inicio", error.message);
            return;
        }
        this.#empezar();
    }

    #continuarPartida() {
        this.#partida = Almacen.cargarPartida(Almacen.bancoCompleto());
        if (this.#partida === null) {
            this.#actualizarContinuar();
            return;
        }
        this.#empezar();
    }

    #empezar() {
        this.#ui.error("error-inicio", "");
        Almacen.guardarPartida(this.#partida);
        this.#ui.pintarMarcador(this.#partida);
        this.#ui.modoRuleta();
        this.#ui.mostrar("juego");
    }

    #girar() {
        const categoria = this.#partida.girarRuleta();
        this.#ui.animarRuleta(categoria, () => {
            this.#respondida = false;
            this.#ui.mostrarPregunta(this.#partida.preguntaActual, i => this.#responder(i));
            this.#tiempoRestante = this.#ui.iniciarTemporizador(Partida.SEGUNDOS_POR_PREGUNTA, () => this.#responder(null));
        });
    }

    #responder(indice) {
        if (this.#respondida) {
            return;
        }
        this.#respondida = true;
        this.#ui.pararTemporizador();
        const segundos = this.#tiempoRestante ? this.#tiempoRestante() : 0;
        const resultado = this.#partida.responder(indice, segundos);
        Almacen.guardarPartida(this.#partida);
        this.#ui.mostrarResultado(resultado, indice, this.#partida);
    }

    #siguiente() {
        if (this.#partida.terminada) {
            Almacen.registrarResultados(this.#partida);
            Almacen.borrarPartida();
            this.#ui.mostrarFin(this.#partida);
            return;
        }
        this.#ui.modoRuleta();
    }

    #salir() {
        if (this.#partida && this.#partida.preguntaActual && !this.#respondida) {
            this.#responder(null);
        }
        if (this.#partida && !this.#partida.terminada) {
            Almacen.guardarPartida(this.#partida);
        }
        this.#irAlInicio();
    }

    #teclado(e) {
        const enJuego = document.getElementById("pantalla-juego").classList.contains("activa");
        if (!enJuego || e.target.tagName === "INPUT") {
            return;
        }
        const zona = document.getElementById("zona-pregunta");
        if (!zona.hidden && !this.#respondida && ["1", "2", "3", "4"].includes(e.key)) {
            this.#responder(Number(e.key) - 1);
        }
    }

    #pintarPreguntas() {
        Paneles.pintarPreguntasPropias(i => {
            Almacen.borrarPregunta(i);
            this.#pintarPreguntas();
        });
    }

    #guardarPregunta(e) {
        e.preventDefault();
        try {
            const pregunta = Paneles.leerFormulario();
            if (!Almacen.anadirPregunta(pregunta)) {
                throw new Error("No se ha podido guardar en el navegador");
            }
            Paneles.limpiarFormulario();
            this.#pintarPreguntas();
        } catch (error) {
            this.#ui.error("error-pregunta", error.message);
        }
    }

    #importar(e) {
        const archivo = e.target.files[0];
        if (!archivo) {
            return;
        }
        const lector = new FileReader();
        lector.onload = () => {
            try {
                const datos = JSON.parse(lector.result);
                if (!Array.isArray(datos)) {
                    throw new Error();
                }
                const anadidas = Almacen.importarPreguntas(datos);
                alert(`Se han importado ${anadidas} preguntas.`);
                this.#pintarPreguntas();
            } catch {
                alert("El archivo no tiene un formato de preguntas válido.");
            }
            e.target.value = "";
        };
        lector.readAsText(archivo);
    }
}

window.addEventListener("load", () => new App());
