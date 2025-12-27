/*Pide un número y muéstralo invertido (ej. 123 → 321).*/
 const prompt = require("prompt-sync")();
    let n=prompt("ingrese un numero : ")
 x = ""  

for(let F = n.length - 1; F >= 0; F--) {
    x = x + n[F];  
   
}  console.log(x) 


    
