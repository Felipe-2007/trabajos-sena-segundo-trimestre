/* llenar 2 arrays de 5 elementos cada uno                           
 y sumar los elementos de un array con los elementos de otro array                     
*/
const prompt = require("prompt-sync")()
let A = [], B = [], C = []
for (F = 1; F <= 5; F++) {
    let n1 = parseInt(prompt("porfavor ingrese el valor numero " + F + " de la lista A : "))
    A.push(n1)
    let n2 = parseInt(prompt("porfavor ingrese el valor numero " + F + " de la lista B : "))
    B.push(n2)
    let sum = n1 + n2
    C.push(sum)
}
console.log("los valores que usted ha ingresado en la lista A son: " + A)
console.log("los valores que usted ingreso en la lista B son : " + B)
console.log("la suma total de cada valor de las lista A y B son : " + C + " lo cual conforma la lista C ")  

 