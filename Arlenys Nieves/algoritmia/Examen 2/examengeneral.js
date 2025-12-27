/*almacenar 10 valores en un array y elevar al cuadrado  
cada posicion      
*/
const prompt = require("prompt-sync")()
let l = []
for (let F = 1; F <= 10; F++) {
    z = prompt("por favor ingrese el valor numero  " + F + " :")
    m = z ** 2
    l.push(m)
} console.log("los 10 valores almacenas elevados al cuadrado son : " + l) 
 