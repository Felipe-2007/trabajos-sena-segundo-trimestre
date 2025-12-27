const prompt = require("prompt-sync")()
let producto=prompt("ingrese el nombre del producto: ")
let precio=parseInt(prompt("ingrese el precio a pagar del producto :"))
let num=parseInt(prompt("ingrese un numero :  "))
if(num<74){
    let descuento=precio*0.35 
    let preciofinal=precio-descuento 
    console.log("nombre:  " + producto)
    console.log("precio actual del producto : " + precio)
    console.log("cantidad a descontar : " + descuento )
    console.log("total a pagar con el descuento aplicado : " + preciofinal ) 
} else if (num >=74){
    descuento=precio*0.45 
    preciofinal=precio-descuento 
    console.log("nombre:  " + producto)
    console.log("precio actual del producto : " + precio)
    console.log("cantidad a descontar : " + descuento )
    console.log("total a pagar con el descuento aplicado : " + preciofinal )
}