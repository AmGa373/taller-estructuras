import User from './models/user.js';
import { ROLES } from './config/roles.js';
const admin = new User("Administrador", ROLES.ADMIN);
const guest = new User("Invitado");
console.log(admin);
console.log(guest);