import {generarId} from '../utils/ids.js';
class Task{
    constructor(titulo){
        this.id = generarId();
        this.titulo = titulo;
        this.completada = false;
    }
    marcarCompletada(){
        this.completada = true;
    }
}
export default Task;