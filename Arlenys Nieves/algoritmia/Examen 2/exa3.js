//escriba un prtograma en javascript que solicite al usuario una calificacion numerica entre 0 y 100, el programa debr mostrar un mensaje segun el numero de la nota
// de 0 a 50 insuficiente- 60 a 69  suficiente, 70-79 bien)(80-89) muy bien) (90- 100 exelente)cualquier valor otro valor colocar nota invalida  
prompt = require("prompt-sync")()
let nota = Number(prompt("inserte la nota"))
if (nota >= 0 && nota <= 50) {
    console.log("nota colocada" + nota + "es igual a: insuficiente")
} else if (nota >= 60 && nota <= 69) {
    console.log("nota colocada" + nota + "es igual a: suficiente")
} else if (nota >= 70 && nota <= 79) {
    console.log("nota colocada" + nota + "es igual a: bien")
} else if (nota >= 80 && nota <= 89) {
    console.log("nota colocada" + nota + "es igaual a: muy bien")
} else if (nota >= 90 && nota <= 100) {
    console.log("nota colocada" + nota + "es igual a: exelente")
} else {
    console.log("nota colocada" + nota + "es igual a: invalida")
}