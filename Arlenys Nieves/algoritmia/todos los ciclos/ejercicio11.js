/* Pide un número y verifica si está entre 10 y 20*/
const prompt=require("prompt-sync")()
let n=parseInt(prompt("ingrese un numero : "))
if(n>=10 && n<=20){
    console.log("el numero " + n + "  esta entre 10 y 20 ")
}else {
    console.log("el numero " + n + "  no esta entre 10 y 20 ") 
} 