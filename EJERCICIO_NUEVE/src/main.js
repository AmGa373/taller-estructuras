import { buscarHex } from './utils/search.js';
const nombreColor = 'azul';
const codigoHex = buscarHex(nombreColor);
if (codigoHex) {
    console.log("El código hexadecimal de " + nombreColor + " es: " + codigoHex);
} else {
    console.log("Color no encontrado");
}