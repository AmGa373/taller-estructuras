import {color1, color2, color3, color4} from '../data/colors.js';
export function buscarHex(nombreColor) {
    const colores = [color1, color2, color3, color4];
    for (const color of colores) {
        if (color.nombre === nombreColor) {
            return color.hex;
        }
    }
    return null;
}