//Declarar la variable puntaje
let puntaje;
//Asigno 0 a puntaje
puntaje = 0;

cambiar = function(){
    puntaje = 1000;
}

mostrar = function() {
    alert("El puntaje es:" +puntaje);
}

incrementarUno = function(){
    puntaje = puntaje+1;
}

aumentarDiez = function(){
    puntaje = puntaje+10;
}

disminuirDiez = function(){
    puntaje = puntaje-10;
}