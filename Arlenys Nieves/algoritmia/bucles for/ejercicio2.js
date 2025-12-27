/*Calcular el promedio de 10 alumnos los cuales tienen 7 calificaciones 
cada uno en la materia Diseño Estructurado de Algoritmos.
*/ 
const prompt=require("prompt-sync")()
let n=0
for(var z=1;z<10;z++){ 
    console.log("a continuacion ingrese las notas del alumno numero " + z )
    for(var e=1;e<=7;e++){
    var d=parseInt(prompt("porfavor ingrese la calificacion numero " +e+ " : ")) 
     n=n+d 
    
var resultado=n/7 
    } console.log("el promedio del alumno numero " + z+" es de : " + resultado) 

} 

