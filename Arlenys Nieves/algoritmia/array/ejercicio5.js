/*mostrar los elementos d eun array de mayor a menor y mostrar el array ordenado por consola.*/
const prompt=require("prompt-sync")()
let l=[]    

for(let F=1;F<=5;F++){
    let num=parseInt(prompt("porfavor ingrese el valor numero "+F+ " :"))
    l.push(num)
    l.sort((a,b)=>b-a)

}
 console.log("la lista ordenada de mayor a menor es : " +l)
