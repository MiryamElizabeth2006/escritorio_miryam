
probarFunciones = function(){
    saludar();
    saludarPersona("Juan");
    saludarJuagador("Cristiano","CR7");
}

probarSaludarPersona = function(){
    let cmpNombre;
    let nombre;

    cmpNombre = document.getElementById("txtNombre");
    nombre = cmpNombre.value;
    saludarPersona(nombre);
}

probarSaludarJugador = function(){
    let cmpNombre;
    let nombre;
    let cmpApodo;
    let apodo;

    cmpNombre = document.getElementById("txtNombre");
    nombre = cmpNombre.value;

    cmpApodo = document.getElementById("txtApodo");
    apodo = cmpApodo.value;
    saludarJuagador(nombre, apodo);
}

saludarPersona = function(name){
    console.log("hola " + name);
}

saludar = function(){
    console.log("hola");
}

saludarJuagador = function(nombre, alias){
    console.log("hola " +nombre+ "," +alias);
}


testSaludarAmigo = function(){
    let cmpNombre;
    let nombre;
    let cmpApodo;
    let apodo;
    let cmpApellido;
    let apellido;

    cmpNombre = document.getElementById("txtNombre");
    nombre = cmpNombre.value;

    cmpApodo = document.getElementById("txtApodo");
    apodo = cmpApodo.value;

    cmpApellido = document.getElementById("txtApellido");
    apellido = cmpApellido.value;
    saludarAmigo(nombre, apellido, apodo);
 }
saludarPersona = function(name){
    console.log("hola " + name);
}

saludarAmigo = function(nombre, apellido, apodo){
 console.log("hola " +nombre+ "," +apellido+ "," +apodo);
}