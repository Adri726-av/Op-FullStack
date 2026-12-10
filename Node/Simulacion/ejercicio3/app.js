const express = require('express')
const app = express()
const PORT = 3000

app.set('view engine', 'ejs')
app.set('views', __dirname + '/views')
app.use(express.static(__dirname + '/public'))

// Middlewares que leen los datos de los formularios y datos JSON
app.use(express.urlencoded({ extended: true })) // formularios
app.use(express.json()) // JSON

// Rutas
app.use('/', require('./routes/web'))
app.use('/carta', require('./routes/productos'))

// 404: siempre la última
app.use((req, res) => {
  res.status(404).render('404', { titulo: 'Página no encontrada' })
})

app.listen(PORT, () => {
  console.log(`Servidor en http://localhost:${PORT}`)
})
