/*Usa do...while para pedir números y mostrar hasta que el usuario ingrese uno negativo*/
const prompt = require("prompt-sync")();
let n 
let x=""
do{ 

n=parseInt(prompt("ingrese un numero : "));  
if(n>0){
x=x+" " + n 
} 

}while(n>0) 
console.log("los numeros positivos que usted ingreso son : " + x) 