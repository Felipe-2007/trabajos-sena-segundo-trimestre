 /*Hacer un pseudocodigo que imprima los numeros del 1 al 10. Que calcule la suma de todos los numeros 
pares por un lado, y por otro, la de todos los impares*/
let p=0
let d=0 
for(let F=1;F<=10;F++) { 
    console.log(F)
    let o=F%2
    if(o===0){ 
        p=p+F 
    }else if (o===1){  
        d=d+F 
    }
} console.log("la suma de los numeros pares es : " +p )
console.log("la suma de los numeros impares es : " +d )  