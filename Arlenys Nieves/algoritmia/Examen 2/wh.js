prompt = require("prompt-sync")()
const num = 9
var preg = prompt("Desea continuar con el programa:")
while (preg == "s") {
    for (a = 1; a <= 10; a++) {
        console.log(num + "*" + a + "=" + (num * a))
        for (b = 1; b <= 10; b++) {
            console.log(a + "*" + b + "=" + a * b)
        }
    }
    Pregunt = prompt("Realmente desea continuar?:")
}
