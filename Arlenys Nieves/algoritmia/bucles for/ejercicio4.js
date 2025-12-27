/*Calcular el promedio de un alumno que tiene 7 calificaciones en
 la materia de Diseño Estructurado de Algoritmos.
*/ 
const prompt=require("prompt-sync")()
let t=0 
for(var z=1;z<=7;z++){
    var nota=parseInt(prompt("porfavor ingrese la calificacion numero " + z + " : ")) 
    t=t+nota/7
}
console.log("el promedio del alumno en la materia de Diseño Estructurado de Algoritmos es de : " + t)