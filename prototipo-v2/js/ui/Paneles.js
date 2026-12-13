class Paneles {
    static #celdas(fila, valores) {
        for (const valor of valores) {
            const td = document.createElement("td");
            td.textContent = valor;
            fila.appendChild(td);
        }
    }

    static pintarRanking() {
        const cuerpo = document.getElementById("tabla-ranking");
        cuerpo.innerHTML = "";
        const ranking = Almacen.ranking();
        if (ranking.length === 0) {
            const fila = document.createElement("tr");
            const td = document.createElement("td");
            td.colSpan = 5;
            td.className = "vacio";
            td.textContent = "Todavía no hay partidas. ¡Juega una!";
            fila.appendChild(td);
            cuerpo.appendChild(fila);
            return;
        }
        ranking.forEach((r, i) => {
            const fila = document.createElement("tr");
            if (r.ganador) {
                fila.className = "ganador";
            }
            Paneles.#celdas(fila, [i + 1, r.nombre, r.puntos, r.quesitos, r.fecha]);
            cuerpo.appendChild(fila);
        });
    }

    static pintarEstadisticas() {
        const contenedor = document.getElementById("lista-estadisticas");
        contenedor.innerHTML = "";
        const resumen = Estadisticas.resumen();
        if (resumen.length === 0) {
            const p = document.createElement("p");
            p.className = "vacio";
            p.textContent = "Sin estadísticas todavía.";
            contenedor.appendChild(p);
            return;
        }
        for (const e of resumen) {
            const tarjeta = document.createElement("div");
            tarjeta.className = "tarjeta-estadistica";
            const titulo = document.createElement("h3");
            titulo.textContent = e.nombre;
            const datos = document.createElement("p");
            datos.textContent = `${e.partidas} partidas · ${e.ganadas} ganadas · ${e.porcentaje}% de aciertos · ${e.media} puntos de media`;
            const extremos = document.createElement("p");
            extremos.textContent = `Mejor quesito: ${e.mejor ? e.mejor.nombre : "-"} · Peor quesito: ${e.peor ? e.peor.nombre : "-"}`;
            const barras = document.createElement("div");
            barras.className = "barras";
            for (const c of e.categorias) {
                const fila = document.createElement("div");
                fila.className = "barra-cat";
                const nombre = document.createElement("span");
                nombre.textContent = c.nombre;
                const fondo = document.createElement("div");
                fondo.className = "fondo";
                const relleno = document.createElement("div");
                relleno.className = "relleno";
                relleno.style.width = `${c.porcentaje}%`;
                relleno.style.background = c.color;
                fondo.appendChild(relleno);
                const valor = document.createElement("span");
                valor.textContent = c.jugadas === 0 ? "-" : `${c.porcentaje}%`;
                fila.append(nombre, fondo, valor);
                barras.appendChild(fila);
            }
            tarjeta.append(titulo, datos, extremos, barras);
            contenedor.appendChild(tarjeta);
        }
    }

    static rellenarCategorias() {
        const select = document.getElementById("nueva-categoria");
        select.innerHTML = "";
        for (const c of CATEGORIAS) {
            const opcion = document.createElement("option");
            opcion.value = c.id;
            opcion.textContent = c.nombre;
            select.appendChild(opcion);
        }
    }

    static leerFormulario() {
        const form = document.getElementById("form-pregunta");
        const categoria = document.getElementById("nueva-categoria").value;
        const texto = document.getElementById("nueva-texto").value;
        const opciones = [...form.querySelectorAll(".nueva-opcion")].map(i => i.value);
        const correcta = Number(form.querySelector('input[name="correcta"]:checked').value);
        return new Pregunta(categoria, texto, opciones, correcta, true);
    }

    static limpiarFormulario() {
        const form = document.getElementById("form-pregunta");
        document.getElementById("nueva-texto").value = "";
        form.querySelectorAll(".nueva-opcion").forEach(i => i.value = "");
        form.querySelector('input[name="correcta"][value="0"]').checked = true;
        document.getElementById("error-pregunta").textContent = "";
    }

    static pintarPreguntasPropias(alBorrar) {
        const banco = Almacen.bancoCompleto();
        const contador = document.getElementById("contador-preguntas");
        contador.innerHTML = "";
        for (const c of CATEGORIAS) {
            const span = document.createElement("span");
            span.style.background = c.color;
            span.textContent = `${c.nombre}: ${banco.filter(p => p.categoria === c.id).length}`;
            contador.appendChild(span);
        }
        const lista = document.getElementById("lista-propias");
        lista.innerHTML = "";
        const propias = Almacen.preguntasPropias();
        if (propias.length === 0) {
            const li = document.createElement("li");
            li.className = "vacio";
            li.textContent = "Aún no habéis añadido preguntas propias.";
            lista.appendChild(li);
            return;
        }
        propias.forEach((p, i) => {
            const categoria = CATEGORIAS.find(c => c.id === p.categoria);
            const li = document.createElement("li");
            li.style.borderLeftColor = categoria.color;
            const texto = document.createElement("span");
            texto.textContent = `${p.texto} → ${p.opciones[p.correcta]}`;
            const borrar = document.createElement("button");
            borrar.type = "button";
            borrar.className = "btn btn-peligro";
            borrar.textContent = "Borrar";
            borrar.addEventListener("click", () => alBorrar(i));
            li.append(texto, borrar);
            lista.appendChild(li);
        });
    }

    static exportar() {
        const datos = JSON.stringify(Almacen.preguntasPropias().map(p => p.toJSON()), null, 2);
        const enlace = document.createElement("a");
        enlace.href = URL.createObjectURL(new Blob([datos], { type: "application/json" }));
        enlace.download = "preguntas-quiz-optifine.json";
        document.body.appendChild(enlace);
        enlace.click();
        enlace.remove();
        URL.revokeObjectURL(enlace.href);
    }
}
