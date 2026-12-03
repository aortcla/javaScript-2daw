const inCadena = document.getElementById("inCadena");
const btnEnviar = document.getElementById("btnEnviar");
const pNumVocales = document.getElementById("pNumVocales");
const divP = document.getElementById("divP");

btnEnviar.addEventListener('click', () => cuentaVocales(inCadena.value))

/****************** FUNCTIONS *********************/
function cuentaVocales(cadena){
    divP.replaceChildren();

    const vocalesRE = /[aeiouáéíóú]/ig;

    let coincidencias = cadena.match(vocalesRE);

    if(coincidencias !== null){
        let contadorVocales = coincidencias.length;

        let resultadoVocales = creaNodo("p","La cadena tiene: "+contadorVocales+" vocales", "resultadoVocales");
        divP.appendChild(resultadoVocales);
    }
    else{
        let resultado0 = creaNodo("p","La cadena tiene: 0 vocales", ""); 
        divP.appendChild(resultado0);
    }
}

/**
 * Funcion que crea nodos automaticamente
 * @param string tipo
 * @param string text 
 * @param string id 
 * 
 */
function creaNodo(tipo, texto, id){
    let elemento = null;
    if((tipo) && (typeof tipo === "string")){
        elemento = document.createElement(tipo);
    }

    if((texto != "") && (typeof texto == "string")){
        let elementoText = document.createTextNode(texto);
        elemento.appendChild(elementoText);
    }

    if(id != ""){
        elemento.id = id;
    }

    return elemento;

}