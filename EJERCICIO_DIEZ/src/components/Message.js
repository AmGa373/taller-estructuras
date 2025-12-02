import { esValido } from '../validators/textValidator.js';
export class Message {
    constructor(contenido) {
        if (esValido(contenido)){
            this.contenido = contenido;
        } else {
            this.contenido = "Mensaje inválido";
        }
    }
}