/*Determinar si una palabra es palindrome. */
const prompt=require("prompt-sync")() 
let m= ""
let n=prompt("ingrese una palabra :  ")
for(let F=n.length-1;F>=0;F--){ 

    m=m+n[F] }
   if(m===n){
    console.log("la palabra  es un palindrome")
   } else{
    console.log("la palabra no es un palindrome")
   }
