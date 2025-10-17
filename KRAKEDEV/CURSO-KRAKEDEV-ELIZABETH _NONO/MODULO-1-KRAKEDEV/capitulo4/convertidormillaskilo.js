convertidor = function() {
    let cmpConvierte;
    let kilometros;
    let entero;
    let resultado;
    let cmpResultado;
    //recuperar valor de la cja de texto 
 cmpConvierte = document.getElementById("txtconvertidor");
 kilometros = cmpConvierte.value;

 //convertir a entero
entero = parseInt(kilometros);
//hacer operación
resultado = entero*1.609;
//Mostrar el resultado en pantalla
cmpResultado = document.getElementById("lblResult");
cmpResultado.innerText = "Resultado "+resultado;

}