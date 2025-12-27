/*Pide un número y calcula su factorial con un ciclo for. */
const prompt=require("prompt-sync")() 
 var num=prompt("porfavor ingrese un numero : " ) 
var Mult=1
for(F=2 ; F<=num ;F++) { 
var Mult=Mult*F  
}
console.log("el factorial del numero " +num + " es :  "  + Mult) 