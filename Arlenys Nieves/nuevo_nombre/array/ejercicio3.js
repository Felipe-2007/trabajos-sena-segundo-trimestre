/*crear una lista y elevar cada valor al cubo y luego mostrar la lista con los valores que se ingresaron y una nueva
lista con los valores elevados al cubo */  
const prompt=require("prompt-sync")()
let lista=[] 
let cubo=[]
for(let F=1;F<=5;F++){
    let num=parseInt(prompt("porfavor ingrese el numero "+F+ " :"))
    lista.push(num) 
    let c=num**3
     cubo.push(c)
} console.log("la lista con los valores ingresados es : " +lista) 
console.log("la lista con los valores elevados al cubo es : " +cubo)