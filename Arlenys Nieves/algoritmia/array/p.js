//1. Ordenar un array de números de menor a mayor
// javier tiene en su granja 250 animales animales entre pollos, conejos, vacas y cerdos.

const prompt=require("prompt-sync")();
let arreglo=[];
let total=0;
for( let a=0; a<=10; a++){
    let numeros=parseInt(prompt("ingrese un numero de 1 a 100 :"))
    arreglo.push(numeros)
    total=numeros
if(numeros>50){
    console.log("el numero es mayor de 50 : "+total)
}else{
    console.log("el numero es menor de 50")
}
}