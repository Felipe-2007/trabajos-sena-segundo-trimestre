const prompt =require("prompt-sync")()
let Sexo=prompt("¿cual es su sexo? : ").toLocaleUpperCase()
let Edad=parseInt(prompt("ingrese su edad : " ))
if (Sexo==="F" || Sexo==="FEMENINO"){
    let Num_Pulsaciones=(220-Edad)/10
    console.log("segun lo que usted ha ingresado su sexo es :  " + Sexo + " y su edad es: " + Edad + " por lo que el nuemro de pulsaciones que usted tiene por cada 10 segundos es de : " + Num_Pulsaciones)
}else if (Sexo==="M" || Sexo==="MASCULINO"){
    Num_Pulsaciones=(210-Edad)/10 
console.log("segun lo que usted ha ingresado su sexo es :  " + Sexo + " y su edad es: " + Edad + " por lo que el nuemro de pulsaciones que usted tiene por cada 10 segundos es de : " + Num_Pulsaciones)
}else {
    console.log("Datos no validos vuelvalo a intentar :( ")
    
}