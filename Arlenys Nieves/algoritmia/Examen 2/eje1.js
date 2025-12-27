//un algoritmo que sume los numeros ingresados por teclado y muestre la suma cuando el usuario muestre un 0 
//un porgrama que solicite una contraseña, hasta que el usuario la escriba correctamente 

prompt = require("prompt-sync")()
console.log("digite 2 numeros")
let num1 = prompt("primer numero:")
let num2 = prompt("segundo numero")
var preg = Number(prompt("Que numero desea sumar? 0 = si:"))
while (preg === 0) {
    let suma = num1 + num2
    console.log("suma:" + num1 + "+" + num2 + "=" + suma)
    preg = prompt("desea volver a ver la suma? 0 = Si")
}
