/* javier tiene en su granja  pollos y conejos. si tiene el triplete de pollos que de conejos cuanto seria
la cifra total de cada animal*/
const prompt = require('prompt-sync')(); 
let g=[] 
let conejo=parseInt(prompt("ingrese el numero de conejos que tiene javier en su granja : "))
let pollo=conejo*3 
g.push(conejo) 
g.push(pollo)  
console.log("la cantidad de conejos que tiene javier  es de : " +g[0] + " la cantidad de pollos que tiene javier en la granja es de  : " +g[1]) 
console.log("la cifra total de animales en la granja de javier es de : " +g) 
