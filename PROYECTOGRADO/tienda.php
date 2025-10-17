<?php
session_start();

if (!isset($_SESSION['usuario'])) {
    echo '
            <script>
                alert("Por favor debes iniciar sesion");
                window.location = "ingreso_tienda.php";
            </script>
        ';

    session_destroy();
    die();
}



?>
<!DOCTYPE html>
<html lang="en">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Tienda</title>

    <script src="https://js.stripe.com/v3/"></script>
    <script src="script.js" type="module"></script>
    <link rel="stylesheet" href="./cssPagos/tienda.css">
    
</head>

<body>

<div class="bg"></div>
<div class="bg bg2"></div>
<div class="bg bg3"></div>
<div class="content">

    <!--Realizar la presentacion de cada productos de la tienda digital-->
    <div class="container">
        <span>Carpinteria-ASHLY</span>
        <img src="./img/logotienda.png" alt="Logo de tienda">
    </div>

    <section class="carpinteria" id="carpinteria"></section>

    <template id="carpinteria-template">
        <figure class="carpi" id="carpi">
            <img>
            <figcaption></figcaption>
        </figure>
    </template>

</body>

</html>