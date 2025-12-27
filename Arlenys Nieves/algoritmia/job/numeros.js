const prompt=require("prompt-sync")()
let num1=parseInt(prompt("ingrese el primer numero : "))
let num2=parseInt(prompt("ingrese el segundo numero : "))
if(num1===num2){
    let multiplicacion=num1*num2
    console.log("el resultado de la operacion de ambos numeros es : " + multiplicacion) 
}else if(num1>num2){
    let resta=num1-num2
    console.log("el resultado de ambos numeros es : " + resta )
} else {
    let suma=num1+num2
console.log("el resultado de ambos numeros es : " + suma )  
}