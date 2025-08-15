import * as readline from "readline";

/**
 * Simula las condiciones climáticas de un lugar.
 * @param diasTotal El número de días a simular.
 * @param tempInicial La temperatura inicial en °C.
 * @param probLluviaInicial La probabilidad de lluvia inicial (0-100).
 */
function simularClima(diasTotal: number, tempInicial: number, probLluviaInicial: number): void {
  let temperaturaActual = tempInicial;
  let probLluviaActual = probLluviaInicial;
  let diasLluvia = 0;
  let temperaturaMaxima = tempInicial;
  let temperaturaMinima = tempInicial;

  console.log(`\n--- Predicción del clima para ${diasTotal} días ---`);
  console.log(`Día 0: Temperatura inicial ${temperaturaActual}°C, Probabilidad de lluvia ${probLluviaActual}%`);

  for (let dia = 1; dia <= diasTotal; dia++) {
    // 10% de posibilidades de cambio de temperatura (+/- 2 grados)
    if (Math.random() < 0.1) {
      if (Math.random() < 0.5) {
        temperaturaActual += 2;
      } else {
        temperaturaActual -= 2;
      }
    }

    // Actualiza la probabilidad de lluvia según la temperatura
    if (temperaturaActual > 25) {
      probLluviaActual += 20;
    } else if (temperaturaActual < 5) {
      probLluviaActual -= 20;
    }
    probLluviaActual = Math.max(0, Math.min(100, probLluviaActual));

    // ¿Va a llover hoy?
    const llueve = Math.random() * 100 < probLluviaActual;
    if (llueve) {
      diasLluvia++;
      temperaturaActual -= 1;
    }

    // Actualiza temperaturas máxima y mínima
    temperaturaMaxima = Math.max(temperaturaMaxima, temperaturaActual);
    temperaturaMinima = Math.min(temperaturaMinima, temperaturaActual);

    // Muestra el resultado del día
    console.log(`Día ${dia}: Temperatura ${temperaturaActual}°C, ${llueve ? "LLUVIOSO" : "NO LLUEVE"}`);
  }

  // Muestra el resumen al final de la simulación
  console.log("\n--- Resumen del período ---");
  console.log(`Temperatura máxima: ${temperaturaMaxima}°C`);
  console.log(`Temperatura mínima: ${temperaturaMinima}°C`);
  console.log(`Total de días de lluvia: ${diasLluvia}`);
}

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

// Lógica para pedirle al usuario los parámetros
console.log("--- Simulador de Clima ---");

rl.question("Número de días a simular: ", (diasStr) => {
  const diasTotal = parseInt(diasStr);
  if (isNaN(diasTotal) || diasTotal <= 0) {
    console.log("Por favor, introduce un número de días válido.");
    rl.close();
    return;
  }

  rl.question("Temperatura inicial (°C): ", (tempStr) => {
    const tempInicial = parseFloat(tempStr);
    if (isNaN(tempInicial)) {
      console.log("Por favor, introduce una temperatura válida.");
      rl.close();
      return;
    }

    rl.question("Probabilidad de lluvia inicial (0-100): ", (probStr) => {
      const probLluviaInicial = parseFloat(probStr);
      if (isNaN(probLluviaInicial) || probLluviaInicial < 0 || probLluviaInicial > 100) {
        console.log("Por favor, introduce una probabilidad de lluvia válida (entre 0 y 100).");
        rl.close();
        return;
      }

      simularClima(diasTotal, tempInicial, probLluviaInicial);
      rl.close();
    });
  });
});