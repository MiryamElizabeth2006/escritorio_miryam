<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Paseo de Navidad</title>

<style>

html, body{

background-image:url(fondo1.png);
background-size:cover;
    background-repeat:no-repeat;

}

.datos{
background-color:white;
width:510px;
height:440px;
font-size: 30px;
color: black;
font-family: Arial, Helvetica, sans-serif;
position:absolute;
top:5%;
left:15%;
padding-left: 30px;
}

.datos2{
    background-color:white;
width:660px;
height:860px;
font-size: 30px;
color: black;
font-family: Arial, Helvetica, sans-serif;
position:absolute;
top:5%;
left:50%;
padding-left: 30px;
}

.valores{
    font-size:20px;
    font-family:arial;
    width:640px;
    height:220px;
}
</style>

</head>
<body>

<div class="datos">
    <h2>Programa de Navidad</h2>  
        <form id="formulario">
            <label for="nombre">Nombre:</label>
            <input type="text" id="nombre" required><br>
            
            <label for="cedula">Cédula:</label>
            <input type="text" id="cedula" required><br>
            
            <label for="correo">Correo Electrónico:</label>
            <input type="email" id="correo" required><br>
            
            <label for="telefono">Teléfono:</label>
            <input type="text" id="telefono" required><br>
            
            <input type="submit">
        </form>
    </div>

<div class="datos2">
    <h2>Comprar Boletos</h2>

    <!--<label for="tipo_persona">Tipo de Persona:</label>
    <select id="tipo_persona" onchange="actualizarValorBoleto()">
        <option value="adulto">Adulto</option>
        <option value="tercera_edad">Tercera Edad</option>
        <option value="embarazada">Embarazada</option>
        <option value="nino">Niño/a</option>
    </select><br>-->

    <!--<label for="valor_boleto">Valor del Boleto:</label>
    <input type="text" id="valor_boleto" readonly><br>-->
    <div class="valores">
        <h3>Valor de los Boletos</h3>
        <h4>Adultos: $2.00</h4>
        <h4>Tercera Edad y Mujeres Embarazadas: $1.50</h4>
        <h4>Niños/as: $1.00</h4>   
    </div>
    
    <label for="cantidad_personas">Número de Personas:</label>
    <select id="cantidad_personas" required>
        <?php
        for ($i = 1; $i <= 100; $i++) {
            echo "<option value='$i'>$i</option>";
        }
        ?>
    </select><br>

    <p><label for="">Adultos</label>
    <input type="text" id="adultos"></p>

    <p><label for="">Tercera edad y Embarazadas</label>
    <input type="text" id="edadmujer"></p>

    <p><label for="">Niños/as</label>
    <input type="text" id="niños"></p>

    <!--<label for="cantidad_adultos">Cantidad de Adultos:</label>
    <input type="number" id="cantidad_adultos" min="0" value="0" onchange="calcularSubtotal()"><br>-->

    <!-- Otras etiquetas y campos para las otras categorías -->

    <p><label for="subtotal">Subtotal:</label>
    <input type="text" id="subtotal" ></p>

    <p><label for="total">Total:</label>
    <input type="text" id="total"><p>

    <input type="button" value="Calcular" onclick="calcularSubtotal();">
    </div>
   
<script>  
calcularSubtotal = function {
    let recuperar1;
    let recuperar2;
    let recuperar3;
    let result1;
    let result2;
    let result3;
    let resultado;

    recuperar1 = parseInt(document.getelElementById("adultos").value);
    recuperar2 = parseInt(document.getelElementById("edadmujer").value);
    recuperar3 = parseInt(document.getelElementById("niños").value);

    result1 = recuperar1 * 2;
    result2 = recuperar2 * 1.5;
    result3 = recuperar3 * 1;

    resultado = result1 + result2 + result3;

    let valorSubtotal;

    valorSubtotal = document.getElementById("subtotal");
    valorSubtotal.value = resultado
}

/*function calcularTotal() {
    var subtotal = parseFloat(document.getElementById("subtotal").value);
    var iva = subtotal * 0.12;
    var totalSinDescuento = subtotal + iva;

    // Aplicar descuento si hay más de 30 personas
    var cantidadPersonas = parseInt(document.getElementById("cantidad_personas").value);
    var descuento = (cantidadPersonas > 30) ? (totalSinDescuento * 0.5) : 0;

    var total = totalSinDescuento - descuento;

    document.getElementById("total").value = total.toFixed(2);*/
}
</script>


</body>
</html>