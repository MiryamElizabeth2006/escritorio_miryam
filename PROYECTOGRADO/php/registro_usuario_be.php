<?php

    include 'conexion_be.php';

    $nombre_completo = $_POST['nombre_completo'];
    $correo = $_POST['correo'];
    $usuario = $_POST['usuario'];
    $contrasena = $_POST['contrasena'];
    /*ENRIPTACION DE CONTRASEÑA*/
    $contrasena = hash('sha512', $contrasena);


    $query = "INSERT INTO usuarios(nombre_completo, correo, usuario, contrasena) 
              VALUES('$nombre_completo', '$correo', '$usuario', '$contrasena' )";

    /*verificar que el correo no se repita en a base de datos*/

    $verficar_correo = mysqli_query($conexion, "SELECT * FROM usuarios WHERE correo='$correo' ");

    if(mysqli_num_rows($verficar_correo) > 0){
        echo '
            <script>
                alert("Este correo Ya esta Registrado , Intenta con otro diferente");
                window.location = "../ingreso_tienda.php";
            </script>
        ';
        exit();
    }

    /*verificar que el NOMBRE DE USUARIO no se repita en a base de datos*/

    $verficar_usuario = mysqli_query($conexion, "SELECT * FROM usuarios WHERE usuario='$usuario' ");

    if(mysqli_num_rows($verficar_usuario) > 0){
        echo '
            <script>
                alert("Este Usuario Ya esta Registrado , Intenta con otro diferente");
                window.location = "../ingreso_tienda.php";
            </script>
        ';
        exit();
    }


    $ejecutar = mysqli_query($conexion, $query);



    if ($ejecutar){
        echo '
        <script>
            alert("Usuario almacenado exitosamente");
            window.location = "../ingreso_tienda.php";
        </script>
        ';
    }else{
        echo '
        <script>
            alert("Intenntalo de nuevo usuario no almacenado");
            window.location = "../ingreso_tienda.php";
        </script>
        ';
    }

    mysqli_close($conexion);


?>