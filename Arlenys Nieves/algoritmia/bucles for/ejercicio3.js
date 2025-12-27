/*Se necesita un sistema que lea los 100 votos obtenidos para tres candidatos a presidente
 municipal en la ciudad de Orizaba y calcule e imprima al ganador
, junto con el porcentaje obtenido de votos. */  
const prompt=require("prompt-sync")()
const c1=1,c2=2,c3=3 
let a=0,b=0,c=0
for(z=1;z<=100;z++){
 can=parseInt(prompt("porfavor ingrese el numero del candidato por el que vota (1,2 o 3) : "))
 if(can===c1){
    a++
 }else if(can===c2){
    b++
 }else if (can===c3){
    c++
 }else {
    console.log("candidato no valido ")
 }
 total_votos=a+b+c
 porcentajeA=(a/total_votos)*100
 porcentajeB=(b/total_votos)*100
 porcentajeC=(c/total_votos)*100 
 console.log("total de votos del candidato 1 es de : " + a + " con un porcentaje de votos del : " + porcentajeA + "%")
 console.log("total de votos del candidato 2 es de : " + b + " con un porcentaje de votos del : " + porcentajeB + "%")
 console.log("total de votos del candidato 3 es de : " + c + " con un porcentaje de votos del : " + porcentajeC + "%")
 if(a>b && a>c){
    console.log("el candidato 1 es el ganador con un total de votos de : " + a + " y un porcentaje de votos del : " + porcentajeA + "%")
 }else if(b>a && b>c){
    console.log("el candidato 2 es el ganador con un total de votos de : " + b + " y un porcentaje de votos del : " + porcentajeB + "%")
 }else if(c>a && c>b){
    console.log("el candidato 3 es el ganador con un total de votos de : " + c + " y un porcentaje de votos del : " + porcentajeC + "%")
 }
} 
