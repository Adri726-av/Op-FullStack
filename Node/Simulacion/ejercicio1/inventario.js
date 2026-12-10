function valorTotal(lista) {
    return lista.reduce((total, juego) => {
        return total + (juego.precio * juego.stock)
    }, 0)
}

function sinStock(lista) {
    return lista.filter(juego => juego.stock === 0)
}

function masCaro(lista) {
    return lista.reduce((caro, juego) => {
        if(juego.precio > caro.precio) {
            return juego
        }
        else {
            return caro
        }
    })
}

module.exports = { valorTotal, sinStock, masCaro }