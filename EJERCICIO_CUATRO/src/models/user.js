import { ROLES } from '../config/roles.js';
class User {
    constructor(nombre, rol = ROLES.GUEST) {
        this.nombre = nombre;
        this.rol = rol;
    }
}
export default User;