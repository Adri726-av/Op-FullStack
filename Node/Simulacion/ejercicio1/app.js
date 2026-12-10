const inventario = require('./inventario')
const fs = require('fs/promises')
const path = require('path')

async function leer() {
    try {
        // Guardamos los datos de inventario.json en datos
        const ruta = path.join(__dirname, 'inventario.json')
        const datos = await fs.readFile(ruta, 'utf-8')
        // lo parseamos a objetos
        const lista = JSON.parse(datos)
        // cogemos el dato que haya escrito el usuario en la terminal
        const plataforma = process.argv[2]
        // filtramos dependiendo de si ha escrito o no el usuario
        let listaFiltrada
        if (plataforma) {
            listaFiltrada = lista.filter(juego => juego.plataforma === plataforma)
        }
        else {
            listaFiltrada = lista
        }
        // Comprobamos si el array esta vacio
        if (listaFiltrada.length === 0) {
            console.log('No hay juegos de la plataforma', plataforma)
            process.exit(0)
        }

        const juegosSinStock = inventario.sinStock(listaFiltrada);
        const juegoMasCaro = inventario.masCaro(listaFiltrada);

        const informe = `
        Plataforma: ${plataforma || 'todas'}
        Juegos: ${listaFiltrada.length}
        Valor del stock: ${inventario.valorTotal(listaFiltrada).toFixed(2)} €
        Sin stock: ${juegosSinStock.map(juego => juego.titulo).join(', ')}
        Más caro: ${juegoMasCaro.titulo} (${juegoMasCaro.precio.toFixed(2)} €)
        `;

        console.log(informe)
        // Guardar en informe.txt
        const rutaInforme = path.join(__dirname, 'informe.txt')
        await fs.writeFile(rutaInforme, informe)
        console.log('Informe creado en informe.txt')
    } catch (error) {
        console.error(error)
        process.exit(1)
    }
}

leer()