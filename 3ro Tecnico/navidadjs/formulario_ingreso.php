<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Formulario de Ingreso de Navidad</title>
    <style>

html, body{
    background-image:url(fondo1.png);
    background-size:cover;
    background-repeat:no-repeat;
}

.contenedor {

    background-image:url(fondoform.gif);
    background-size:cover;
    background-repeat:no-repeat;

    border-radius: 8px;
            box-shadow: 0 0 10px rgba(0, 0, 0, 0.1);
            padding: 20px;
            width: 800px;
            height: 500px;
            position: absolute;
            top: 10%;
            left:40%;


}

img{

    position:absolute;
    top: 8%;
    left:10%;
    width: 400px;
            height: 600px;

}

h1 {
        
        color: #333;
        font-size: 60px;
        font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
        position: absolute;
        top: 10%;
        left: 14%;

    }

    form {
        display: flex;
        flex-direction: column;
    }

  
    input, select, button {
        margin-bottom: 16px;
        padding: 10px;
        font-size: 16px;
        border: 1px solid #ccc;
        border-radius: 4px;
    }

    
    input[type="text"] {
        width: 30%;
        padding: 3px;
        border: none;
        background: none;
        border-bottom: 1px solid #047b99;
        position: absolute;
        top: 50%;
        left:35%;
    }

    input[type="password"]{
        width: 30%;
        padding: 3px;
        border: none;
        background: none;
        border-bottom: 1px solid #047b99;  
        position: absolute;
        top: 58%;
        left:35%;
        
    }
    input[type="text"]:focus, input[type="password"]:focus {
        border: 1px solid #ccceda;
        border-radius: 10px;
    }
     /*Estilo y tamaño del boton de ingresar datos*/
    input[type="submit"] {
        background-color:rgb(12, 91, 156);
        width: 100px;
        font-family: 'Franklin Gothic Medium', 'Arial Narrow', Arial, sans-serif;
        font-size: 20px;
        color: black;
        border: none;
        padding: 10px 15px;
        border-radius: 3px;
        border-color: #047b99;
        cursor: pointer;
        width: 30%; /* Haz que el botón tenga el mismo ancho que los campos */
        padding: 3px;
        position: absolute;
        top: 75%;
        left:35%;
    }
    
    .atras {
        border: 10%;
background-color: black;
border-color: black;
color: azure;
font-size: 20px;
font-family: 'Franklin Gothic Medium', 'Arial Narrow', Arial, sans-serif;
padding: 10px;
position: absolute;
top: 2%;
left: 2%;
    }

    .siguiente {
        border: 10%;
background-color: black;
border-color: black;
color: azure;
font-size: 20px;
font-family: 'Franklin Gothic Medium', 'Arial Narrow', Arial, sans-serif;
padding: 10px;
position: absolute;
top: 2%;
left: 8%;
    }
    </style>
</head>
<body>
    <div class="contenedor">
    <h1>Paseo de Navidad</h1>
    <form id="login-form">
            <div class="form-group">
                <label for="username"></label>
                <input type="text" id="username" name="username" placeholder="Usuario" required>
            </div>
            <br>
            <br>
            <div class="form-group">
                <label for="password"></label>
                <input type="password" id="password" name="password" placeholder="Contraseña" required>
            </div>
            <div class="form-group">
                <!--Boton de ingresar-->
                <input type="submit" value="Ingresar" class="enviar">
            </div>
        </form>

    </div>
    <img src="arbol1.gif" alt="arbol1">


    <script>
    const form = document.getElementById('login-form');
    
    form.addEventListener('submit', function (event) {
        event.preventDefault();

        const username = document.getElementById('username').value;
        const password = document.getElementById('password').value;

        // Realiza la validación del usuario y contraseña aquí.
        if (username === 'Cliente' && password === 'navidad23') {
            alert('Acceso concedido. Redirigiendo...');
            // Redirige al usuario a la página de inicio de sesión exitosa
            window.location.href = 'datos.php';
        } else {
            alert('Acceso denegado. Verifica tus credenciales.');
        }

        // Restablece los campos del formulario
        form.reset();
    });

   


</script>
</body>
</html>