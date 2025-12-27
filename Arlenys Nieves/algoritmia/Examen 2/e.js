// Array inicial
let arrBurbuja =
    console.log("Original:", arrBurbuja);

let n = arrBurbuja.length;
let swapped;

do {
    swapped = false;
    for (let i = 0; i < n - 1; i++) {
        // Compara elementos adyacentes y los intercambia si es necesario
        if (arrBurbuja[i] > arrBurbuja[i + 1]) {
            let temp = arrBurbuja[i];
            arrBurbuja[i] = arrBurbuja[i + 1];
            arrBurbuja[i + 1] = temp;
            swapped = true; // Marca que hubo un intercambio
        }
    }
    // Después de cada pasada, el elemento más grande restante queda al final
    n--;
} while (swapped); // Repite si hubo al menos un intercambio

console.log("Bubble Sort (sin funciones):", arrBurbuja);
// Resultado: 
