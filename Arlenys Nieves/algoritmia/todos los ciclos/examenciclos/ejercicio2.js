//un algoritmo que sume numeros ingresados por teclado y muestre la suma cuando el usuario escriba un cero 
const prompt=require("prompt-sync")() 

let numero=parseInt(prompt("ingrese un numero :   ")) 
while(numero===0){ 
let numero1=parseInt(prompt("ingrese un numero : "))
let numero2=parseInt(prompt("ingrese otro numero : "))
let suma=numero+numero2 
console.log(numero + " + " + numero2 + " = " + suma )
numero=parseInt(prompt("ingrese un numero :  ")) 
} 