const prompt=require("prompt-sync")()  
console.log("--------------------------------------Bienvenido al menu javascrit :)----------------------------")
console.log(" 1 = calcular descuento de producto dependiendo la clave ingresada ")
console.log(" 2 = pasar de pesos colombianos a pesos estado unidences ")
console.log(" 3 = calcular la edad de una persona  ")
console.log(" 4 = calcular sueldo total de un trabajador del exito  ")
console.log(" 5 = calcular distribucion del presupuesto en un hospital  ")
console.log(" 6 = calcular el porcentaje de una inversion de 3 personas  ")
console.log(" 7 = calcular descuento de manzanas por la cantidad de kilos comprados  ")
console.log(" 8 = calcular descuento de producto de mercado dependiendo el numero que se ingrese ")
console.log(" 9 = calcular el salario de un trabajador si recibe un incremento del 25% ")
console.log("10 = ingresar dos numeros y multiplicarlos si ambos son iguales , restarlos si el primero es mayor que el segundo y sumarlos si el segundo es mayor que el primero ") 
console.log(" 11 = calcular precio total de discos dependiendo la cantidad ")
console.log(" 12 = definir si gano no una ronda de preguntas o respuestas ")
console.log(" 13 = calcular el numero de pulsaciones de un hombre y una mujer ")
console.log(" 14 = calcular el salario de un instructor  ")
console.log(" 15 = calcular descuento de producto dependiendo la clave ingresada ") 
console.log("---------------------------------------------------------------------------------------------------")
let dato=parseInt(prompt("porfavor ingrese un numero : ")) 
function descuento(num1,descontar){
  let operacion= num1*descontar 
  let  total=num1-operacion 
  return total  
} 
function dolares(valor,equivalencia){ 
  var ope=valor/equivalencia 
  return ope 
} 
function resta(actual_year,born_year){
  var resta=actual_year-born_year
  return resta 
} 
function sumas(num1,num2,num3){
    return num1+num2+num3
} 
function multiplicar(num1,num2){
  return num1*num2
} 
function sumar(num1,num2){
  return num1+num2
} 
function porcentaje(num1,num2){
    let operacion=(num1/num2)*100 
    return operacion 
} 
function incremento(num1,incrementar){
  let operacion= num1*incrementar
  let  total=num1+operacion 
  return total  
} 
function variasoperaciones(num1,num2){
  if(num1===num2){
    let multiplicacion=num1*num2 
    return multiplicacion
}else if(num1>num2){
    let resta=num1-num2
    return resta
} else {
    let suma=num1+num2 
    return suma
}
} 
function respuestas(respuesta){
  if (respuesta.toLowerCase() === "si") {
  let respuesta2 = prompt("¿El SENA es una institución pública colombiana? (Si/No)");
  if (respuesta2.toLowerCase() === "si") {
    let respuesta3 = prompt("¿James Rodríguez es un jugador brasilero? (Si/No)");
    if (respuesta3.toLowerCase() === "no") {
      console.log("¡Ganaste! Respondiste correctamente todas las preguntas.");
    } else {
      console.log("Respuesta incorrecta. Fin del juego.");
    }
  } else {
    console.log("Respuesta incorrecta. Fin del juego.");
  }
} else {
  console.log("Respuesta incorrecta. Fin del juego.");
}
} 
function pulsaciones(Sexo,Edad){3
  if (Sexo==="F" || Sexo==="FEMENINO"){
    let Num_Pulsaciones=(220-Edad)/10
    console.log("segun lo que usted ha ingresado su sexo es :  " + Sexo + " y su edad es: " + Edad + " por lo que el nuemro de pulsaciones que usted tiene por cada 10 segundos es de : " + Num_Pulsaciones)
}else if (Sexo==="M" || Sexo==="MASCULINO"){
    let Num2_Pulsaciones=(210-Edad)/10 
console.log("segun lo que usted ha ingresado su sexo es :  " + Sexo + " y su edad es: " + Edad + " por lo que el nuemro de pulsaciones que usted tiene por cada 10 segundos es de : " + Num2_Pulsaciones)
}else {
    console.log("Datos no validos vuelvalo a intentar :( ")
    
}
} 
function utilidad(antiguedad,salario){
  let porcentaje
if (antiguedad < 1) {
    porcentaje = 0.03
} else if (antiguedad >= 1 && antiguedad < 2) {
    porcentaje = 0.07
} else if (antiguedad >= 2 && antiguedad < 5) {
    porcentaje = 0.12
} else if (antiguedad >= 5 && antiguedad < 10) {
    porcentaje = 0.15
} else if (antiguedad >= 10) {
    porcentaje = 0.20
} else {
    porcentaje = 0
}
let utilidad = salario * porcentaje
console.log("\n--- Resultado ---")
console.log("Años de antigüedad: " + antiguedad)
console.log("Salario mensual: $" + salario.toLocaleString())
console.log("Porcentaje de utilidad: " + (porcentaje * 100) + "%")
console.log("Utilidad correspondiente: $" + utilidad.toLocaleString())
}
switch (dato) {
    case 1:
    var a=prompt("porfavor ingrese el nombre del articulo : ") 
var z=parseInt(prompt("porfavor ingrese el precio a pagar del producto : "))
var g=prompt("porfavor ingrese la clave del producto : ")
if(g==="amarillo"||g==="AMARILLO"){
    let call=descuento(z,0.10) 
    console.log("precio a  pagar : " +z)
    console.log("ha ingresado la clave amarillo por lo que le hara un descuento del 10%  su nuevo total a pagar es de : " + call)
}else if(g==="verde"||g==="VERDE"){
    let call2=descuento(z,0.20)
    console.log("precio a  pagar : " +z)
    console.log("ha ingresado la clave verde  por lo que le hara un descuento del 20%  su nuevo total a pagar es de : " + call2)
} else{
    console.log("clave no valida porfavor ingresela nuevamente recuerde que solo existen 2 claves verde o amarillo")
}        
        break; 
        case 2: 
  var pesos = parseFloat(prompt("Ingrese la cantidad en pesos colombianos : "));
  var equivalencia = parseFloat(prompt("Ingrese la equivalencia  actual a dolares estadounidences :"));
  if (pesos<=0 || equivalencia <=0) {
  console.log("Por favor, ingrese valores válidos : ");
} else { 
  var llamada=dolares(pesos,equivalencia)
  console.log("Equivalente en dólares de " + pesos + " pesos colombianos es de : " +llamada + " dolares estadounidences");
}  
        break; 
        case 3 :  
       var actual_year=parseInt(prompt(" ingrese el año en el que estamos actualmente :  "))
       var born_year=parseInt(prompt(" porfavor ingrese su año : "))  
        var call=resta(actual_year,born_year) 
        if(call<18){
       console.log("usted es menor de edad ya que  tiene " +call+ " años de edad ")
        } else{
          console.log("usted es mayor de edad ya que tiene " +call + " años de edad ")
        }             
        break; 
        case 4 : 
        let sueldo = parseInt(prompt("Ingrese el sueldo base del vendedor:"))
        let venta1 = parseInt(prompt("Ingrese el valor de la primera venta:"))      
        let venta2 = parseInt(prompt("Ingrese el valor de la segunda venta:"))
        let venta3 = parseInt(prompt("Ingrese el valor de la tercera venta:"))
        let totalVentas = sumas(venta1,venta2,venta3)
        let comision = multiplicar(totalVentas ,0.10)
        let totalRecibido = sumar (sueldo , comision)
        console.log("Comisión total: $" + comision)
        console.log("Total a recibir en el mes: $" + totalRecibido)
         
       break 
       case 5: 
       let presupuesto = parseInt(prompt("Ingrese el presupuesto anual del hospital:"));
  

  if (presupuesto > 0) {
    ginecologia=multiplicar(presupuesto,0.40)
    traumatologia = multiplicar(presupuesto,  0.30)
    pediatria = multiplicar(presupuesto , 0.30)

    console.log("Distribución del presupuesto:");
    console.log("Ginecología: $" + ginecologia);
    console.log("Traumatología: $" + traumatologia);
    console.log("Pediatría: $" + pediatria);
  }
     break 
     case 6: 
     let inversion1 = parseInt(prompt(" ingrese cuanto invirtio la primera persona : "))
const inversion2 = parseInt(prompt("ingrese cuanto invirtio la segunda persona : "))

let inversion3 =parseInt( prompt("ingrese cuanto invirtio la persona 3 : "))
let total = inversion1 + inversion2 + inversion3;
let porcentaje1 =porcentaje (inversion1 , total) 
let porcentaje2 =porcentaje (inversion2 , total) 
let porcentaje3 =porcentaje(inversion3 , total) 
console.log("Persona 1 invirtió el " +porcentaje1+ " % de la inversion")
console.log("Persona 2 invirtió el " +porcentaje2+ " % de la inversion")
console.log("Persona 3 invirtió el " +porcentaje3+ " % de la inversion")  
     break 
     case 7: 
     let kilos = parseFloat(prompt("¿Cuántos kilos de manzana desea comprar? : "))
let precioPorKilo =parseFloat(prompt("ingrese el precio por kilo de cada manzana : "))

if (kilos <= 2) {
  console.log("no se le aplica descuento")
} else if (kilos > 2 && kilos <= 5) {
 var descuentos = 0.08
} else if (kilos > 5 && kilos <= 10) {
  descuentos = 0.10
} else if (kilos > 10) {
  descuentos = 0.15;
}

let precioSinDescuento = kilos * precioPorKilo;
let precioFinal = descuento(precioSinDescuento,descuentos)

console.log("Total a pagar: " + precioFinal);

     break 
     case 8: 
     let producto=prompt("ingrese el nombre del producto: ")
let precio=parseFloat(prompt("ingrese el precio a pagar del producto :"))
let num=parseFloat(prompt("ingrese un numero :  "))
if(num<74){
    let descuentos=multiplicar(precio,0.35) 
    let preciofinal= descuento(precio,0.35)
    console.log("nombre:  " + producto)
    console.log("precio actual del producto : " + precio)
    console.log("cantidad a descontar : " + descuentos )
    console.log("total a pagar con el descuento aplicado : " + preciofinal ) 
} else if (num >=74){
    descuentos=multiplicar(precio,0.45) 
    var preciofinal=descuento(precio,0.45)
    console.log("nombre:  " + producto)
    console.log("precio actual del producto : " + precio)
    console.log("cantidad a descontar : " + descuentos )
    console.log("total a pagar con el descuento aplicado : " + preciofinal )
}
     break 
     case 9 : 
      let salario_anterior=parseFloat(prompt("Porfavor ingrese su salario anterior : ")) 
let nuevo_salario=incremento(salario_anterior,0.25)
console.log("su nuevo salario con el incremento del 25% es de : " + nuevo_salario)
     break 
     case 10: 
let num1=parseInt(prompt("ingrese el primer numero : "))
let num2=parseInt(prompt("ingrese el segundo numero : "))
let call2=variasoperaciones(num1,num2) 
console.log("el resultado de ambos numeros es : " + call2 )  
     break
     case 11: 
     let Cantidad_discos=parseInt(prompt("ingrese la cantidad de discos duros que compro: "))
if(Cantidad_discos<5){
    let Precio_total=multiplicar(Cantidad_discos,720000) 
    console.log("el total a pagar por " + Cantidad_discos +  " discos duros es de: " + Precio_total )
    
}else{
    Precio_total= multiplicar(Cantidad_discos,650000)
    console.log("el total a pagar por "   + Cantidad_discos + " discos duro es de : " + Precio_total)
}
     break  
     case 12: 
     let respuesta1 = prompt("¿Shakira es una artista colombiana? (Si/No)");
let llamadas=respuestas(respuesta1) 
break 
  case 13:
         let Sexo=prompt("¿cual es su sexo? : ").toLocaleUpperCase()
let Edad=parseInt(prompt("ingrese su edad : " ))
let resultado=pulsaciones(Sexo,Edad) 
  break 
  case 14:
    let Horas_Trabajo=parseInt(prompt("Porfavor ingrese la cantidad de horas trabajadas : ")) 
if(Horas_Trabajo<=40){ 
 let llamada=multiplicar(Horas_Trabajo,80000) 
 console.log("Su salario semanal es de: "+ llamada)  
} else if(Horas_Trabajo>40){
   var  Horas_Extra=resta(Horas_Trabajo,40)
   var llamada1=multiplicar(Horas_Extra,30000)
   var  llamada2=multiplicar(40,90000)
    var Salario_Total=sumar(llamada1,llamada2)
    console.log("Segun los datos ingresados usted ha trabajado un total de: " + Horas_Extra + " horas extra  por lo que por cada hora extra se le pagaran 30000 adicionales por lo que su salario total de esta semana es de : " +Salario_Total) 
}else{
    console.log("Porfavor ingrese un valor valido")
} 
    break 
    case 15 : 
     let salario = parseFloat(prompt("Ingrese su salario mensual: "));
let antiguedad = parseFloat(prompt("Ingrese sus años de antigüedad en la empresa: "));
let lamar=utilidad(antiguedad,salario)
    break
    default:console.log("querido usuario el numero que ingreso no se encuentra en el menu porfavor intente nuevamente gracias ")
        break
}  