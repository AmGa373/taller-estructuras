import { CONFIG } from "../config/settings.js";
export function cambiarTema() {
    if (CONFIG.tema === 'claro') {
        CONFIG.tema = 'oscuro';
    }else if (CONFIG.tema === 'oscuro') {
        CONFIG.tema = 'claro';
    }
}