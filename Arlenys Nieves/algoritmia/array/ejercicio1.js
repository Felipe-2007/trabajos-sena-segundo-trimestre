/*  ingresar las 3 notas definitivas de la materia de algoritmia de ambnos trimestres y mostrar
una nueva lista con los promedios obtenidos */
const prompt=require("prompt-sync")()   
var n=[] 
var n1=[] 
var n3=[] 
for(let F=1;F<=3;F++){
    var n2=parseFloat(prompt("porfvor ingrese la nota numero " +F+ " del primer semestre :"))
    n.push(n2) 
} for(let F=1;F<=3;F++){
   var n5=parseFloat(prompt("porfvor ingrese la nota numero " +F+ " del segundo semestre :"))
    n1.push(n5) 
   var sum=(n5+n2)/2
   n3.push(sum)
 } console.log("la lista con las notas del primer semestre es : " +n)
    console.log("la lista con las notas del segundo semestre es : " +n1)
    console.log("la lista con los promedios obtenidos es : " +n3) 
