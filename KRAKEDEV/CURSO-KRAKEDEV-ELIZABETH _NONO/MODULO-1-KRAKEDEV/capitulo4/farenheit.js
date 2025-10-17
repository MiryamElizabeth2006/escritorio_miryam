convierte = function() {
    let cmpConvertir;
    let Farenheit;
    let entero;
    let result;
    let cmpResultado;
    //recuperar valor de la cja de texto 
 cmpConvertir = document.getElementById("txtcaja");
 Farenheit = cmpConvertir.value;

 //convertir a entero
entero = parseInt(Farenheit);
//hacer operación
result = ((entero*9/5)+32 )+" Farenheit";
//Mostrar el resultado en pantalla
cmpResultado = document.getElementById("lblRespuesta");
cmpResultado.innerText = "Resultado "+result;

}