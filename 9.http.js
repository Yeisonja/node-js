// Servidores en node js
const http = require('node:http') // protocolo http
// También lo podemos importar de otro fichero
const { findAvailablePort } = require('./10.free-port.js')


// Vamos a crear un servidor. 
/**
 * Es necesario pasarle una función callback que va a gestionar la request y la response
 */
const server = http.createServer((req, res) => {
  console.log('request received')
  res.end('Hola mundo') // terminar la comunicación
})

// Escuchar
// server.listen(0, () => {
//   console.log(`Server listening on port http://localhost:${server.address().port}`) // esto no es recomendable en producción
// })

// Le decimos a la función que queremos el puerto 3000
findAvailablePort(3000).then(port => {
  // si no está disponible el puerto 3000 le pedimos que escuche el puerto que nos quiere dar
  server.listen(port, () => {
    console.log(`Server listening on port http://localhost:${port}`)
  })
})