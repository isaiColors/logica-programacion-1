const prompt = require("prompt-sync")({ sigint: true });

// Pide un número por prompt-sync y lo valida (reintenta hasta que sea válido)
function pedirNumero(etiqueta) {
  while (true) {
    const entrada = prompt(`Ingresa el ${etiqueta} número: `);

    if (entrada === null) return null; // Ctrl+D: el usuario canceló

    const texto = entrada.trim();
    const numero = Number(texto);

    if (texto !== "" && !Number.isNaN(numero)) {
      return numero;
    }
    console.log("Valor inválido. Ingresa un número.");
  }
}

function main() {
  const a = pedirNumero("primer");
  if (a === null) return console.log("Operación cancelada.");
  const b = pedirNumero("segundo");
  if (b === null) return console.log("Operación cancelada.");
  const c = pedirNumero("tercer");
  if (c === null) return console.log("Operación cancelada.");

  console.log(`Entradas: ${a}, ${b}, ${c}`);

  // Caso: los tres iguales
  if (a === b && b === c) {
    console.log("Los números son iguales.");
    return;
  }

  // Identificar mayor, centro y menor
  let mayor, centro, menor;

  if (a >= b && a >= c) {
    mayor = a;
    if (b >= c) { centro = b; menor = c; }
    else        { centro = c; menor = b; }
  } else if (b >= a && b >= c) {
    mayor = b;
    if (a >= c) { centro = a; menor = c; }
    else        { centro = c; menor = a; }
  } else {
    mayor = c;
    if (a >= b) { centro = a; menor = b; }
    else        { centro = b; menor = a; }
  }

  console.log(`Mayor: ${mayor} | Centro: ${centro} | Menor: ${menor}`);
  console.log(`De mayor a menor: ${mayor}, ${centro}, ${menor}`);
  console.log(`De menor a mayor: ${menor}, ${centro}, ${mayor}`);

  // Aviso si solo hay dos iguales
  if (a === b || b === c || a === c) {
    console.log("Nota: hay números repetidos.");
  }
}

main();