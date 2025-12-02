import { CONFIG } from "./config/settings.js";
import { cambiarTema } from "./modules/themeSwitcher.js"
console.log("verás:", CONFIG.tema);
cambiarTema();
console.log("verás:", CONFIG.tema);