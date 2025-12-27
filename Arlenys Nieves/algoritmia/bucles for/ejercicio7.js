/*Leer 15 números negativos y convertirlos a positivos e imprimir dichos números.*/
const prompt=require("prompt-sync")() 
for(let f=1;f<=15;f++){
    let num=prompt("porfavor ingrese un numero negativo : " ) 
    let positivo=num*-1
    console.log("el numero "+num+  " convertido a positivo es : " + positivo)

} 