 
 sumar = function(num1, num2, num3){
    let sumar;
    sumar = num1 + num2 + num3;
    return sumar;

 }

 obtenerInfo = function(nombre, apellido, profesion){
    let devolverInformación;
   devolverInformación = nombre + " " + apellido+ " "  + "-" +  " " +profesion;
   return devolverInformación;
 }


 mostrarResultado = function(sumando1, sumando2, resultado){
resultado = sumando1 + sumando2;
console.log("El resultado de sumar 10 + 5 es "+resultado);
 } 

 hackearNasaEnPelicula = function(){
    console.log("Hackeando nasa 0%");
    console.log("Hackeando nasa 20%");
    console.log("Hackeando nasa 40%");
    console.log("Hackeando nasa 60%");
    console.log("Hackeando nasa 80%");
    console.log("Hackeando nasa 90%");
    console.log("Hackeando nasa 99%");
    console.log("La nasa ha sido hackeada");
    }

    calcularEdad = function(anio){
      let anioActual;
      let edad;
      anioActual = new Date().getFullYear();
      edad = (anioActual-anio-1);
      return  edad;
    }

    calcularIVA = function(precioSinIva){
       let iva;
       let totalIva;
       iva = precioSinIva*0.12;
      totalIva = precioSinIva + iva;
      return totalIva;
    }

    repasar = function(){
      console.log("Esta función fue creada solo para hacer un ejemplo de una función que no recibe nada y no retorna nada");
    }

    repasarMas = function(){
      let mensaje;
      mensaje = ("En este punto debemos estar super claros en crear funciones");
      return mensaje;
    }

    llamarAtencion = function(nombre, mensaje){
      let mensajes;
      mensajes = nombre + " " + mensaje + " " + "!!"; 
      alert(nombre + mensaje + "!!");
      return mensajes;
    }


