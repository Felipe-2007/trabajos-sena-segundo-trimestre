/*para la isada de bandera se quiere hacer una mension de honor al estudiante de grado 11
que obtubo la puntuacion icfest mas alta por lo que se recolecto de los 5 salones de 11 los puntajes mas altos
ahora necesitamos que nos ayudes a mostrar en el programa cual entre esos 5 puntajes es el mas alto */
const prompt=require("prompt-sync")()
let may=0 
let lista=[] 
for(var F=1;F<=5;F++){
    let puntaje=parseInt(prompt("porfavor ingrese el puntaje mas alto del estudianto numero "+F+ " :")) 
    lista.push(puntaje) 
    lista.sort((a,b)=>b-a)
    if(puntaje>may){
        may=puntaje 
     
    }

} 

console.log("la lista con los puntajes mas altos de cada salon es : " +lista)
console.log("el puntaje mas alto entre los 5 salones es de : " +may + " en una posicion de : " +lista.indexOf(may)+ " de lalista de los puntajes mas altos por lo que el estudiante que recibio ese puntaje merece tener esa mencion de honor ")  


