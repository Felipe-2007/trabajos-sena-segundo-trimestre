/*se necesita unsistema que lea 10 votos para 3 candidatos presidenciales y clacule
el porcentaje de votos e imprima el ganador */  
const prompt=require("prompt-sync")()  
var c1=0
var c2=0
var c3=0
 for(a=0;a<10;a++){
var voto=parseInt(prompt("ingrese su voto : " ))
if(voto===1){
    c1++
   
} else if(voto===2){
    c2++
 
 } else if(voto===3){
    c3++
} else {
    console.log("voto no valido")}
} 
  var b=c1+c2+c3 
  var p1=(c1/b)*100
   var p2=(c2/b)*100
    var p3=(c3/b)*100
  console.log("el candidato Felipe ha obtenido " + c1+" votos por lo que ha obtenido el " + p1 + " % de los votos" )
    console.log("el candidato Juan ha obtenido " + c2+" votos por lo que ha obtenido el " + p2 + " % de los votos" )
    console.log("el candidato Daniel ha obtenido " + c3+" votos por lo que ha obtenido el " + p3 + " % de los votos" ) 

/*elaborar un algoritmo que solicite 10 numeros y diga cuantos son positivos, negativos y neutros*/ 
