/*Pide un número del 1 al 7 y muestra el día correspondiente */
const prompt=require("prompt-sync")()
let n=parseInt(prompt("ingrese un numero del 1 al 7 : "))
if(n===1){
    console.log("lunes")

}
else if(n===2){
    console.log("martes")
}
else if(n===3){
    console.log("miercoles")
}
else if(n===4){
    console.log("jueves")
}   
else if(n===5){
    console.log("viernes")
}
else if(n===6){
    console.log("sabado")
}
else if(n===7){
    console.log("domingo")
}