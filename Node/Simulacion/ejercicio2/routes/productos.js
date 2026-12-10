const express = require('express')
const router = express.Router()

const arrayProductos = [
  { id: 'p01', nombre: 'Bocadillo de tortilla', categoria: 'Bocadillos', precio: 2.5, disponible: true },
  { id: 'p02', nombre: 'Bocadillo de jamón', categoria: 'Bocadillos', precio: 2.8, disponible: true },
  { id: 'p03', nombre: 'Café con leche', categoria: 'Bebidas', precio: 1.2, disponible: true },
  { id: 'p04', nombre: 'Zumo de naranja', categoria: 'Bebidas', precio: 1.8, disponible: false },
  { id: 'p05', nombre: 'Croissant', categoria: 'Dulces', precio: 1.5, disponible: true },
  { id: 'p06', nombre: 'Napolitana de chocolate', categoria: 'Dulces', precio: 1.7, disponible: false }
]

router.get('/', (req, res) => {
    res.render('productos', {
        titulo: 'Carta',
        productos: arrayProductos
    })
})

router.get('/disponibles', (req, res) => {
    res.render('productos', {
        titulo: 'Productos disponibles',
        productos: arrayProductos.filter(producto => producto.disponible === true)
    })
})

router.get('/:id', async (req, res) => {
    const id = req.params.id
    const producto = arrayProductos.find(p => p.id === id)
    if (producto) {
        res.render('detalle', {
            titulo: producto.nombre,
            producto
        })
    }
    else {
        res.status(404).render('detalle', {
        titulo: 'Producto no encontrado',
        producto: null
        })
    }
})

module.exports = router