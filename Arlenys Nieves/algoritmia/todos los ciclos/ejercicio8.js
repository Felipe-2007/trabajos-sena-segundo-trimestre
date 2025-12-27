/*Pide un número N y suma todos los pares hasta N. */
const prompt=require("prompt-sync")()
var s=0 
let d=parseInt( prompt("ingrese un numero : " ))
for(let F =1; F<=d; F++){
    let g=F%2 
    if(g===0){
        s=s+F 
    }
} console.log("la suma de los numeros pares es : " +s) 