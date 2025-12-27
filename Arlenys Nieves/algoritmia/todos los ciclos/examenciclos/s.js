 const prompt =require("prompt-sync")()
 var z=1
 do{
var h=0 
z++
var Sexo=prompt("¿cual es su sexo? : ").toLocaleUpperCase()
let Edad=parseInt(prompt("ingrese su edad : " ))
if (Sexo==="F" || Sexo==="FEMENINO") h=220 
else if (Sexo==="M" || Sexo==="MASCULINO") h=210

else {
    console.log("Datos no validos vuelvalo a intentar :( ") 

    
} let Num_Pulsaciones=(h-Edad)/10 
console.log("segun lo que usted ha ingresado su sexo es :  " + Sexo  + " y su edad es: " + Edad + " por lo que el nuemro de pulsaciones que usted tiene por cada 10 segundos es de : " + Num_Pulsaciones) 
let p=prompt("desea continuar? : ").toLocaleUpperCase() 
if (p=="SI") continue 
else if (p=="NO") break



 } while( z <= 5  )  { 
 
 
 }  
