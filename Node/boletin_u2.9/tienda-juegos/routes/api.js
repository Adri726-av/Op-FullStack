// routes/api.js -> API REST de juegos (siempre JSON)
const express = require('express')
const router = express.Router()
const Juego = require('../models/juego')

const ERROR_DATOS = 'Revisa los datos: título, plataforma y precio (0 o más) son obligatorios'
const ERROR_REPETIDO = 'Ya existe un juego con ese título'

// Traduce un error de Mongoose/MongoDB al mensaje JSON de la API
function mensajeError(error) {
  if (error.code === 11000) return ERROR_REPETIDO // título repetido
  if (error.name === 'CastError' && error.path === '_id') return 'Id no válido'
  return ERROR_DATOS
}

// GET /api/juegos · ?plataforma=Switch · ?max=30 · combinables
router.get('/', async (req, res) => {
  const filtro = {} // vacío = todos
  if (req.query.plataforma) {
    filtro.plataforma = String(req.query.plataforma)
  }
  if (req.query.max !== undefined) {
    const max = Number(req.query.max)
    if (String(req.query.max).trim() === '' || isNaN(max)) {
      return res.status(400).json({ error: 'max debe ser un número' })
    }
    filtro.precio = { $lte: max } // menor o igual
  }
  const lista = await Juego.find(filtro).sort({ titulo: 1 })
  res.json(lista) // 200 + array (si no hay ninguno, [])
})

// GET /api/juegos/:id -> uno
router.get('/:id', async (req, res) => {
  try {
    const juego = await Juego.findById(req.params.id)
    if (!juego) {
      return res.status(404).json({ error: 'Juego no encontrado' })
    }
    res.json(juego)
  } catch {
    res.status(400).json({ error: 'Id no válido' })
  }
})

// POST /api/juegos -> crear
router.post('/', async (req, res) => {
  try {
    const nuevo = await Juego.create(req.body || {})
    res.status(201).json(nuevo) // 201 Created
  } catch (error) {
    if (error.code === 11000) {
      return res.status(400).json({ error: ERROR_REPETIDO })
    }
    res.status(400).json({ error: ERROR_DATOS })
  }
})

// PUT /api/juegos/:id -> modificar solo los campos que lleguen
router.put('/:id', async (req, res) => {
  try {
    const opciones = { returnDocument: 'after', runValidators: true }
    const actualizado = await Juego.findByIdAndUpdate(
      req.params.id, req.body || {}, opciones)
    if (!actualizado) {
      return res.status(404).json({ error: 'Juego no encontrado' })
    }
    res.json(actualizado) // 200 + el juego ya modificado
  } catch (error) {
    res.status(400).json({ error: mensajeError(error) })
  }
})

// DELETE /api/juegos/:id -> borrar
router.delete('/:id', async (req, res) => {
  try {
    const borrado = await Juego.findByIdAndDelete(req.params.id)
    if (!borrado) {
      return res.status(404).json({ error: 'Juego no encontrado' })
    }
    res.status(204).end() // 204 No Content
  } catch {
    res.status(400).json({ error: 'Id no válido' })
  }
})

module.exports = router
