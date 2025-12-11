// Leer archivos con node js en modo síncrono, es decir, de manera secuencial
const fs = require('node:fs')

// Existe la opción de utilizar promesas sin necesidad de (/promises)
// Esto en los módulos nativos que no tienen promesas nativas
// const { promisify } = require('node:util')
// const leerArchivoPromesa = promisify(fs.readFile)

// fs.leerArchivoPromesa('./archivo.txt', 'utf-8')
//   .then(text => {
//     console.log('Primer texto: ', text)
//   })

// console.log('Leyendo el primer archivo...')
// const text = fs.readFileSync('./archivo.txt', 'utf-8')
// le pedimos que convierta el archivo en un sistema que podamos entender
// le ponemos una codificación utf-8
// console.log(text);

// console.log('Leyendo el segundo archivo...')
// const secondText = fs.readFileSync('./archivo2.txt', 'utf-8')
// console.log(secondText)


// Leer archivos con node js en modo asíncrono con el callback.
console.log('Leyendo el primer archivo...')
// Es necesario pasar un callback, y estas son funciones que se ejecutan cuando una tarea ha terminado.
fs.readFile('./archivo.txt', 'utf-8', (err, text) => {
  console.log('primer texto:', text)
})

console.log('-----> Hacer cosas mientras lee el archivo...')

console.log('Leyendo el segundo archivo...')
fs.readFile('./archivo2.txt', 'utf-8', (err, text) => {
  console.log('segundo texto:', text)
})