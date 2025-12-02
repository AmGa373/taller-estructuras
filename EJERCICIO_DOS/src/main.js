import Task from './models/task.js';
const tarea = new Task("Tarea Completa");
console.log(tarea.titulo + " " + tarea.completada);
tarea.marcarCompletada();
console.log(tarea.titulo + " " + tarea.completada);
