class Jugador {
    #nombre;
    #puntos = 0;
    #quesitos = new Set();
    #aciertos = 0;
    #fallos = 0;
    #porCategoria = {};

    constructor(nombre) {
        if (typeof nombre !== "string" || nombre.trim() === "") {
            throw new Error("El jugador necesita un nombre");
        }
        this.#nombre = nombre.trim();
        for (const c of CATEGORIAS) {
            this.#porCategoria[c.id] = { aciertos: 0, fallos: 0 };
        }
    }

    get nombre() {
        return this.#nombre;
    }

    get puntos() {
        return this.#puntos;
    }

    get quesitos() {
        return [...this.#quesitos];
    }

    get aciertos() {
        return this.#aciertos;
    }

    get fallos() {
        return this.#fallos;
    }

    get porCategoria() {
        return structuredClone(this.#porCategoria);
    }

    tieneQuesito(categoria) {
        return this.#quesitos.has(categoria);
    }

    registrarAcierto(categoria, puntos) {
        this.#aciertos++;
        this.#puntos += puntos;
        this.#porCategoria[categoria].aciertos++;
        if (this.#quesitos.has(categoria)) {
            return false;
        }
        this.#quesitos.add(categoria);
        return true;
    }

    registrarFallo(categoria) {
        this.#fallos++;
        this.#porCategoria[categoria].fallos++;
    }

    toJSON() {
        return {
            nombre: this.#nombre,
            puntos: this.#puntos,
            quesitos: [...this.#quesitos],
            aciertos: this.#aciertos,
            fallos: this.#fallos,
            porCategoria: this.#porCategoria
        };
    }

    static desdeObjeto(obj) {
        const j = new Jugador(obj.nombre);
        j.#puntos = obj.puntos;
        j.#quesitos = new Set(obj.quesitos);
        j.#aciertos = obj.aciertos;
        j.#fallos = obj.fallos;
        for (const id in obj.porCategoria) {
            j.#porCategoria[id] = { ...obj.porCategoria[id] };
        }
        return j;
    }
}
