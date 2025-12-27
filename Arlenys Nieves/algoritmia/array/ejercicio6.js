//invertir el orden de la lista de la ficha ADSO 3229879  
const prompt=require("prompt-sync")()
let lista=[]
for(let F=1;F<=4;F++){
    let k=prompt("porfavor ingrese el nombre del estudiante numero "+F+ " :")
    lista.push(k) 
    var copia=lista.slice()
}
    lista.reverse()
console.log("la lista con los nombres de los estudiantes en orden invertido es : " +lista)  
console.log("el orden anterior era de  "+ copia)