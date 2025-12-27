/*  Hacer un algoritmo que solo nos permita introducir S o N. */ 
const prompt = require("prompt-sync")() 
let S="S" , N="N"
let r = prompt("ingrese S o N : ").toUpperCase() 
while(r!=S && r!=N){
    console.log("error, ingrese S o N") 
    r = prompt("ingrese S o N : ").toUpperCase() 
} 