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

router.get('/nuevo' , async (req, res) => {
    res.render('nuevo', {
        titulo: 'Nuevo producto',
        producto: {}
    })
})

router.get('/:id', async (req, res) => {
    const id = req.params.id
    const producto = await arrayProductos.find(p => p.id === id)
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

router.post('/', async (req, res) => {
    const nombre = req.body.nombre
    const categoria = req.body.categoria
    const precio = Number(req.body.precio)
    if (nombre.trim() === '' || isNaN(precio) || precio < 0) {
        return res.render('nuevo', {
            titulo: 'Nuevo producto',
            producto: req.body,
            error: 'Revisa los datos: nombre y precio (0 o más) son obligatorios'
        })
    }
    // para tener el id autoincrementado (sacado de ChatGPT)
    const ultimoProducto = arrayProductos[arrayProductos.length - 1]
    const numero = Number(ultimoProducto.id.substring(1))
    const nuevoId = 'p' + String(numero + 1).padStart(2, '0')
    const producto = {
        id: nuevoId,
        nombre: nombre,
        categoria: categoria,
        precio: precio,
        disponible: true
    }
    arrayProductos.push(producto)
    res.redirect('/carta')
})

router.delete('/:id', (req, res) => {
    const id = req.params.id
    const indice = arrayProductos.findIndex(p => p.id === id)
    if (indice === -1) {
        res.json({estado: false, mensaje: 'El producto no existe'})
    }
    else {
        arrayProductos.splice(indice, 1)
        res.json({estado: true, mensaje: 'Producto eliminado'})
    }
})

router.put('/:id', async (req, res) => {
    const id = req.params.id
    const producto = arrayProductos.find(p => p.id === id)
    if (!producto) {
        return res.json({
            estado: false,
            mensaje: 'El producto no existe'
        })
    }
    const nombre = req.body.nombre
    const categoria = req.body.categoria
    const precio = Number(req.body.precio)
    if (nombre.trim() === '' || isNaN(precio) || precio < 0) {
        return res.json({
            estado: false,
            mensaje: 'No se pudo editar: revisa los datos'
        })
    }
    producto.nombre = nombre
    producto.categoria = categoria
    producto.precio = precio
    res.json({
        estado: true,
        mensaje: 'Producto editado'
    })
})

module.exports = router