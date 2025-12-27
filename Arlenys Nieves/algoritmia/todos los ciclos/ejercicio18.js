/*Escribe un programa que calcule el coste total de un viaje, incluyendo los gastos de alojamiento, 
alimentación y entretenimiento. */
const prompt=require("prompt-sync")() 
let ali=parseInt(prompt("ingrese el costo total de la alimentacion : ")) 
let alo=parseInt(prompt("ingrese el costo total del alojamiento : ")) 
let ent=parseInt(prompt("ingrese el costo total del entretenimiento : ")) 
let total=ali+alo+ent 
console.log("el costo total del viaje es : " + total) 
 
