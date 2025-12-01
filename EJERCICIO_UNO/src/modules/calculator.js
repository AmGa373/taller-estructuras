import { iva 
} from './products.js';

export function calcularTotal(precio) {
    return precio + (precio * iva);
}