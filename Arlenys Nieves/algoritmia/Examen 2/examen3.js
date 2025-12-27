/* calcular raiz cuadrada de un numero que introdusca el usuario
si el numero es negativo debe mostrar un mensaje de error y pedirlo cuantas veces como sea necesario 
*/
const prompt = require("prompt-sync")()
let n = prompt("porfavor ingrese un numero : ")
while (n < 0) {
    console.log("error porfavor ingrese otro numero : ")
    n = prompt("porfavor ingrese un numero : ")
}

if (n > 0) {
    var o = n ** 3

} console.log("el numero " + n + " elevado al cubo es " + o)

