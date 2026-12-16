const mongoose = require('mongoose')

const juegoSchema = new mongoose.Schema({
    // unique no es un validador: crea un índice único en MongoDB
    titulo : { type: String , required: true, unique: true},
    plataforma : { type: String, required: true},
    precio : { type: Number, required: true, min: 0}
})

const Juego = mongoose.model('Juego', juegoSchema, 'juegos')

module.exports = Juego
