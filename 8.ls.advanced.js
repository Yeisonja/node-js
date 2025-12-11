// Ejercicio: Leer los ficheros dentro de nuestra carpeta - avanzado.
// En este caso usaremos promesas.
const fs = require('node:fs/promises')
const path = require('node:path')
const pc = require('picocolors')

// Podemos pasar la carpeta en la que queremos listar los archivos
const folder = process.argv[2] ?? '.'

// Creamos una función asíncrona
async function ls(folder) {
  let files;
  try {
    files = await fs.readdir(folder)

  } catch{
    console.error(`No se puedo leer el directorio: ${folder}`)
    process.exit(1) // salimos en caso de haber un error
  }

  // Creamos todas las promesas de todos los archivos
  const filesPromises = files.map(async file => {
    // Vamos a recuperar la información de cada archivo, es decir, hacer un stat de cada archivo.
    const filePath = path.join(folder, file)
    // Ahora vamos a intentar obtener el stat de cada uno
    let stats;
    try {
      stats = await fs.stat(filePath) // stat -> información del archivo
    } catch {
      console.error(`No se pudo leer el archivo ${filePath}`)
      process.exit(1)
    }

    const isDirectory = stats.isDirectory() // si es un directorio?
    const fileType = isDirectory ? 'd' : 'f' // el tipo del archivo
    const fileSize = stats.size.toString() // el tamaño del archivo
    const fileModified = stats.mtime.toLocaleString() // cuando se modificó el archivo

    return `${fileType} ${pc.blue(file.padEnd(20))} ${pc.green(fileSize.padStart(10))} ${pc.yellow(fileModified)}`
  })

  // Esperar todas las promesas
  const filesInfo = await Promise.all(filesPromises)

  // Lo mostramos en consola
  filesInfo.forEach(fileInfo => console.log(fileInfo))
}

ls(folder)