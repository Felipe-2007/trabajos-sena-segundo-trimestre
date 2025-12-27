const prompt=require("prompt-sync")() 
console.log("---------------------------------- bienvenido(a) al programa de los arrays :)----------------------------------------------------------------")
console.log(" A= ingresar las 3 notas definitivas de la materia de algoritmia de ambnos trimestres y mostrar una nueva lista con los promedios obtenidos")
console.log("B=para la isada de bandera se quiere hacer una mension de honor al estudiante de grado 11 que obtubo la puntuacion icfest mas alta por lo que se recolecto de los 5 salones de 11 los puntajes mas altos ahora necesitamos que nos ayudes a mostrar en el programa cual entre esos 5 puntajes es el mas alto ordenar los puntajes de menor a mayor y mostrar en que posicion esta el puntaje mas alto") 
console.log("C=crear una lista y elevar cada valor al cubo y luego mostrar la lista con los valores que se ingresaron y una nueva lista con los valores elevados al cubo ") 
console.log("D=ordenar los elementos de un array de menor a mayor y mostrar el array ordenado por consola")
console.log("E=mostrar la lista en orden alfabetico de la ficha ADSO 3229879  y mostrar el orden anterior ")
console.log("-------------------------------------------------------------------------------------------------------------------")
var op=prompt("ingrese una de las letras que se estan mostrando para ejecutar el programa que usted desea  :  ").toLocaleUpperCase()
switch (op) {
    case "A": 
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
        
        break;
    case "B":
        let may=0 
var lista=[] 
for(var F=1;F<=5;F++){
    let puntaje=parseInt(prompt("porfavor ingrese el puntaje mas alto del estudianto numero "+F+ " :")) 
    lista.push(puntaje) 
    lista.sort((a,b)=>a-b) 
    if(puntaje>may){
        may=puntaje 
     
    }

} 
console.log("la lista con los puntajes mas altos de cada salon es : " +lista) 
console.log("el puntaje mas alto entre los 5 salones es de : " +may + " en una posicion de : " +lista.indexOf(may)+ " de lalista de los puntajes mas altos por lo que el estudiante que recibio ese puntaje merece tener esa mencion de honor ") 



    console.log("hello world")
        break; 
        case "C": 
        var lista=[] 
let cubo=[]
for(let F=1;F<=5;F++){
    let num=parseInt(prompt("porfavor ingrese el numero "+F+ " :"))
    lista.push(num) 
    let c=num**3
     cubo.push(c)
} console.log("la lista con los valores ingresados es : " +lista) 
console.log("la lista con los valores elevados al cubo es : " +cubo) 
        break; 
        case "D": 
        var lista=[]
for(let F=1;F<=5;F++){
    let num=parseInt(prompt("porfavor ingrese el numero "+F+ " :"))
    lista.push(num) 
    lista.sort((a,b)=>a-b)
} console.log("la lista ordenada de menor a mayor es : " +lista) 
        break; 
        case "E": 
        var lista=[]
for(let F=1;F<=4;F++){
    let k=prompt("porfavor ingrese el nombre del estudiante numero "+F+ " :")
    lista.push(k) 
    var copia=lista.slice() 
     
} 
    let m=lista.sort()

console.log("el orden anterior era de  "+ copia) 
console.log("el orden alfabetico de los nombres de los estudiantes es : " +m) 
        break; 
    default:console.log("digito invalido")
        break;
}