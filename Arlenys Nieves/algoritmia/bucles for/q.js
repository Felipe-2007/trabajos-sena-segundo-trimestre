/*elaborar un algoritmo que solicite 10 numeros y diga cuantos son positivos, negativos y neutros*/  
/*Leer 20 números e imprimir cuántos son positivos, cuántos negativos y cuántos neutros.*/
const prompt= require=require("prompt-sync")()
let p=0
let n=0
let N=null
for(z=1;z<=20;z++){
var f=parseInt(prompt("ingrese un numero : " ))
if(f<0){
    n++ 
} else if (f>0){
    p++
}else { 
    N++
}

} 
console.log("hay un total de: " + p + " de numeros positivos " )
console.log("hay un total de: " + n + " de numeros negativos " ) 
console.log("hay un total de: " + N +"  de numeros neutros " )