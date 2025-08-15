"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var readline = require("readline");
/**
 * Simula las condiciones climáticas de un lugar.
 * @param diasTotal El número de días a simular.
 * @param tempInicial La temperatura inicial en °C.
 * @param probLluviaInicial La probabilidad de lluvia inicial (0-100).
 */
function simularClima(diasTotal, tempInicial, probLluviaInicial) {
    var temperaturaActual = tempInicial;
    var probLluviaActual = probLluviaInicial;
    var diasLluvia = 0;
    var temperaturaMaxima = tempInicial;
    var temperaturaMinima = tempInicial;
    console.log("\n--- Predicci\u00F3n del clima para ".concat(diasTotal, " d\u00EDas ---"));
    console.log("D\u00EDa 0: Temperatura inicial ".concat(temperaturaActual, "\u00B0C, Probabilidad de lluvia ").concat(probLluviaActual, "%"));
    for (var dia = 1; dia <= diasTotal; dia++) {
        // 10% de posibilidades de cambio de temperatura (+/- 2 grados)
        if (Math.random() < 0.1) {
            if (Math.random() < 0.5) {
                temperaturaActual += 2;
            }
            else {
                temperaturaActual -= 2;
            }
        }
        // Actualiza la probabilidad de lluvia según la temperatura
        if (temperaturaActual > 25) {
            probLluviaActual += 20;
        }
        else if (temperaturaActual < 5) {
            probLluviaActual -= 20;
        }
        probLluviaActual = Math.max(0, Math.min(100, probLluviaActual));
        // ¿Va a llover hoy?
        var llueve = Math.random() * 100 < probLluviaActual;
        if (llueve) {
            diasLluvia++;
            temperaturaActual -= 1;
        }
        // Actualiza temperaturas máxima y mínima
        temperaturaMaxima = Math.max(temperaturaMaxima, temperaturaActual);
        temperaturaMinima = Math.min(temperaturaMinima, temperaturaActual);
        // Muestra el resultado del día
        console.log("D\u00EDa ".concat(dia, ": Temperatura ").concat(temperaturaActual, "\u00B0C, ").concat(llueve ? "LLUVIOSO" : "NO LLUEVE"));
    }
    // Muestra el resumen al final de la simulación
    console.log("\n--- Resumen del período ---");
    console.log("Temperatura m\u00E1xima: ".concat(temperaturaMaxima, "\u00B0C"));
    console.log("Temperatura m\u00EDnima: ".concat(temperaturaMinima, "\u00B0C"));
    console.log("Total de d\u00EDas de lluvia: ".concat(diasLluvia));
}
var rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
});
// Lógica para pedirle al usuario los parámetros
console.log("--- Simulador de Clima ---");
rl.question("Número de días a simular: ", function (diasStr) {
    var diasTotal = parseInt(diasStr);
    if (isNaN(diasTotal) || diasTotal <= 0) {
        console.log("Por favor, introduce un número de días válido.");
        rl.close();
        return;
    }
    rl.question("Temperatura inicial (°C): ", function (tempStr) {
        var tempInicial = parseFloat(tempStr);
        if (isNaN(tempInicial)) {
            console.log("Por favor, introduce una temperatura válida.");
            rl.close();
            return;
        }
        rl.question("Probabilidad de lluvia inicial (0-100): ", function (probStr) {
            var probLluviaInicial = parseFloat(probStr);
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
