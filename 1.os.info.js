// Módulos nativos node js
// Aplicación pequeña que muestra algunas características del sistema operativo.
const os = require('node:os');

console.log('Información del sistema operativo:')
console.log('------------------')

console.log('Nombre del sistema operativo:', os.platform())
console.log('Versión del sistema operativo:', os.release())
console.log('Arquitectura del sistema operativo:', os.arch())
console.log('CPUs del sistema operativo:', os.cpus()) // <-- vamos a poder escalar procesos en node
console.log('Memoria libre sistema operativo:', os.freemem() / 1024 / 1024)
console.log('Memoria total sistema operativo:', os.totalmem() / 1024 / 1024)
console.log('Uptime:', os.uptime() / 60 / 60)