// File system - Sistema de archivos en node js
// El file system es uno de los módulos más importantes de node js
// Es importante siempre utilizar el prefijo de los módulos nativos, en este caso (node:fs)
// siendo (node:) el prefijo
const fs = require('node:fs')

// Obtener información del archivo.txt
const stats = fs.statSync('./archivo.txt') // síncrono

console.log(
  stats.isFile(), // si es un fichero
  stats.isDirectory(), // si es un directorio (carpeta)
  stats.isSymbolicLink(), // si es un enlace simbólico
  stats.size, // tamanio en bytes
)