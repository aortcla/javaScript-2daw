export {saludar, edad}

function saludar (nombre){
    return `${iniciaSaludo()}  ${nombre}`;
}

var edad = 30;

function iniciaSaludo (){
    let dateNow = new Date();
    let result = "";

    if(dateNow.getHours() <= 12){
        result = "Buenos días";
    }else{
        result = "Buenas tardes";
    }

    return result;
}

export var password = "njdkalhuls789!!";

export default function muestraPassword(){
    return password;
}

export class Usuario {

        #nombre = "Anónimo";

        constructor(nombre, apellidos = "", password = "1234"){
            if(nombre)
                this.#nombre = nombre;
            this._apellidos = apellidos;
            this._password = password;
        }

        get Nombre(){
            return this.#nombre;
        }

        set Nombre(value){
            this.#nombre = value;
        }

        static ordenaUsuarios(arrayUsuarios){
            let result = new Array();
            
            result = arrayUsuarios.sort((a,b) => a.Nombre.localeCompare(b.Nombre));

            return result;
        }
}

export class Gamer extends Usuario{
    constructor(nombre, apellidos, password = "1234", juego = "GTA VI"){
        super(nombre, apellidos, password = "1234");
        this.juego = juego;
    }

    get Juego(){
        return this.juego;
    }

    set Juego(value){
        this.juego = value;
    }

    get Nombre(){
        let nombrePadre = super.Nombre;
        return nombrePadre + ". Juego favorito: "+this.juego;
    }

}