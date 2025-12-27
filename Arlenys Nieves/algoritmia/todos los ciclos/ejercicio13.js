/*Solicita una frase y cuenta cuántas palabras tiene. */
const prompt=require("prompt-sync") () 
let k=prompt("porfavor ingrese una frase : ")
let s=0
let palabra=false

for( let F=0;F<k.length;F++){

    if(k[F] != " "){
     if(!palabra){
        s++ 
        palabra=true
   }}else {
        palabra=false
    }
} 
console.log("la cantidad de palabras de la frase es de  : " + s) 
