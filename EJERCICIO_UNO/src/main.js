import {calcularTotal
} from './modules/calculator.js';

import{ producto1, producto2, producto3
} from './modules/products.js';

function mostrarTotal(producto) {
     console.log("El producto " + producto.nombre + " cuesta $" + calcularTotal(producto.precio) + " con impuesto");
}
mostrarTotal(producto1);
mostrarTotal(producto2);
mostrarTotal(producto3);