const API = 'http://localhost:3000/api/juegos'

const cajaError = document.getElementById('error')
const formulario = document.getElementById('formulario')
const total = document.getElementById('total')
const tbody = document.getElementById('juegos')

function mostrarError(mensaje) {
  cajaError.textContent = mensaje
  cajaError.classList.remove('d-none')
}

function ocultarError() {
  cajaError.classList.add('d-none')
}

// Pide los juegos a la API y pinta el total y la tabla
async function cargar() {
  try {
    const respuesta = await fetch(API)
    const juegos = await respuesta.json()
    ocultarError()
    total.textContent = `Total: ${juegos.length} juegos`
    tbody.innerHTML = ''
    for (const juego of juegos) {
      const fila = document.createElement('tr')
      fila.innerHTML = `
        <td>${juego.titulo}</td>
        <td>${juego.plataforma}</td>
        <td>${juego.precio}</td>
        <td><button class="btn btn-danger btn-sm" data-id="${juego._id}">Borrar</button></td>`
      tbody.appendChild(fila)
    }
  } catch (error) {
    mostrarError('No se puede conectar con la API (¿servidor apagado o CORS?)')
  }
}

// Añadir: POST con el cuerpo en JSON
formulario.addEventListener('submit', async (e) => {
  e.preventDefault()
  const datos = Object.fromEntries(new FormData(formulario))
  try {
    const respuesta = await fetch(API, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(datos)
    })
    if (respuesta.status === 201) {
      formulario.reset()
      ocultarError()
      cargar()
    } else {
      const cuerpo = await respuesta.json()
      mostrarError(cuerpo.error)
    }
  } catch (error) {
    mostrarError('No se puede conectar con la API (¿servidor apagado o CORS?)')
  }
})

// Borrar: un solo listener en el tbody
tbody.addEventListener('click', async (e) => {
  const id = e.target.dataset.id
  if (!id) return
  if (!confirm('¿Seguro que quieres borrar este juego?')) return
  try {
    const respuesta = await fetch(`${API}/${id}`, { method: 'DELETE' })
    if (respuesta.status === 204) {
      cargar()
    } else {
      const cuerpo = await respuesta.json()
      mostrarError(cuerpo.error)
    }
  } catch (error) {
    mostrarError('No se puede conectar con la API (¿servidor apagado o CORS?)')
  }
})

cargar()
