class Estadisticas {
    static acumular(partida) {
        const datos = Almacen.estadisticas();
        for (const j of partida.jugadores) {
            const clave = j.nombre.toLowerCase();
            if (!datos[clave]) {
                datos[clave] = { nombre: j.nombre, partidas: 0, ganadas: 0, aciertos: 0, fallos: 0, puntos: 0, porCategoria: {} };
            }
            const e = datos[clave];
            e.nombre = j.nombre;
            e.partidas++;
            e.ganadas += partida.ganador === j ? 1 : 0;
            e.aciertos += j.aciertos;
            e.fallos += j.fallos;
            e.puntos += j.puntos;
            const porCat = j.porCategoria;
            for (const id in porCat) {
                if (!e.porCategoria[id]) {
                    e.porCategoria[id] = { aciertos: 0, fallos: 0 };
                }
                e.porCategoria[id].aciertos += porCat[id].aciertos;
                e.porCategoria[id].fallos += porCat[id].fallos;
            }
        }
        Almacen.guardarEstadisticas(datos);
    }

    static porcentaje(aciertos, fallos) {
        const total = aciertos + fallos;
        return total === 0 ? 0 : Math.round((aciertos / total) * 100);
    }

    static resumen() {
        const datos = Almacen.estadisticas();
        return Object.values(datos)
            .map(e => {
                const categorias = CATEGORIAS
                    .map(c => {
                        const pc = e.porCategoria[c.id] || { aciertos: 0, fallos: 0 };
                        return { ...c, aciertos: pc.aciertos, fallos: pc.fallos, porcentaje: Estadisticas.porcentaje(pc.aciertos, pc.fallos), jugadas: pc.aciertos + pc.fallos };
                    });
                const jugadas = categorias.filter(c => c.jugadas > 0);
                const ordenadas = [...jugadas].sort((a, b) => b.porcentaje - a.porcentaje);
                return {
                    nombre: e.nombre,
                    partidas: e.partidas,
                    ganadas: e.ganadas,
                    aciertos: e.aciertos,
                    fallos: e.fallos,
                    porcentaje: Estadisticas.porcentaje(e.aciertos, e.fallos),
                    media: e.partidas === 0 ? 0 : Math.round(e.puntos / e.partidas),
                    mejor: ordenadas.length > 0 && ordenadas[0].porcentaje > 0 ? ordenadas[0] : null,
                    peor: ordenadas.length > 1 ? ordenadas[ordenadas.length - 1] : null,
                    categorias
                };
            })
            .sort((a, b) => b.ganadas - a.ganadas || b.porcentaje - a.porcentaje);
    }
}
