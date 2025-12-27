/*Introducir un numero por teclado. Que nos diga si es positivo o negativo. */
const prompt=require("prompt-sync")()
let n=parseInt(prompt( "ingrese un numero : " ))
if(n<0){
    console.log("el numero " + n + " es negativo ")
}else if(n>0){
    console.log("el numero " + n + " es positivo ")
}else {
    console.log("el numero es nulo ")
}