// Trabajar con el módulo nativo de node js llamado (path)
/**
 * El path nos dice sobre los archivos que tenemos.
 * Lo que vamos a querer con el path es construir nuevas rutas de archivos,
 * saber si un archivo tiene una extensión, recuperar una extensión, crear rutas absolutas, etc.
 * Se pueden unir rutas con path.join
 */

const path = require('node:path')

// Nunca crees rutas así:
// `./content/subfolder/test.txt` // ❌ esta prohibido por el sistema operativo

// Ver separación de rutas en mi sistema operativo
// Barra separativa según mi sistema operativo (windows32)
console.log(path.sep)

// Unir rutas con path.join()
const filePath = path.join('content', 'subfolder', 'test.txt')
console.log(filePath)

// Obtener el nombre del último fichero de una ruta
const base = path.basename('/tmp/yeison-secret-files/passwd.txt')
console.log(base)

// Recupera el nombre del último fichero de una ruta sin la extensión
const fileName = path.basename('/tmp/yeison-secret-files/passwd.txt', '.txt')
console.log(fileName)

// Para recuperar la extensión
const extension = path.extname('image.jpg')
console.log(extension)