//Crear una funcion llamada convertirEnPesosMx
//que reciba como parámetro el valor en dolares
//y RETORNE el equivalente en Pesos Mexicanos
convertirEnPesosMx = function(dolares){
    let pesosMexicanos;
    pesosMexicanos = dolares*17.22;
    return pesosMexicanos;
}

mostrarPesosMx = function(){
    let cmpValor;
    let valor;
    let valorFloat;
    let valorPesosMexicanos;
    let cmpResultado;
    let resultredondeo;
    let cmpMoneda;
    let cmpImagen;
    cmpValor = document.getElementById("txtValor");
    valor = cmpValor.value;
    valorFloat = parseFloat(valor);
    valorPesosMexicanos = convertirEnPesosMx(valorFloat);
    resultredondeo = valorPesosMexicanos.toFixed(2);

    cmpResultado = document.getElementById("lblValor");
    cmpResultado.innerHTML = resultredondeo;

    cmpMoneda = document.getElementById("lblMoneda");
    cmpMoneda.innerHTML = "PESOS MEXICANOS"  
    
    cmpImagen = document.getElementById("imgBandera");
    cmpImagen.src = "banderaMx.png";
}



convertirEnPesosColombianos = function(dolares){
    let pesosColombianos;
    pesosColombianos = dolares*3950.35;
    return pesosColombianos;
}

mostrarPesosColombianos = function(){
    let cmpValor;
    let valor;
    let valorFloat;
    let valorPesosColombianos;
    let cmpResultado;
    let resultredondeo;
    let cmpMoneda;
    let cmpImagen;
    cmpValor = document.getElementById("txtValor");
    valor = cmpValor.value;
    valorFloat = parseFloat(valor);
    valorPesosColombianos = convertirEnPesosColombianos(valorFloat);
    resultredondeo = valorPesosColombianos.toFixed(2);

    cmpResultado = document.getElementById("lblValor");
    cmpResultado.innerHTML = resultredondeo;

    cmpMoneda = document.getElementById("lblMoneda");
    cmpMoneda.innerHTML = "PESOS COLOMBIANOS"  
    
    cmpImagen = document.getElementById("imgBandera");
    cmpImagen.src = "banderaColombia.png";
}



convertirEnEuros = function(dolares){
    let euros;
    euros = dolares*0.92;
    return euros;
}

mostrarEuros = function(){
    let cmpValor;
    let valor;
    let valorFloat;
    let valorEuros;
    let cmpResultado;
    let resultredondeo;
    let cmpMoneda;
    let cmpImagen;
    cmpValor = document.getElementById("txtValor");
    valor = cmpValor.value;
    valorFloat = parseFloat(valor);
    valorEuros = convertirEnEuros(valorFloat);
    resultredondeo = valorEuros.toFixed(2);

    cmpResultado = document.getElementById("lblValor");
    cmpResultado.innerHTML = resultredondeo;

    cmpMoneda = document.getElementById("lblMoneda");
    cmpMoneda.innerHTML = "EUROS"  
    
    cmpImagen = document.getElementById("imgBandera");
    cmpImagen.src = "unionEuropea.jpg";
}
