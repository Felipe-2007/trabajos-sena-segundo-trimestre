/* Calcula la suma de los impares del 1 al 50. */
const prompt=require("prompt-sync")()
var s=0 
for(let F =1; F<=50; F++){
    let g=F%2 
    if(g===1){
        s=s+F 
    }
} console.log("la suma de los numeros impares es : " +s) 