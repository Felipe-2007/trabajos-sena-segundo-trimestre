/*Pide 5 números y calcula el producto total. */
const prompt=require("prompt-sync")()
let g=1
for(F=1;F<=5;F++){
    let n=parseInt(prompt("ingrese un numero : "))
 g=g*n
} console.log("el producto de los numeros es : " + g) 