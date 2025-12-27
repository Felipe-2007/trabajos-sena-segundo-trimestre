
//programa que solicite una contraseña hasta que el usuario la escriba correctamente  
const prompt=require("prompt-sync")()
let contraseña=prompt("ingrese la contraseña : ").toLocaleLowerCase() 
while(contraseña!=="felipe"){
     contraseña=prompt("ingrese la contraseña : ").toLocaleLowerCase()
}