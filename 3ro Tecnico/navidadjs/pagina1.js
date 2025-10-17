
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

   