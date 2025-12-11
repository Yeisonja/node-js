// Módulos nativos node js
// Aplicación pequeña que muestra algunas características del sistema operativo.
import { platform, release, arch, cpus, freemem, totalmem, uptime } from 'node:os';

console.log('Información del sistema operativo:')
console.log('------------------')

console.log('Nombre del sistema operativo:', platform())
console.log('Versión del sistema operativo:', release())
console.log('Arquitectura del sistema operativo:', arch())
console.log('CPUs del sistema operativo:', cpus()) // <-- vamos a poder escalar procesos en node
console.log('Memoria libre sistema operativo:', freemem() / 1024 / 1024)
console.log('Memoria total sistema operativo:', totalmem() / 1024 / 1024)
console.log('Uptime:', uptime() / 60 / 60)