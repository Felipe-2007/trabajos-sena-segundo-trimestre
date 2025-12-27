/*Pide una palabra y muéstrala invertida usando un ciclo. */
const prompt=require("prompt-sync")() 
let e=prompt("ingrese una palabra : " )
 let r= "" 
 for(let F=e.length-1;F>=0;F--){ 
    r=r+e[F] 
    
 } 
 console.log(r) 
