 /*Introducir un numero por teclado. Que nos diga si es par o impar.*/
const prompt=require("prompt-sync")()
let n=parseInt(prompt( "ingrese un numero : " ))
let z=n%2
if(z===0){    
    console.log("el numero " + n + " es par ")
}else if(z===1) {
    console.log("el numero " + n + " es impar ")
} 