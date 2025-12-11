// console.log("Hola Mundo!");
// console.log(window); // no hay window en node

// console.log(globalThis) // pero si hay global en toda la aplicación

// Para empezar: ver algo crucial

/**
 * En node js es buena práctica separar el código en ficheros utilizando módulos.
*/
// Es necesario importar la función sum
// CommonJs require module
const { sum } = require('./sum')

console.log(sum(2, 3));

// Hay otra forma de utilizar módulos y es la más utilizada hoy en día
