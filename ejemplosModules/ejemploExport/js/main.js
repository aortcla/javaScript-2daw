import muestraPassword, {saludar as sayHello, edad, Usuario as User, Gamer} from "./usuarios.js";

const info = document.getElementById("info");
const btn1 = document.getElementById("btn1");

info.innerHTML = sayHello("Pepe")+ ` tienes ${edad} años`;
info.innerHTML += "<br>"+ muestraPassword();

btn1.addEventListener('click', async function() {
        await import("./usuarios.js");
        info.innerHTML = `Contraseña ${muestraPassword()}`;
})

var user1 = new User("Pepe", "Ordoñez");

user1.Nombre = "Pepito Grillo";

info.innerHTML = `Usuario ${user1.Nombre} ${user1._apellidos} creado correctamente`;

var user2 = new User();

info.innerHTML += `<hr>Usuario ${user2.Nombre} ${user2._apellidos} creado correctamente con password ${user2._password}`;

var user3 = new User("Ana", undefined, "ghfdskl??");

info.innerHTML += `<hr>Usuario ${user3.Nombre} ${user3._apellidos} creado correctamente con password ${user3._password}`;


let arrayUsuarios = new Array(
        new User("Pepe", "Ordoñez"),
        new User("Iron man", "Perez"),
        new User("Capitan America", "Gutierrez"),
        new User("Hulk", "Del Pozo"),
        new User("Ana", "Jimenez")
);

let usuariosOrdenados = User.ordenaUsuarios(arrayUsuarios);

console.dir(usuariosOrdenados); 

let gamer1 = new Gamer("Gabriel", "Gonzalez", "aurun26", "Mario Bros");

info.innerHTML = "Gamer 1: "+gamer1.Nombre;