class Pregunta {
    #categoria;
    #texto;
    #opciones;
    #correcta;
    #propia;

    constructor(categoria, texto, opciones, correcta, propia = false) {
        if (!CATEGORIAS.some(c => c.id === categoria)) {
            throw new Error(`Categoría no válida: ${categoria}`);
        }
        if (typeof texto !== "string" || texto.trim() === "") {
            throw new Error("La pregunta no puede estar vacía");
        }
        if (!Array.isArray(opciones) || opciones.length !== 4 || opciones.some(o => String(o).trim() === "")) {
            throw new Error("La pregunta necesita 4 opciones");
        }
        if (!Number.isInteger(correcta) || correcta < 0 || correcta > 3) {
            throw new Error("La respuesta correcta debe estar entre 0 y 3");
        }
        this.#categoria = categoria;
        this.#texto = texto.trim();
        this.#opciones = opciones.map(o => String(o).trim());
        this.#correcta = correcta;
        this.#propia = propia;
    }

    get categoria() {
        return this.#categoria;
    }

    get texto() {
        return this.#texto;
    }

    get opciones() {
        return [...this.#opciones];
    }

    get correcta() {
        return this.#correcta;
    }

    get propia() {
        return this.#propia;
    }

    mezclada() {
        const orden = [0, 1, 2, 3];
        for (let i = orden.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [orden[i], orden[j]] = [orden[j], orden[i]];
        }
        return {
            texto: this.#texto,
            categoria: this.#categoria,
            opciones: orden.map(i => this.#opciones[i]),
            correcta: orden.indexOf(this.#correcta)
        };
    }

    toJSON() {
        return {
            categoria: this.#categoria,
            texto: this.#texto,
            opciones: this.#opciones,
            correcta: this.#correcta
        };
    }

    static desdeObjeto(obj, propia = false) {
        return new Pregunta(obj.categoria, obj.texto, obj.opciones, obj.correcta, propia);
    }
}
