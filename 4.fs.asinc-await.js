// Leer archivos en node js con asinc/await, es asíncrono secuencial
/**
 * Si queremos utilizar asinc/await con CommonJs podemos usar funciones autoinvocadas.
 * Es necesario utilizar el punto y coma.
 */
const { readFile } = require("node:fs/promises")
// IIFE: Inmediatly Invoked Function Expression
// (async () => {
// 	console.log("Leyendo el primer archivo");
// 	const text = await readFile("./archivo.txt", "utf-8");
// 	console.log("Primer texto: ", text);
// 	console.log("-----> Hacer cosas mientras lee el archivo...");

// 	console.log("Leyendo el segundo archivo");
// 	const secondText = await readFile("./archivo2.txt", "utf-8");
// 	console.log("Segundo texto: ", secondText);
// })();

async function init() {
  console.log("Leyendo el primer archivo");
	const text = await readFile("./archivo.txt", "utf-8");
	console.log("Primer texto: ", text);
	console.log("-----> Hacer cosas mientras lee el archivo...");

	console.log("Leyendo el segundo archivo");
	const secondText = await readFile("./archivo2.txt", "utf-8");
	console.log("Segundo texto: ", secondText);
}

init()