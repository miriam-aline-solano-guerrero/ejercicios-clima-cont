"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var readline = require("readline");
// Define los conjuntos de caracteres
var caracteresMinusculas = "abcdefghijklmnopqrstuvwxyz";
var caracteresMayusculas = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
var caracteresNumeros = "0123456789";
var caracteresSimbolos = "!@#$%^&*()_+~`|}{[]:;?><,./-=";
/**
 * Genera una contraseña aleatoria.
 * @param longitud La longitud deseada de la contraseña.
 * @param incluirMayusculas Si se deben incluir mayúsculas.
 * @param incluirNumeros Si se deben incluir números.
 * @param incluirSimbolos Si se deben incluir símbolos.
 * @returns La contraseña generada.
 */
function generarContrasena(longitud, incluirMayusculas, incluirNumeros, incluirSimbolos) {
    var caracteresDisponibles = caracteresMinusculas;
    if (incluirMayusculas)
        caracteresDisponibles += caracteresMayusculas;
    if (incluirNumeros)
        caracteresDisponibles += caracteresNumeros;
    if (incluirSimbolos)
        caracteresDisponibles += caracteresSimbolos;
    var contrasena = "";
    for (var i = 0; i < longitud; i++) {
        var indiceAleatorio = Math.floor(Math.random() * caracteresDisponibles.length);
        contrasena += caracteresDisponibles[indiceAleatorio];
    }
    return contrasena;
}
var rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
});
// Lógica para pedirle al usuario los parámetros
console.log("--- Generador de Contraseñas ---");
rl.question("Longitud de la contraseña (entre 8 y 16): ", function (longitudStr) {
    var longitud = parseInt(longitudStr);
    if (isNaN(longitud) || longitud < 8 || longitud > 16) {
        console.log("Longitud no válida. Debe ser un número entre 8 y 16.");
        rl.close();
        return;
    }
    rl.question("¿Incluir letras mayúsculas? (s/n): ", function (respuestaMayusculas) {
        var incluirMayusculas = respuestaMayusculas.toLowerCase() === "s";
        rl.question("¿Incluir números? (s/n): ", function (respuestaNumeros) {
            var incluirNumeros = respuestaNumeros.toLowerCase() === "s";
            rl.question("¿Incluir símbolos? (s/n): ", function (respuestaSimbolos) {
                var incluirSimbolos = respuestaSimbolos.toLowerCase() === "s";
                var contrasena = generarContrasena(longitud, incluirMayusculas, incluirNumeros, incluirSimbolos);
                console.log("\n¡Contraseña generada!");
                console.log("Contrase\u00F1a: ".concat(contrasena));
                rl.close();
            });
        });
    });
});
