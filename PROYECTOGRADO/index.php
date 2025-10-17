<!DOCTYPE html>
<html lang="en">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <link rel="stylesheet" href="stilos.css">
    <title>PRINCIPAL</title>
</head>

<body>
    <header>
        <a href="#" class="logo">
            <img src="img/logo.jfif" width="80" height="80" alt="logo">
        </a>
        <nav class="navbar" data-navbar>
            <ul class="navbar-list">
                <li><a href="#home" class="navbar-link" data-nav-link>Inicio</a></li>
                <li><a href="#we" class="navbar-link" data-nav-link>Acerca de Nosotros</a></li>
                <li><a href="#service" class="navbar-link" data-nav-link>Servicios</a></li>
                <li><a href="#contact" class="navbar-link" data-nav-link>Contacto</a></li>
            </ul>
        </nav>
    </header>
    <script type="text/javascript">
        window.addEventListener("scroll", function () {
            var header = document.querySelector("header");
            header.classList.toggle("abajo", window.scrollY > 0);
        })
    </script>
    <!-- #Home-->
    <div class="home text-center" id="home">
        <div class="container">
            <!--video de fondo-->
            <div class="contenido-header">
                <div class="contenedor-encabezado">
                    <div class="texto-encabezado">
                        <h1>CARPINTERÍA ASHLY</h1>
                        <a href="ingreso_tienda.php" class="btn bordes">Tienda Digital</a>
                    </div>
                    <video autoplay loop muted>
                        <source src="img/video.mp4">
                    </video>
                </div>
            </div>
        </div>
    </div>
    <!-- #we-->
    <div class="we text-center" id="we">
        <div class="contenedor-nosotros">
            <div class="texto-nosotros">
                <p class="bienvenida">Bienvenidos a</p>
                <h1>Carpintería Ashly</h1>
                <p>
                    Nos enorgullecemos de ser artesanos que hacen muebles y otros artículos de madera. Cada pieza
                    para nosotros es más que un simple mueble; es una obra de arte. Cuidadosamente elaborado con
                    pasión y experiencia, utilizando los mejores métodos y materiales para garantizar que cada
                    proyecto supere las expectativas de nuestros clientes.
                    Nos especializamos en una amplia gama de servicios, desde la creación de muebles a medida hasta
                    la restauración de piezas antiguas, pasando por la instalación de revestimientos de madera y la
                    fabricación de accesorios decorativos únicos.
                </p>
                <a href="https://wa.me/593998309422?text=Hola quiero informaion de su negocio" target="_blank" class="whatsapp-button">Iniciar Chat de WhatsApp</a>
            </div>
        </div>
    </div>
    <!-- #Service-->
    <div class="service text-center" id="service">
        <div class="contenedor">
            <div class="cartas">
                <figure>
                    <img src="img/imagen1.jpg">
                </figure>
                <div class="contenido">
                    <h3>Reparación</h3>
                    <p>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Iste magnam eaque repellendus nostrum officiis, nemo architecto nesciunt ullam molestiae officia, laborum non. Odit magni enim animi. Expedita suscipit dolore officiis!</p>
                    <a href="#">Leer más</a>
                </div>
            </div>
            <div class="cartas">
                <figure>
                    <img src="img/imagen1.jpg">
                </figure>
                <div class="contenido">
                    <h3>Reparación</h3>
                    <p>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Iste magnam eaque repellendus nostrum officiis, nemo architecto nesciunt ullam molestiae officia, laborum non. Odit magni enim animi. Expedita suscipit dolore officiis!</p>
                    <a href="#">Leer más</a>
                </div>
            </div>
            <div class="cartas">
                <figure>
                    <img src="img/imagen1.jpg">
                </figure>
                <div class="contenido">
                    <h3>Reparación</h3>
                    <p>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Iste magnam eaque repellendus nostrum officiis, nemo architecto nesciunt ullam molestiae officia, laborum non. Odit magni enim animi. Expedita suscipit dolore officiis!</p>
                    <a href="#">Leer más</a>
                </div>
            </div>
        </div>
    </div>
    <!-- #contact-->
    <div class="contact text-center" id="contact">
        <div class="contenedor-contacto">
            <div class="contact-form">
              <h2>Formulario de Contacto</h2>
              <form id="contactForm">
                <label for="nombre">Nombre:</label>
                <input type="text" id="nombre" name="nombre" required>
        
                <label for="apellido">Apellido:</label>
                <input type="text" id="apellido" name="apellido" required>
        
                <label for="telefono">Asunto:</label>
                <input type="text" id="asunto" name="asunto" required>
        
                <label for="mensaje">Mensaje:</label>
                <textarea id="mensaje" name="mensaje" required></textarea>
        
                <button type="submit">Enviar Mensaje</button>
              </form>
            </div>
            <div class="info">
              <h2>Ubicación y Redes Sociales</h2>
              <div class="map">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3989.814476300514!2d-78.45108632652749!3d-0.07953443549457172!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x91d58f3610271e17%3A0x7bb2ed1a25b3d845!2sSan%20Jos%C3%A9%20de%20Moran%2C%20Quito!5e0!3m2!1ses!2sec!4v1718063758083!5m2!1ses!2sec"
                  width="600" height="450" style="border:0;" allowfullscreen="" loading="lazy"
                  referrerpolicy="no-referrer-when-downgrade"></iframe>
              </div>
              <div class="social-media">
                <p>Síguenos en nuestras redes sociales:</p>
                <a href="https://www.facebook.com" target="_blank">Facebook</a>
                <a href="https://www.twitter.com" target="_blank">Twitter</a>
                <a href="https://www.instagram.com" target="_blank">Instagram</a>
              </div>
            </div>
          </div>
          <script src="scripts.js"></script>
    </div>

</body>

</html>