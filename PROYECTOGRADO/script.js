//Importar las claves de keys.js
import KEYS from "./assets/keys.js"; 

//Declarar variables constantes para ser usadas durante el proceso de extrrccion de productos
const $d = document;
const $productosC = $d.getElementById("carpinteria");
const $template = $d.getElementById("carpinteria-template").content;
const $fragment = $d.createDocumentFragment();
const options = {headers: {Authorization: `Bearer ${KEYS.secret}`}}

//Cambiar el formato de los numeros a decimal
const FormatoMoneda = num => `$${num.slice(0, -2)}.${num.slice(-2)}`;

let products, prices;


//A partir de fetch con los links trate los productos llenados de STRIPE
//Tambien le estoy agregando que me traiga la respuesta"responses" en formato json
Promise.all([
    fetch("https://api.stripe.com/v1/products", options),
    fetch("https://api.stripe.com/v1/prices", options)
])
.then(responses => Promise.all(responses.map(res => res.json())))
.then(json => {
    products = json[0].data;
    prices = json[1].data;
    
    //Filtrar los productos uno por uno para poner en la pantalla principal
    prices.forEach(el => {
        let productData = products.filter(product => product.id === el.product);
        
        $template.querySelector(".carpi").setAttribute("data-price", el.id);
        $template.querySelector("img").src = productData[0].images[0];
        $template.querySelector("img").alt = productData[0].name;
        $template.querySelector("figcaption").innerHTML = `${productData[0].name} ${FormatoMoneda(el.unit_amount_decimal)} ${(el.currency).toUpperCase()}`;

        let $clone = $d.importNode($template, true);

        $fragment.appendChild($clone);
    });

    $productosC.appendChild($fragment);
})
.catch(error => {
    let message = error.statuText || "Ocurrió un error en la petición";

    $productosC.innerHTML = `Error: ${error.status}: ${message}`;
})

$d.addEventListener("click", e =>{
    if(e.target.matches(".carpinteria *")){
        let priceId = e.target.parentElement.getAttribute("data-price");

        Stripe(KEYS.public).redirectToCheckout({
            lineItems: [{
                price: priceId, 
                quantity: 1
            }],
            mode: "payment", 

            successUrl: "http://localhost/PROYECTOGRADO/assets/success.php",
            cancelUrl: "http://localhost/PROYECTOGRADO/assets/cancel.php",


        })
        .then(res =>{
            if(res.error){
                $productosC.insertAdjacentElement("afterend", res.error.message)
            }
        })
    }
})