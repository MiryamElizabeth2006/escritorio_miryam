

//SUMAR
sumar=function(){
    let cmpCaja1;
    let valor1;
    let cmnpCaja2;
    let valor2;
    let resultado;
    let valor1Int;
    let valor2Int;
    let cmpResultado;
    //1.Recuperar el valor de la primera caja de texto
    cmpCaja1 = document.getElementById("txtValor1");
    valor1 = cmpCaja1.value;
    //2.Recuperar el valor de la segunda caja de texto
    cmnpCaja2 = document.getElementById("txtValor2");
    valor2 = cmnpCaja2.value;   
   
   //Transformar valor1
   valor1Int = parseInt(valor1);
   //transormar valor2
   valor2Int = parseInt(valor2);

    //3.Sumar los dos valores
    resultado = valor1Int + valor2Int;

    //4.Mostrar el valor en pantalla
    cmpResultado = document.getElementById("lblResultado");
    cmpResultado.innerText ="Resultado " + resultado;
}

//RESTAR
restar=function(){
    let cmpCaja1;
    let valor1;
    let cmnpCaja2;
    let valor2;
    let resultado;
    let valor1Int;
    let valor2Int;
    let cmpResultado;
    //1.Recuperar el valor de la primera caja de texto
    cmpCaja1 = document.getElementById("txtValor1");
    valor1 = cmpCaja1.value;
    //2.Recuperar el valor de la segunda caja de texto
    cmnpCaja2 = document.getElementById("txtValor2");
    valor2 = cmnpCaja2.value;   
   
   //Transformar valor1
   valor1Int = parseInt(valor1);
   //transormar valor2
   valor2Int = parseInt(valor2);

    //3.Sumar los dos valores
    resultado = valor1Int - valor2Int;

    //4.Mostrar el valor en pantalla
    cmpResultado = document.getElementById("lblResultado");
    cmpResultado.innerText ="Resultado " + resultado;
}

//MULTIPLICAR
multiplicar=function(){
    let cmpCaja1;
    let valor1;
    let cmnpCaja2;
    let valor2;
    let resultado;
    let valor1Int;
    let valor2Int;
    let cmpResultado;
    //1.Recuperar el valor de la primera caja de texto
    cmpCaja1 = document.getElementById("txtValor1");
    valor1 = cmpCaja1.value;
    //2.Recuperar el valor de la segunda caja de texto
    cmnpCaja2 = document.getElementById("txtValor2");
    valor2 = cmnpCaja2.value;   
   
   //Transformar valor1
   valor1Int = parseInt(valor1);
   //transormar valor2
   valor2Int = parseInt(valor2);

    //3.Sumar los dos valores
    resultado = valor1Int * valor2Int;

    //4.Mostrar el valor en pantalla
    cmpResultado = document.getElementById("lblResultado");
    cmpResultado.innerText ="Resultado " + resultado;
}

//DIVIDIR
dividir=function(){
    let cmpCaja1;
    let valor1;
    let cmnpCaja2;
    let valor2;
    let resultado;
    let valor1Int;
    let valor2Int;
    let cmpResultado;
    //1.Recuperar el valor de la primera caja de texto
    cmpCaja1 = document.getElementById("txtValor1");
    valor1 = cmpCaja1.value;
    //2.Recuperar el valor de la segunda caja de texto
    cmnpCaja2 = document.getElementById("txtValor2");
    valor2 = cmnpCaja2.value;   
   
   //Transformar valor1
   valor1Int = parseInt(valor1);
   //transormar valor2
   valor2Int = parseInt(valor2);

    //3.Sumar los dos valores
    resultado = valor1Int / valor2Int;

    //4.Mostrar el valor en pantalla
    cmpResultado = document.getElementById("lblResultado");
    cmpResultado.innerText ="Resultado " + resultado;
}