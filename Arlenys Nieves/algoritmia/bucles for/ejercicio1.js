/*  Se necesita un sistema que solicita dos números,
 los cuales son un rango, de los cuales queremos que 
 imprima el total de la suma de todos los números que 
 se encuentran dentro de este rango.                                     
  */ 
 const prompt=require("prompt-sync")()
 var n1=parseInt(prompt("porfavor ingrese un numero : "))
 var n2=parseInt(prompt("porfavor ingrese otro numero : "))
 var s=0 
 for(var z=n1;z<=n2;z++){
        s=s+z 
    
    }
    console.log("la suma total de los numeros entre el rango es de : " + s) 
 