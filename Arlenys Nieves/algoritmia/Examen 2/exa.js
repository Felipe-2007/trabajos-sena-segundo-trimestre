//Elaborar en algoritmo que se simule una factura de supermercado 
//pedir al usuario su nombre,precio del articulo,cantidad y valor 
//pedir 5 articulos 
//precio=500 | nombre del articulo= usb | cantidad | valor total 
prompt = require("prompt-sync")()
let nombre = (prompt("su nombre es:"))
let precio = (prompt("precio:"))
let cantidad = (prompt("cantidad de articulos:"))
if (precio < cantidad) {
    for (p = 1; p <= 5; p++)
        console.log("dijite la cantidad")
}