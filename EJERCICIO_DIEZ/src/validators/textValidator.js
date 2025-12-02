export function esValido(texto) {
    if (typeof texto !== 'string') {
        return false;
    }
    return texto.length > 0 && texto.length < 50;
}