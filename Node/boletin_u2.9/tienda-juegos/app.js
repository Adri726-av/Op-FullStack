require('dotenv').config({ quiet: true}) // lee el .env
const express = require('express')
const mongoose = require('mongoose')
const cors = require('cors')
const app = express()
const PORT = process.env.PORT || 3000

mongoose.connect(process.env.MONGODB_URI)
    .then(() => console.log('Base de datos conectada'))
    .catch((err) => console.error('Error BD: ', err.message))

app.use(express.urlencoded({ extended: true })) // formularios
app.use(express.json()) // JSON
// CORS: solo en la API y solo para el cliente del puerto 4200
app.use('/api', cors({ origin: 'http://localhost:4200' }))

app.set('view engine', 'ejs')
app.set('views', __dirname + '/views')
app.use(express.static(__dirname + '/public'))
// Todas las rutas están aquí... de momento
app.use('/', require('./routes/web'))
app.use('/contacto', require('./routes/web'))
app.use('/juegos', require('./routes/juegos'))
app.use('/plataformas', require('./routes/plataformas'))
app.use('/api/juegos', require('./routes/api'))
// 404: siempre la última
app.use((req, res) => {
res.status(404).render('404', { titulo: 'Página no encontrada' })
})
app.listen(PORT, () => {
console.log(`Servidor en http://localhost:${PORT}`)
})