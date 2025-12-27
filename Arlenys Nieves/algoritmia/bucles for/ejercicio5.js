/*Leer 10 números y obtener su cuadrado y cubo.*/ 
const prompt=require("prompt-sync")() 

for(let f=1;f<=10;f++){
     let num=prompt("porfavor ingrese un numero : " )
     console.log(num)
   let cubo=(num*num*num)
   let cuadrado=(num*num)

    console.log("el cuadrado de   es de : " + cuadrado)
        console.log("el cubo de   es de : " + cubo)
     }