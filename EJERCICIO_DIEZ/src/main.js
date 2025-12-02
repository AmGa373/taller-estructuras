import { Message } from './components/Message.js';
const mensajeLargo = new Message("Mensaje que excede los cincuenta caracteres para probar la validación.");
const mensajeCorto = new Message("Hola mundo");
console.log(mensajeLargo.contenido);
console.log(mensajeCorto.contenido);    