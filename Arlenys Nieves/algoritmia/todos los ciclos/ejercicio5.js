/*Solicita una palabra y cuenta cuántas vocales tiene usando un ciclo. */
const prompt=require("prompt-sync")()  
let p=prompt("porfavor ingrese una palabra : ") .toLowerCase( )   
let a=0 
for(let F=0 ; F<p.length ; F++ ) {
let letra=p[ F ] 
if(letra==="a"|| letra==="e"|| letra==="i" || letra==="o" || letra==="u") { 
a++
}
 
} console.log("la palabra " +p+ " lleva unas " +a+ " vocales ")