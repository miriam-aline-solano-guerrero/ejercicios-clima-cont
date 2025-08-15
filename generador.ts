import * as readline from "readline";

// Define los conjuntos de caracteres
const caracteresMinusculas = "abcdefghijklmnopqrstuvwxyz";
const caracteresMayusculas = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const caracteresNumeros = "0123456789";
const caracteresSimbolos = "!@#$%^&*()_+~`|}{[]:;?><,./-=";

/**
 * Genera una contraseña aleatoria.
 * @param longitud La longitud deseada de la contraseña.
 * @param incluirMayusculas Si se deben incluir mayúsculas.
 * @param incluirNumeros Si se deben incluir números.
 * @param incluirSimbolos Si se deben incluir símbolos.
 * @returns La contraseña generada.
 */
function generarContrasena(
  longitud: number,
  incluirMayusculas: boolean,
  incluirNumeros: boolean,
  incluirSimbolos: boolean
): string {
  let caracteresDisponibles = caracteresMinusculas;

  if (incluirMayusculas) caracteresDisponibles += caracteresMayusculas;
  if (incluirNumeros) caracteresDisponibles += caracteresNumeros;
  if (incluirSimbolos) caracteresDisponibles += caracteresSimbolos;

  let contrasena = "";
  for (let i = 0; i < longitud; i++) {
    const indiceAleatorio = Math.floor(Math.random() * caracteresDisponibles.length);
    contrasena += caracteresDisponibles[indiceAleatorio];
  }

  return contrasena;
}

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

// Lógica para pedirle al usuario los parámetros
console.log("--- Generador de Contraseñas ---");

rl.question("Longitud de la contraseña (entre 8 y 16): ", (longitudStr) => {
  const longitud = parseInt(longitudStr);

  if (isNaN(longitud) || longitud < 8 || longitud > 16) {
    console.log("Longitud no válida. Debe ser un número entre 8 y 16.");
    rl.close();
    return;
  }

  rl.question("¿Incluir letras mayúsculas? (s/n): ", (respuestaMayusculas) => {
    const incluirMayusculas = respuestaMayusculas.toLowerCase() === "s";

    rl.question("¿Incluir números? (s/n): ", (respuestaNumeros) => {
      const incluirNumeros = respuestaNumeros.toLowerCase() === "s";

      rl.question("¿Incluir símbolos? (s/n): ", (respuestaSimbolos) => {
        const incluirSimbolos = respuestaSimbolos.toLowerCase() === "s";

        const contrasena = generarContrasena(
          longitud,
          incluirMayusculas,
          incluirNumeros,
          incluirSimbolos
        );

        console.log("\n¡Contraseña generada!");
        console.log(`Contraseña: ${contrasena}`);
        rl.close();
      });
    });
  });
});