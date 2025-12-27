/*Pide números y suma hasta que el usuario ingrese 0 (usa do...while). */
const prompt=require("prompt-sync") ()
let suma=0
let n1=parseInt(prompt("ingrese un numero : " )) 
do{
 suma=suma+n1
n1=parseInt(prompt("ingrese un numero : " )) }
while(n1 !== 0) 
console.log( "el resultado de la suma de todos los numeros es: " + suma ) 
