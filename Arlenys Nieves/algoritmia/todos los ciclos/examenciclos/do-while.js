let contador = 1;

do {
  console.log("El valor actual del contador es: " + contador);
  contador++; // Incrementa el contador para evitar un bucle infinito
} while (contador <= 5);
