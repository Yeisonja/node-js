// Aplicación que nos diga el puerto disponible con node js
// net es un módulo que permite hacer conexiones tcp/ip, es más rápido que http y pregunta si el puerto está abierto
const net = require('node:net')

// Creamos una función
function findAvailablePort(desiredPort) {
  // Vamos a envolver lo que vamos a hacer en una promesa y la devolvemos
  return new Promise((resolve, reject) => {
    // Creamos el servidor
    const server = net.createServer()

    // Le pedimos al servidor que escuche el (desiredPort)
    server.listen(desiredPort, () => {
      const { port } = server.address()
      // Cerramos el servidor
      server.close(() => {
        resolve(port) // lo resolvemos con el puerto
      })
    })

    // En caso de que el servidor de algún error
    server.on('error', (err) => {
      if (err === 'EADDRINUSE') {
        // el 0 indica que el servidor va a correr en cualquier puerto que encuentre disponible en caso de que no esté disponible el que le pasamos 
        findAvailablePort(0).then(port => resolve(port)) // le pasamos el 0 a la función y cuando termine lo resolvemos
      } else {
        reject(err)
      }
    })
  })
}

module.exports = { findAvailablePort }