<?php
session_start();

if (isset($_SESSION['usuario'])) {
  header("location: ingreso_tienda.php");
}
?>


<!DOCTYPE html>
<html lang="en">

<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Pag Principal</title>
  <link rel="stylesheet" href="style.css">
</head>

<body>

  <main>

    <div class="contenedor__todo">
      <div class="caja__trasera">
        <div class="caja__trasera-login">
          <h3>¿Ya tienes una cuenta?</h3>
          <p>Inicia sesion para entrar a la pagina</p>
          <button id="btn__iniciar-secion">Iniciar sesion</button>
        </div>
        <div class="caja__trasera-register">
          <h3>¿Aun no tienes cuenta?</h3>
          <p>Registrate para que puedas iniciar sesion</p>
          <button id="btn__registrarse">Registrarse</button>
        </div>
      </div>
      <!--Formulario de login y register-->
      <div class="contenedor__login-register">
        <!--Login-->
        <form action="php/login_usuario_pe.php" method="POST" class="formulario__login">
          <h2>Iniciar Sesion</h2>
          <input type="text" placeholder="Correo Electronico" name="correo">
          <input type="password" placeholder="Contraseña" name="contrasena">
          <button>Entrar</button>
        </form>
        <!--Register-->
        <form action="php/registro_usuario_be.php" method="POST" class="formulario__register">
          <h2>Registrarse</h2>
          <input type="text" placeholder="Nombre Completo" name="nombre_completo">
          <input type="text" placeholder="Correo Electronico" name="correo">
          <input type="text" placeholder="Usuario" name="usuario">
          <input type="password" placeholder="Contraseña" name="contrasena">
          <button>Registrarse</button>
        </form>
      </div>
    </div>
  </main>
  <div class="video-container">
    <video autoplay muted loop class="video-background">
      <source src="img/video.mp4" type="video/mp4">
      Your browser does not support the video tag.
    </video>
  </div>
  <script src="tienda.js"></script>
</body>

</html>