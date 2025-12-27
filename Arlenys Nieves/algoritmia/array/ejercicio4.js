/*ordenar los elementos de un array de menor a mayor y mostrar el array ordenado por consola.*/
const prompt=require("prompt-sync")()
let lista=[]
for(let F=1;F<=5;F++){
    let num=parseInt(prompt("porfavor ingrese el numero "+F+ " :"))
    lista.push(num) 
    lista.sort((a,b)=>a-b)
} console.log("la lista ordenada de menor a mayor es : " +lista)