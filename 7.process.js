// El objeto process
/**
 * Es un objeto muy importante en node js y es un objeto global que proporciona 
 * información y control sobre el proceso actual de ejecución.
 * 
 * Tienen propiedades y métodos que permiten la interacción con el entorno de 
 * ejecución de node js y brinda información relacionada con el proceso actual.
 */

const { cwd } = require("process")

// Recuperar argumentos de entrada
console.log(process.argv)

// Controlar el proceso y su salida
// (0) -> el proceso ha ido bien, con éxito y el proceso tiene que terminar ahí
// (1) -> es que ha habido errores y queremos que salga
// process.exit(0)

// Podemos controlar eventos del proceso
// process.on('exit', () => {

// })

// También hay métodos como el Current Working Directory
/**
 * CWD: Nos dice desde que carpeta estamos ejecutando el proceso
 */
console.log(process.cwd())

// Acceder a platform
console.log(process.env.PEPITO) // .env se utiliza para acceder a las variables de entorno 
