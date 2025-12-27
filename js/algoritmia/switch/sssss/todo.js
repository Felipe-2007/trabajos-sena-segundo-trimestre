const prompt=require("prompt-sync")() 
console.log("--------------------------------------Bienvenido al menu javascrit :)----------------------------")
console.log(" 1 = Recorre los números del 1 al 50 y cuenta cuántos son pares y cuántos impares ")
console.log(" 2 = Pide un número y calcula su factorial con un ciclo for ")
console.log(" 3 = Imprime los números en orden descendente usando while. Ejemplo del 10 al 1 ")
console.log(" 4 = Pide números y suma hasta que el usuario ingrese 0 (usa do...while) ")
console.log(" 5 = Solicita una palabra y cuenta cuántas vocales tiene usando un ciclo. ")
console.log(" 6 = pide un número y determina si es primo usando condicionales y un ciclo ")
console.log(" 7 = Pide una palabra y muéstrala invertida usando un ciclo")
console.log(" 8 = Pide un número N y suma todos los pares hasta N ")
console.log(" 9 = Pide un número del 1 al 7 y muestra el día correspondiente ")
console.log("10 = Calcula la suma de los impares del 1 al 50 ") 
console.log(" 11 = Pide un número y verifica si está entre 10 y 20 ")
console.log(" 12 =  Pide 5 números y calcula el producto total")
console.log(" 13 = Solicita una frase y cuenta cuántas palabras tiene")
console.log(" 14 = Usa do...while para pedir números y mostrar hasta que el usuario ingrese uno negativo")
console.log(" 15 = Genera los primeros 10 números de la serie Fibonacci") 
console.log(" 16 = Pide un número y muéstralo invertido (ej. 123 → 321)")
console.log(" 17 =Determinar si una palabra es palindrome ")
console.log(" 18 = Escribe un programa que calcule el coste total de un viaje ")
console.log(" 19 =  Hacer un algoritmo que solo nos permita introducir S o N")
console.log(" 20 = Introducir un numero por teclado. Que nos diga si es positivo o negativo")
console.log(" 21 = Introducir un numero por teclado. Que nos diga si es par o impar") 
console.log(" 22 = pedir del 1 al 10. Que calcule la suma de todos los numeros pares e impares")
console.log("-------------------------------------------------------------------------------------------------------")

let b=parseInt(prompt("porfavor ingrese un numero : "))  

switch (b){ 
   case 1: 
   function paresimpares(){  
let a=0 , b=0 
for(F=1; F<=50;F++) {  
var modulo=F%2
if(modulo===0) {
a++ 
}else if (modulo=== 1) {
b++
}

} console.log( "hay un total de :  " + a + " numeros pares  "  ) 
console.log( "hay un  total de :   "  + b + " numeros impares  " ) 
   } paresimpares()
   break 
   case 2:
    function factorial(){ 
          var num=prompt("porfavor ingrese un numero : " ) 
var Mult=1
for(F=2 ; F<=num ;F++) { 
var Mult=Mult*F  
}
console.log("el factorial del numero " +num + " es :  "  + Mult)
    } 
    factorial() 
   break 
   case 3:
    function ordendescendente(){ 
 let e=prompt("porfavor ingrese un numero : " ) 
 
while(e>=1) { 
console.log(e) 
e--
} }
ordendescendente()
   break
   case 4:
 function sumarhasta(){
let suma=0
let n1=parseInt(prompt("ingrese un numero : " )) 
do{
 suma=suma+n1
n1=parseInt(prompt("ingrese un numero : " )) }
while(n1 !== 0) 
console.log( "el resultado de la suma de todos los numeros es: " + suma )
 } sumarhasta()
   break 
  case 5: function cotarvocales(){
   let p=prompt("porfavor ingrese una palabra : ") .toLowerCase( )   
let a=0 
for(let F=0 ; F<p.length ; F++ ) {
let letra=p[ F ] 
if(letra==="a"|| letra==="e"|| letra==="i" || letra==="o" || letra==="u") { 
a++
}
 
} console.log("la palabra " +p+ " lleva unas " +a+ " vocales ")
  }
  cotarvocales()
   break 
  case 6: 
  function primonoprimo(){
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
  }
 primonoprimo 
   break 
    case 7: 
    function  invertida(){ 
     let e=prompt("ingrese una palabra : " )
 let r= "" 
 for(let F=e.length-1;F>=0;F--){ 
    r=r+e[F] 
    
 } 
 console.log(r)
    }        
    invertida()
   break 
   case 8:
    function sumarpareshasta(){
var s=0 
let d=parseInt( prompt("ingrese un numero : " ))
for(let F =1; F<=d; F++){
    let g=F%2 
    if(g===0){
        s=s+F 
    }
} console.log("la suma de los numeros pares es : " +s) 
    }
    sumarpareshasta()
   break 
  case 9: 
  function diacoreespondiente(){
let n=parseInt(prompt("ingrese un numero del 1 al 7 : "))
if(n===1){
    console.log("lunes")

}
else if(n===2){
    console.log("martes")
}
else if(n===3){
    console.log("miercoles")
}
else if(n===4){
    console.log("jueves")
}   
else if(n===5){
    console.log("viernes")
}
else if(n===6){
    console.log("sabado")
}
else if(n===7){
    console.log("domingo")
}
  }
  diacoreespondiente() 
   break
   case 10: 
   function sumarimpares(){
    var s=0 
for(let F =1; F<=50; F++){
    let g=F%2 
    if(g===1){
        s=s+F 
    }
} console.log("la suma de los numeros impares es : " +s)
   }
   sumarimpares()
   break 
case 11: 
function verificarnetre10y20(){
let n=parseInt(prompt("ingrese un numero : "))
if(n>=10 && n<=20){
    console.log("el numero " + n + "  esta entre 10 y 20 ")
}else {
    console.log("el numero " + n + "  no esta entre 10 y 20 ") 
} 
}
 verificarentre10y20() 
   break 
   case 12: 
   function  productototal(){
  let g=1
for(F=1;F<=5;F++){
    let n=parseInt(prompt("ingrese un numero : "))
 g=g*n
} console.log("el producto de los numeros es : " + g)
   }
   productototal()
   break 
  case 13: 
  function palabras(){
let k=prompt("porfavor ingrese una frase : ")
let s=0
let palabra=false

for( let F=0;F<k.length;F++){

    if(k[F] != " "){
     if(!palabra){
        s++ 
        palabra=true
   }}else {
        palabra=false
    }
} 
console.log("la cantidad de palabras de la frase es de  : " + s)
  }
  palabras()
   break  
case 14: 
function mostrar(){
let n 
let x=""
do{ 

n=parseInt(prompt("ingrese un numero : "));  
if(n>0){
x=x+" " + n 
} 

}while(n>0) 
console.log("los numeros positivos que usted ingreso son : " + x) 
}
mostrar()
   break 
   case 15: 
   function fibonacci(){ 
 let z=0 , a=1,suma 
for(let F=0;F<10;F++){
    let suma=z+a 
    z=a
    a=suma
    console.log("los primeros 10 numeros de la serie fibonacci son : "+a) 
}
   }
   fibonacci() 
   break
    case 16: 
    function invertido(){
    let n=prompt("ingrese un numero : ")
 x = ""  

for(let F = n.length - 1; F >= 0; F--) {
    x = x + n[F];  
   
}  console.log(x)
    }
    invertido()
   break 
   case 17: 
   function palindrome(){
  let m= ""
let n=prompt("ingrese una palabra :  ")
for(let F=n.length-1;F>=0;F--){ 

    m=m+n[F] }
   if(m===n){
    console.log("la palabra  es un palindrome")
   } else{
    console.log("la palabra no es un palindrome")
   }
   }
   palindrome()
   break 
   case 18: 
function  gastos(){
let ali=parseInt(prompt("ingrese el costo total de la alimentacion : ")) 
let alo=parseInt(prompt("ingrese el costo total del alojamiento : ")) 
let ent=parseInt(prompt("ingrese el costo total del entretenimiento : ")) 
let total=ali+alo+ent 
console.log("el costo total del viaje es : " + total)
}
gastos()
   break 
    case 19:
        function sino(){
let S="S" , N="N"
let r = prompt("ingrese S o N : ").toUpperCase() 
while(r!=S && r!=N){
    console.log("error, ingrese S o N") 
    r = prompt("ingrese S o N : ").toUpperCase() 
} 
        }
        sino()
   break 
    case 20: 
    function  positivonegativo(){
   let n=parseInt(prompt( "ingrese un numero : " ))
if(n<0){
    console.log("el numero " + n + " es negativo ")
}else if(n>0){
    console.log("el numero " + n + " es positivo ")
}else {
    console.log("el numero es nulo ")
}
    }
    positivonegativo()
   break
    case 21: 
    function paroimpar(){
     let n=parseInt(prompt( "ingrese un numero : " ))
let z=n%2
if(z===0){    
    console.log("el numero " + n + " es par ")
}else if(z===1) {
    console.log("el numero " + n + " es impar ")
} 
    }
    paroimpar()
   break 
    case 22: 
    function sumapareseimapres(){
     let p=0
let d=0 
for(let F=1;F<=10;F++) { 
    console.log(F)
    let o=F%2
    if(o===0){ 
        p=p+F 
    }else if (o===1){  
        d=d+F 
    }
} console.log("la suma de los numeros pares es : " +p )
console.log("la suma de los numeros impares es : " +d )  
    }
    sumapareseimapres()
   break
   default:console.log("el numero que ingreso no se encuentra en el menu vuelva a ingresar otro numero ")
} 