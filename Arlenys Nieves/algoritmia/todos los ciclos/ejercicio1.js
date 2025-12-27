/*Recorre los números del 1 al 50 y cuenta cuántos son pares y cuántos impares. */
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