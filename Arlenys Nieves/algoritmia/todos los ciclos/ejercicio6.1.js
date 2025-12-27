/*pide un número y determina si es primo usando condicionales y un ciclo. */
const prompt=require("prompt-sync")() 
let n=parseInt(prompt( "ingrese un numero : " ))
let b=true 
if (n<=1){
    b=false 
}
for(F=2;F<n;F++){
    z=n%F
 if(z===0){
    b=false 
    
 }
 }  if (b){
    console.log("es primo ")

 }else {
    console.log("no es primo")
 }
