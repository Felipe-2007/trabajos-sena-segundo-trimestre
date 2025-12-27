/*escriba un programa en javascrit que solicite una calificacion numerica entre 0 y 100 el programa debe mostrar un mensaje segun el rango del que se encuentra la nota 
de 0 a 59 insuficiente de 60 a 69 suficiente de 70 a 79 bien  de 80 a 89 muy bien y de 90 a 100 excelente cual quier otro valor colocar nota invalidad  */ 
const prompt=require("prompt-sync")()
let nota=parseInt(prompt("ingrese la calificacion entre 0 y 100  :  ")) 
if(nota>=0 && nota<=59){
    console.log("insuficiente")
}
else if(nota>=60 && nota<=69){
    console.log("suficiente")
}
else if(nota>=70 && nota<=79){
    console.log("bien")
}
else if(nota>=80 && nota<=89){
    console.log("muy bien")
}
else if(nota>=90 && nota<=100){
    console.log("excelente")
}
else{
    console.log("nota invalida")
}