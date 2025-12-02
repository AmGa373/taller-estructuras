import Player from './models/Player.js';

const jugador1 = new Player("Jugador Uno", 15, 3);
const jugador2 = new Player("Jugador Dos", 10, 5);  

if (jugador1.puntajeFinal > jugador2.puntajeFinal) {
    console.log(jugador1.nombre + " gana con " + jugador1.puntajeFinal + " puntos.");
} else if (jugador2.puntajeFinal > jugador1.puntajeFinal) {
    console.log(jugador2.nombre + " gana con " + jugador2.puntajeFinal + " puntos.");
} else {
    console.log("Empate con " + jugador1.puntajeFinal + " puntos cada uno.");
}