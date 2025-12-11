// Ejercicio: Leer los ficheros dentro de nuestra carpeta.
const fs = require('node:fs')

/**
 * Vamos a utilizar un método de fs llamado (readdir).
 * Literal significa: leer el directorio actual.
 * El punto ('.') indica que el método va a leer en el directorio donde nos encontramos.
 */

fs.readdir('.', (err, files) => {
  if (err) {
    console.error('Error obteniendo la lista de ficheros:', err)
    return; // regresamos para no seguir ejecutando el código si hay un error
  }
  // hacemos un forEach para iterar
  files.forEach(file => {
    console.log(file)
  })
})