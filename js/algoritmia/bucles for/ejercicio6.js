/*Leer 10 números e imprimir solamente los números positivos.*/
const prompt=require("prompt-sync")()
for(let f=1;f<=10;f++){
    let num=prompt("porfavor ingrese un numero : " )
    if(num>0){
        console.log("el numero positivo es : " + num)
    }else if (num<=0){
        console.log()
    } 
}