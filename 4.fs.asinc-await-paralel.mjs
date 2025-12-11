// Leer archivos en node js con asinc/await paralel 
/**
 * Si queremos utilizar asinc/await paralel es necesario un Promise.all
 * Esto hace dos trabajos en paralelo por lo que puede ser más rápido
 */
import { readFile } from "node:fs/promises"

Promise.all([
	readFile('./archivo.txt', 'utf-8'),
	readFile('./archivo2.txt', 'utf-8')
]).then(([text, secondText]) => {
	console.log('Primer texto: ', text)
	console.log('Segundo texto: ', secondText)
})

