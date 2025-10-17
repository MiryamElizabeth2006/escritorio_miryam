calcularUtilidad = function(ingresos, gastos){
let resultadoUtilidad;
resultadoUtilidad = ingresos-gastos;
return resultadoUtilidad;
}

ejecutarUtilidad = function(){
    let cmpIngresos;
    let ingresos;
    let cmpEgresos;
    let egresos;
    let ingresosEntero;
    let egresosEntero;
    let utilidad;
    let cmpUtilidad;

    //1. Recuperar ingresos como entero
    cmpIngresos = document.getElementById("txtIngresos");
    ingresos = cmpIngresos.value;
    ingresosEntero = parseInt(ingresos);
    //2. Recuperar Egresos como entero
    cmpEgresos = document.getElementById("txtEgresos");
    egresos = cmpEgresos.value;
    egresosEntero = parseInt(egresos);
    //3. Calcular Utilidad
    utilidad = calcularUtilidad(ingresosEntero, egresosEntero);
    //4. Mostrar en Pantalla
    console.log("La utilidad es "+ utilidad);
    cmpUtilidad = document.getElementById("lblUtilidad");
    cmpUtilidad.innerText = utilidad;
}