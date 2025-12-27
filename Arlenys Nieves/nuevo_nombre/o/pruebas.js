const prompt=require("prompt-sync")()
let listaA=[]  
let listaB=[]
let listaC=[]
for(var F=1;F<=3;F++){
    var pedir=parseInt(prompt("ingrese un elemento a la lista  "+F+ " de la lista A :"))
listaA.push(pedir) 
    var pedir2=parseInt(prompt("ingrese el valor numero "+F + " de la lista B:"))
    listaB.push(pedir2) 
    var multiplicar= pedir*pedir2
    listaC.push(multiplicar) 
}


console.log("la lista A es: " + listaA)
console.log("la lista B es: " + listaB)
console.log("la lista C es: " + listaC)
let posicion=prompt("ingrese el elemento que desea buscar : ")
let s=listaC.indexOf(posicion) 
console.log(s) 





