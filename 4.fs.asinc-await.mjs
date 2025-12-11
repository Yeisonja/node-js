// Leer archivos en node js con asinc/await
/**
 * Es necesario utilizar EnmaScript 6 si se quiere utilizar await.
 * Los EnmaScript module sí tienen el soporte de utilizar await en el cuerpo del archivo.
 * Eso se llama: Top level await.
 */
import { readFile } from 'node:fs/promises'

console.log('Leyendo el primer archivo')
const text = await readFile('./archivo.txt', 'utf-8')
console.log('Primer texto: ', text)
console.log('-----> Hacer cosas mientras lee el archivo...')

console.log('Leyendo el segundo archivo')
const secondText = await readFile('./archivo2.txt', 'utf-8')
console.log('Segundo texto: ', secondText)