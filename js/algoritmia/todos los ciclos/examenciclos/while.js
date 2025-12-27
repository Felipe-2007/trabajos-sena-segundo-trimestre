let f=5
while(f<=10){
    console.log(f)
    f++ 
} 
const prompt=require("prompt-sync")()
let pregunta=prompt("¿usted es del sena? : ").toLocaleUpperCase()
while(pregunta==="SI"){
  
    pregunta=prompt("¿de verdad es del sena? : ").toLocaleUpperCase() 
    console.log("mi competencia favorita es algoritmia")
}