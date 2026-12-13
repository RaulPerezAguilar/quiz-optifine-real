class Interfaz {
    #rotacion = 0;
    #intervalo = null;

    constructor() {
        this.$ = id => document.getElementById(id);
        this.#pintarRuleta();
    }

    mostrar(pantalla) {
        document.querySelectorAll(".pantalla").forEach(p => p.classList.remove("activa"));
        this.$(`pantalla-${pantalla}`).classList.add("activa");
        window.scrollTo(0, 0);
    }

    #pintarRuleta() {
        const paso = 360 / CATEGORIAS.length;
        const tramos = CATEGORIAS.map((c, i) => `${c.color} ${i * paso}deg ${(i + 1) * paso}deg`);
        this.$("ruleta").style.background = `conic-gradient(${tramos.join(", ")})`;
    }

    anadirFilaJugador(nombre = "") {
        const lista = this.$("lista-jugadores");
        if (lista.children.length >= 4) {
            return false;
        }
        const fila = document.createElement("div");
        fila.className = "fila-jugador";
        const input = document.createElement("input");
        input.type = "text";
        input.maxLength = 20;
        input.placeholder = `Jugador ${lista.children.length + 1}`;
        input.value = nombre;
        const quitar = document.createElement("button");
        quitar.type = "button";
        quitar.className = "btn btn-secundario";
        quitar.textContent = "Quitar";
        quitar.addEventListener("click", () => {
            if (lista.children.length > 1) {
                fila.remove();
                this.#renumerar();
            }
        });
        fila.append(input, quitar);
        lista.appendChild(fila);
        return true;
    }

    #renumerar() {
        [...this.$("lista-jugadores").querySelectorAll("input")].forEach((input, i) => {
            input.placeholder = `Jugador ${i + 1}`;
        });
    }

    leerJugadores() {
        return [...this.$("lista-jugadores").querySelectorAll("input")]
            .map((input, i) => input.value.trim() || input.placeholder || `Jugador ${i + 1}`);
    }

    error(id, mensaje) {
        this.$(id).textContent = mensaje;
    }

    pintarMarcador(partida) {
        const marcador = this.$("marcador");
        marcador.innerHTML = "";
        for (const j of partida.jugadores) {
            const tarjeta = document.createElement("div");
            tarjeta.className = "tarjeta-jugador" + (j === partida.jugadorActual ? " actual" : "");
            const nombre = document.createElement("div");
            nombre.className = "nombre";
            nombre.textContent = j.nombre;
            const puntos = document.createElement("div");
            puntos.className = "puntos";
            puntos.textContent = `${j.puntos} puntos · ${j.quesitos.length}/${partida.objetivo} quesitos`;
            const quesitos = document.createElement("div");
            quesitos.className = "quesitos";
            for (const c of CATEGORIAS) {
                const q = document.createElement("span");
                q.className = "quesito" + (j.tieneQuesito(c.id) ? " conseguido" : "");
                q.style.background = c.color;
                q.title = c.nombre;
                quesitos.appendChild(q);
            }
            tarjeta.append(nombre, puntos, quesitos);
            marcador.appendChild(tarjeta);
        }
        this.$("turno").textContent = `Turno de ${partida.jugadorActual.nombre}`;
    }

    modoRuleta() {
        this.$("zona-pregunta").hidden = true;
        this.$("btn-girar").hidden = false;
        this.$("btn-girar").disabled = false;
    }

    animarRuleta(categoria, alTerminar) {
        const indice = CATEGORIAS.findIndex(c => c.id === categoria.id);
        const paso = 360 / CATEGORIAS.length;
        const destino = 360 - (indice * paso + paso / 2);
        const actual = ((this.#rotacion % 360) + 360) % 360;
        this.#rotacion += 360 * 4 + ((destino - actual + 360) % 360);
        this.$("btn-girar").disabled = true;
        const ruleta = this.$("ruleta");
        ruleta.style.transform = `rotate(${this.#rotacion}deg)`;
        const fin = () => {
            ruleta.removeEventListener("transitionend", fin);
            clearTimeout(seguridad);
            alTerminar();
        };
        const seguridad = setTimeout(fin, 2600);
        ruleta.addEventListener("transitionend", fin);
    }

    mostrarPregunta(pregunta, alResponder) {
        const categoria = CATEGORIAS.find(c => c.id === pregunta.categoria);
        this.$("btn-girar").hidden = true;
        const zona = this.$("zona-pregunta");
        zona.hidden = false;
        zona.style.borderTopColor = categoria.color;
        const etiqueta = this.$("etiqueta-categoria");
        etiqueta.textContent = categoria.nombre;
        etiqueta.style.background = categoria.color;
        this.$("texto-pregunta").textContent = pregunta.texto;
        this.$("feedback").textContent = "";
        this.$("feedback").className = "feedback";
        this.$("btn-siguiente").hidden = true;
        const opciones = this.$("opciones");
        opciones.innerHTML = "";
        pregunta.opciones.forEach((texto, i) => {
            const boton = document.createElement("button");
            boton.type = "button";
            boton.className = "btn opcion";
            const letra = document.createElement("span");
            letra.className = "letra";
            letra.textContent = "ABCD"[i];
            boton.append(letra, document.createTextNode(texto));
            boton.addEventListener("click", () => alResponder(i));
            opciones.appendChild(boton);
        });
    }

    iniciarTemporizador(segundos, alAgotarse) {
        this.pararTemporizador();
        let restantes = segundos;
        const barra = this.$("barra-tiempo");
        const texto = this.$("segundos");
        const pintar = () => {
            barra.style.width = `${(restantes / segundos) * 100}%`;
            barra.classList.toggle("poco", restantes <= 5);
            texto.textContent = `${restantes} s`;
        };
        barra.style.transition = "none";
        pintar();
        void barra.offsetWidth;
        barra.style.transition = "";
        this.#intervalo = setInterval(() => {
            restantes--;
            pintar();
            if (restantes <= 0) {
                this.pararTemporizador();
                alAgotarse();
            }
        }, 1000);
        return () => restantes;
    }

    pararTemporizador() {
        clearInterval(this.#intervalo);
        this.#intervalo = null;
    }

    mostrarResultado(resultado, elegida, partida) {
        const botones = this.$("opciones").querySelectorAll(".opcion");
        botones.forEach((b, i) => {
            b.disabled = true;
            if (i === resultado.correcta) {
                b.classList.add("correcta");
            } else if (i === elegida) {
                b.classList.add("incorrecta");
            }
        });
        const feedback = this.$("feedback");
        const categoria = CATEGORIAS.find(c => c.id === resultado.categoria);
        if (resultado.acierto) {
            feedback.className = "feedback bien";
            feedback.textContent = `¡Correcto! +${resultado.puntos} puntos` + (resultado.quesitoNuevo ? ` y quesito de ${categoria.nombre}` : "");
        } else {
            feedback.className = "feedback mal";
            feedback.textContent = elegida === null ? "Se acabó el tiempo." : "Fallaste.";
            if (!partida.terminada) {
                feedback.textContent += ` Le toca a ${partida.jugadorActual.nombre}.`;
            }
        }
        const siguiente = this.$("btn-siguiente");
        siguiente.textContent = resultado.terminada ? "Ver resultados" : "Siguiente";
        siguiente.hidden = false;
        siguiente.focus();
        this.pintarMarcador(partida);
    }

    mostrarFin(partida) {
        this.$("titulo-ganador").textContent = `¡${partida.ganador.nombre} gana la partida!`;
        const cuerpo = this.$("tabla-final");
        cuerpo.innerHTML = "";
        partida.clasificacion().forEach((j, i) => {
            const fila = document.createElement("tr");
            if (j === partida.ganador) {
                fila.className = "ganador";
            }
            for (const valor of [i + 1, j.nombre, `${j.quesitos.length}/${partida.objetivo}`, `${j.aciertos}/${j.aciertos + j.fallos}`, j.puntos]) {
                const td = document.createElement("td");
                td.textContent = valor;
                fila.appendChild(td);
            }
            cuerpo.appendChild(fila);
        });
        this.mostrar("fin");
    }
}
