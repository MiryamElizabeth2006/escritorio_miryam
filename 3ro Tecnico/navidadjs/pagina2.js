calcular = function() {
    let recuperar1;
    let valor1;
    let valor1Int;
    let recuperar2;
    let valor2
    let valor2Int;
    let recuperar3;
    let valor3;
    let valor3Int;
    let result1;
    let result2;
    let result3;
    let resultado;
    let cmpResultado;

    //recuperar el valor de la caja 1
    recuperar1 = document.getelElementById("adultos");
    valor1 = recuperar1.value;

     //recuperar el valor de la caja 2
     recuperar2 = document.getelElementById("edadmujer");
     valor2 = recuperar2.value;

      //recuperar el valor de la caja 1
    recuperar3 = document.getelElementById("niños");
    valor3 = recuperar1.value;

    //convertir a entero
    //valor1
    valor1Int = parent(valor1);

    //valor2
    valor2Int = parseInt(valor2);

    //valor3
    valor3Int = parseInt(valor3);

    //calcular1
    result1 = valor1Int * 2;

    //calcular2
    result2 = valor2Int * 1.5;

    //calcular3
    result3 = valor3Int * 1;

    //calcular subtotal
    resultado = result1 + result2 + result3;

    //mostrar resultado
    cmpResultado = document.getElementById("subtotal");
    cmpResultado.value = resultado;
 }
