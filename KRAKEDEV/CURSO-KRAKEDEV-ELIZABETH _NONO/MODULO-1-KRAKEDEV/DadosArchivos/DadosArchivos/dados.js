jugar = function(){
    let aleatorio;
    aleatorio = lanzarDado();
    cambiarTexto("lblNumero", aleatorio);
    if(aleatorio>3){
       
    }else{
        console.log("ES MENOR A 3");
        console.log("Estas de malas");
    }
}
//Función lanzar Dados
lanzarDado = function(){
    let aleatorio;
    let numeroMultiplicado;
    let numeroEntero;
    let valorDado;
    aleatorio = Math.random();//entre -0-1
    numeroMultiplicado = aleatorio*6;

    numeroEntero = parseInt(numeroMultiplicado); //entre 0-5

    valorDado = numeroEntero+1;//entre 0-6

    return valorDado;
}
//No rcibe parametros
//reotrna un número aleatorio 1-6
