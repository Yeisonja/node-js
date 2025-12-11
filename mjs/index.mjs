// .js -> en node js por defecto utiliza CommonJs
// .mjs -> sirve para utilizar EnmascriptJs (Es Modules)
// .cjs -> para utilizar CommonJs

import { sum, sub, mult } from './sum.mjs'

console.log(sum(5, 3))
console.log(sub(5, 3))
console.log(mult(5, 3))