calcularDescuento = function(valorReal, porcentajeDescuento){
let valorDescuento;
let total;
valorDescuento = (valorReal*porcentajeDescuento)/100;
total = (valorReal-valorDescuento);
return total;
}

descontar = function(){
    let cmpMonto;
    let monto;
    let montoEntero;
    let cmpDescuento;
    let descuento;
    let descuentoEntero;
    let calcular;
    let cmpDescuentos;

    //1.Recuperar lo de la caja de texto MONTO en entero
        cmpMonto = document.getElementById("txtMonto");
        monto = cmpMonto.value;
        montoEntero = parseInt(monto);
    //2.Recuperar lo de la caja descuento en entero
        cmpDescuento = document.getElementById("txtDescuento");
        descuento = cmpDescuento.value;
        descuentoEntero = parseInt(descuento);
    //Invocar función calcularDescuento
    calcular = calcularDescuento(montoEntero, descuentoEntero);
    //Mostrar en pantallla
    cmpDescuentos = document.getElementById("lblTotal");
    cmpDescuentos.innerText = calcular;

}