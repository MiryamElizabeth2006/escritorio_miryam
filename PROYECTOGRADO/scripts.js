document.getElementById('contactForm').addEventListener('submit', function(event) {
    event.preventDefault();
    
    // Obtener los valores del formulario
    const nombre = document.getElementById('nombre').value;
    const apellido = document.getElementById('apellido').value;
    const telefono = document.getElementById('asunto').value;
    const mensaje = document.getElementById('mensaje').value;

    // Crear el cuerpo del mensaje
    const body = `Nombre: ${nombre}\nApellido: ${apellido}\nNúmero de Teléfono: ${telefono}\nMensaje: ${mensaje}`;

    // Enviar el mensaje por correo electrónico usando mailto
    window.location.href = `mailto:ashlycarpinteria@gmail.com?subject=Formulario de Contacto&body=${encodeURIComponent(body)}`;
});