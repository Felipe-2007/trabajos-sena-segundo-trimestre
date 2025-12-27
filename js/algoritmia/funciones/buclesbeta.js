const prompt=require("prompt-sync")() 
console.log("--------------------bienvenido(a) al menu  bucles javascrit ---------------------------------- ") 
console.log("1=calcular el promedio de 10 alumnos con 7 notas cada uno ")
console.log("2=calcular porcentaje d evotos de tres candidatos y definir ganador  ") 
console.log("3=calcular el promedio de la materia de diseño estructurado de algoritmos") 
console.log("4=elevar al cuadrado y al cubo los numeros que se ingresen ") 
console.log("5=leer numeros y solo mostrar los numeros positivos ") 
console.log("6=convertir numeros negativos a positivos ") 
console.log("7=contar cuantos numeros son positivos,negativos y nulos de los que ingrese el usuario ") 
console.log("8=crear un reloj ") 
console.log("9=calcular el promedio de la materia de diseño estructurado de algoritmos") 
console.log("10=calcular el promedio de la materia de diseño estructurado de algoritmos") 
console.log("11=calcular el promedio de la materia de diseño estructurado de algoritmos") 
console.log("-----------------------------------------------------------------------------------------------------")

let b=parseInt(prompt("porfavor ingrese un numero : "))  

switch (b){
    case 1: 
    const prompt=require("prompt-sync")()  
function promedio(){
let n=0
for(var z=1;z<10;z++){ 
    console.log("a continuacion ingrese las notas del alumno numero " + z )
    for(let  D=1;D<=7;D++){
    var d=parseInt(prompt("porfavor ingrese la calificacion numero " +D+ " : ")) 
     n=n+d 
    
var resultado=n/7 
    } console.log("el promedio del alumno numero " + z+" es de : " + resultado) 

} 
} 
promedio () 
    break  
    case 2 : 
    function votos(){ 
        const c1=1,c2=2,c3=3 
        let a=0,b=0,c=0
        for(z=1;z<=100;z++){
         can=parseInt(prompt("porfavor ingrese el numero del candidato por el que vota (1,2 o 3) : "))
         if(can===c1){
            a++
         }else if(can===c2){
            b++
         }else if (can===c3){
            c++
         }else {
            console.log("candidato no valido ")
         }
         total_votos=a+b+c
         porcentajeA=(a/total_votos)*100
         porcentajeB=(b/total_votos)*100
         porcentajeC=(c/total_votos)*100 
         console.log("total de votos del candidato 1 es de : " + a + " con un porcentaje de votos del : " + porcentajeA + "%")
         console.log("total de votos del candidato 2 es de : " + b + " con un porcentaje de votos del : " + porcentajeB + "%")
         console.log("total de votos del candidato 3 es de : " + c + " con un porcentaje de votos del : " + porcentajeC + "%")
         if(a>b && a>c){
            console.log("el candidato 1 es el ganador con un total de votos de : " + a + " y un porcentaje de votos del : " + porcentajeA + "%")
         }else if(b>a && b>c){
            console.log("el candidato 2 es el ganador con un total de votos de : " + b + " y un porcentaje de votos del : " + porcentajeB + "%")
         }else if(c>a && c>b){
            console.log("el candidato 3 es el ganador con un total de votos de : " + c + " y un porcentaje de votos del : " + porcentajeC + "%")
         }
        } }
        votos()
     break  
     case 3: 
             
function promedio2(){ 
    let t=0 
    for(var z=1;z<=7;z++){
        var nota=parseInt(prompt("porfavor ingrese la calificacion numero " + z + " : ")) 
        t=t+nota/7
    }
    console.log("el promedio del alumno en la materia de Diseño Estructurado de Algoritmos es de : " + t) 
    } 
    promedio2()
     break  
     case 4 :
        function cuadradoCubo(){ 
            for(let f=1;f<=10;f++){
                 let num=prompt("porfavor ingrese un numero : " )
                 console.log(num)
               let cubo=(num*num*num)
               let cuadrado=(num*num)
            
                console.log("el cuadrado de   es de : " + cuadrado)
                    console.log("el cubo de   es de : " + cubo)
                 } 
                } 
                cuadradoCubo() 
     break 
     case 5: 
    function positivos(){ 
for(let f=1;f<=10;f++){
    let num=prompt("porfavor ingrese un numero : " )
    if(num>0){
        console.log("el numero positivo es : " + num)
    }else if (num<=0){
        console.log()
    } 
} } 
positivos()  
break 
 case 6: 
 function negativopositivo(){ 
    for(let f=1;f<=15;f++){
        let num=prompt("porfavor ingrese un numero negativo : " ) 
        let positivo=num*-1
        console.log("el numero "+num+  " convertido a positivo es : " + positivo)
    
    } }
    negativopositivo()
    break
    case 7: 
    function contador(){
    let p=0
let n=0
let N=null
for(z=1;z<=20;z++){
var f=parseInt(prompt("ingrese un numero : " ))
if(f<0){
    n++ 
} else if (f>0){
    p++
}else { 
    N++
}

} 
console.log("hay un total de: " + p + " de numeros positivos " )
console.log("hay un total de: " + n + " de numeros negativos " ) 
console.log("hay un total de: " + N +"  de numeros neutros " ) 
    } 
    contador() 
    break  
    case 8: 
    function reloj(){ 
        for (let hora=0;hora<24;hora++){
            for (let minuto=0;minuto<60;minuto++){
                for (let segundo=0;segundo<60;segundo++){
                    console.log(hora + ":" + minuto + ":" + segundo)
                }   
        }} } 
        reloj()
        break 

     default: console.log("el numero que ingreso no esta dentro del menu vuelva a ingresar otro : ")
}